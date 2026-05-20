// Bloque: Leaderboard
class LeaderboardSystem {
    constructor() {}

    fetchTop3() {
        this.renderTop3();
    }

    getRankedUsers() {
        const users = Store.getUsersData();
        const ranked = [];
        for (let name in users) {
            if (name === "Guest") continue;
            if (users[name].highestScore > 0) {
                ranked.push({
                    name: name,
                    score: users[name].highestScore,
                    banner: users[name].equippedBanner
                });
            }
        }
        ranked.sort((a, b) => b.score - a.score);
        return ranked;
    }

    renderTop3() {
        const list = document.getElementById('top3-list');
        const fullList = document.getElementById('full-leaderboard-list');
        if (!list) return;
        
        list.innerHTML = '';
        if (fullList) fullList.innerHTML = '';
        
        const ranked = this.getRankedUsers();
        
        if (ranked.length === 0) {
            list.innerHTML = '<p style="color:gray;">No scores yet.</p>';
            if(fullList) fullList.innerHTML = '<p style="color:gray;">No scores yet.</p>';
            return;
        }

        const top3 = ranked.slice(0, 3);
        top3.forEach((p, index) => {
            const div = document.createElement('div');
            div.style.marginBottom = '5px';
            
            if (index === 0) {
                div.classList.add('top-1-supreme');
            }

            const nameSpan = document.createElement('span');
            nameSpan.textContent = p.name;
            if (p.banner) Banners.applyBannerToElement(nameSpan, p.banner);

            div.innerHTML = `<span style="color:#ffcc00;">#${index+1}</span> `;
            div.appendChild(nameSpan);
            div.innerHTML += ` <span style="color:#00ff4c;">${p.score}</span>`;
            list.appendChild(div);
        });

        if (fullList) {
            ranked.forEach((p, index) => {
                const div = document.createElement('div');
                div.style.marginBottom = '15px';
                
                if (index === 0) div.classList.add('top-1-supreme');

                const nameSpan = document.createElement('span');
                nameSpan.textContent = p.name;
                if (p.banner) Banners.applyBannerToElement(nameSpan, p.banner);

                div.innerHTML = `<span style="color:#ffcc00; display:inline-block; width:30px;">#${index+1}</span> `;
                div.appendChild(nameSpan);
                div.innerHTML += ` <span style="color:#00ff4c; float:right;">${p.score}</span>`;
                fullList.appendChild(div);
            });
        }
    }

    openLeaderboard() {
        this.renderTop3();
        document.getElementById('leaderboard-modal').classList.remove('hidden');
    }

    closeLeaderboard() {
        document.getElementById('leaderboard-modal').classList.add('hidden');
    }
}

const Leaderboard = new LeaderboardSystem();

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('view-leaderboard-start').addEventListener('click', () => Leaderboard.openLeaderboard());
    document.getElementById('close-leaderboard-btn').addEventListener('click', () => Leaderboard.closeLeaderboard());
    Leaderboard.fetchTop3();
});
