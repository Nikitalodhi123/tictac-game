

        document.addEventListener('DOMContentLoaded', () => {
            // Game state
            let board = ['', '', '', '', '', '', '', '', ''];
            let currentPlayer = 'x';
            let gameActive = true;
            let scores = { x: 0, o: 0 };
            
            // DOM elements
            const boardElement = document.getElementById('board');
            const statusElement = document.getElementById('status');
            const scoreXElement = document.getElementById('score-x');
            const scoreOElement = document.getElementById('score-o');
            const restartButton = document.getElementById('restart');
            const placeSound = document.getElementById('placeSound');
            const winSound = document.getElementById('winSound');
            const drawSound = document.getElementById('drawSound');
            
            // Create stars for background
            createStars();
            
            // Create board cells
            createBoard();
            
            // Event listeners
            restartButton.addEventListener('click', restartGame);
            restartButton.addEventListener('mouseover', () => {
                restartButton.style.transform = 'rotate(5deg)';
            });
            restartButton.addEventListener('mouseout', () => {
                restartButton.style.transform = 'rotate(0)';
            });
            
            function createStars() {
                const starsContainer = document.getElementById('stars');
                const starCount = 100;
                
                for (let i = 0; i < starCount; i++) {
                    const star = document.createElement('div');
                    star.classList.add('star');
                    
                    // Random size between 1 and 3px
                    const size = Math.random() * 2 + 1;
                    star.style.width = `${size}px`;
                    star.style.height = `${size}px`;
                    
                    // Random position
                    star.style.left = `${Math.random() * 100}%`;
                    star.style.top = `${Math.random() * 100}%`;
                    
                    // Random animation duration and delay
                    const duration = Math.random() * 5 + 3;
                    star.style.setProperty('--duration', `${duration}s`);
                    star.style.animationDelay = `${Math.random() * 10}s`;
                    
                    starsContainer.appendChild(star);
                }
            }
            
            function createBoard() {
                boardElement.innerHTML = '';
                
                for (let i = 0; i < 9; i++) {
                    const cell = document.createElement('div');
                    cell.classList.add('cell');
                    cell.dataset.index = i;
                    
                    cell.addEventListener('click', () => handleCellClick(i));
                    
                    boardElement.appendChild(cell);
                }
            }
            
            function handleCellClick(index) {
                if (!gameActive || board[index] !== '') return;
                
                // Update board state
                board[index] = currentPlayer;
                
                // Update UI
                const cell = boardElement.children[index];
                cell.classList.add(currentPlayer, 'pop-in');
                
                // Play sound
                placeSound.currentTime = 0;
                placeSound.play();
                
                // Check for win or draw
                if (checkWin()) {
                    handleWin();
                    return;
                }
                
                if (checkDraw()) {
                    handleDraw();
                    return;
                }
                
                // Switch player
                switchPlayer();
            }
            
            function checkWin() {
                const winPatterns = [
                    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
                    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
                    [0, 4, 8], [2, 4, 6]             // diagonals
                ];
                
                return winPatterns.some(pattern => {
                    const [a, b, c] = pattern;
                    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                        // Highlight winning cells
                        pattern.forEach(index => {
                            boardElement.children[index].classList.add('win');
                        });
                        return true;
                    }
                    return false;
                });
            }
            
            function checkDraw() {
                return board.every(cell => cell !== '');
            }
            
            function handleWin() {
                gameActive = false;
                scores[currentPlayer]++;
                updateScore();
                
                statusElement.textContent = `${currentPlayer.toUpperCase()} wins!`;
                winSound.play();
                
                // Update score display
                scoreXElement.textContent = scores.x;
                scoreOElement.textContent = scores.o;
            }
            
            function handleDraw() {
                gameActive = false;
                boardElement.classList.add('draw');
                
                statusElement.textContent = "It's a draw!";
                drawSound.play();
            }
            
            function switchPlayer() {
                currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
                statusElement.textContent = `${currentPlayer.toUpperCase()}'s turn`;
            }
            
            function updateScore() {
                scoreXElement.textContent = scores.x;
                scoreOElement.textContent = scores.o;
            }
            
            function restartGame() {
                // Add spinning animation to button
                restartButton.querySelector('.icon').style.transform = 'rotate(360deg)';
                // Reset game state
                board = ['', '', '', '', '', '', '', '', ''];
                currentPlayer = 'x';
                gameActive = true;
                
                // Reset UI
                statusElement.textContent = "X's turn";
                boardElement.classList.remove('draw');
                
                // Clear all cell classes
                const cells = document.querySelectorAll('.cell');
                cells.forEach(cell => {
                    cell.className = 'cell';
                });
                
                // Play sound for restart
                placeSound.currentTime = 0;
                placeSound.play();
            }
        });
    