const loadingScreen = document.getElementById('loadingScreen');
const mainMenu = document.getElementById('mainMenu');
const gameScreen = document.getElementById('gameScreen');
const progressBar = document.getElementById('progressBar');
const playButton = document.getElementById('playButton');
const exitButton = document.getElementById('exitButton');
const backToMenuButton = document.getElementById('backToMenuButton');

let progress = 0;
const interval = setInterval(() => {
    progress += 100 / 90;
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        loadingScreen.classList.add('hidden');
        mainMenu.classList.remove('hidden');
    }
    progressBar.style.width = progress + '%';
}, 33.33);

function startGame() {
    mainMenu.classList.add('hidden');
    gameScreen.classList.remove('hidden');
}

playButton.addEventListener('click', () => { startGame(); });
exitButton.addEventListener('click', () => { alert('Game Closed'); });
backToMenuButton.addEventListener('click', () => {
    gameScreen.classList.add('hidden');
    mainMenu.classList.remove('hidden');
});
