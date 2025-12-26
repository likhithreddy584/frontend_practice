const API_KEY = '6e9aaec5-167f-41a9-9f7e-99c5086536cc';
const MATCHES_URL = `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}`;
const SCORECARD_URL = `https://api.cricapi.com/v1/match_scorecard/?apikey=${API_KEY}`;

let currentMatches = [];

// Load matches on page load
document.addEventListener('DOMContentLoaded', () => {
    loadMatches();
    
    document.getElementById('refreshBtn').addEventListener('click', loadMatches);
    document.getElementById('closeScorecard').addEventListener('click', closeScorecard);
});

async function loadMatches() {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const matchesContainer = document.getElementById('matches');
    
    loading.style.display = 'block';
    error.style.display = 'none';
    matchesContainer.innerHTML = '';
    
    try {
        const response = await fetch(MATCHES_URL);
        const data = await response.json();
        
        if (data.status === 'success' && data.data) {
            currentMatches = data.data;
            displayMatches(currentMatches);
        } else {
            throw new Error('Failed to fetch matches');
        }
    } catch (err) {
        error.textContent = 'Failed to load matches. Please try again.';
        error.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

function displayMatches(matches) {
    const container = document.getElementById('matches');
    
    if (matches.length === 0) {
        container.innerHTML = '<div class="loading">No matches available at the moment.</div>';
        return;
    }
    
    matches.forEach(match => {
        const card = createMatchCard(match);
        container.appendChild(card);
    });
}

function createMatchCard(match) {
    const card = document.createElement('div');
    card.className = 'match-card';
    card.onclick = () => loadScorecard(match.id);
    
    const statusClass = match.matchEnded ? 'completed' : 'live';
    
    let teamsHTML = '';
    match.teams.forEach((teamName, idx) => {
        const teamInfo = match.teamInfo.find(t => t.name === teamName) || {};
        const score = match.score && match.score[idx] ? 
            `${match.score[idx].r}/${match.score[idx].w} (${match.score[idx].o})` : 
            'Yet to bat';
        
        teamsHTML += `
            <div class="team">
                <div class="team-name">
                    <img src="${teamInfo.img || 'https://via.placeholder.com/35'}" 
                         alt="${teamName}" 
                         class="team-logo"
                         onerror="this.src='https://via.placeholder.com/35'">
                    <span>${teamInfo.shortname || teamName}</span>
                </div>
                <div class="team-score">${score}</div>
            </div>
        `;
    });
    
    card.innerHTML = `
        <div class="match-header">
            <div class="match-title">${match.name}</div>
            <div class="match-type">${match.matchType.toUpperCase()}</div>
        </div>
        <div class="match-status ${statusClass}">${match.status}</div>
        <div class="teams">${teamsHTML}</div>
        <div class="match-venue">
            <span class="venue-icon">📍</span>
            ${match.venue}
        </div>
    `;
    
    return card;
}

async function loadScorecard(matchId) {
    const modal = document.getElementById('scorecard');
    const scorecardData = document.getElementById('scorecardData');
    
    modal.style.display = 'flex';
    scorecardData.innerHTML = '<div class="loading">Loading scorecard...</div>';
    
    try {
        const response = await fetch(`${SCORECARD_URL}&id=${matchId}`);
        const data = await response.json();
        
        if (data.status === 'success' && data.data) {
            displayScorecard(data.data);
        } else {
            throw new Error('Failed to fetch scorecard');
        }
    } catch (err) {
        scorecardData.innerHTML = '<div class="error">Failed to load scorecard. Please try again.</div>';
    }
}

function displayScorecard(match) {
    const scorecardData = document.getElementById('scorecardData');
    
    let tossInfo = '';
    if (match.tossWinner) {
        tossInfo = `<div class="toss-info">🪙 ${match.tossWinner} won the toss and chose to ${match.tossChoice}</div>`;
    }
    
    let scorecardHTML = `
        <div class="scorecard-header">
            <div class="scorecard-title">${match.name}</div>
            <div class="match-status ${match.matchEnded ? 'completed' : 'live'}">${match.status}</div>
            ${tossInfo}
        </div>
    `;
    
    if (match.scorecard && match.scorecard.length > 0) {
        match.scorecard.forEach(inning => {
            scorecardHTML += `<h3 class="section-title">${inning.inning}</h3>`;
            
            if (inning.batting && inning.batting.length > 0) {
                scorecardHTML += `
                    <table class="batting-table">
                        <thead>
                            <tr>
                                <th>Batsman</th>
                                <th>R</th>
                                <th>B</th>
                                <th>4s</th>
                                <th>6s</th>
                                <th>SR</th>
                            </tr>
                        </thead>
                        <tbody>
                `;
                
                inning.batting.forEach(bat => {
                    scorecardHTML += `
                        <tr>
                            <td>
                                <div class="batsman-name">${bat.batsman.name}</div>
                                <div class="dismissal-text">${bat['dismissal-text'] || 'not out'}</div>
                            </td>
                            <td><strong>${bat.r}</strong></td>
                            <td>${bat.b}</td>
                            <td>${bat['4s']}</td>
                            <td>${bat['6s']}</td>
                            <td>${bat.sr}</td>
                        </tr>
                    `;
                });
                
                scorecardHTML += `
                        </tbody>
                    </table>
                `;
            }
            
            if (inning.bowling && inning.bowling.length > 0) {
                scorecardHTML += `
                    <h3 class="section-title bowling-section">Bowling</h3>
                    <table class="batting-table">
                        <thead>
                            <tr>
                                <th>Bowler</th>
                                <th>O</th>
                                <th>M</th>
                                <th>R</th>
                                <th>W</th>
                                <th>ECO</th>
                            </tr>
                        </thead>
                        <tbody>
                `;
                
                inning.bowling.forEach(bowl => {
                    scorecardHTML += `
                        <tr>
                            <td><strong>${bowl.bowler.name}</strong></td>
                            <td>${bowl.o}</td>
                            <td>${bowl.m}</td>
                            <td>${bowl.r}</td>
                            <td><strong>${bowl.w}</strong></td>
                            <td>${bowl.eco}</td>
                        </tr>
                    `;
                });
                
                scorecardHTML += `
                        </tbody>
                    </table>
                `;
            }
        });
    } else {
        scorecardHTML += '<div class="loading">Scorecard not available yet.</div>';
    }
    
    scorecardData.innerHTML = scorecardHTML;
}

function closeScorecard() {
    document.getElementById('scorecard').style.display = 'none';
}

// Close modal when clicking outside
document.getElementById('scorecard').addEventListener('click', (e) => {
    if (e.target.id === 'scorecard') {
        closeScorecard();
    }
});