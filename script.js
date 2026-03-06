// ==================== DATA DUMMY ====================
const games = [
    { id: 1, title: "Battle Arena", category: "Action", thumbnail: "⚔️", featured: true, trending: true },
    { id: 2, title: "Space Shooter", category: "Arcade", thumbnail: "🚀", featured: true, trending: false },
    { id: 3, title: "Racing Storm", category: "Racing", thumbnail: "🏎️", featured: false, trending: true },
    { id: 4, title: "Cyber Runner", category: "Platform", thumbnail: "🏃", featured: true, trending: true },
    { id: 5, title: "Zombie Survival", category: "Horror", thumbnail: "🧟", featured: true, trending: false },
    { id: 6, title: "Neon Racer", category: "Racing", thumbnail: "🏁", featured: false, trending: false },
    { id: 7, title: "Dragon Slayer", category: "RPG", thumbnail: "🐉", featured: false, trending: false },
    { id: 8, title: "Mecha Warrior", category: "Action", thumbnail: "🤖", featured: false, trending: true }
];

const leaderboard = [
    { rank: 1, name: "ShadowBlade", score: 15200, level: 99 },
    { rank: 2, name: "NeonPhoenix", score: 14800, level: 95 },
    { rank: 3, name: "CyberKnight", score: 14100, level: 92 },
    { rank: 4, name: "LaserHawk", score: 13500, level: 88 },
    { rank: 5, name: "StealthWolf", score: 12900, level: 85 },
    { rank: 6, name: "PixelRipper", score: 12200, level: 80 },
    { rank: 7, name: "VoidCrawler", score: 11800, level: 78 },
    { rank: 8, name: "FrostByte", score: 11200, level: 75 }
];

const profileData = {
    username: "EternalPlayer",
    level: 42,
    xp: 75,
    totalScore: 12500,
    gamesPlayed: 128,
    avatar: "👾"
};

const statsData = {
    totalPlayers: 12453,
    gamesToday: 3421,
    topScore: 9800,
    activeUsers: 532
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('main-website').style.display = 'block';
        startNotifications();
    }, 2500);

    // Render all sections
    renderHome();
    renderGames();
    renderLeaderboard();
    renderProfile();
    renderStats();

    // Navigation
    setupNavigation();

    // Search feature
    document.getElementById('game-search')?.addEventListener('input', filterGames);

    // Play buttons (delegation)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('play-btn')) {
            const gameId = e.target.getAttribute('data-id');
            const game = games.find(g => g.id == gameId);
            if (game) {
                showGamePlay(game);
            }
        }
    });

    // Mobile menu toggle
    document.querySelector('.menu-toggle').addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.toggle('show');
    });
});

// ==================== NOTIFICATION SYSTEM ====================
function startNotifications() {
    const messages = [
        "New player joined the leaderboard!",
        "Achievement unlocked: First Blood!",
        "ShadowBlade just set a new record!",
        "NeonPhoenix reached level 95!",
        "50.000 games played today!",
        "New game added: Cyber Runner"
    ];
    
    setInterval(() => {
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        showNotification(randomMsg);
    }, 8000);
}

function showNotification(message) {
    const container = document.getElementById('notification-container');
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = message;
    container.appendChild(notif);
    
    setTimeout(() => {
        notif.remove();
    }, 5000);
}

// ==================== RENDERING FUNCTIONS ====================
function renderHome() {
    // Featured games
    const featured = games.filter(g => g.featured);
    const featuredContainer = document.getElementById('featured-games');
    featuredContainer.innerHTML = featured.map(game => createGameCard(game)).join('');
    
    // Trending games
    const trending = games.filter(g => g.trending);
    const trendingList = document.getElementById('trending-games');
    trendingList.innerHTML = trending.map(game => `
        <div class="trending-item">
            <span>${game.title}</span>
            <span>🔥</span>
        </div>
    `).join('');
    
    // Top players (from leaderboard top 3)
    const topPlayers = leaderboard.slice(0, 3);
    const playersList = document.getElementById('top-players-list');
    playersList.innerHTML = topPlayers.map(p => `
        <div class="player-item">
            <span class="player-rank">#${p.rank}</span>
            <span class="player-name">${p.name}</span>
            <span>${p.score}</span>
        </div>
    `).join('');
}

function renderGames() {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = games.map(game => createGameCard(game)).join('');
}

function createGameCard(game) {
    return `
        <div class="game-card" data-id="${game.id}">
            <div class="game-thumbnail" style="background: linear-gradient(135deg, #00f3ff, #bf00ff);">${game.thumbnail}</div>
            <div class="game-info">
                <h3>${game.title}</h3>
                <p>${game.category}</p>
                <button class="play-btn" data-id="${game.id}">Play</button>
            </div>
        </div>
    `;
}

function renderLeaderboard() {
    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = leaderboard.map(player => {
        let rankClass = '';
        if (player.rank === 1) rankClass = 'top-1';
        else if (player.rank === 2) rankClass = 'top-2';
        else if (player.rank === 3) rankClass = 'top-3';
        
        return `
            <tr class="${rankClass}">
                <td>#${player.rank}</td>
                <td>${player.name}</td>
                <td>${player.score.toLocaleString()}</td>
                <td>${player.level}</td>
            </tr>
        `;
    }).join('');
}

function renderProfile() {
    document.getElementById('profile-username').textContent = profileData.username;
    document.getElementById('profile-level').textContent = profileData.level;
    document.getElementById('profile-xp').style.width = profileData.xp + '%';
    document.getElementById('profile-total-score').textContent = profileData.totalScore.toLocaleString();
    document.getElementById('profile-games-played').textContent = profileData.gamesPlayed;
    document.getElementById('profile-avatar').textContent = profileData.avatar;
}

function renderStats() {
    document.getElementById('total-players').textContent = (statsData.totalPlayers / 1000).toFixed(1) + 'k';
    document.getElementById('games-today').textContent = (statsData.gamesToday / 1000).toFixed(1) + 'k';
    document.getElementById('top-score').textContent = statsData.topScore;
    document.getElementById('active-users').textContent = statsData.activeUsers;
}

function filterGames(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = games.filter(game => game.title.toLowerCase().includes(searchTerm));
    const grid = document.getElementById('games-grid');
    grid.innerHTML = filtered.map(game => createGameCard(game)).join('');
}

function showGamePlay(game) {
    document.getElementById('game-title').textContent = game.title;
    const placeholder = document.getElementById('game-placeholder');
    placeholder.style.background = `linear-gradient(135deg, #00f3ff, #bf00ff)`;
    // Pindah ke halaman game play
    showPage('game-play');
}

// ==================== NAVIGATION ====================
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-menu li');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            
            // Update active class
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Hide mobile menu after click
            document.querySelector('.nav-menu').classList.remove('show');
        });
    });
    
    // Handle back button (from game play)
    document.querySelector('.back-button')?.addEventListener('click', function() {
        const page = this.getAttribute('data-page');
        showPage(page);
        // Set active nav to Games
        document.querySelectorAll('.nav-menu li').forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('data-page') === 'games') li.classList.add('active');
        });
    });
    
    // Handle CTA button
    document.querySelector('.cta-button')?.addEventListener('click', function() {
        const page = this.getAttribute('data-page');
        showPage(page);
        document.querySelectorAll('.nav-menu li').forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('data-page') === 'games') li.classList.add('active');
        });
    });
}

function showPage(pageId) {
    // Sembunyikan semua page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan page yang dipilih
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}