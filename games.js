// =============================================================================
// Kill Team BattleKit - Local Games & Scoreboard Logic (games.js)
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const profileSelect = document.getElementById('profile-select');
    const newProfileNameInput = document.getElementById('new-profile-name');
    const createProfileBtn = document.getElementById('create-profile-btn');
    const gamesTableBody = document.querySelector('#gamesTable tbody');
    const createGameModalEl = document.getElementById('createGameModal');
    const createGameModal = new bootstrap.Modal(createGameModalEl);
    const startGameBtn = document.getElementById('startGameBtn');
    const playerFactionSelect = document.getElementById('create_match_faccion_player_1');
    const opponentFactionSelect = document.getElementById('create_match_faccion_player_2');
    const finishGameBtn = document.getElementById('finishGameBtn');
    const gipPane = document.getElementById('game-in-progress-pane');

    // Game In Progress (GIP) Elements
    const gipNavItem = document.getElementById('game-in-progress-nav-item');
    const gipTab = new bootstrap.Tab(document.getElementById('game-in-progress-tab'));
    const gamesTab = new bootstrap.Tab(document.getElementById('games-tab'));
    const gipScoreDisplay1 = document.getElementById('gip-digit-1');
    const gipScoreDisplay2 = document.getElementById('gip-digit-2');

    // --- Global State Variables ---
    let currentProfile = '';
    let currentGame = null;
    let factionsData = {}; // To store data from all_factions_data.json
    let tacopsData = {};   // To store data from tacops.json

    // --- Data Loading ---
    Promise.all([
        fetch('all_factions_data.json').then(res => res.json()).catch(err => { console.error("Could not load all_factions_data.json. Faction dropdowns will be empty.", err); return {}; }),
                fetch('tacops.json').then(res => res.json()).catch(err => { console.error("Could not load tacops.json. Tac Op dropdowns will be limited.", err); return {}; })
    ]).then(([factions, tacops]) => {
        factionsData = factions;
        tacopsData = tacops;

        // Populate faction selects in the "New Game" modal
        const factionNames = Object.keys(factionsData);
        if (factionNames.length > 0) {
            playerFactionSelect.innerHTML = '<option value="blank" selected>Select a faction</option>';
            opponentFactionSelect.innerHTML = '<option value="blank" selected>Select a faction</option>';
            factionNames.sort().forEach(id => {
                const name = id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                [playerFactionSelect, opponentFactionSelect].forEach(sel => {
                    const opt = document.createElement('option');
                    opt.value = id;
                    opt.textContent = name;
                    sel.appendChild(opt);
                });
            });
        }
    }).catch(error => console.error("Error loading initial game data:", error));


    // --- Profile Management ---

    /**
     * Loads profiles from localStorage, populates the dropdown, and sets the active profile.
     */
    function loadProfiles() {
        let profiles = JSON.parse(localStorage.getItem('kt_profiles')) || ['Default Profile'];
        if (!localStorage.getItem('kt_profiles')) {
            localStorage.setItem('kt_profiles', JSON.stringify(profiles));
        }
        profileSelect.innerHTML = '';
        profiles.forEach(profile => {
            const option = document.createElement('option');
            option.value = profile;
            option.textContent = profile;
            profileSelect.appendChild(option);
        });

        currentProfile = localStorage.getItem('kt_last_profile') || profiles[0];
        if (profileSelect.options.length > 0) profileSelect.value = currentProfile;

        renderGames();
        loadCurrentGameForProfile();
    }

    /**
     * Creates a new user profile and saves it to localStorage.
     */
    function createProfile() {
        const newProfile = newProfileNameInput.value.trim();
        if (newProfile) {
            let profiles = JSON.parse(localStorage.getItem('kt_profiles')) || [];
            if (!profiles.includes(newProfile)) {
                profiles.push(newProfile);
                localStorage.setItem('kt_profiles', JSON.stringify(profiles));
                newProfileNameInput.value = '';
                const option = document.createElement('option');
                option.value = newProfile;
                option.textContent = newProfile;
                profileSelect.appendChild(option);
                profileSelect.value = newProfile;
                switchProfile(newProfile);
            } else {
                alert('Profile name already exists.');
            }
        }
    }

    /**
     * Handles switching the active profile and updating the UI accordingly.
     * @param {string} newProfile - The name of the profile to switch to.
     */
    function switchProfile(newProfile) {
        currentProfile = newProfile;
        localStorage.setItem('kt_last_profile', newProfile);
        renderGames();
        loadCurrentGameForProfile();
    }

    // --- Game History Management ---

    /**
     * Renders the list of completed games for the current profile from localStorage.
     */
    function renderGames() {
        if (!currentProfile) return;
        gamesTableBody.innerHTML = '';
        const games = JSON.parse(localStorage.getItem(`kt_games_${currentProfile}`)) || [];
        if (games.length === 0) {
            gamesTableBody.innerHTML = '<tr><td colspan="5" class="text-center">No games recorded for this profile.</td></tr>';
            return;
        }
        games.sort((a, b) => b.timestamp - a.timestamp).forEach(game => {
            const result = game.playerScore > game.opponentScore ? 'won' : (game.playerScore < game.opponentScore ? 'lost' : 'draw');
            const resultBg = result === 'won' ? 'text-bg-success' : (result === 'lost' ? 'text-bg-danger' : 'text-bg-secondary');
            const row = document.createElement('tr');
            row.innerHTML = `
            <td class="text-center align-middle">${new Date(game.timestamp).toLocaleDateString()}</td>
            <td class="text-center align-middle"><b>${game.playerScore}</b> - ${game.opponentScore}</td>
            <td class="text-center d-none d-md-table-cell align-middle">${game.opponentName}</td>
            <td class="text-center align-middle"><span class="badge rounded-pill ${resultBg}">${result.charAt(0).toUpperCase() + result.slice(1)}</span></td>
            <td class="text-center align-middle"><button class="btn btn-sm btn-danger delete-game-btn" data-game-id="${game.id}"><i class="bi bi-trash"></i></button></td>
            `;
            gamesTableBody.appendChild(row);
        });
    }

    /**
     * Deletes a specific game from the history.
     * @param {string} gameId - The unique ID of the game to delete.
     */
    function deleteGame(gameId) {
        if (confirm('Are you sure you want to delete this game history?')) {
            let games = JSON.parse(localStorage.getItem(`kt_games_${currentProfile}`)) || [];
            games = games.filter(game => game.id !== gameId);
            localStorage.setItem(`kt_games_${currentProfile}`, JSON.stringify(games));
            renderGames();
        }
    }

    // --- Game In Progress (GIP) Management ---

    /**
     * Creates a new game object, saves it, and initializes the scoreboard view.
     */
    function startGame() {
        const playerFaction = playerFactionSelect.value;
        const opponentFaction = opponentFactionSelect.value;
        const opponentName = document.getElementById('opponent-name').value.trim() || 'Opponent';

        if (playerFaction === 'blank' || opponentFaction === 'blank') {
            alert('Please select factions for both players.');
            return;
        }

        currentGame = {
            id: `game_${new Date().getTime()}`,
                          timestamp: new Date().getTime(),
                          playerFaction: playerFaction,
                          opponentFaction: opponentFaction,
                          opponentName: opponentName,
                          playerName: currentProfile,
                          state: {
                              player1_cp: 0,
                          player2_cp: 0,
                          current_tp: 1,
                          scores: {}, // Store checkbox IDs and kill counts
                          tacops: { p1: ['', '', ''], p2: ['', '', ''] }
                          }
        };

        saveGIPState();
        createGameModal.hide();
        initializeGIPView();
    }

    /**
     * Checks localStorage for a game in progress for the current profile and loads it.
     */
    function loadCurrentGameForProfile() {
        const savedGame = localStorage.getItem(`kt_current_game_${currentProfile}`);
        if (savedGame) {
            currentGame = JSON.parse(savedGame);
            initializeGIPView();
        } else {
            currentGame = null;
            gipNavItem.style.display = 'none'; // Hide the tab if no game is in progress
        }
    }

    /**
     * Sets up the "Game in Progress" tab with data from the `currentGame` object.
     */
    function initializeGIPView() {
        if (!currentGame) return;

        gipNavItem.style.display = 'block';
        gipTab.show();

        // Update player info display
        document.getElementById('gip-player1-name').textContent = currentGame.playerName;
        document.getElementById('gip-player1-faction').textContent = currentGame.playerFaction.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        document.getElementById('gip-player2-name').textContent = currentGame.opponentName;
        document.getElementById('gip-player2-faction').textContent = currentGame.opponentFaction.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

        // Populate TacOp dropdowns based on faction archetypes
        populateTacOpDropdowns(1, currentGame.playerFaction, currentGame.state.tacops.p1);
        populateTacOpDropdowns(2, currentGame.opponentFaction, currentGame.state.tacops.p2);

        // Restore game state (CP, TP, scores)
        const state = currentGame.state;
        document.getElementById('gip-player1-cp').value = state.player1_cp || 0;
        document.getElementById('gip-player2-cp').value = state.player2_cp || 0;
        document.querySelector(`.btntp[data-tp="${state.current_tp || 1}"]`).checked = true;

        // Reset and restore scoring inputs
        document.querySelectorAll('.gip-score-check, .gip-score-input').forEach(el => {
            if (el.type === 'checkbox') el.checked = false;
            else el.value = 0;

            if (state.scores && state.scores[el.id]) {
                if (el.type === 'checkbox') {
                    el.checked = true;
                } else {
                    el.value = state.scores[el.id];
                }
            }
        });

        recalculateScores(); // Calculate and display initial scores
    }

    /**
     * Fills the Tac Op selection dropdowns based on the faction's available archetypes.
     * @param {number} playerNum - The player number (1 or 2).
     * @param {string} factionId - The faction identifier key (e.g., 'intercessors').
     * @param {Array<string>} selections - The currently selected Tac Ops for this player.
     */
    function populateTacOpDropdowns(playerNum, factionId, selections) {
        const factionTacopsInfo = tacopsData[factionId];
        const archetypes = factionTacopsInfo ? factionTacopsInfo.archetypes : [];

        for (let i = 1; i <= 3; i++) {
            const selectEl = document.getElementById(`gip-player${playerNum}-tacop${i}`);
            selectEl.innerHTML = `<option value="">Select Tac Op ${i}</option>`; // Reset dropdown

            if (tacopsData.generic && archetypes.length > 0) {
                archetypes.forEach(archKey => {
                    const archName = archKey.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                    const optgroup = document.createElement('optgroup');
                    optgroup.label = archName;

                    const opsForArch = tacopsData.generic[archKey] || [];
                    opsForArch.forEach(opName => {
                        const option = document.createElement('option');
                        option.value = opName;
                        option.textContent = opName;
                        if (selections && selections[i-1] === opName) {
                            option.selected = true;
                        }
                        optgroup.appendChild(option);
                    });
                    selectEl.appendChild(optgroup);
                });
            }
        }
    }

    /**
     * Gathers all current data from the GIP view and saves it to localStorage.
     */
    function saveGIPState() {
        if (!currentGame) return;

        const state = currentGame.state;
        state.player1_cp = parseInt(document.getElementById('gip-player1-cp').value) || 0;
        state.player2_cp = parseInt(document.getElementById('gip-player2-cp').value) || 0;
        state.current_tp = document.querySelector('.btntp:checked').dataset.tp;
        state.tacops.p1 = [
            document.getElementById('gip-player1-tacop1').value,
                          document.getElementById('gip-player1-tacop2').value,
                          document.getElementById('gip-player1-tacop3').value
        ];
        state.tacops.p2 = [
            document.getElementById('gip-player2-tacop1').value,
                          document.getElementById('gip-player2-tacop2').value,
                          document.getElementById('gip-player2-tacop3').value
        ];

        // Save all scoring inputs
        state.scores = {};
        document.querySelectorAll('.gip-score-check, .gip-score-input').forEach(el => {
            if (el.type === 'checkbox' && el.checked) {
                state.scores[el.id] = true;
            } else if (el.type === 'number' && parseInt(el.value) > 0) {
                state.scores[el.id] = el.value;
            }
        });

        localStorage.setItem(`kt_current_game_${currentProfile}`, JSON.stringify(currentGame));
    }

    /**
     * Calculates total VP for each player based on checked boxes and input values,
     * updates the UI, and saves the state.
     */
    function recalculateScores() {
        let p1_vp = 0;
        let p2_vp = 0;

        document.querySelectorAll('.gip-score-check:checked').forEach(chk => {
            const points = parseInt(chk.dataset.points) || 0;
            if (chk.dataset.player === '1') p1_vp += points;
            else p2_vp += points;
        });

            document.querySelectorAll('.gip-score-input').forEach(input => {
                const points = parseInt(input.value) || 0; // Assuming 1 kill = 1 point
                if (input.dataset.player === '1') p1_vp += points;
                else p2_vp += points;
            });

                document.getElementById('gip-player1-vp').value = p1_vp;
                document.getElementById('gip-player2-vp').value = p2_vp;
                gipScoreDisplay1.textContent = p1_vp;
                gipScoreDisplay2.textContent = p2_vp;

                saveGIPState();
    }

    /**
     * Finalizes the current game, saves it to history, and cleans up the GIP state.
     */
    function finishGame() {
        if (!currentGame) return;

        recalculateScores(); // Do a final calculation to ensure score is current

        const finalGame = {
            id: currentGame.id,
            timestamp: currentGame.timestamp,
            playerFaction: currentGame.playerFaction,
            opponentFaction: currentGame.opponentFaction,
            opponentName: currentGame.opponentName,
            playerScore: parseInt(document.getElementById('gip-player1-vp').value),
                          opponentScore: parseInt(document.getElementById('gip-player2-vp').value),
        };

        let games = JSON.parse(localStorage.getItem(`kt_games_${currentProfile}`)) || [];
        games.push(finalGame);
        localStorage.setItem(`kt_games_${currentProfile}`, JSON.stringify(games));

        // Clean up GIP
        localStorage.removeItem(`kt_current_game_${currentProfile}`);
        currentGame = null;
        gipNavItem.style.display = 'none';
        gamesTab.show();
        renderGames();

        alert(`Game finished and saved! Final score: ${finalGame.playerScore} - ${finalGame.opponentScore}`);
    }

    // --- Event Listeners ---
    profileSelect?.addEventListener('change', () => switchProfile(profileSelect.value));
    createProfileBtn?.addEventListener('click', createProfile);
    newProfileNameInput?.addEventListener('keypress', e => { if(e.key === 'Enter') createProfile(); });
    startGameBtn?.addEventListener('click', startGame);
    finishGameBtn?.addEventListener('click', finishGame);

    gamesTableBody?.addEventListener('click', e => {
        const deleteBtn = e.target.closest('.delete-game-btn');
        if (deleteBtn) {
            deleteGame(deleteBtn.dataset.gameId);
        }
    });

    // --- IMPORTANT HTML CHANGE NOTE ---
    // For this to work perfectly, add the class `gip-score-input` to your "Kills" inputs in index.html, like this:
    // <input type="number" class="form-control form-control-sm gip-score-input" ... >
    // And remove the `onchange="..."` attribute, as this script now handles it.

    gipPane?.addEventListener('change', (e) => {
        const target = e.target;
        if (target.matches('.gip-score-check, .gip-score-input, #gip-player1-vp, #gip-player2-vp')) {
            recalculateScores();
        } else if (target.matches('.gip-tacop-select, .btntp, #gip-player1-cp, #gip-player2-cp')) {
            saveGIPState();
        }
    });

    gipPane?.addEventListener('click', (e) => {
        if (e.target.matches('.gip-cp-btn')) {
            const player = e.target.dataset.player;
            const amount = parseInt(e.target.dataset.amount);
            const cpEl = document.getElementById(`gip-player${player}-cp`);
            let currentVal = parseInt(cpEl.value) || 0;
            cpEl.value = Math.max(0, currentVal + amount);
            saveGIPState();
        }
    });

    // --- Initialisation ---
    loadProfiles();
});
