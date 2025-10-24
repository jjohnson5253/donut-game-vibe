# Catch the Donut

## Overview
A fun 3D browser game built with three.js where players catch falling donuts with a basket. The game features:
- Mouse and touch controls for basket movement
- Colorful 3D donuts with frosting and sprinkles
- 30-second timer
- Score tracking
- Game over screen showing final score
- Refresh to restart functionality

## Project Structure
```
.
├── index.html          # Main HTML file with game UI
├── style.css           # Styling for UI elements
├── game.js            # Three.js game logic and mechanics
├── .gitignore         # Git ignore file for Python
└── replit.md          # This file
```

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript
- **3D Graphics**: Three.js (via CDN)
- **Server**: Python HTTP server (for local development)

## Game Mechanics
1. **Controls**: Move the basket left/right by moving your mouse or finger
2. **Objective**: Catch falling donuts before they hit the ground
3. **Scoring**: Each caught donut increments the score by 1
4. **Timer**: Game runs for 30 seconds
5. **Game Over**: Shows final score and prompts to refresh to play again

## Development
- Server runs on port 5000
- Uses Python's built-in HTTP server for static file serving
- Three.js loaded from jsDelivr CDN

## Recent Changes
- 2025-10-24: Initial project creation with full game implementation
- Configured deployment for autoscale (stateless website)
- Set up Python HTTP server workflow

## Deployment
- Deployment target: autoscale (suitable for stateless websites)
- No build step required (static files)
- Serves on port 5000
