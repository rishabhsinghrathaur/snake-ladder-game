# 🐍 Snake & Ladder - Modern Edition

A beautiful, responsive implementation of the classic Snake and Ladder board game with modern UI and smooth animations.

## Features

- 🎨 Modern glassmorphism UI with gradient backgrounds
- 📱 Fully responsive design (works on mobile, tablet, and desktop)
- ✨ Smooth dice roll and player movement animations
- 🐍 Classic snake and ladder positions (can be customized)
- 👥 2-player support (easy to extend to more players)
- 📜 Real-time game log
- 🏆 Win detection with celebration modal

## How to Play

1. Open `index.html` in any modern web browser
2. The first player (Player 1) starts - click "Roll Dice"
3. Watch your player piece move on the board
4. Land on a snake 🐍 head to slide down
5. Land on a ladder bottom 🪜 to climb up
6. First player to reach position 100 wins!

## Running the Game

No build tools needed! Just open `index.html` directly in your browser, or serve it locally:

```bash
# Using Python
python -m http.server 8000

# Or Node.js
npx serve .
```

Then navigate to `http://localhost:8000`

## Project Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Modern CSS with glassmorphism
├── game.js         # Game logic (SnakeLadderGame class)
├── CLAUDE.md       # Developer guide for Claude Code
└── README.md       # This file
```

## Customization

**Edit snakes/ladders:** Open `game.js` and modify the `snakes` or `ladders` objects:

```javascript
this.snakes = {
    99: 54,  // From position 100 to position 55
    // Add more...
};

this.ladders = {
    2: 23,   // From position 3 to position 24
    // Add more...
};
```

**Change player count:** Modify `setupPlayers()` in `game.js` to add more players with unique color classes (p3, p4, etc.) and corresponding CSS.

**Theme customization:** Edit CSS custom properties in `styles.css` (lines 3-14) to change colors, gradients, and effects.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Requires support for:
- CSS Grid
- CSS Custom Properties
- ES6 Classes
- CSS animations/transitions
