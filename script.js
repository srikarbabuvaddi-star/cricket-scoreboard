const teams = ["India", "Australia"];
let currentTeam = 0;
let innings = 1;

let runs = 0;
let wickets = 0;
let balls = 0;

let day = 1;
let session = "Morning";

let commentary = [];

const scores = {
  India: [0, 0],
  Australia: [0, 0]
};

function updateDisplay() {
  const overs = Math.floor(balls / 6);
  const remBalls = balls % 6;

  document.getElementById("runs").textContent = runs;
  document.getElementById("wickets").textContent = wickets;
  document.getElementById("overs").textContent = `${overs}.${remBalls}`;

  document.getElementById("teamName").textContent =
    `${teams[currentTeam]} - ${innings === 1 ? "1st" : "2nd"} Innings`;

  updateSession(overs);
  updateMatchInfo();
  updateSummary();
  updateCommentary();
}

function addRun(run) {
  runs += run;
  commentary.push(`${teams[currentTeam]} scored ${run} run(s)`);
  updateDisplay();
}

function addBall() {
  balls++;
  commentary.push("Ball bowled");
  updateDisplay();
}

function addWicket() {
  wickets++;
  commentary.push("WICKET!");
  if (wickets === 10) endInnings();
  updateDisplay();
}

function declare() {
  commentary.push(`${teams[currentTeam]} declared`);
  endInnings();
}

function endInnings() {
  scores[teams[currentTeam]][innings - 1] = runs;

  runs = 0;
  wickets = 0;
  balls = 0;

  if (currentTeam === 0) {
    currentTeam = 1;
  } else {
    currentTeam = 0;
    innings++;
  }

  if (innings > 2) {
    checkResult();
  }
}

function updateSession(overs) {
  const o = overs % 90;
  if (o < 30) session = "Morning";
  else if (o < 60) session = "Afternoon";
  else session = "Evening";
}

function nextDay() {
  day++;
  commentary.push(`Day ${day} started`);
  if (day > 5) checkResult(true);
  updateDisplay();
}

function updateMatchInfo() {
  const indiaTotal = scores.India[0] + scores.India[1];
  const ausTotal = scores.Australia[0] + scores.Australia[1];
  const lead = indiaTotal - ausTotal;

  document.getElementById("matchInfo").innerHTML = `
    <p><b>Day:</b> ${day}</p>
    <p><b>Session:</b> ${session}</p>
    <p><b>Lead:</b> ${lead}</p>
  `;
}

function updateSummary() {
  document.getElementById("summary").innerHTML = `
    <p><b>India:</b> ${scores.India[0]} & ${scores.India[1]}</p>
    <p><b>Australia:</b> ${scores.Australia[0]} & ${scores.Australia[1]}</p>
  `;
}

function updateCommentary() {
  document.getElementById("commentary").innerHTML =
    "<h3>Commentary</h3>" +
    commentary.slice(-6).map(c => `<p>${c}</p>`).join("");
}

function checkResult(draw = false) {
  const indiaTotal = scores.India[0] + scores.India[1];
  const ausTotal = scores.Australia[0] + scores.Australia[1];

  let result = "Match Drawn";

  if (!draw) {
    if (indiaTotal > ausTotal)
      result = `India won by ${indiaTotal - ausTotal} runs`;
    else if (ausTotal > indiaTotal)
      result = `Australia won by ${10 - wickets} wickets`;
  }

  document.getElementById("teamName").textContent = result;
}

function resetMatch() {
  location.reload();
}

updateDisplay();