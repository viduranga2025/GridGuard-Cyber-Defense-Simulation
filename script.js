const grid = document.getElementById('defense-grid');
const log = document.getElementById('log');
const healthDisp = document.getElementById('health');
const scoreDisp = document.getElementById('score');

let health = 100;
let score = 0;
let gameActive = true;

// 1. Grid එක නිර්මාණය කිරීම
for (let i = 0; i < 25; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.id = i;
    grid.appendChild(cell);
}

// 2. වයිරසයක් ජනනය කිරීම
function spawnVirus() {
    if (!gameActive) return;

    const cells = document.querySelectorAll('.cell');
    const randomCell = cells[Math.floor(Math.random() * cells.length)];

    // දැනටමත් වයිරසයක් නැතිනම් පමණක් ඇතුළු කරන්න
    if (!randomCell.querySelector('.virus')) {
        const virus = document.createElement('div');
        virus.classList.add('virus');
        randomCell.appendChild(virus);

        updateLog("> ALERT: Intrusion detected!");

        // තත්පර 1.5ක් ඇතුළත click නොකළොත් system හානි වේ
        const virusTimeout = setTimeout(() => {
            if (virus.parentElement) {
                virus.remove();
                reduceHealth(10);
            }
        }, 1500);

        // Virus එක Click කළ විට (Defused)
        virus.onclick = () => {
            clearTimeout(virusTimeout);
            virus.remove();
            score += 10;
            scoreDisp.innerText = score;
            updateLog("> SUCCESS: Threat neutralized.");
        };
    }
}

function reduceHealth(amount) {
    health -= amount;
    healthDisp.innerText = health;
    updateLog("> WARNING: Firewall breached! Integrity down.");

    if (health <= 0) {
        gameActive = false;
        updateLog("> CRITICAL FAILURE: System Offline.");
        alert("GAME OVER! Your score: " + score);
        location.reload(); // Restart
    }
}

function updateLog(msg) {
    log.innerHTML += `<br>${msg}`;
    log.scrollTop = log.scrollHeight;
}

// තත්පර 2කට වරක් නව ප්‍රහාරයක්
setInterval(spawnVirus, 2000);