import {pakistanCricketPlayers} from "./info.js"

// 1. Get all players
export function getAllPlayers() {
    return pakistanCricketPlayers;
}

// 2. Get player by ID
export function getPlayerById(id) {
    return pakistanCricketPlayers.find(player => player.id === id);
}

// 3. Get players by role
export function getPlayersByRole(role) {
    return pakistanCricketPlayers.filter(player => 
        player.role.toLowerCase().includes(role.toLowerCase())
    );
}

// 4. Get highest run scorer
export function getHighestRunScorer() {
    return pakistanCricketPlayers
        .filter(player => player.totalRuns)
        .sort((a, b) => b.totalRuns - a.totalRuns)[0];
}

// 5. Get highest wicket taker
export function getHighestWicketTaker() {
    return pakistanCricketPlayers
        .filter(player => player.totalWickets)
        .sort((a, b) => b.totalWickets - a.totalWickets)[0];
}

// 6. Get player with highest score
export function getHighestIndividualScore() {
    return pakistanCricketPlayers
        .filter(player => player.highestScore)
        .sort((a, b) => b.highestScore - a.highestScore)[0];
}

// 7. Get best bowling figures
export function getBestBowlingFigures() {
    const playersWithWickets = pakistanCricketPlayers.filter(player => player.bestBowling);
    return playersWithWickets.sort((a, b) => {
        const aWickets = parseInt(a.bestBowling.split('/')[0]);
        const bWickets = parseInt(b.bestBowling.split('/')[0]);
        const aRuns = parseInt(a.bestBowling.split('/')[1]);
        const bRuns = parseInt(b.bestBowling.split('/')[1]);
        
        if (bWickets !== aWickets) return bWickets - aWickets;
        return aRuns - bRuns;
    })[0];
}

// 8. Get players by batting style
export function getPlayersByBattingStyle(style) {
    return pakistanCricketPlayers.filter(player =>
        player.battingStyle.toLowerCase().includes(style.toLowerCase())
    );
}

// 9. Get players by bowling style
export function getPlayersByBowlingStyle(style) {
    return pakistanCricketPlayers.filter(player =>
        player.bowlingStyle.toLowerCase().includes(style.toLowerCase())
    );
}

// 10. Get top 5 run scorers
export function getTopRunScorers(limit = 5) {
    return pakistanCricketPlayers
        .filter(player => player.totalRuns)
        .sort((a, b) => b.totalRuns - a.totalRuns)
        .slice(0, limit);
}

// 11. Get top 5 wicket takers
export function getTopWicketTakers(limit = 5) {
    return pakistanCricketPlayers
        .filter(player => player.totalWickets)
        .sort((a, b) => b.totalWickets - a.totalWickets)
        .slice(0, limit);
}

// 12. Get experienced players (more than 100 matches)
export function getExperiencedPlayers(minMatches = 100) {
    return pakistanCricketPlayers.filter(player => player.totalMatches >= minMatches);
}

// 13. Get young players (under 25 years)
export function getYoungPlayers(maxAge = 25) {
    return pakistanCricketPlayers.filter(player => player.age <= maxAge);
}

// 14. Search players by name
export function searchPlayersByName(name) {
    return pakistanCricketPlayers.filter(player =>
        player.name.toLowerCase().includes(name.toLowerCase())
    );
}

// 15. Get players with best batting average (min 1000 runs)
export function getBestBattingAverage(minRuns = 1000) {
    const eligiblePlayers = pakistanCricketPlayers.filter(player => 
        player.totalRuns && player.totalRuns >= minRuns
    );
    return eligiblePlayers.sort((a, b) => b.battingAverage - a.battingAverage)[0];
}

// 16. Get players with best bowling average (min 50 wickets)
export function getBestBowlingAverage(minWickets = 50) {
    const eligiblePlayers = pakistanCricketPlayers.filter(player => 
        player.totalWickets && player.totalWickets >= minWickets
    );
    return eligiblePlayers.sort((a, b) => a.bowlingAverage - b.bowlingAverage)[0];
}

//using post request
export function postplayer(player){
    pakistanCricketPlayers.push(player);
}