# Future Plan: Phase 2 and Beyond

This document outlines the roadmap for future development of the SAO UI Demo. Phase 1 (current state) established the core visual style and basic interactions. Phase 2 aims to enhance usability, robustness, and feature set.

## Phase 2: Enhanced Interactivity & Robustness

### 1. Touch Event Support
*   **Current State**: The menu relies on `mousedown` and `mouseup` events, which works for desktop but fails on mobile devices.
*   **Goal**: Implement `touchstart`, `touchmove`, and `touchend` event listeners in `detect-drag.js`.
*   **Benefit**: Enables the experience on smartphones and tablets, which is more true to the "VR" style interface.

### 2. JavaScript Modernization
*   **Current State**: The code uses `var` and global functions/variables, which can lead to namespace pollution and conflicts.
*   **Goal**: Refactor the code to use ES6+ standards (const/let, arrow functions) and modularize the code (ES Modules or a bundler like Webpack).
*   **Benefit**: Improved maintainability, readability, and scalability.

### 3. Dynamic Menu Configuration
*   **Current State**: Menu items are hardcoded in `index.html`.
*   **Goal**: Generate menu items from a JavaScript configuration object or JSON file.
*   **Benefit**: Easier to add, remove, or modify menu options without touching the HTML structure.

## Phase 3: Feature Expansion

### 4. Sub-menus
*   **Goal**: Implement sub-menus that appear when a main menu item is clicked (e.g., clicking "Items" shows an inventory list).
*   **Benefit**: Completes the UI simulation by allowing navigation deeper into the system.

### 5. Sound Effects (SFX)
*   **Goal**: Add audio cues for opening the menu, hovering over items, clicking, and closing popups.
*   **Benefit**: Significantly increases immersion and matches the source material's aesthetic.

### 6. Themes & Customization
*   **Goal**: Allow users to change the color scheme (e.g., GGO style, ALO style).
*   **Benefit**: Personalization and visual variety.

## Phase 4: Framework Integration

### 7. Component Library
*   **Goal**: Port the project to a modern frontend framework like React, Vue, or Svelte.
*   **Benefit**: Encapsulate components (Menu, Modal, Button) for reuse in other applications or as a standalone UI library.
