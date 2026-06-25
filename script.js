// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const loadingScreen = document.getElementById('loading-screen');
    const mainMenu = document.getElementById('main-menu');
    const gameScreen = document.getElementById('game-screen');
    const progressBar = document.getElementById('progress-bar');
    const playBtn = document.getElementById('play-btn');
    const exitBtn = document.getElementById('exit-btn');

    // Loading screen animation (3 seconds)
    let progress = 0;
    const loadingDuration = 3000; // 3 seconds
    const intervalTime = 30; // Update every 30ms
    const increment = 100 / (loadingDuration / intervalTime);

    const loadingInterval = setInterval(function() {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Loading complete, show main menu
            setTimeout(function() {
                loadingScreen.classList.add('hidden');
                mainMenu.classList.remove('hidden');
            }, 200);
        }
        progressBar.style.width = progress + '%';
    }, intervalTime);

    // Play button click handler
    playBtn.addEventListener('click', function() {
        startGame();
    });

    // Exit button click handler
    exitBtn.addEventListener('click', function() {
        // Add disabled effect
        exitBtn.classList.add('disabled');
        exitBtn.textContent = 'Closed';
        
        // Show alert after a short delay
        setTimeout(function() {
            alert('Game Closed');
            // Reset button
            exitBtn.classList.remove('disabled');
            exitBtn.textContent = 'Exit';
        }, 100);
    });

    // Start game function
    function startGame() {
        // Hide main menu
        mainMenu.classList.add('hidden');
        
        // Show game screen
        gameScreen.classList.remove('hidden');
        
        // Optional: You can add more game initialization logic here
        console.log('Game Started!');
    }

    // Optional: Add keyboard support for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            if (!mainMenu.classList.contains('hidden')) {
                // If main menu is visible, trigger the focused button or Play by default
                const focusedElement = document.activeElement;
                if (focusedElement && focusedElement.classList.contains('menu-button')) {
                    focusedElement.click();
                } else {
                    startGame();
                }
            }
        }
        
        if (e.key === 'Escape' && !gameScreen.classList.contains('hidden')) {
            // Return to main menu from game screen
            gameScreen.classList.add('hidden');
            mainMenu.classList.remove('hidden');
        }
    });
});
