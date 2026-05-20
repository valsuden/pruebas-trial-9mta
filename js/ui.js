// Bloque: Interfaz
class UIManager {
    constructor() {
        this.sounds = {
            hover: new Audio('https://dl.dropboxusercontent.com/scl/fi/v3cof3kqwz4fozyclaeig/hover.mp3?rlkey=test1'),
            correct: document.getElementById('correct-sound'),
            incorrect: document.getElementById('incorrect-sound'),
            victory: document.getElementById('victory-sound'),
            buy: new Audio('https://dl.dropboxusercontent.com/scl/fi/v3cof3kqwz4fozyclaeig/buy.mp3?rlkey=test2'),
            error: document.getElementById('incorrect-sound'),
            equip: new Audio('https://dl.dropboxusercontent.com/scl/fi/v3cof3kqwz4fozyclaeig/equip.mp3?rlkey=test3')
        };
    }

    init() {
        document.addEventListener('coinsUpdated', (e) => {
            const displays = document.querySelectorAll('.coins-display');
            displays.forEach(d => d.textContent = e.detail.amount);
        });
        
        Security.setCoins(Security.getCoins());
    }

    playSound(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName].currentTime = 0;
            this.sounds[soundName].play().catch(() => {});
        }
    }

    showNotification(title, message, type = 'info') {
        const notif = document.createElement('div');
        notif.className = `notification ${type}`;
        notif.innerHTML = `
            <strong>${title}</strong><br>
            <span>${message}</span>
        `;
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.classList.add('fade-out');
            setTimeout(() => notif.remove(), 500);
        }, 3000);
    }
}

const UI = new UIManager();

document.addEventListener('DOMContentLoaded', () => {
    UI.init();
    UI.Shop = new ShopUI();
    UI.Shop.init();
});
