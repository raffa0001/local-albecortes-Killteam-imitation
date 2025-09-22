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

    let allFiles = []; // To store all files from IndexedDB for filtering
    let allPloys = []; // To store data from ploys.json
    let localFactionsData = {}; // To store data from all_factions_data.json

    // --- Faction Name Mapping ---
    const specialNameMappings = {
        'Hand of the Archon': 'kabalite',
        'Veteran Guardsmen': 'veteran-guardsmen', // Explicit mapping
        'Elucidian Starstriders': 'elucidian-starstrider',
        'Gellerpox Infected': 'gellerpox',
        'Hearthkyn Salvagers': 'hearthkyn-salvager',
        'Imperial Navy Breachers': 'imperial-navy-breachers',
        'Phobos Strike Team': 'phobos',
        'Inquisitorial Agents': 'inquisitorial-agent',
        'Corsair Voidscarred': 'corsair-voidscarred',
        'Hierotek Circle': 'hierotek',
        'Canoptek Circle': 'canoptek',
        'Hernkyn Yaegirs': 'yaegirs',
        'Warpcoven': 'warpcoven',
        'Hunter Clade': 'hunter-clade',
        'Farstalker Kinband': 'farstalker-kinband',
        'Nemesis Claw': 'nemesis-claw',
        'Wrecka Krew': 'wrecka-krew',
        'Scout Squad': 'scouts',
        'Strike Force Justian': 'intercessors', // Assuming they are a type of intercessor
        'Angels of Death': 'intercessors',
        'Plague Marines': 'plague-marines',
        'Tempestus Aquilons': 'tempestus-aquilons',
        'Void-dancer Troupe': 'void-dancer-troupe',
        'Blades of Khaine': 'blades-of-khaine',
        'Brood Brothers': 'brood-brothers',
        'Chaos Cult': 'chaos-cult',
        'Fellgor Ravagers': 'fellgor-ravagers',
        'Goremonger': 'goremongers',
        'Legionaries': 'legionary',
        'Mandrakes': 'mandrakes',
        'Novitiates': 'novitiates',
        'Pathfinders': 'pathfinders',
        'Ratling': 'ratling',
        'Raveners': 'raveners',
        'Sanctifier': 'sanctifiers',
        'Vespid Stingwings': 'vespid-stingwings',
        'Wyrmblade': 'wyrmblade',
        'Kommandos': 'kommandos',
        'Blooded': 'blooded',
        'Exaction Squad': 'exaction-squad',
        'Kasrkin': 'kasrkin',
        'Deathwatch': 'deathwatch',
        'Thousand Sons': 'warpcoven', // Often fall under Warpcoven
        'Tomb World': 'hierotek' // Or other Necron variants
    };

    function mapCatNameToFactionKey(catName) {
        let cleanName = catName.replace(/\d{4}\s-\s/, '').replace('.cat', '').trim();

        if (specialNameMappings[cleanName]) {
            return specialNameMappings[cleanName];
        }

        let key = cleanName.toLowerCase().replace(/\s+/g, '-');
        if (localFactionsData[key] || allPloys.some(p => p.faction === key)) {
            return key;
        }
        
        // Fallback for partial matches (e.g., 'Canoptek Circle' -> 'canoptek')
        const keys = Object.keys(localFactionsData);
        for(const k of keys) {
            if (key.includes(k)) return k;
        }

        return key; // Return the transformed key as a last resort
    }

    // --- Data Loading and Initialization ---
    async function initializeApp() {
        console.log('Initializing application...');

        // Setup dark mode
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) body.classList.add('dark-mode');
        toggleDarkModeButton.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
        });

        try {
            // First, try to load local JSON files
            const [ploysResponse, factionsResponse] = await Promise.all([
                fetch('ploys.json').catch(e => console.warn('Could not fetch ploys.json', e)),
                fetch('all_factions_data.json').catch(e => console.warn('Could not fetch all_factions_data.json', e))
            ]);

            if (ploysResponse && ploysResponse.ok) {
                allPloys = await ploysResponse.json();
                console.log(`Successfully loaded ${allPloys.length} ploys from local file.`);
            }
            if (factionsResponse && factionsResponse.ok) {
                localFactionsData = await factionsResponse.json();
                console.log(`Successfully loaded local data for ${Object.keys(localFactionsData).length} factions.`);
            }

            // Then, proceed with the original GitHub sync and IndexedDB logic
            await synchronizeData();

            // Finally, populate UI from IndexedDB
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
                allFiles = files;
                populateYearFilter(allFiles);
                populateFactionFilter(allFiles);
                console.log('Faction dropdown populated from IndexedDB.');
            };
        } catch (error) {
            console.error('Failed to initialize the application.', error);
            factionSelect.innerHTML = '<option>Error loading data.</option>';
        }

        yearSelect.addEventListener('change', () => populateFactionFilter(allFiles));
        factionSelect.addEventListener('change', handleFactionSelection);
    }

    // --- UI Interaction & Rendering ---
    async function handleFactionSelection(event) {
        const selectedFile = event.target.value;
        if (!selectedFile || selectedFile === 'Choose a Kill Team...') {
            clearContentPanes();
            return;
        }

        console.log(`Loading data for: ${selectedFile}`);
        clearContentPanes();

        // --- NEW LOGIC: Map name and get data from local JSONs ---
        const factionKey = mapCatNameToFactionKey(selectedFile);
        console.log(`Mapped "${selectedFile}" to faction key: "${factionKey}"`);

        const ploysForFaction = allPloys.filter(p => p.faction === factionKey);
        const racialTraits = localFactionsData[factionKey]?.racial || [];

        renderPloys(ploysForFaction);
        renderFactionInfo(racialTraits);

        // --- Original logic to parse .cat file for operatives/equipment ---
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
                    renderEquipment(findEquipment(xmlDoc));
                    // Note: We are now using local JSON for Faction Info and Ploys, so we don't call their parsers here.
                }
            };
        } catch (error) {
            console.error(`Failed to retrieve ${selectedFile} from DB`, error);
            datacardsContainer.innerHTML = `<div class="alert alert-danger">Could not load operative data for ${selectedFile}.</div>`;
        }
    }

    function renderPloys(ployList) {
        if (!ployList || ployList.length === 0) {
            ploysContainer.innerHTML = '<div class="alert alert-warning">No Ploys found for this faction in local data.</div>';
            return;
        }
        ployList.sort((a, b) => {
            const typeA = a.type || '';
            const typeB = b.type || '';
            if (typeA < typeB) return -1;
            if (typeA > typeB) return 1;
            return (a.name || '').localeCompare(b.name || '');
        });

        ploysContainer.innerHTML = `<div class="row">${ployList.map(p => `
            <div class="col-12 col-md-6 mb-3">
                <div class="ploy-card">
                    <div class="ploy-header">
                        <span class="ploy-type-${p.type ? p.type.toLowerCase() : ''}">${p.name}</span>
                        <span>${p.cps || ''}</span>
                    </div>
                    <hr>
                    <p>${p.description}</p>
                </div>
            </div>`).join('')}</div>`;
    }

    function renderFactionInfo(racialTraits) {
        if (!racialTraits || racialTraits.length === 0) {
            racialContainer.innerHTML = '<div class="alert alert-info">No Faction Rules found for this faction in local data.</div>';
            return;
        }
        racialContainer.innerHTML = `<div class="row">${racialTraits.map(info => `
            <div class="col-12 col-lg-10 mx-auto mb-3">
                <div class="ability-card">
                    <h3>${info.name}</h3>
                    <div>${info.description}</div>
                </div>
            </div>`).join('')}</div>`;
    }

    // --- All other functions from the original script remain here ---
    // (synchronizeData, openDB, performDBTransaction, getDBFileCount, 
    //  populateYearFilter, populateFactionFilter, clearContentPanes, 
    //  parseOperatives, renderOperatives, findEquipment, renderEquipment, etc.)

    function clearContentPanes() {
        datacardsContainer.innerHTML = '<div class="alert alert-info">Select a faction to view its operative datasheets.</div>';
        if(ploysContainer) ploysContainer.innerHTML = '';
        if(equipmentContainer) equipmentContainer.innerHTML = '';
        if(racialContainer) racialContainer.innerHTML = '';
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
                         return `<tr class="weapon-group-header"><td><i class="bi bi-${w.type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td><td colspan="5">${baseName}</td></tr><tr class="weapon-profile-row multi-profile"><td></td><td class="weapon-name">${displayName}</td><td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td><td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td><td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td><td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td></tr>`;
                    } else {
                        return `<tr class="weapon-profile-row"><td><i class="bi bi-${w.type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td><td class="weapon-name">${w.name}</td><td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td><td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td><td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td><td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td></tr>`;
                    }
                } else {
                    let groupHtml = `<tr class="weapon-group-header"><td><i class="bi bi-${weapons[0].type === 'ranged' ? 'crosshair' : 'hammer'} weapon-icon"></i></td><td colspan="5">${baseName} <span class="text-muted" style="font-size: 0.8em;">Select one of the profiles below to use:</span></td></tr>`;
                    
                    weapons.forEach(w => {
                        const profileName = w.name.match(/\(([^)]+)\)/) ? w.name.match(/\(([^)]+)\)/)[1] : w.name;
                        groupHtml += `<tr class="weapon-profile-row multi-profile"><td></td><td class="weapon-name">- ${profileName}</td><td class="text-center">${w.stats.ATK || w.stats.A || '-'}</td><td class="text-center">${w.stats.HIT || w.stats['WS/BS'] || '-'}</td><td class="text-center">${w.stats.DMG || w.stats.D || '-'}</td><td>${w.stats.WR || w.stats.SR || w.stats['!'] || '-'}</td></tr>`;
                    });
                    return groupHtml;
                }
            }).join('');

            return `
        <div id="operative-${op.id}" class="card-container col-12 col-lg-10 mt-4 mb-3 mx-auto">
        <div class="card-header position-relative"><div style="height: 200px; background: #6c757d; display:flex; align-items:center; justify-content:center; color:white; font-style:italic;">Operative Art</div><div class="card-title"><span>${op.name}</span></div></div>
        <div class="card-stats d-flex flex-wrap">
        <div class="stat-item col-6 col-md-3"><span class="stat-label">APL</span><div class="stat-icon-value"><span class="stat-icon">&#9679;</span> ${op.stats.APL || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Move</span><div class="stat-icon-value"><span class="stat-icon">&#9650;</span> ${op.stats.MOVE || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Save</span><div class="stat-icon-value"><span class="stat-icon">&#9632;</span> ${op.stats.SAVE || '?'}</div></div>
        <div class="stat-item col-6 col-md-3"><span class="stat-label">Wounds</span><div class="stat-icon-value"><span class="stat-icon">&#10084;</span> ${op.stats.WOUNDS || '?'}</div></div>
        </div>
        ${op.weapons.length > 0 ? `<div class="weapons-table"><table><thead><tr><th></th><th>Name</th><th class="text-center">A</th><th class="text-center">BS/WS</th><th class="text-center">D</th><th>SR</th></tr></thead><tbody>${weaponsHtml}</tbody></table></div>` : ''}
        ${op.abilities.length > 0 ? `<div class="abilities-section">${op.abilities.map(a => `<div class="ability-card"><h5>${a.name}</h5><p>${a.description}</p></div>`).join('')}</div>` : ''}
        ${op.uniqueActions.length > 0 ? `<div class="unique-actions-section">${op.uniqueActions.map(a => `<div class="ability-card"><div class="d-flex justify-content-between"><h5>${a.name}</h5><span>${a.cost}</span></div><div class="mt-2">${a.description}</div></div>`).join('')}</div>` : ''}
        <div class="card-footer mt-2"><span class="footer-text">${op.keywords}</span></div></div>`;
        }).join('');
        datacardsContainer.innerHTML = `<div class="row">${html}</div>`;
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
            <div class="col-12 col-md-6 mb-3"><div class="ploy-card"><h5>${e.name}</h5><p>${e.description}</p></div></div>`).join('')}</div>`;
    }

    async function openDB() {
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
                transaction.onerror = () => resolve(0);
            });
        } catch (error) {
            console.error("Could not count DB files, assuming 0.", error);
            return 0;
        }
    }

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

            if (remoteCommitSHA === localCommitSHA && localFileCount > 0) {
                console.log('Data is up-to-date. No synchronization needed.');
                return;
            }

            console.log('New version detected or local data missing. Starting update...');

            const treeApiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/git/trees/master?recursive=1`;
            const treeResponse = await fetch(treeApiUrl);
            if (!treeResponse.ok) throw new Error(`GitHub API not reachable (tree). Status: ${treeResponse.status}`);
            const treeData = await treeResponse.json();

            const catFiles = treeData.tree.filter(file => file.path.endsWith('.cat') && !file.path.startsWith('.github'));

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
                console.log(`Clearing old data and storing ${filesToStore.length} new files...`);
                const clearRequest = store.clear();
                clearRequest.onsuccess = () => {
                    filesToStore.forEach((fileData, index) => {
                        const putRequest = store.put(fileData);
                        if (index === filesToStore.length - 1) {
                            putRequest.onsuccess = () => resolve(); 
                        }
                    });
                };
            });

            localStorage.setItem(LOCAL_STORAGE_COMMIT_KEY, remoteCommitSHA);
            console.log('Synchronization complete.');

        } catch (error) {
            console.warn(`Could not synchronize with GitHub: ${error.message}. Proceeding with local data.`);
        }
    }

    // --- Start the process ---
    initializeApp();
});
