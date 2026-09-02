const container = document.querySelector('#container');
const resizeBtn = document.querySelector('#resize-btn');

const CONTAINER_SIZE = 960; // Total width/height in pixels

function createGrid(squaresPerSide) {
    // Clear any existing grid squares
    container.innerHTML = '';
    
    // Calculate precise size for each individual square
    const squareSize = CONTAINER_SIZE / squaresPerSide;
    const totalSquares = squaresPerSide * squaresPerSide;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        
        // Extra Credit tracking: initialize darkness/opacity level
        square.dataset.darkness = 0;

        // Add hover interaction effect
        square.addEventListener('mouseenter', () => {
            // Generate random RGB values (Extra Credit)
            const randomR = Math.floor(Math.random() * 256);
            const randomG = Math.floor(Math.random() * 256);
            const randomB = Math.floor(Math.random() * 256);

            // Progressive darkening effect (Extra Credit: +10% opacity per interaction up to 100%)
            let currentDarkness = parseFloat(square.dataset.darkness);
            if (currentDarkness < 1) {
                currentDarkness += 0.1;
                square.dataset.darkness = currentDarkness;
            }

            square.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`;
            square.style.opacity = currentDarkness;
        });

        container.appendChild(square);
    }
}

// Event listener for the resize button
resizeBtn.addEventListener('click', () => {
    let input = prompt("Enter the number of squares per side for the new grid (Max: 100):");
    
    if (input === null) return; // User clicked cancel
    
    let size = parseInt(input);

    if (isNaN(size) || size <= 0 || size > 100) {
        alert("Please enter a valid number between 1 and 100.");
        return;
    }

    createGrid(size);
});

// Initialize the default 16x16 grid on page load
createGrid(16);