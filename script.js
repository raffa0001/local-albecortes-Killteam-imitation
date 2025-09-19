document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    const GITHUB_OWNER = 'BSData';
    const GITHUB_REPO = 'wh40k-killteam';
    const LOCAL_STORAGE_COMMIT_KEY = 'localCommitSHA';
    const DB_NAME = 'KillTeamDB';
    const DB_VERSION = 1;
    const FILE_STORE_NAME = 'killTeamFiles';

    // --- DOM Element References ---
    const yearSelect = document.getElementById('year-select');
    const factionSelect = document.getElementById('faction-select');
    const datacardsContainer = document.getElementById('datacards-container');
    const ploysContainer = document.getElementById('ploys-pane');
    const equipmentContainer = document.getElementById('equipment-pane');
    const racialContainer = document.getElementById('faction-info-pane');
    const toggleDarkModeButton = document.getElementById('toggleDarkMode');
    const body = document.body;

    let allFiles = []; // To store all files for filtering

    // --- IndexedDB Helper Functions ---
    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(FILE_STORE_NAME)) {
                    db.createObjectStore(FILE_STORE_NAME, { keyPath: 'name' });
                }
            };
            request.onsuccess = (event) => resolve(event.target.result);
            request.onerror = (event) => reject('IndexedDB error: ' + event.target.errorCode);
        });
    }

    async function performDBTransaction(storeName, mode, action) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, mode);
            const store = transaction.objectStore(storeName);
            transaction.oncomplete = () => resolve();
            transaction.onerror = (event) => reject('Transaction error: ' + event.target.error);
            action(store, resolve, reject);
        });
    }

    async function getDBFileCount() {
        try {
            const db = await openDB();
            const transaction = db.transaction(FILE_STORE_NAME, 'readonly');
            const store = transaction.objectStore(FILE_STORE_NAME);
            const countRequest = store.count();
            return new Promise((resolve) => {
                transaction.oncomplete = () => resolve(countRequest.result);
                transaction.onerror = () => resolve(0); // On error, assume 0
            });
        } catch (error) {
            console.error("Could not count DB files, assuming 0.", error);
            return 0;
        }
    }

    // --- Main Synchronization Logic ---
    async function synchronizeData() {
        console.log('Starting synchronization process...');
        try {
            const commitApiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/commits/master`;
            const commitResponse = await fetch(commitApiUrl);
            if (!commitResponse.ok) throw new Error(`GitHub API not reachable (commit). Status: ${commitResponse.status}`);
            const commitData = await commitResponse.json();
            const remoteCommitSHA = commitData.sha;

            const localCommitSHA = localStorage.getItem(LOCAL_STORAGE_COMMIT_KEY);
            const localFileCount = await getDBFileCount();

            console.log(`Remote SHA: ${remoteCommitSHA}`);
            console.log(`Local SHA: ${localCommitSHA}`);
            console.log(`Files in local DB: ${localFileCount}`);

            if (remoteCommitSHA === localCommitSHA && localFileCount > 0) {
                console.log('Data is up-to-date and local files are present. No synchronization needed.');
                return;
            }

            if (remoteCommitSHA === localCommitSHA && localFileCount === 0) {
                console.warn('Local version SHA matches remote, but the database is empty. This indicates a corrupt state. Forcing re-download.');
            } else {
                console.log('New version detected or local data missing. Starting update...');
            }

            const treeApiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/git/trees/master?recursive=1`;
            const treeResponse = await fetch(treeApiUrl);
            if (!treeResponse.ok) throw new Error(`GitHub API not reachable (tree). Status: ${treeResponse.status}`);
            const treeData = await treeResponse.json();

            const catFiles = treeData.tree.filter(file => file.path.endsWith('.cat') && !file.path.startsWith('.github'));
            console.log(`Found ${catFiles.length} .cat files to download.`);

            const downloadPromises = catFiles.map(async (fileInfo) => {
                const fileUrl = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/master/${fileInfo.path}`;
                try {
                    const fileResponse = await fetch(fileUrl);
                    if (!fileResponse.ok) throw new Error(`Failed to fetch ${fileInfo.path}`);
                    const fileContent = await fileResponse.text();
                    return { name: fileInfo.path, content: fileContent };
                } catch (error) {
                    console.error(`Failed to download ${fileInfo.path}`, error);
                    return null;
                }
            });

            const filesToStore = (await Promise.all(downloadPromises)).filter(file => file !== null);

            await performDBTransaction(FILE_STORE_NAME, 'readwrite', (store, resolve) => {
                if (filesToStore.length === 0) {
                    console.warn("No files were successfully downloaded to store.");
                    return resolve();
                }
                console.log(`Clearing old data and storing ${filesToStore.length} new files in IndexedDB...`);
                const clearRequest = store.clear();
                clearRequest.onsuccess = () => {
                    let putsCompleted = 0;
                    filesToStore.forEach((fileData) => {
                        const putRequest = store.put(fileData);
                        putRequest.onsuccess = () => {
                            putsCompleted++;
                            if (putsCompleted === filesToStore.length) {
                                console.log('All files stored successfully.');
                            }
                        };
                    });
                };
            });

            localStorage.setItem(LOCAL_STORAGE_COMMIT_KEY, remoteCommitSHA);
            console.log('Synchronization complete. Local data is now up-to-date.');

        } catch (error) {
            console.warn(`Could not synchronize with GitHub: ${error.message}.`);
            console.warn('The application will proceed with locally stored files (if available).');
        }
    }

    // --- Application Initialization ---
    async function initializeApp() {
        console.log('Initializing application...');

        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) body.classList.add('dark-mode');
        toggleDarkModeButton.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
        });

        try {
            const db = await openDB();
            const transaction = db.transaction(FILE_STORE_NAME, 'readonly');
            const store = transaction.objectStore(FILE_STORE_NAME);
            const allFilesRequest = store.getAll();

            allFilesRequest.onsuccess = () => {
                const files = allFilesRequest.result;
                if (!files || files.length === 0) {
                    factionSelect.innerHTML = '<option>No local data found. Connect to the internet to sync.</option>';
                    return;
                }

                allFiles = files; // Store files for filtering
                populateYearFilter(allFiles);
                populateFactionFilter(allFiles); // Initial population
                console.log('Faction dropdown populated.');
            };
        } catch (error) {
            console.error('Failed to load data from IndexedDB for UI.', error);
            factionSelect.innerHTML = '<option>Error loading local data.</option>';
        }

        yearSelect.addEventListener('change', () => populateFactionFilter(allFiles));
        factionSelect.addEventListener('change', handleFactionSelection);
    }

    function populateYearFilter(files) {
        const years = new Set();
        files.forEach(file => {
            const match = file.name.match(/^(\d{4})\s-/);
            if (match) {
                years.add(match[1]);
            }
        });

        const sortedYears = Array.from(years).sort((a, b) => b - a); // Sort descending
        yearSelect.innerHTML = '<option value="all" selected>All Years</option>';
        sortedYears.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearSelect.appendChild(option);
        });
        const option = document.createElement('option');
        option.value = 'generic';
        option.textContent = 'Generic';
        yearSelect.appendChild(option);
    }

    function populateFactionFilter(files) {
        const selectedYear = yearSelect.value;
        factionSelect.innerHTML = '<option selected>Choose a Kill Team...</option>';

        const filteredFiles = files.filter(file => {
            const match = file.name.match(/^(\d{4})\s-/);
            const year = match ? match[1] : 'generic';
            if (selectedYear === 'all') {
                return true;
            } else {
                return year === selectedYear;
            }
        });

        filteredFiles.sort((a, b) => a.name.localeCompare(b.name)).forEach(file => {
            const displayName = file.name.replace('.cat', '').replace(/_/g, ' ');
            const option = document.createElement('option');
            option.value = file.name;
            option.textContent = displayName;
            factionSelect.appendChild(option);
        });
    }


    // --- UI Interaction & Rendering ---

    function clearContentPanes() {
        datacardsContainer.innerHTML = '<div class="alert alert-info">Select a faction to view its operative datasheets.</div>';
        if(ploysContainer) ploysContainer.innerHTML = '';
        if(equipmentContainer) equipmentContainer.innerHTML = '';
        if(racialContainer) racialContainer.innerHTML = '';
    }

    async function handleFactionSelection(event) {
        const selectedFile = event.target.value;
        if (!selectedFile || selectedFile === 'Choose a Kill Team...') {
            clearContentPanes();
            return;
        }

        console.log(`Loading data for: ${selectedFile}`);
        clearContentPanes();

        try {
            const db = await openDB();
            const transaction = db.transaction(FILE_STORE_NAME, 'readonly');
            const store = transaction.objectStore(FILE_STORE_NAME);
            const fileRequest = store.get(selectedFile);

            fileRequest.onsuccess = () => {
                const fileData = fileRequest.result;
                if (fileData) {
                    const parser = new DOMParser();
                    const xmlDoc = parser.parseFromString(fileData.content, "application/xml");

                    renderOperatives(parseOperatives(xmlDoc));
                    renderFactionInfo(parseFactionInfo(xmlDoc));
                    renderPloys(findPloys(xmlDoc));
                    renderEquipment(findEquipment(xmlDoc));
                }
            };
        } catch (error) {
            console.error(`Failed to retrieve ${selectedFile} from DB`, error);
            datacardsContainer.innerHTML = `<div class="alert alert-danger">Could not load data for ${selectedFile}.</div>`;
        }
    }

    function parseOperatives(xmlDoc) {
        const operatives = [];
        const operativeNodes = xmlDoc.querySelectorAll('selectionEntry[type="model"]');

        operativeNodes.forEach(node => {
            const profileNode = node.querySelector('profile[typeName="Operative"]');
            if (!profileNode) return;

            const operative = {
                id: node.getAttribute('id'),
                name: profileNode.getAttribute('name'),
                stats: {},
                weapons: [],
                abilities: [],
                uniqueActions: [],
                keywords: ''
            };

            profileNode.querySelectorAll('characteristic').forEach(char => {
                const statName = char.getAttribute('name');
                const statValue = char.textContent;
                operative.stats[statName.toUpperCase()] = statValue;
            });

            const keywordNodes = node.querySelectorAll('categoryLink');
            operative.keywords = Array.from(keywordNodes).map(k => k.getAttribute('name')).join(', ');

            node.querySelectorAll('profile[typeName="Abilities"]').forEach(p => {
                const charNode = p.querySelector('characteristic[name="Ability"]');
                if(charNode) {
                    let isBold = false;
                    const formattedText = charNode.textContent.replace(/\*\*/g, () => {
                        isBold = !isBold;
                        return isBold ? '<strong>' : '</strong>';
                    });
                    operative.abilities.push({
                        name: p.getAttribute('name'),
                        description: formattedText
                    });
                }
            });

            node.querySelectorAll('profile[typeName="Unique Actions"]').forEach(p => {
                const actionChar = p.querySelector('characteristic[name="Unique Action"]');
                if(actionChar){
                    const name = p.getAttribute('name').split('(')[0].trim();
                    const cost = (p.getAttribute('name').match(/\(([^)]+)\)/) || [])[1] || '1AP';
                    operative.uniqueActions.push({
                        name: name,
                        cost: cost,
                        description: actionChar.textContent.replace(/◆/g, '<span class="text-danger">&diams;</span>').replace(/▶/g, '<span class="text-success">&diams;</span>')
                    });
                }
            });

            // --- FIXED WEAPON PARSING LOGIC ---
            const foundWeaponEntries = new Set();

            const addWeaponsFromEntry = (entryNode) => {
                if (!entryNode || (entryNode.id && foundWeaponEntries.has(entryNode.id))) return;

                const weaponProfiles = entryNode.querySelectorAll('profile[typeName="Weapons"]');
                if (weaponProfiles.length > 0) {
                    if (entryNode.id) foundWeaponEntries.add(entryNode.id);

                    weaponProfiles.forEach(profile => {
                        const weapon = {
                            name: profile.getAttribute('name').replace(/⌖|⚔/g, '').trim(),
                            stats: {},
                            type: profile.getAttribute('name').includes('⌖') ? 'ranged' : 'melee'
                        };
                        profile.querySelectorAll('characteristic').forEach(char => {
                            weapon.stats[char.getAttribute('name')] = char.textContent;
                        });
                        operative.weapons.push(weapon);
                    });
                }
            };

            // Find all links and nested entries that could be weapons
            node.querySelectorAll('entryLink, selectionEntry[type="upgrade"]').forEach(linkOrEntry => {
                if (linkOrEntry.matches('entryLink')) {
                    const targetId = linkOrEntry.getAttribute('targetId');
                    if (targetId) {
                        const targetNode = xmlDoc.querySelector(`selectionEntry[id="${targetId}"]`);
                        addWeaponsFromEntry(targetNode);
                    }
                } else {
                    addWeaponsFromEntry(linkOrEntry);
                }
            });
            // --- END FIXED WEAPON PARSING LOGIC ---

            operatives.push(operative);
        });
        return operatives;
    }

    function renderOperatives(operatives) {
        if (!operatives || operatives.length === 0) {
            datacardsContainer.innerHTML = '<div class="alert alert-warning">No operatives found in this file.</div>';
            return;
        }

        let html = operatives.map(op => {
            const weaponGroups = op.weapons.reduce((acc, weapon) => {
                const baseName = weapon.name.split('(')[0].trim();
                if (!acc[baseName]) {
                    acc[baseName] = [];
                }
                acc[baseName].push(weapon);
                return acc;
            }, {});

            const weaponsHtml = Object.entries(weaponGroups).map(([baseName, weapons]) => {
                if (weapons.length === 1) {
                    const w = weapons[0];
                    const profileNameMatch = w.name.match(/\(([^)]+)\)/);
                    const displayName = profileNameMatch ? `- ${profileNameMatch[1]}` : w.name;
                    const isSubProfile = !!profileNameMatch;

                    if (isSubProfile) {
                         return `<tr class="weapon-group-header">
                                    <td><i class="bi bi-${w.type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td>
                                    <td colspan="5">${baseName}</td>
                                </tr>
                                <tr class="weapon-profile-row multi-profile">
                                    <td></td>
                                    <td class="weapon-name">${displayName}</td>
                                    <td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td>
                                    <td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td>
                                    <td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td>
                                    <td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td>
                                </tr>`;
                    } else {
                        return `<tr class="weapon-profile-row">
                            <td><i class="bi bi-${w.type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td>
                            <td class="weapon-name">${w.name}</td>
                            <td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td>
                            <td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td>
                            <td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td>
                            <td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td>
                        </tr>`;
                    }
                } else {
                    let groupHtml = `<tr class="weapon-group-header">
                        <td><i class="bi bi-${weapons[0].type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td>
                        <td colspan="5">${baseName} <span class="text-muted" style="font-size: 0.8em;">Select one of the profiles below to use:</span></td>
                    </tr>`;
                    
                    weapons.forEach(w => {
                        const profileName = w.name.match(/\(([^)]+)\)/) ? w.name.match(/\(([^)]+)\)/)[1] : w.name;
                        groupHtml += `<tr class="weapon-profile-row multi-profile">
                            <td></td>
                            <td class="weapon-name">- ${profileName}</td>
                            <td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td>
                            <td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td>
                            <td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td>
                            <td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td>
                        </tr>`;
                    });
                    return groupHtml;
                }
            }).join('');

            return `
        <div id="operative-${op.id}" class="card-container col-12 col-lg-10 mt-4 mb-3 mx-auto">
        <div class="card-header position-relative">
        <!-- Placeholder for operative image. e.g., <img src="img/rosters/${op.id}.png"> -->
        <div style="height: 200px; background: #6c757d; display:flex; align-items:center; justify-content:center; color:white; font-style:italic;">Operative Art</div>
        <div class="card-title">
        <span>${op.name}</span>
        </div>
        </div>

        <div class="card-stats d-flex flex-wrap">
        <div class="stat-item col-6 col-md-3"><span class="stat-label">APL</span><div class="stat-icon-value"><!-- Placeholder: apl.svg --><span class="stat-icon">&#9679;</span> ${op.stats.APL || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Move</span><div class="stat-icon-value"><!-- Placeholder: move.svg --><span class="stat-icon">&#9650;</span> ${op.stats.MOVE || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Save</span><div class="stat-icon-value"><!-- Placeholder: save.svg --><span class="stat-icon">&#9632;</span> ${op.stats.SAVE || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Wounds</span><div class="stat-icon-value"><!-- Placeholder: wounds.svg --><span class="stat-icon">&#10084;</span> ${op.stats.WOUNDS || '?'}</div></div>
        </div>

        ${op.weapons.length > 0 ? `
            <div class="weapons-table">
            <table>
            <thead><tr>
            <th><!-- Icon --></th>
            <th>Name</th>
            <th class="text-center">A</th>
            <th class="text-center">BS/WS</th>
            <th class="text-center">D</th>
            <th>SR</th>
            </tr></thead>
            <tbody>
            ${weaponsHtml}
            </tbody>
            </table>
            </div>` : ''}

            ${op.abilities.length > 0 ? `
                <div class="abilities-section">
                ${op.abilities.map(a => `<div class="ability-card"><h5>${a.name}</h5><p>${a.description}</p></div>`).join('')}
                </div>` : ''}

                ${op.uniqueActions.length > 0 ? `
                    <div class="unique-actions-section">
                    ${op.uniqueActions.map(a => `<div class="ability-card">
                        <div class="d-flex justify-content-between"><h5>${a.name}</h5><span>${a.cost}</span></div>
                        <div class="mt-2">${a.description}</div>
                        </div>`).join('')}
                        </div>` : ''}

                        <div class="card-footer mt-2">
                        <span class="footer-text">${op.keywords}</span>
                        </div>
                        </div>`;
        }).join('');
        datacardsContainer.innerHTML = `<div class="row">${html}</div>`;
    }

    function findPloys(xmlDoc) {
        const ploys = [];
        // Ploys can be defined as rules. We need a way to distinguish them.
        // A common pattern is that their description is in a profile of typeName="Ploys"
        // This is a heuristic and might need adjustment for other factions.
        const ruleNodes = xmlDoc.querySelectorAll('rule[name]');
        ruleNodes.forEach(node => {
            // Check if it looks like a ploy description
            if (node.querySelector('description')?.textContent.toLowerCase().includes('ploy')) {
                ploys.push({
                    name: node.getAttribute('name'),
                    cost: '1CP', // Assume 1CP as it's not in the data
                    type: 'Strategic', // Assume Strategic as we can't tell from data
                    description: node.querySelector('description').innerHTML
                });
            }
        });
        return ploys;
    }

    function renderPloys(ployList) {
        if (!ployList || ployList.length === 0) {
            ploysContainer.innerHTML = '<div class="alert alert-warning">No Ploys found for this faction.</div>';
            return;
        };
        ploysContainer.innerHTML = `<div class="row">${ployList.map(p => `
            <div class="col-12 col-md-6 mb-3">
            <div class="ploy-card">
            <div class="ploy-header">
            <span class="ploy-type-${p.type.toLowerCase()}">${p.name}</span>
            <span>${p.cost}</span>
            </div>
            <hr>
            <p>${p.description}</p>
            </div>
            </div>
            `).join('')}</div>`;
    }

    function findEquipment(xmlDoc) {
        const equipment = [];
        const group = xmlDoc.querySelector('selectionEntryGroup[name*="Equipment"]');
        if (!group) return [];

        group.querySelectorAll('selectionEntry[type="upgrade"]').forEach(equip => {
            const profile = equip.querySelector('profile[typeName="Equipment"]');
            if (profile) {
                equipment.push({
                    name: profile.getAttribute('name'),
                               description: profile.querySelector('characteristic').textContent
                });
            }
        });
        return equipment;
    }

    function renderEquipment(equipList) {
        if (!equipList || equipList.length === 0) {
            equipmentContainer.innerHTML = '<div class="alert alert-warning">No specific equipment found for this faction.</div>';
            return;
        }
        equipmentContainer.innerHTML = `<div class="row">${equipList.map(e => `
            <div class="col-12 col-md-6 mb-3">
            <div class="ploy-card">
            <h5>${e.name}</h5>
            <p>${e.description}</p>
            </div>
            </div>
            `).join('')}</div>`;
    }

    function parseFactionInfo(xmlDoc) {
        const info = [];
        // Add faction-wide rules from the <rules> section
        const factionRules = { name: "Faction Rules", abilities: [] };
        xmlDoc.querySelectorAll('catalogue > rules > rule').forEach(rule => {
             factionRules.abilities.push({
                name: rule.getAttribute('name'),
                description: rule.querySelector('description').innerHTML
            });
        });
        if (factionRules.abilities.length > 0) info.push(factionRules);

        // Add Chapter Tactics / similar selectable abilities
        const tacticGroup = xmlDoc.querySelector('selectionEntryGroup[name*="Tactic"], selectionEntryGroup[name*="Doctrine"]');
        if (tacticGroup) {
            const tacticInfo = { name: tacticGroup.getAttribute('name'), abilities: [] };
             tacticGroup.querySelectorAll('selectionEntry, entryLink').forEach(node => {
                const profileLink = node.querySelector('infoLink[type="profile"]');
                if (profileLink) {
                    const profile = xmlDoc.querySelector(`profile[id="${profileLink.getAttribute('targetId')}"]`);
                    if (profile) {
                        tacticInfo.abilities.push({
                            name: profile.getAttribute('name'),
                            description: profile.querySelector('characteristic').textContent
                        });
                    }
                }
            });
            if (tacticInfo.abilities.length > 0) info.push(tacticInfo);
        }
        return info;
    }

    function renderFactionInfo(infoList) {
        if (!infoList || infoList.length === 0) {
            racialContainer.innerHTML = '<div class="alert alert-info">No specific faction-wide rules found.</div>';
            return;
        }
        racialContainer.innerHTML = `<div class="row">${infoList.map(info => `
            <div class="col-12 col-lg-8 mx-auto mb-3">
            <div class="ability-card">
            <h3>${info.name}</h3>
            ${info.abilities.map(a => {
                let isBold = false;
                const formattedDescription = a.description.replace(/\*\*/g, () => {
                    isBold = !isBold;
                    return isBold ? '<strong>' : '</strong>';
                });
                return `<div class="mt-3">
                    <h5>${a.name}</h5>
                    <p>${formattedDescription}</p>
                </div>`;
            }).join('')}
            </div>
            </div>
            `).join('')}</div>`;
    }

    // --- Start the process ---
    synchronizeData().then(initializeApp);
});