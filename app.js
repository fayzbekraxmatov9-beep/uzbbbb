const PLAYERS = [
  { id: 1, name: "K. Mbappé", pos: "FWD", ovr: 91, atk: 93, mid: 82, def: 38 },
  { id: 2, name: "E. Haaland", pos: "FWD", ovr: 91, atk: 94, mid: 75, def: 45 },
  { id: 3, name: "Vinícius Jr", pos: "FWD", ovr: 90, atk: 91, mid: 83, def: 32 },
  { id: 4, name: "L. Messi", pos: "FWD", ovr: 88, atk: 90, mid: 89, def: 34 },
  { id: 5, name: "C. Ronaldo", pos: "FWD", ovr: 86, atk: 88, mid: 76, def: 35 },
  { id: 6, name: "J. Bellingham", pos: "MID", ovr: 90, atk: 86, mid: 90, def: 78 },
  { id: 7, name: "Rodri", pos: "MID", ovr: 91, atk: 78, mid: 91, def: 87 },
  { id: 8, name: "K. De Bruyne", pos: "MID", ovr: 90, atk: 85, mid: 92, def: 64 },
  { id: 9, name: "F. Valverde", pos: "MID", ovr: 88, atk: 82, mid: 88, def: 82 },
  { id: 10, name: "Pedri", pos: "MID", ovr: 87, atk: 79, mid: 89, def: 70 },
  { id: 11, name: "V. van Dijk", pos: "DEF", ovr: 89, atk: 60, mid: 74, def: 91 },
  { id: 12, name: "Rúben Dias", pos: "DEF", ovr: 88, atk: 55, mid: 72, def: 90 },
  { id: 13, name: "W. Saliba", pos: "DEF", ovr: 87, atk: 54, mid: 73, def: 89 },
  { id: 14, name: "A. Hakimi", pos: "DEF", ovr: 86, atk: 78, mid: 81, def: 82 },
  { id: 15, name: "T. Hernández", pos: "DEF", ovr: 86, atk: 77, mid: 80, def: 83 },
  { id: 16, name: "T. Courtois", pos: "GK", ovr: 89, atk: 20, mid: 40, def: 89 },
  { id: 17, name: "Alisson", pos: "GK", ovr: 89, atk: 22, mid: 45, def: 89 },
  { id: 18, name: "G. Donnarumma", pos: "GK", ovr: 88, atk: 18, mid: 38, def: 88 }
];

const FORMATIONS = {
  "4-3-3": [
    { role: "GK", group: "GK", x: 50, y: 90 },
    { role: "LB", group: "DEF", x: 16, y: 72 },
    { role: "CB", group: "DEF", x: 38, y: 74 },
    { role: "CB", group: "DEF", x: 62, y: 74 },
    { role: "RB", group: "DEF", x: 84, y: 72 },
    { role: "CM", group: "MID", x: 26, y: 48 },
    { role: "CDM", group: "MID", x: 50, y: 54 },
    { role: "CM", group: "MID", x: 74, y: 48 },
    { role: "LW", group: "FWD", x: 20, y: 22 },
    { role: "ST", group: "FWD", x: 50, y: 16 },
    { role: "RW", group: "FWD", x: 80, y: 22 }
  ],
  "4-4-2": [
    { role: "GK", group: "GK", x: 50, y: 90 },
    { role: "LB", group: "DEF", x: 16, y: 72 },
    { role: "CB", group: "DEF", x: 38, y: 74 },
    { role: "CB", group: "DEF", x: 62, y: 74 },
    { role: "RB", group: "DEF", x: 84, y: 72 },
    { role: "LM", group: "MID", x: 16, y: 46 },
    { role: "CM", group: "MID", x: 38, y: 50 },
    { role: "CM", group: "MID", x: 62, y: 50 },
    { role: "RM", group: "MID", x: 84, y: 46 },
    { role: "ST", group: "FWD", x: 36, y: 20 },
    { role: "ST", group: "FWD", x: 64, y: 20 }
  ],
  "3-5-2": [
    { role: "GK", group: "GK", x: 50, y: 90 },
    { role: "CB", group: "DEF", x: 25, y: 73 },
    { role: "CB", group: "DEF", x: 50, y: 75 },
    { role: "CB", group: "DEF", x: 75, y: 73 },
    { role: "LM", group: "MID", x: 14, y: 46 },
    { role: "CM", group: "MID", x: 34, y: 50 },
    { role: "CAM", group: "MID", x: 50, y: 40 },
    { role: "CM", group: "MID", x: 66, y: 50 },
    { role: "RM", group: "MID", x: 86, y: 46 },
    { role: "ST", group: "FWD", x: 36, y: 18 },
    { role: "ST", group: "FWD", x: 64, y: 18 }
  ],
  "4-2-3-1": [
    { role: "GK", group: "GK", x: 50, y: 90 },
    { role: "LB", group: "DEF", x: 16, y: 72 },
    { role: "CB", group: "DEF", x: 38, y: 74 },
    { role: "CB", group: "DEF", x: 62, y: 74 },
    { role: "RB", group: "DEF", x: 84, y: 72 },
    { role: "CDM", group: "MID", x: 36, y: 54 },
    { role: "CDM", group: "MID", x: 64, y: 54 },
    { role: "LAM", group: "MID", x: 20, y: 34 },
    { role: "CAM", group: "MID", x: 50, y: 34 },
    { role: "RAM", group: "MID", x: 80, y: 34 },
    { role: "ST", group: "FWD", x: 50, y: 16 }
  ]
};

let currentFormation = "4-3-3";
let squad = Array(11).fill(null);
let selectedSlot = 0;

const pitchEl = document.getElementById("pitch");
const playerListEl = document.getElementById("player-list");
const formationSelect = document.getElementById("formation-select");
const searchInput = document.getElementById("search-input");
const posFilter = document.getElementById("pos-filter");

function saveState() {
  localStorage.setItem("dls27_squad", JSON.stringify({ currentFormation, squad }));
}

function loadState() {
  const saved = localStorage.getItem("dls27_squad");
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (FORMATIONS[data.currentFormation]) {
      currentFormation = data.currentFormation;
      formationSelect.value = currentFormation;
    }
    if (Array.isArray(data.squad) && data.squad.length === 11) {
      squad = data.squad;
    }
  } catch (e) {}
}

function renderPitch() {
  pitchEl.querySelectorAll(".slot").forEach((el) => el.remove());
  const slots = FORMATIONS[currentFormation];

  slots.forEach((slot, idx) => {
    const player = squad[idx];
    const div = document.createElement("div");
    div.className = "slot" + (selectedSlot === idx ? " selected" : "") + (player ? " filled" : "");
    div.style.left = slot.x + "%";
    div.style.top = slot.y + "%";

    if (player) {
      div.innerHTML = `
        <div class="slot-pos">${slot.role}</div>
        <div class="slot-ovr">${player.ovr}</div>
        <div class="slot-name">${player.name}</div>
      `;
    } else {
      div.innerHTML = `
        <div class="slot-pos">${slot.role}</div>
        <div class="slot-ovr">+</div>
        <div class="slot-name">Bo'sh</div>
      `;
    }

    div.addEventListener("click", () => {
      selectedSlot = idx;
      renderPitch();
    });
    pitchEl.appendChild(div);
  });

  updateStats();
}

function renderMarket() {
  const query = searchInput.value.toLowerCase();
  const pos = posFilter.value;
  const squadIds = new Set(squad.filter(Boolean).map((p) => p.id));

  playerListEl.innerHTML = "";
  PLAYERS.filter((p) => {
    const matchName = p.name.toLowerCase().includes(query);
    const matchPos = pos === "ALL" || p.pos === pos;
    return matchName && matchPos;
  }).forEach((player) => {
    const card = document.createElement("div");
    card.className = "player-card" + (squadIds.has(player.id) ? " in-squad" : "");
    card.innerHTML = `
      <div class="player-info">
        <div class="player-ovr">${player.ovr}</div>
        <div>
          <div class="player-name">${player.name}</div>
          <div class="player-meta">${player.pos}</div>
        </div>
      </div>
      <div class="player-stats">ATK ${player.atk} | MID ${player.mid} | DEF ${player.def}</div>
    `;

    card.addEventListener("click", () => {
      const existingIdx = squad.findIndex((p) => p && p.id === player.id);
      if (existingIdx !== -1) {
        squad[existingIdx] = null;
      }
      squad[selectedSlot] = player;
      const nextEmpty = squad.findIndex((p) => p === null);
      if (nextEmpty !== -1) selectedSlot = nextEmpty;
      saveState();
      renderPitch();
      renderMarket();
    });

    playerListEl.appendChild(card);
  });
}

function updateStats() {
  const filled = squad.filter(Boolean);
  const count = filled.length;
  document.getElementById("team-count").textContent = `${count}/11`;

  if (count === 0) {
    ["team-ovr", "team-atk", "team-mid", "team-def"].forEach((id) => {
      document.getElementById(id).textContent = "0";
    });
    return;
  }

  const avg = (key) => Math.round(filled.reduce((sum, p) => sum + p[key], 0) / count);
  document.getElementById("team-ovr").textContent = avg("ovr");
  document.getElementById("team-atk").textContent = avg("atk");
  document.getElementById("team-mid").textContent = avg("mid");
  document.getElementById("team-def").textContent = avg("def");
}

formationSelect.addEventListener("change", (e) => {
  currentFormation = e.target.value;
  saveState();
  renderPitch();
});

document.getElementById("auto-fill-btn").addEventListener("click", () => {
  const slots = FORMATIONS[currentFormation];
  const used = new Set();
  squad = slots.map((slot) => {
    const match = PLAYERS.find((p) => p.pos === slot.group && !used.has(p.id))
      || PLAYERS.find((p) => !used.has(p.id));
    if (match) used.add(match.id);
    return match || null;
  });
  saveState();
  renderPitch();
  renderMarket();
});

document.getElementById("clear-btn").addEventListener("click", () => {
  squad = Array(11).fill(null);
  selectedSlot = 0;
  saveState();
  renderPitch();
  renderMarket();
});

searchInput.addEventListener("input", renderMarket);
posFilter.addEventListener("change", renderMarket);

loadState();
renderPitch();
renderMarket();
