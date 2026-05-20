// Bloque: Juego
const levels = [
    { 
        name: 'Awakening', 
        time: 90, 
        words: {
            'did': ['hacer en pasado'],
            'last': ['último', 'ultimo', 'pasado'],
            'weekend': ['fin de semana'],
            'the same': ['el mismo', 'lo mismo'],
            'anymore': ['nunca más', 'nunca mas', 'ya no'],
            'look': ['ver', 'lucir'],
            'gold': ['oro'],
            'however': ['sin embargo'],
            'illegal': ['ilegal'],
            'mining': ['minería', 'mineria'],
            'create': ['crear'],
            'big': ['grande'],
            'miner': ['minero'],
            'often': ['a menudo'],
            'cut down': ['talar'],
            'tree': ['árbol', 'arbol'],
            'machine': ['máquina', 'maquina'],
            'destroy': ['destruir'],
            'soil': ['suelo'],    
            'now': ['ahora'],
            'fire': ['fuego'],
            'burn': ['quemar'],
            'forest': ['bosque']
        } 
    },
    { 
        name: 'Runes', 
        time: 80, 
        words: {
            'clean': ['limpio', 'limpiar'],
            'that': ['ese', 'eso', 'esa'],
            'stuff': ['cosa'],
            'too': ['también', 'tambien', 'demasiado'],
            'there': ['allí', 'alli'],
            'like': ['gustar', 'como'],
            'before': ['antes'],
            'just': ['solo', 'acabar de'],
            'carry': ['transportar', 'llevar'],
            'chemicals': ['químicos', 'quimicos'],
            'so': ['entonces'],
            'die': ['morir']
        } 
    }
];

class GameEngine {
    constructor() {
        this.currentLevel = 0;
        this.score = 0;
        this.timeLeft = 0;
        this.timerInterval = null;
        this.magicEnergy = 5;
        this.currentStreak = 0;
        this.selectedWords = [];
        this.wordIndex = 0;
        this.currentWord = '';
    }

    start() {
        if (!Users.currentUser) {
            ShopUIInstance.showToast("Please select a user!", "error");
            return;
        }

        const hudName = document.getElementById('player-name-display');
        hudName.textContent = Users.currentUser;
        
        const wrapper = document.getElementById('player-banner-wrapper');
        Banners.applyBannerToElement(wrapper, Users.currentData.equippedBanner);

        document.getElementById('start-screen').style.display = 'none';
        document.getElementById('main-container').classList.remove('hidden');
        document.getElementById('player-setup').classList.add('hidden');
        document.getElementById('game').classList.remove('hidden');
        
        this.currentLevel = 0;
        this.score = 0;
        this.updateScore();
        this.loadLevel();
    }

    loadLevel() {
        const level = levels[this.currentLevel];
        document.getElementById('level-title').textContent = level.name;
        this.timeLeft = level.time;
        this.magicEnergy = 5;
        this.updateEnergy();
        
        this.selectedWords = Object.keys(level.words).sort(() => 0.5 - Math.random()).slice(0, 10);
        this.wordIndex = 0;
        this.nextWord();
        
        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            const timerCircle = document.getElementById('timer');
            timerCircle.textContent = this.timeLeft;
            
            if (this.timeLeft <= 5) timerCircle.style.backgroundColor = 'red';
            else if (this.timeLeft <= 30) timerCircle.style.backgroundColor = 'yellow';
            else timerCircle.style.backgroundColor = 'green';

            if(this.timeLeft <= 0) this.gameOver();
        }, 1000);
    }

    nextWord() {
        if(this.wordIndex < this.selectedWords.length) {
            this.currentWord = this.selectedWords[this.wordIndex];
            document.getElementById('word-to-translate').textContent = this.currentWord;
            document.getElementById('answer').value = '';
            document.getElementById('current-word-num').textContent = this.wordIndex + 1;
        } else {
            this.levelComplete();
        }
    }

    checkAnswer() {
        const answer = document.getElementById('answer').value.trim().toLowerCase();
        const level = levels[this.currentLevel];
        const correctAnswers = level.words[this.currentWord].map(a => a.toLowerCase());
        
        if(correctAnswers.includes(answer)) {
            this.score += 1;
            this.currentStreak++;
            Users.addCoins(2);
            document.getElementById('hud-coins').textContent = Users.getCoins();
            
            document.getElementById('feedback').textContent = "Correct!";
            document.getElementById('feedback').style.color = "#00ff4c";
            
            if (this.currentStreak % 5 === 0) {
                Users.addCoins(10);
                ShopUIInstance.showToast("+10 Arcane Coins Streak Bonus!", "success");
            }
            
            this.updateScore();
            this.wordIndex++;
            this.nextWord();
        } else {
            this.magicEnergy--;
            this.currentStreak = 0;
            this.updateEnergy();
            
            document.getElementById('feedback').textContent = `Energy lost! Correct: ${correctAnswers[0]}`;
            document.getElementById('feedback').style.color = "#ff3300";
            
            if(this.magicEnergy <= 0) {
                this.gameOver();
            } else {
                setTimeout(() => {
                    document.getElementById('answer').value = '';
                    this.nextWord();
                }, 2000);
            }
        }
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
    }

    updateEnergy() {
        let stars = '';
        for(let i=0; i<5; i++) stars += i < this.magicEnergy ? '💎 ' : '💀 ';
        document.getElementById('energy-display').textContent = `Magic Energy: ${stars}`;
    }

    levelComplete() {
        clearInterval(this.timerInterval);
        Users.addCoins(50);
        
        document.getElementById('level-score').textContent = this.score;
        document.getElementById('level-coins-reward').textContent = "+50 Arcane Coins for clearing!";
        document.getElementById('level-complete').classList.remove('hidden');
    }

    nextLevel() {
        document.getElementById('level-complete').classList.add('hidden');
        this.currentLevel++;
        if(this.currentLevel < levels.length) {
            this.loadLevel();
        } else {
            this.gameOver();
        }
    }

    gameOver() {
        clearInterval(this.timerInterval);
        Users.updateHighScore(this.score);
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('game-over').classList.remove('hidden');
    }

    returnToMenu() {
        document.getElementById('game-over').classList.add('hidden');
        document.getElementById('game').classList.add('hidden');
        document.getElementById('player-setup').classList.remove('hidden');
        document.getElementById('start-screen').style.display = 'flex';
        Users.updatePreviewUI();
    }
}

const Game = new GameEngine();

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('start-btn').addEventListener('click', () => Game.start());
    document.getElementById('start-screen').addEventListener('click', function() {
        this.style.display = 'none';
        var lobbyMusic = document.getElementById('lobby-music');
        var lobbySeagulls = document.getElementById('lobby-seagulls');
        if (lobbyMusic) lobbyMusic.play().catch(e => console.log('Lobby music start error', e));
        if (lobbySeagulls) lobbySeagulls.play().catch(e => console.log('Lobby seagulls start error', e));
    });
    document.getElementById('submit-btn').addEventListener('click', () => Game.checkAnswer());
    document.getElementById('next-level-btn').addEventListener('click', () => Game.nextLevel());
    document.getElementById('try-again-btn').addEventListener('click', () => {
        document.getElementById('game-over').classList.add('hidden');
        Game.start();
    });
    document.getElementById('return-menu-btn').addEventListener('click', () => Game.returnToMenu());
});
