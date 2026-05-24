const grid = document.getElementById('grid');
const colors = ['red', 'blue', 'green', 'yellow'];
let score = 0;

function createGrid() {
    for (let i = 0; i < 64; i++) {
        const cell = document.createElement('div');
        cell.className = `cell ${colors[Math.floor(Math.random() * colors.length)]}`;
        cell.onclick = () => {
            cell.style.visibility = 'hidden';
            score += 10;
            document.getElementById('score').innerText = `Skor: ${score}`;
            new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAAABmYWN0BAAAAAAAAABkYXRhAAAAAA==').play(); // Dummy sound
        };
        grid.appendChild(cell);
    }
}
createGrid();
