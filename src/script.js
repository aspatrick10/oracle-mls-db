/* 
  JSON Response Structure from MLS API:
    player_id: p.player_id,
    first_name: p.player_first_name,
    last_name: p.player_last_name,
    team_id: p.team_id,
    season_id: p.season_id,
    season: p.season,
    matches_played: p.matches_played,
    minutes: p.normalized_player_minutes,
    goals: p.goals,
    assists: p.assists,
    xG: p.xG,
    shots_on_target: p.shots_on_target,
    passes: p.passes_sum,
    pass_accuracy: p.passes_conversion_rate,
    distance_covered: p.distance_covered,
    max_speed: p.maximum_speed
*/
async function fetchAllPlayers() {
  let allPlayers = [];

  const url = `https://sportapi.mlssoccer.com/api/stats/players/competition/MLS-COM-000001/season/MLS-SEA-0001K9/order/goals/desc?pageSize=30&page=1`;

  const res = await fetch(url);
  const data = await res.json();

  allPlayers.push(...data);

  allPlayers = allPlayers.map(normalizePlayerStats);
  return allPlayers;
}

function normalizePlayerStats(player) {
  return {
    player_id: player.player_id,
    player_name: `${player.player_first_name} ${player.player_last_name}`,
    team_id: player.team_id,
    season_id: player.season_id,
    season: player.season,
    matches_played: player.matches_played,
    minutes: player.normalized_player_minutes,
    goals: player.goals,
    assists: player.assists,
    xG: player.xG,
    shots_on_target: player.shots_on_target,
    passes: player.passes_sum,
    pass_accuracy: player.passes_conversion_rate,
    distance_covered: player.distance_covered,
    max_speed: player.maximum_speed,
  };
}

async function fetchClubStats() {
  let allClubStats = [];
  const url = `https://stats-api.mlssoccer.com/statistics/clubs/competitions/MLS-COM-000001/seasons/MLS-SEA-0001K9?per_page=50`;

  const res = await fetch(url);
  const data = await res.json();

  allClubStats.push(...data.team_statistics);

  allClubStats = allClubStats.map(normalizeClubStats);

  return allClubStats;
}

function normalizeClubStats(club) {
  return {
    club_id: club.team_id,
    club_name: club.team_name,
    matches_played: club.matches_played,
    points: club.points,
    wins: club.wins,
    draws: club.draws,
    losses: club.losses,
    goals_scored: club.goals,
    goals_conceded: club.goals_conceded,
  };
}

// fetchAllPlayers().then((players) => {
//   console.log(JSON.stringify(players, null, 2));
// });
fetchClubStats().then((clubs) => {
  console.log(JSON.stringify(clubs, null, 2));
});
