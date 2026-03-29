// Modern Snake & Ladder Game
class SnakeLadderGame {
    constructor() {
        this.boardSize = 10;
        this.cells = 100;
        this.players = [];
        this.currentPlayerIndex = 0;
        this.gameStarted = false;
        this.gameOver = false;

        // Classic snake and ladder positions
        this.snakes = {
            99: 54,  // Head at 100 (99 index), tail at 55 (54 index)
            70: 55,
            52: 29,
            25: 2,
            16: 8
        };

        this.ladders = {
            2: 23,
            6: 45,
            10: 59,
            17: 77,
            24: 86,
            32: 68,
            36: 88,
            52: 88,  // Can overlap with snake, but we'll handle
            57: 96,
            60: 79,
            77: 97
        };

        this.dom = {
            board: document.getElementById('board'),
            playersList: document.getElementById('playersList'),
            dice: document.getElementById('dice'),
            diceFace: document.getElementById('diceFace'),
            rollBtn: document.getElementById('rollBtn'),
            diceResult: document.getElementById('diceResult'),
            logEntries: document.getElementById('logEntries'),
            newGameBtn: document.getElementById('newGameBtn'),
            winnerModal: document.getElementById('winnerModal'),
            winnerText: document.getElementById('winnerText'),
            playAgainBtn: document.getElementById('playAgainBtn')
        };

        this.init();
        this.bindEvents();
    }

    init() {
        this.createBoard();
        this.setupPlayers();
        this.updateUI();
    }

    createBoard() {
        this.dom.board.innerHTML = '';
        this.cellPositions = new Map();

        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                let cellNumber;
                // Boustrophedon numbering (zigzag pattern)
                if (row % 2 === 0) {
                    cellNumber = this.cells - (row * this.boardSize + col);
                } else {
                    cellNumber = this.cells - (row * this.boardSize + (this.boardSize - 1 - col));
                }

                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.position = cellNumber;
                this.cellPositions.set(cellNumber, cell);

                const cellNumberSpan = document.createElement('span');
                cellNumberSpan.className = 'cell-number';
                cellNumberSpan.textContent = cellNumber;
                cell.appendChild(cellNumberSpan);

                // Add snakes and ladders indicators
                if (this.snakes[cellNumber]) {
                    cell.classList.add('snake-start');
                    const snakeIcon = document.createElement('span');
                    snakeIcon.className = 'snake-icon';
                    snakeIcon.textContent = '🐍';
                    cell.appendChild(snakeIcon);
                }

                if (this.ladders[cellNumber]) {
                    cell.classList.add('ladder-start');
                    const ladderIcon = document.createElement('span');
                    ladderIcon.className = 'ladder-icon';
                    ladderIcon.textContent = '🪜';
                    cell.appendChild(ladderIcon);
                }

                this.dom.board.appendChild(cell);
            }
        }
    }

    setupPlayers() {
        this.players = [
            { id: 1, name: 'Player 1', color: 'p1', position: 1 },
            { id: 2, name: 'Player 2', color: 'p2', position: 1 }
        ];
        this.currentPlayerIndex = 0;
        this.gameStarted = true;
        this.gameOver = false;
    }

    bindEvents() {
        this.dom.rollBtn.addEventListener('click', () => this.rollDice());
        this.dom.newGameBtn.addEventListener('click', () => this.resetGame());
        this.dom.playAgainBtn.addEventListener('click', () => this.resetGame());
    }

    rollDice() {
        if (this.gameOver) return;

        const roll = Math.floor(Math.random() * 6) + 1;
        const currentPlayer = this.players[this.currentPlayerIndex];

        // Animate dice
        this.dom.dice.classList.add('rolling');
        this.dom.diceFace.textContent = '?';

        setTimeout(() => {
            this.dom.dice.classList.remove('rolling');
            this.dom.diceFace.textContent = roll;
            this.dom.diceResult.textContent = `Rolled: ${roll}`;

            this.movePlayer(currentPlayer, roll);
        }, 500);
    }

    movePlayer(player, diceValue) {
        const oldPosition = player.position;
        let newPosition = oldPosition + diceValue;

        // Check if overshoots
        if (newPosition > this.cells) {
            newPosition = oldPosition;
            this.addLog(`${player.name} rolled ${diceValue} but needs exact roll to win!`, '');
        } else {
            this.addLog(`${player.name} moves from ${oldPosition} to ${newPosition}`);
        }

        // Animate movement
        this.animateMove(player, oldPosition, newPosition, () => {
            player.position = newPosition;

            // Check for snake or ladder
            if (this.snakes[newPosition]) {
                const tail = this.snakes[newPosition];
                this.addLog(`🐍 ${player.name} bitten by snake! Sliding from ${newPosition} to ${tail}`, 'snake');
                setTimeout(() => this.movePlayer(player, tail - newPosition), 800);
                return;
            }

            if (this.ladders[newPosition]) {
                const top = this.ladders[newPosition];
                this.addLog(`🪜 ${player.name} climbed ladder! From ${newPosition} to ${top}`);
                setTimeout(() => this.movePlayer(player, top - newPosition), 800);
                return;
            }

            // Check for win
            if (newPosition === this.cells) {
                this.gameOver = true;
                this.dom.rollBtn.disabled = true;
                this.showWinner(player);
                return;
            }

            // Next player's turn
            this.nextTurn();
        });
    }

    animateMove(player, from, to, callback) {
        const fromCell = this.cellPositions.get(from);
        const toCell = this.cellPositions.get(to);

        // Remove old player element
        const oldPlayerEl = fromCell.querySelector('.player');
        if (oldPlayerEl) oldPlayerEl.remove();

        // Add new player element
        const playerEl = document.createElement('div');
        playerEl.className = `player ${player.color}`;
        playerEl.textContent = player.name.charAt(8); // "Player X" -> "X"
        toCell.appendChild(playerEl);

        // Add current indicator
        this.updateCurrentPlayer();

        callback();
    }

    updateCurrentPlayer() {
        // Remove all current indicators
        document.querySelectorAll('.player-card').forEach(card => {
            card.classList.remove('active');
        });
        document.querySelectorAll('.player.current').forEach(p => {
            p.classList.remove('current');
        });

        // Add to current player
        const currentPlayer = this.players[this.currentPlayerIndex];
        const currentCard = document.querySelector(`.player-card[data-player="${currentPlayer.id}"]`);
        if (currentCard) currentCard.classList.add('active');

        const currentPlayerEl = this.cellPositions.get(currentPlayer.position)?.querySelector('.player');
        if (currentPlayerEl) currentPlayerEl.classList.add('current');
    }

    nextTurn() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
        this.updateUI();
    }

    updateUI() {
        // Update player list
        this.dom.playersList.innerHTML = '';
        this.players.forEach(player => {
            const card = document.createElement('div');
            card.className = 'player-card';
            card.dataset.player = player.id;
            card.innerHTML = `
                <div class="player-indicator">
                    <div class="player-color" style="background: var(--${player.color}-gradient)"></div>
                    <div class="player-info-text">
                        <div class="player-name">${player.name}</div>
                        <div class="player-position">Position: ${player.position}</div>
                    </div>
                </div>
            `;
            this.dom.playersList.appendChild(card);
        });

        this.updateCurrentPlayer();
        this.dom.rollBtn.disabled = this.gameOver;

        // Update dice face with current player color hint
        const currentPlayer = this.players[this.currentPlayerIndex];
        this.dom.dice.style.borderColor = `var(--${currentPlayer.color})`;
    }

    addLog(message, className = '') {
        const entry = document.createElement('div');
        entry.className = `log-entry ${className}`;
        entry.textContent = `${this.players[this.currentPlayerIndex].name}: ${message}`;
        this.dom.logEntries.insertBefore(entry, this.dom.logEntries.firstChild);

        // Keep only last 20 entries
        while (this.dom.logEntries.children.length > 20) {
            this.dom.logEntries.removeChild(this.dom.logEntries.lastChild);
        }
    }

    showWinner(player) {
        this.dom.winnerText.textContent = `${player.name} reached position 100 and wins the game! 🎊`;
        this.dom.winnerModal.classList.add('show');
    }

    resetGame() {
        this.dom.winnerModal.classList.remove('show');
        this.dom.logEntries.innerHTML = '';
        this.dom.diceResult.textContent = '';

        // Clear all players from board
        document.querySelectorAll('.player').forEach(p => p.remove());

        // Reset positions
        this.setupPlayers();
        this.updateUI();
        this.dom.diceFace.textContent = '';
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SnakeLadderGame();
});
