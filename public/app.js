const state = {
  rounds: [], currentRound: "", unitPrice: 100, settings: {}, teams: [], agents: [],
  matches: [], slips: [], cart: [], selectedTeamId: null, selectedMatchId: null,
  selectedAgentId: null, selectedSlipId: null, mobTab: "matches", zIndex: 10,
};

async function api(url, method = "GET", body = null) {
  const opts = { method, headers: { "Content-Type": "application/json" } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  return res.json();
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.getElementById("splash-screen").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    document.getElementById("login-user").focus();
  }, 900);

  document.getElementById("btn-login").addEventListener("click", doLogin);
  document.getElementById("login-pass").addEventListener("keydown", (e) => { if (e.key === "Enter") doLogin(); });
  document.getElementById("btn-login-exit").addEventListener("click", () => alert("ပိတ်ရန် Window ကို Close နှိပ်ပါ။"));

  initRibbonAndMDI(); initModals(); initSaleEvents(); initBroadcastEvents(); initMobileEvents();
});

async function doLogin() {
  const username = document.getElementById("login-user").value.trim();
  const password = document.getElementById("login-pass").value.trim();
  const res = await api("/api/login", "POST", { username, password });
  if (!res.ok) return alert("User Name သို့မဟုတ် Password မှားယွင်းနေပါသည်။");
  document.getElementById("login-screen").classList.add("hidden");
  await bootstrapData();
  if (window.innerWidth <= 768) showMobileShell();
  else { showDesktopShell(); openMdiWindow("matches"); }
}

function showDesktopShell() {
  document.getElementById("mobile-shell").classList.add("hidden");
  document.getElementById("main-shell").classList.remove("hidden");
}
function showMobileShell() {
  document.getElementById("main-shell").classList.add("hidden");
  document.getElementById("mobile-shell").classList.remove("hidden");
  renderMobileTab();
}
function refreshMobileIfActive() {
  if (!document.getElementById("mobile-shell").classList.contains("hidden")) renderMobileTab();
}

async function bootstrapData() {
  const data = await api("/api/bootstrap");
  state.rounds = data.rounds; state.settings = data.settings;
  state.teams = data.teams; state.agents = data.agents;
  state.unitPrice = Number(data.settings.unit_price || 100);
  if (!state.currentRound && state.rounds.length) state.currentRound = state.rounds[0].round_date;

  const lanUrl = `http://${data.server_info.ip}:${data.server_info.port}`;
  document.getElementById("mobile-url-badge").textContent = `📱 ${lanUrl}`;
  document.getElementById("info-lan-url").textContent = lanUrl;
  document.getElementById("global-unit-price").value = state.unitPrice;
  document.getElementById("set-user").value = state.settings.admin_user || "1";
  document.getElementById("set-pass").value = state.settings.admin_pass || "1";
  document.getElementById("set-unit-price").value = state.unitPrice;
  document.getElementById("set-body-comm").value = state.settings.default_body_comm || "2";
  document.getElementById("set-goal-comm").value = state.settings.default_goal_comm || "2";

  populateRoundSelects(); populateAgentSelects();
  await loadMatches(); renderTeamsGrid(); renderAgentsGrid(); refreshMobileIfActive();
}

function populateRoundSelects() {
  ["global-round-select", "slips-round", "mob-round-select"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = state.rounds.map((r) => `<option value="${r.round_date}">${r.round_date}</option>`).join("");
    el.value = state.currentRound;
  });
}

function populateAgentSelects() {
  document.getElementById("sale-agent").innerHTML = state.agents.filter((a) => a.active).map((a) => `<option value="${a.code}">${a.code} - ${a.name}</option>`).join("");
  document.getElementById("slips-agent").innerHTML = `<option value="--All--">--All--</option>` + state.agents.map((a) => `<option value="${a.code}">${a.code}</option>`).join("");
  document.getElementById("bc-target-agent").innerHTML = state.agents.filter((a) => a.phone || a.viber).map((a) => `<option value="${a.id}">${a.code} - ${a.name} (${a.phone || a.viber})</option>`).join("");
}

async function loadMatches() {
  state.matches = await api(`/api/matches?date=${encodeURIComponent(state.currentRound)}`);
  renderMatchesGrid(); renderScoresGrid(); renderSaleOddsGrid(); renderBroadcastLists(); refreshMobileIfActive();
}

function initRibbonAndMDI() {
  document.querySelectorAll(".ribbon-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".ribbon-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      ["home", "reports", "settings", "other"].forEach((p) => document.getElementById(`ribbon-${p}`).classList.toggle("hidden", p !== tab.dataset.tab));
    });
  });
  document.querySelectorAll("[data-open]").forEach((btn) => btn.addEventListener("click", () => openMdiWindow(btn.dataset.open)));
  document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => document.getElementById(`win-${btn.dataset.close}`).classList.add("hidden")));
  document.getElementById("btn-toggle-mobile").addEventListener("click", showMobileShell);
  document.getElementById("btn-toggle-desktop").addEventListener("click", showDesktopShell);

  document.getElementById("global-round-select").addEventListener("change", async (e) => {
    state.currentRound = e.target.value; populateRoundSelects();
    await loadMatches(); await loadSlips(); await loadLedger();
  });

  document.getElementById("act-new-round").addEventListener("click", async () => {
    if (!confirm("Are you sure to create new item?")) return;
    const d = prompt("အပတ်စဉ် နေ့စွဲထည့်ပါ (MM/DD/YYYY):", state.currentRound);
    if (!d) return;
    await api("/api/rounds", "POST", { round_date: d.trim(), unit_price: Number(document.getElementById("global-unit-price").value || 100) });
    state.currentRound = d.trim();
    await bootstrapData();
  });

  document.querySelectorAll(".mdi-win").forEach((win) => {
    win.addEventListener("mousedown", () => { win.style.zIndex = ++state.zIndex; });
    win.querySelector(".mdi-titlebar").addEventListener("mousedown", (e) => {
      if (e.target.tagName === "BUTTON") return;
      const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
      const mv = (ev) => { win.style.left = Math.max(0, ev.clientX - sx) + "px"; win.style.top = Math.max(0, ev.clientY - sy) + "px"; };
      const up = () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseup", up); };
      window.addEventListener("mousemove", mv); window.addEventListener("mouseup", up);
    });
  });
}

function openMdiWindow(key) {
  const mapped = key === "commission" ? "agents" : key;
  const win = document.getElementById(`win-${mapped}`);
  if (!win) return;
  win.classList.remove("hidden"); win.style.zIndex = ++state.zIndex;
  if (mapped === "slips") loadSlips();
  if (mapped === "ledger") loadLedger();
  if (mapped === "broadcast") renderBroadcastLists();
}

function renderTeamsGrid() {
  const qEn = document.getElementById("team-search-en").value.toLowerCase();
  const qMm = document.getElementById("team-search-mm").value.toLowerCase();
  const sortMode = document.querySelector("input[name='team-sort']:checked").value;
  const rows = state.teams.filter((t) => t.en_name.toLowerCase().includes(qEn) && t.mm_name.toLowerCase().includes(qMm))
    .sort((a, b) => (sortMode === "en" ? a.en_name.localeCompare(b.en_name) : a.mm_name.localeCompare(b.mm_name)));
  const tb = document.querySelector("#grid-teams tbody");
  tb.innerHTML = rows.map((t, i) => `<tr data-id="${t.id}" class="${state.selectedTeamId === t.id ? "selected" : ""}"><td>${i + 1}</td><td>${t.en_name}</td><td>${t.mm_name}</td><td>${t.net_name}</td></tr>`).join("");
  tb.querySelectorAll("tr").forEach((tr) => {
    tr.addEventListener("click", () => { state.selectedTeamId = Number(tr.dataset.id); renderTeamsGrid(); });
    tr.addEventListener("dblclick", () => openTeamModal(state.selectedTeamId));
  });
}

function renderMatchesGrid() {
  const tb = document.querySelector("#grid-matches tbody");
  tb.innerHTML = state.matches.map((m) => `
    <tr data-id="${m.id}" class="${state.selectedMatchId === m.id ? "selected" : ""}">
      <td>${m.match_no}</td><td>${m.match_time}</td>
      <td class="${m.fav_side === "home" ? "fav-red" : "dog-blue"}">${m.home_mm}</td><td>vs</td>
      <td class="${m.fav_side === "away" ? "fav-red" : "dog-blue"}">${m.away_mm}</td>
      <td>${m.hdp_text}</td><td>${m.ou_text}</td>
      <td><input type="checkbox" ${m.is_ended ? "checked" : ""} disabled /></td>
      <td><input type="checkbox" ${m.is_closed ? "checked" : ""} disabled /></td>
    </tr>`).join("");
  tb.querySelectorAll("tr").forEach((tr) => {
    tr.addEventListener("click", () => { state.selectedMatchId = Number(tr.dataset.id); renderMatchesGrid(); });
    tr.addEventListener("dblclick", () => openMatchModal(state.selectedMatchId));
  });
}

function renderScoresGrid() {
  const showMm = document.getElementById("scores-show-mm").checked;
  document.querySelector("#grid-scores tbody").innerHTML = state.matches.map((m) => `
    <tr data-id="${m.id}">
      <td>${m.match_no}</td><td>${showMm ? m.home_mm : m.home_en}</td>
      <td><input type="number" class="sc-home" value="${m.home_score ?? ""}" style="width:48px" /></td><td>vs</td>
      <td><input type="number" class="sc-away" value="${m.away_score ?? ""}" style="width:48px" /></td>
      <td>${showMm ? m.away_mm : m.away_en}</td>
      <td><input type="checkbox" class="sc-end" ${m.is_ended ? "checked" : ""} /></td>
      <td><input type="checkbox" class="sc-close" ${m.is_closed ? "checked" : ""} /></td>
    </tr>`).join("");
}

function renderAgentsGrid() {
  const tb = document.querySelector("#grid-agents tbody");
  tb.innerHTML = state.agents.map((a) => `
    <tr data-id="${a.id}" class="${state.selectedAgentId === a.id ? "selected" : ""}">
      <td>${a.code}</td><td>${a.name}</td><td>${a.phone}</td><td>${a.viber}</td>
      <td>${a.body_comm}%</td><td>${a.goal_comm}%</td><td>${a.maung_comm}%</td>
      <td><input type="checkbox" ${a.active ? "checked" : ""} disabled /></td>
    </tr>`).join("");
  tb.querySelectorAll("tr").forEach((tr) => {
    tr.addEventListener("click", () => { state.selectedAgentId = Number(tr.dataset.id); renderAgentsGrid(); });
    tr.addEventListener("dblclick", () => openAgentModal(state.selectedAgentId));
  });
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.querySelectorAll(".modal-box").forEach((m) => m.classList.add("hidden"));
}

function openTeamModal(id = null) {
  const t = state.teams.find((x) => x.id === id) || { id: "", en_name: "", mm_name: "", net_name: "" };
  document.getElementById("m-team-id").value = t.id; document.getElementById("m-team-en").value = t.en_name;
  document.getElementById("m-team-mm").value = t.mm_name; document.getElementById("m-team-net").value = t.net_name;
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.getElementById("modal-team").classList.remove("hidden");
}

function openMatchModal(id = null) {
  const opts = state.teams.map((t) => `<option value="${t.id}">${t.mm_name} (${t.en_name})</option>`).join("");
  document.getElementById("m-match-home").innerHTML = opts; document.getElementById("m-match-away").innerHTML = opts;
  const m = state.matches.find((x) => x.id === id);
  document.getElementById("m-match-id").value = m ? m.id : "";
  document.getElementById("m-match-league").value = m ? m.league : "ဘောလုံးပွဲ";
  document.getElementById("m-match-date").value = state.currentRound;
  document.getElementById("m-match-time").value = m ? m.match_time : "08:30 PM";
  if (m) { document.getElementById("m-match-home").value = m.home_team_id; document.getElementById("m-match-away").value = m.away_team_id; }
  else if (state.teams.length >= 2) { document.getElementById("m-match-home").value = state.teams[0].id; document.getElementById("m-match-away").value = state.teams[1].id; }
  document.getElementById("m-match-hdp-g").value = m ? m.hdp_goal : 0; document.getElementById("m-match-hdp-j").value = m ? m.hdp_juice : 0;
  document.getElementById("m-match-ou-g").value = m ? m.ou_goal : 2; document.getElementById("m-match-ou-j").value = m ? m.ou_juice : 0;
  document.querySelector(`input[name='m-fav-side'][value='${m ? m.fav_side : "home"}']`).checked = true;
  document.getElementById("m-match-cancel").checked = !!(m && m.is_cancelled);
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.getElementById("modal-match").classList.remove("hidden");
}

function openAgentModal(id = null) {
  const a = state.agents.find((x) => x.id === id) || { id: "", code: "", name: "", phone: "", viber: "", body_comm: 2, goal_comm: 2, maung_comm: 10, active: true };
  document.getElementById("m-ag-id").value = a.id; document.getElementById("m-ag-code").value = a.code;
  document.getElementById("m-ag-name").value = a.name; document.getElementById("m-ag-phone").value = a.phone;
  document.getElementById("m-ag-viber").value = a.viber; document.getElementById("m-ag-body").value = a.body_comm;
  document.getElementById("m-ag-goal").value = a.goal_comm; document.getElementById("m-ag-maung").value = a.maung_comm;
  document.getElementById("m-ag-active").checked = !!a.active;
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.getElementById("modal-agent").classList.remove("hidden");
}

function initModals() {
  document.getElementById("team-search-en").addEventListener("input", renderTeamsGrid);
  document.getElementById("team-search-mm").addEventListener("input", renderTeamsGrid);
  document.querySelectorAll("input[name='team-sort']").forEach((r) => r.addEventListener("change", renderTeamsGrid));
  document.getElementById("btn-team-add").addEventListener("click", () => openTeamModal());
  document.getElementById("btn-team-edit").addEventListener("click", () => state.selectedTeamId && openTeamModal(state.selectedTeamId));
  document.getElementById("btn-team-del").addEventListener("click", async () => {
    if (state.selectedTeamId && confirm("Are you sure to delete?")) { await api("/api/teams/delete", "POST", { id: state.selectedTeamId }); state.selectedTeamId = null; await bootstrapData(); }
  });
  document.getElementById("btn-m-team-ok").addEventListener("click", async () => {
    await api("/api/teams", "POST", { id: document.getElementById("m-team-id").value || null, en_name: document.getElementById("m-team-en").value, mm_name: document.getElementById("m-team-mm").value, net_name: document.getElementById("m-team-net").value });
    closeModal(); await bootstrapData();
  });

  document.getElementById("btn-match-add").addEventListener("click", () => openMatchModal());
  document.getElementById("btn-match-edit").addEventListener("click", () => state.selectedMatchId && openMatchModal(state.selectedMatchId));
  document.getElementById("btn-match-del").addEventListener("click", async () => {
    if (state.selectedMatchId && confirm("Sure to Delete?")) { await api("/api/matches/delete", "POST", { id: state.selectedMatchId }); state.selectedMatchId = null; await loadMatches(); }
  });
  document.getElementById("btn-match-send").addEventListener("click", () => openMdiWindow("broadcast"));
  document.getElementById("btn-match-print").addEventListener("click", () => window.print());
  document.getElementById("btn-m-match-save").addEventListener("click", async () => {
    await api("/api/matches", "POST", {
      id: document.getElementById("m-match-id").value || null, round_date: state.currentRound,
      league: document.getElementById("m-match-league").value, match_time: document.getElementById("m-match-time").value,
      home_team_id: document.getElementById("m-match-home").value, away_team_id: document.getElementById("m-match-away").value,
      fav_side: document.querySelector("input[name='m-fav-side']:checked").value,
      hdp_goal: document.getElementById("m-match-hdp-g").value, hdp_juice: document.getElementById("m-match-hdp-j").value,
      ou_goal: document.getElementById("m-match-ou-g").value, ou_juice: document.getElementById("m-match-ou-j").value,
      is_cancelled: document.getElementById("m-match-cancel").checked,
    });
    closeModal(); alert("Save succeeded"); await loadMatches();
  });

  document.getElementById("scores-show-mm").addEventListener("change", renderScoresGrid);
  document.getElementById("btn-scores-save").addEventListener("click", async () => {
    const scores = Array.from(document.querySelectorAll("#grid-scores tbody tr")).map((tr) => ({
      id: Number(tr.dataset.id),
      home_score: tr.querySelector(".sc-home").value === "" ? null : Number(tr.querySelector(".sc-home").value),
      away_score: tr.querySelector(".sc-away").value === "" ? null : Number(tr.querySelector(".sc-away").value),
      is_ended: tr.querySelector(".sc-end").checked, is_closed: tr.querySelector(".sc-close").checked,
    }));
    await api("/api/scores", "POST", { round_date: state.currentRound, scores });
    alert("ဂိုးရလဒ်များ သိမ်းဆည်းပြီး စလစ်များ ပြန်တွက်ပြီးပါပြီ။");
    await loadMatches(); await loadSlips();
  });

  document.getElementById("btn-agent-add").addEventListener("click", () => openAgentModal());
  document.getElementById("btn-agent-edit").addEventListener("click", () => state.selectedAgentId && openAgentModal(state.selectedAgentId));
  document.getElementById("btn-agent-del").addEventListener("click", async () => {
    if (state.selectedAgentId && confirm("Are you sure to delete?")) { await api("/api/agents/delete", "POST", { id: state.selectedAgentId }); state.selectedAgentId = null; await bootstrapData(); }
  });
  document.getElementById("btn-agent-broadcast").addEventListener("click", () => openMdiWindow("broadcast"));
  document.getElementById("btn-m-ag-save").addEventListener("click", async () => {
    await api("/api/agents", "POST", {
      id: document.getElementById("m-ag-id").value || null, code: document.getElementById("m-ag-code").value,
      name: document.getElementById("m-ag-name").value, phone: document.getElementById("m-ag-phone").value,
      viber: document.getElementById("m-ag-viber").value, body_comm: document.getElementById("m-ag-body").value,
      goal_comm: document.getElementById("m-ag-goal").value, maung_comm: document.getElementById("m-ag-maung").value,
      active: document.getElementById("m-ag-active").checked,
    });
    closeModal(); await bootstrapData();
  });

  document.getElementById("btn-settings-save").addEventListener("click", async () => {
    await api("/api/settings", "POST", {
      admin_user: document.getElementById("set-user").value, admin_pass: document.getElementById("set-pass").value,
      unit_price: Number(document.getElementById("set-unit-price").value),
      default_body_comm: Number(document.getElementById("set-body-comm").value),
      default_goal_comm: Number(document.getElementById("set-goal-comm").value),
    });
    alert("Settings saved"); await bootstrapData();
  });
}

function renderSaleOddsGrid() {
  const tb = document.querySelector("#grid-sale-odds tbody");
  tb.innerHTML = state.matches.map((m) => `<tr>
    <td>${m.match_no}</td><td>${m.match_time}</td><td>${m.hdp_text}</td>
    <td class="${m.fav_side === "home" ? "fav-red" : "dog-blue"} pick-cell" data-no="${m.match_no}" data-side="home">${m.home_mm}</td>
    <td class="${m.fav_side === "away" ? "fav-red" : "dog-blue"} pick-cell" data-no="${m.match_no}" data-side="away">${m.away_mm}</td>
    <td>${m.ou_text}</td><td class="pick-cell" data-no="${m.match_no}" data-side="over">⬆️ Over</td><td class="pick-cell" data-no="${m.match_no}" data-side="under">⬇️ Under</td>
  </tr>`).join("");
  tb.querySelectorAll(".pick-cell").forEach((td) => td.addEventListener("click", () => {
    document.getElementById("sale-match-no").value = td.dataset.no;
    document.getElementById("sale-side").value = td.dataset.side;
  }));
}

function initSaleEvents() {
  document.getElementById("btn-sale-add-leg").addEventListener("click", () => {
    const no = Number(document.getElementById("sale-match-no").value), side = document.getElementById("sale-side").value;
    const units = Number(document.getElementById("sale-units").value || 100), mode = document.getElementById("sale-mode").value;
    const m = state.matches.find((x) => x.match_no === no);
    if (!m) return alert("ပွဲစဉ်နံပါတ် မတွေ့ပါ။");
    const ag = state.agents.find((a) => a.code === document.getElementById("sale-agent").value) || { body_comm: 2, goal_comm: 2, maung_comm: 10 };
    const isGoal = side === "over" || side === "under";
    const commPct = mode === "Maung" ? ag.maung_comm : isGoal ? ag.goal_comm : ag.body_comm;
    const labelMap = { home: m.home_mm, away: m.away_mm, over: "Over", under: "Under" };
    state.cart.push({ match_id: m.id, match_label: `${m.home_mm} vs ${m.away_mm}`, bet_type: mode === "Maung" ? "မောင်း" : isGoal ? "ဂိုးပေါင်း" : "ဘော်ဒီ", selection: side, team_side_label: labelMap[side], units, hdp_display: isGoal ? m.ou_text : m.hdp_text, comm_rate: commPct });
    renderSaleCart();
  });
  document.getElementById("sale-mode").addEventListener("change", renderSaleCart);
  document.getElementById("btn-sale-clear").addEventListener("click", () => { state.cart = []; renderSaleCart(); });
  document.getElementById("btn-sale-save").addEventListener("click", async () => {
    if (!state.cart.length) return alert("ဘောင်ချာထဲတွင် ပွဲစဉ်ထည့်ပါ။");
    const c = computeSaleTotals();
    const res = await api("/api/slips", "POST", {
      round_date: state.currentRound, agent_code: document.getElementById("sale-agent").value,
      bet_mode: document.getElementById("sale-mode").value, total_units: c.totalUnits,
      gross_amount: c.gross, comm_amount: c.comm, net_amount: c.net, items: state.cart,
    });
    alert(`စလစ်နံပါတ် ${res.slip_no} သိမ်းဆည်းပြီးပါပြီ။`);
    state.cart = []; renderSaleCart(); await loadSlips();
  });
}

function computeSaleTotals() {
  const mode = document.getElementById("sale-mode").value, up = Number(document.getElementById("global-unit-price").value || 100);
  let totalUnits = 0, comm = 0;
  if (mode === "Maung" && state.cart.length) { totalUnits = state.cart[0].units; comm = (totalUnits * up * state.cart[0].comm_rate) / 100; }
  else state.cart.forEach((it) => { totalUnits += it.units; comm += (it.units * up * it.comm_rate) / 100; });
  const gross = totalUnits * up;
  return { totalUnits, gross, comm, net: gross - comm };
}

function renderSaleCart() {
  document.querySelector("#grid-sale-cart tbody").innerHTML = state.cart.map((it, idx) => `<tr>
    <td>${it.bet_type}</td><td>${it.match_label}</td><td>${it.team_side_label}</td>
    <td>${it.units}</td><td>${it.hdp_display}</td><td>${it.comm_rate}%</td>
    <td><button onclick="removeCartItem(${idx})">✕</button></td></tr>`).join("");
  const c = computeSaleTotals();
  document.getElementById("sum-units").textContent = c.totalUnits.toLocaleString();
  document.getElementById("sum-comm").textContent = c.comm.toLocaleString();
  document.getElementById("sum-net").textContent = c.net.toLocaleString();
}
function removeCartItem(idx) { state.cart.splice(idx, 1); renderSaleCart(); }

async function loadSlips() {
  const rDate = document.getElementById("slips-round").value || state.currentRound;
  const ag = document.getElementById("slips-agent").value || "--All--";
  const sno = document.getElementById("slips-no-filter").value || "";
  state.slips = await api(`/api/slips?date=${encodeURIComponent(rDate)}&agent=${encodeURIComponent(ag)}&slip_no=${encodeURIComponent(sno)}`);
  const tb = document.querySelector("#grid-slips-master tbody");
  let sumU = 0, sumNet = 0, sumPay = 0;
  tb.innerHTML = state.slips.map((s) => {
    sumU += s.total_units; sumNet += s.net_amount; sumPay += s.payout_amount;
    return `<tr data-id="${s.id}" class="${state.selectedSlipId === s.id ? "selected" : ""}">
      <td>${s.round_date}</td><td>${s.created_time}</td><td>${s.agent_code}</td><td>${s.slip_no}</td>
      <td>${s.total_units.toLocaleString()}</td><td>${s.net_amount.toLocaleString()}</td>
      <td>${s.payout_amount.toLocaleString()}</td><td>${s.item_count}</td><td>${s.bet_mode}</td></tr>`;
  }).join("");
  document.getElementById("slips-totals-row").innerHTML = `<td colspan="4">စုစုပေါင်း</td><td>${sumU.toLocaleString()}</td><td>${sumNet.toLocaleString()}</td><td>${sumPay.toLocaleString()}</td><td colspan="2"></td>`;
  tb.querySelectorAll("tr").forEach((tr) => tr.addEventListener("click", () => {
    state.selectedSlipId = Number(tr.dataset.id); renderSlipDetail();
    tb.querySelectorAll("tr").forEach((r) => r.classList.toggle("selected", Number(r.dataset.id) === state.selectedSlipId));
  }));
  renderSlipDetail();
}

function renderSlipDetail() {
  const slip = state.slips.find((s) => s.id === state.selectedSlipId) || state.slips[0];
  document.querySelector("#grid-slips-detail tbody").innerHTML = slip ? slip.items.map((it) => `<tr>
    <td>${it.match_label}</td><td>${it.bet_type}</td><td>${it.selection}</td><td>${it.units}</td><td>${it.hdp_display}</td><td>${it.result_status}</td><td>${it.result_amount}</td></tr>`).join("") : "";
}

async function loadLedger() {
  const rows = await api(`/api/ledger?date=${encodeURIComponent(state.currentRound)}`);
  document.querySelector("#grid-ledger tbody").innerHTML = rows.map((r) => {
    const p = r.sum_net - r.sum_payout;
    return `<tr><td>${r.agent_code}</td><td>${r.slip_count}</td><td>${r.sum_units.toLocaleString()}</td><td>${r.sum_gross.toLocaleString()}</td><td>${r.sum_comm.toLocaleString()}</td><td>${r.sum_net.toLocaleString()}</td><td>${r.sum_payout.toLocaleString()}</td><td class="${p >= 0 ? "text-blue" : "fav-red"}">${p.toLocaleString()}</td></tr>`;
  }).join("");
}

function renderBroadcastLists() {
  document.querySelector("#grid-bc-agents tbody").innerHTML = state.agents.filter((a) => a.code !== "CASH").map((a) => `
    <tr><td><input type="checkbox" class="bc-ag-chk" data-id="${a.id}" checked /></td><td>${a.code}</td><td>${a.name}</td><td>${a.phone || a.viber || "-"}</td><td>B:${a.body_comm}% / M:${a.maung_comm}%</td></tr>`).join("");
  const mTb = document.querySelector("#grid-bc-matches tbody");
  mTb.innerHTML = state.matches.map((m) => `
    <tr><td><input type="checkbox" class="bc-m-chk" data-id="${m.id}" checked /></td><td>${m.match_no}</td><td>${m.home_mm} vs ${m.away_mm}</td><td>${m.fav_side === "home" ? "(အိမ်) " : "(ဝေး) "}${m.hdp_text}</td><td>${m.ou_text}</td></tr>`).join("");
  mTb.querySelectorAll(".bc-m-chk").forEach((c) => c.addEventListener("change", updateBroadcastPreview));
  updateBroadcastPreview();
}

function buildOddsMessageText() {
  const ids = Array.from(document.querySelectorAll(".bc-m-chk:checked")).map((c) => Number(c.dataset.id));
  const list = ids.length ? state.matches.filter((m) => ids.includes(m.id)) : state.matches;
  const lines = [`⚽ နေ့စဉ်ပေါက်ကြေး (${state.currentRound})`, `━━━━━━━━━━━━━━━━━━━━`];
  list.forEach((m) => {
    lines.push(`${m.match_no}. [${m.match_time}] ${m.fav_side === "home" ? "🔴" : ""}${m.home_mm} vs ${m.fav_side === "away" ? "🔴" : ""}${m.away_mm}`);
    lines.push(`   👉 ဘော်ဒီ: ${m.hdp_text} | ဂိုးပေါင်း: ${m.ou_text}`);
  });
  lines.push(`━━━━━━━━━━━━━━━━━━━━`, `🔴 = အပေးအသင်း | ယူနစ်ဈေး: ${state.unitPrice}`);
  return lines.join("\n");
}

function updateBroadcastPreview() { document.getElementById("bc-preview-text").value = buildOddsMessageText(); }
function sendViaViber(phone, text) { window.location.href = `viber://forward?text=${encodeURIComponent(text)}`; }
function sendViaSms(phone, text) { window.location.href = `sms:${(phone || "").replace(/\s+/g, "")}?body=${encodeURIComponent(text)}`; }

function initBroadcastEvents() {
  document.getElementById("btn-slips-refresh").addEventListener("click", loadSlips);
  document.getElementById("btn-slips-print").addEventListener("click", () => window.print());
  document.getElementById("btn-ledger-refresh").addEventListener("click", loadLedger);
  document.getElementById("bc-check-all-agents").addEventListener("change", (e) => document.querySelectorAll(".bc-ag-chk").forEach((c) => (c.checked = e.target.checked)));
  document.getElementById("bc-check-all-matches").addEventListener("change", (e) => { document.querySelectorAll(".bc-m-chk").forEach((c) => (c.checked = e.target.checked)); updateBroadcastPreview(); });
  document.getElementById("btn-bc-copy").addEventListener("click", async () => { await navigator.clipboard.writeText(document.getElementById("bc-preview-text").value); alert("ပေါက်ကြေးစာသား Copy ကူးပြီးပါပြီ။"); });
  document.getElementById("btn-bc-viber").addEventListener("click", () => sendViaViber("", document.getElementById("bc-preview-text").value));
  document.getElementById("btn-bc-sms").addEventListener("click", () => {
    const ag = state.agents.find((a) => a.id === Number(document.getElementById("bc-target-agent").value));
    if (!ag || !ag.phone) return alert("ဖုန်းနံပါတ်ရှိသော ကိုယ်စားလှယ်ကို ရွေးပါ။");
    sendViaSms(ag.phone, document.getElementById("bc-preview-text").value);
  });
  document.getElementById("btn-slips-sms").addEventListener("click", () => {
    const slip = state.slips.find((s) => s.id === state.selectedSlipId) || state.slips[0];
    if (!slip) return;
    const ag = state.agents.find((a) => a.code === slip.agent_code);
    sendViaSms(ag ? ag.phone : "", `Slip #${slip.slip_no} (${slip.round_date})\nAgent: ${slip.agent_code}\nNet: ${slip.net_amount}\nPayout: ${slip.payout_amount}`);
  });
  document.getElementById("btn-slips-viber").addEventListener("click", () => {
    const slip = state.slips.find((s) => s.id === state.selectedSlipId) || state.slips[0];
    if (slip) sendViaViber("", `Slip #${slip.slip_no} (${slip.round_date})\nAgent: ${slip.agent_code}\nNet: ${slip.net_amount}\nPayout: ${slip.payout_amount}`);
  });
}

function initMobileEvents() {
  document.querySelectorAll(".mob-tab").forEach((btn) => btn.addEventListener("click", () => {
    document.querySelectorAll(".mob-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active"); state.mobTab = btn.dataset.mob; renderMobileTab();
  }));
  document.getElementById("mob-round-select").addEventListener("change", async (e) => {
    state.currentRound = e.target.value; populateRoundSelects(); await loadMatches();
  });
}

function renderMobileTab() {
  const box = document.getElementById("mob-content");
  if (state.mobTab === "matches") {
    box.innerHTML = `<div class="mob-card"><div style="display:flex;justify-content:space-between;align-items:center;"><h4>📋 ပွဲစဉ်များ (${state.currentRound})</h4><button class="btn-win btn-green" onclick="openMatchModal()">➕ ပွဲထည့်</button></div>` +
      state.matches.map((m) => `<div style="border-top:1px solid #e1ebf6;padding:8px 0;display:flex;justify-content:space-between;align-items:center;">
        <div><div><b>${m.match_no}.</b> <span class="${m.fav_side === "home" ? "fav-red" : "dog-blue"}">${m.home_mm}</span> vs <span class="${m.fav_side === "away" ? "fav-red" : "dog-blue"}">${m.away_mm}</span></div>
        <small>${m.match_time} | HDP: <b>${m.hdp_text}</b> | O/U: <b>${m.ou_text}</b></small></div><button class="btn-win" onclick="openMatchModal(${m.id})">✏️</button></div>`).join("") + `</div>`;
  } else if (state.mobTab === "broadcast") {
    const opts = state.agents.filter((a) => a.phone || a.viber).map((a) => `<option value="${a.phone || a.viber}">${a.code} - ${a.name} (${a.phone || a.viber})</option>`).join("");
    box.innerHTML = `<div class="mob-card"><h4>📲 Viber / SMS ဖြင့် ပေါက်ကြေးပို့ရန်</h4>
      <select id="mob-bc-ag" style="width:100%;padding:6px;margin-bottom:8px;">${opts}</select>
      <textarea id="mob-bc-txt" rows="10" style="width:100%;padding:8px;">${buildOddsMessageText()}</textarea>
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
        <button class="btn-win btn-purple" onclick="sendViaViber('', document.getElementById('mob-bc-txt').value)">📲 Viber ပို့</button>
        <button class="btn-win btn-blue" onclick="sendViaSms(document.getElementById('mob-bc-ag').value, document.getElementById('mob-bc-txt').value)">💬 SMS ပို့</button>
        <button class="btn-win" onclick="navigator.clipboard.writeText(document.getElementById('mob-bc-txt').value).then(()=>alert('Copied!'))">📋 Copy</button>
      </div></div>`;
  } else if (state.mobTab === "agents") {
    box.innerHTML = `<div class="mob-card"><div style="display:flex;justify-content:space-between;align-items:center;"><h4>👤 ကိုယ်စားလှယ်နှင့် ကော်မရှင်</h4><button class="btn-win btn-green" onclick="openAgentModal()">➕ ထည့်</button></div>` +
      state.agents.map((a) => `<div style="border-top:1px solid #e1ebf6;padding:8px 0;display:flex;justify-content:space-between;align-items:center;"><div><b>${a.code}</b> - ${a.name}<br/><small>📞 ${a.phone || "-"} | Body:${a.body_comm}% Maung:${a.maung_comm}%</small></div><button class="btn-win" onclick="openAgentModal(${a.id})">✏️</button></div>`).join("") + `</div>`;
  } else if (state.mobTab === "sale") {
    box.innerHTML = `<div class="mob-card"><h4>⚽ အရောင်း</h4><button class="btn-win btn-blue" onclick="showDesktopShell();openMdiWindow('sale');">Sale ဖွင့်ရန်</button></div>`;
  } else {
    loadSlips().then(() => {
      box.innerHTML = `<div class="mob-card"><h4>🧾 ဘောင်ချာ (${state.slips.length})</h4>` +
        (state.slips.map((s) => `<div style="border-top:1px solid #e1ebf6;padding:6px 0;"><b>#${s.slip_no}</b> (${s.agent_code}) | Net: ${s.net_amount.toLocaleString()} | Pay: ${s.payout_amount.toLocaleString()}</div>`).join("") || "<p>စလစ်မရှိသေးပါ။</p>") + `</div>`;
    });
  }
}