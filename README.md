# Kill Team BattleKit

A web-based application designed to assist players in managing their games of Kill Team. This tool provides a comprehensive interface to view faction rules, operative datasheets, and track game progress with an interactive scoreboard.

## Features

*   **Faction Viewer:** Browse and view detailed information for various Kill Team factions, including their operatives, ploys, and equipment.
*   **Dynamic Datacards:** Automatically generates detailed operative datacards, complete with stats, weapons, abilities, and unique actions.
*   **Game Tracker:** An interactive scoreboard to track game progress for two players, including Command Points, Victory Points, and the current turning point.
*   **Profile Management:** Create and switch between multiple user profiles to save and manage your game data.
*   **Import/Export:** Easily import and export your profiles as JSON files, allowing you to back up your data or share it with others.
*   **Dark Mode:** A comfortable viewing experience in low-light environments.
*   **Local First:** All data is stored locally in your browser using IndexedDB, allowing for offline use after the initial data sync.

## Getting Started

To run this application locally, you will need a modern web browser and a local web server.

### Prerequisites

*   A modern web browser (e.g., Chrome, Firefox, Edge).
*   A local web server. If you have Python or Node.js installed, you can use the built-in servers.

### Installation & Running

1.  **Download the code:**
    *   You can download the project files as a ZIP archive and extract them on your local machine.
    *   Alternatively, if you have Git installed, you can clone the repository.

2.  **Start a local web server:**
    Open a terminal or command prompt in the root directory of the project and use one of the following methods:

    *   **Using Python:**
        ```bash
        python -m http.server 8000
        ```
        Then open `http://localhost:8000` in your browser.

    *   **Using Node.js:**
        If you have Node.js, you can use the `http-server` package.
        ```bash
        # Install the server (only needs to be done once)
        npm install -g http-server

        # Run the server
        http-server
        ```
        Then open the address shown in the terminal (usually `http://127.0.0.1:8080`).

    *   **Using VS Code Live Server:**
        If you are using Visual Studio Code, you can install the "Live Server" extension for a one-click solution with live reloading.

## Usage

*   **Select a Faction:** Use the dropdown menu in the "Faction Rules" tab to select a Kill Team. The application will display the faction's specific rules, operatives, ploys, and equipment.
*   **Manage Games:** Navigate to the "Games" tab to create a new user profile or switch between existing ones. From here, you can also start a new game.
*   **Track Game Progress:** When a game is started, the "Game in Progress" tab will become available. Use this tab to track scores, Command Points, and the current turning point for both players.
*   **Import/Export Profiles:** In the "Games" tab, you can use the "Import Profile" and "Export Profile" buttons to save your game data to a file or load it from a file.
