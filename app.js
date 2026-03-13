// ============================================================================
// Argen Monitor — app.js
// ----------------------------------------------------------------------------
// Aplicacion principal. Vanilla JS, 4 vistas con tabs + modal de perfil.
//
// Estructura:
//   1. IMPORTS Y DATOS
//   2. ESTADO
//   3. DOM REFS
//   4. UTILIDADES
//   5. RENDER — Inicio, Legisladores, Bloques, Votaciones, Perfil modal
//   6. EVENTOS
//   7. BOOTSTRAP
// ============================================================================

import { deputyLawmakers } from "./deputies-data.js";
import { senatorLawmakers } from "./senators-data.js";
import { issueTopics } from "./issues-data.js";

// ----------------------------------------------------------------------------
// 1. DATOS
// ----------------------------------------------------------------------------

// Roster combinado: 257 diputados oficiales + 72 senadores.
const lawmakers = [...deputyLawmakers, ...senatorLawmakers];

// Fuentes oficiales (se muestran en el footer)
const sources = [
  { title: "HCDN Nomina", url: "https://www.hcdn.gob.ar/diputados/" },
  { title: "HCDN Votaciones", url: "https://votaciones.hcdn.gob.ar/" },
  { title: "Senado Bloques", url: "https://www.senado.gob.ar/senadores/listados/agrupados-por-bloques" },
];

const topicLabels = {
  economia: "Economia",
  jubilaciones: "Jubilaciones",
  universidades: "Universidades",
  transparencia: "Transparencia",
  provincias: "Provincias",
};

// Colores por bloque para el scatter map
const blocColors = {
  "La Libertad Avanza": "#6fd3ff",
  "Union por la Patria": "#ff7c72",
  "UCR": "#ffe082",
  "PRO": "#a78bfa",
  "Encuentro Federal": "#7cf0be",
  "Coalicion Civica - ARI": "#f0a070",
  "Innovacion Federal": "#80d0c0",
  "Por Santa Cruz": "#c090ff",
  "Hacemos Coalicion Federal": "#90d8a0",
  "Movimiento Popular Neuquino": "#d0c870",
  "Produccion y Trabajo": "#70b8e0",
  "CREO": "#e0a0d0",
  "Buenos Aires Libre": "#a0d0f0",
  "Independencia": "#d0b090",
};

// Twitter handles de legisladores conocidos
const twitterHandles = {
  "espert-jose-luis": "jaboraespert",
  "milei-karina-noemi": "KarinaMileiOk",
  "menem-martin-ignacio": "MartinMenemOk",
  "pettovello-sandra-ines": "PettovelloSan",
  "villarruel-victoria-eugenia": "VilsarruelOk",
  "atauche": "EAtauche",
  "mayans": "JoseMayansOK",
  "abdala": "bartoabdala",
  "bullrich-patricia": "PatoBullrich",
  "juez-luis": "LuisJuez",
  "losada-carolina": "CaroLosada",
  "recalde-mariano": "mariaborecalde",
  "capitanich-jorge": "jaborecapitanich",
  "fernandez-sagasti-anabel": "anaborelfsa",
  "paoltroni-francisco": "FPaoltroni",
  "suarez-rodolfo": "raborodsuarez",
  "di-tullio-juliana": "JuliDiTullio",
  "wolff-waldo-ezequiel": "waldowolff",
  "tetaz-martin": "martintetaz",
  "bregman-myriam-teresa": "myriambregman",
  "del-cano-nicolas": "NicolasdelCano",
  "chiesa-cristian-ariel": "cristianchiesa",
  "massa-sergio-tomas": "SergioMassa",
  "llaryora-martin": "MartinLlaryora",
  "morales-gerardo-ruben-antonio": "GerardoMorales",
  "frigerio-rogelio": "RogelioFriwordo",
  "laspina-luciano-andres": "laboraspina",
  "lopez-murphy-ricardo-hipolito": "raboricardo_LM",
};

// Demo declarations
const demoDeclarations = [
  { memberId: "espert-jose-luis", type: "Tweet", date: "2026-03-12", text: "La modernización laboral es clave para generar empleo genuino. Argentina necesita reglas claras y flexibilidad para competir. El proyecto avanza." },
  { memberId: "bregman-myriam-teresa", type: "Tweet", date: "2026-03-12", text: "El ajuste sobre jubilaciones es inaceptable. Los jubilados no son la variable de ajuste del gobierno. Vamos a dar pelea en el recinto." },
  { memberId: "vischi-eduardo", type: "Entrevista", date: "2026-03-11", text: "Hay margen para un acuerdo en financiamiento universitario si el gobierno acepta la fórmula de actualización. Estamos trabajando en eso con varios bloques." },
  { memberId: "atauche", type: "Declaracion", date: "2026-03-11", text: "Desde el bloque La Libertad Avanza en Senado acompañamos el proyecto de ficha limpia. Es fundamental para la transparencia electoral." },
  { memberId: "tetaz-martin", type: "Tweet", date: "2026-03-11", text: "Los números del presupuesto 2026 no cierran sin una reforma impositiva real. Proponemos reducir impuestos distorsivos, no agregar parches." },
  { memberId: "mayans", type: "Entrevista", date: "2026-03-10", text: "El DNU de facultades delegadas es un atropello institucional. Desde Unión por la Patria vamos a impugnar cada artículo inconstitucional." },
  { memberId: "del-cano-nicolas", type: "Tweet", date: "2026-03-10", text: "Emergencia pediátrica: mientras el gobierno recorta, los hospitales pediátricos no dan abasto. Presentamos proyecto de emergencia sanitaria." },
  { memberId: "goerling-lara-enrique", type: "Declaracion", date: "2026-03-10", text: "Acompañamos la emergencia en discapacidad. Es una deuda del Estado que trasciende partidos. El Frente Pro va a votar a favor del proyecto." },
  { memberId: "wolff-waldo-ezequiel", type: "Tweet", date: "2026-03-09", text: "Ficha limpia avanza. Los argentinos merecen que sus representantes no tengan causas penales. Es sentido común, no ideología." },
  { memberId: "massa-sergio-tomas", type: "Entrevista", date: "2026-03-09", text: "El acuerdo Mercosur-UE tal como está perjudica a la industria nacional. Pedimos renegociación de plazos y salvaguardas sectoriales." },
  { memberId: "abdala", type: "Tweet", date: "2026-03-08", text: "San Luis necesita la suspensión de las PASO para ahorrar recursos y enfocarnos en las generales. El proyecto de suspensión tiene consenso." },
  { memberId: "chiesa-cristian-ariel", type: "Tweet", date: "2026-03-08", text: "Caso $LIBRA: exigimos transparencia total sobre qué funcionarios promovieron la criptomoneda. Hay que investigar hasta las últimas consecuencias." },
  { memberId: "laspina-luciano-andres", type: "Declaracion", date: "2026-03-07", text: "El proyecto de inocencia fiscal protege a los contribuyentes de buena fe. Nadie debería ser culpable hasta que se demuestre lo contrario ante la AFIP." },
  { memberId: "bregman-myriam-teresa", type: "Tweet", date: "2026-03-07", text: "Juicio en ausencia: una herramienta peligrosa que puede usarse contra cualquiera. Nos oponemos a legislar con el código penal en caliente." },
  { memberId: "morales-gerardo-ruben-antonio", type: "Entrevista", date: "2026-03-06", text: "La emergencia en Bahía Blanca debe ser declarada cuanto antes. Las familias afectadas no pueden esperar la burocracia legislativa." },
  { memberId: "lopez-murphy-ricardo-hipolito", type: "Tweet", date: "2026-03-06", text: "El presupuesto 2026 debe reducir el gasto público al 25% del PBI. Es la única forma de bajar impuestos sin emisión." },
  { memberId: "frigerio-rogelio", type: "Declaracion", date: "2026-03-05", text: "Desde Encuentro Federal buscamos puentes. La modernización laboral necesita consenso de todos los sectores, no una imposición del Ejecutivo." },
  { memberId: "del-cano-nicolas", type: "Tweet", date: "2026-03-05", text: "Suspensión de las PASO: otro manotazo del oficialismo contra la participación ciudadana. Las primarias son un derecho, no un gasto." },
];

// Fallback: genera un color determinista a partir de un string
function hashColor(str) {
  const palette = ["#6fd3ff", "#ff7c72", "#ffe082", "#7cf0be", "#ffb074", "#a78bfa", "#92f7d8", "#ff9f9a", "#80d0c0", "#f0a070"];
  let h = 0;
  for (let i = 0; i < str.length; i++) h += str.charCodeAt(i) * (i + 3);
  return palette[h % palette.length];
}

function getBlocColor(bloc) {
  return blocColors[bloc] || hashColor(bloc);
}

// ----------------------------------------------------------------------------
// 2. ESTADO
// ----------------------------------------------------------------------------

const state = {
  activeTab: "inicio",        // inicio | legisladores | bloques | votaciones | declaraciones
  legSort: { key: "name", dir: "asc" },
  selectedBlocName: null,      // bloque seleccionado en tab bloques
  selectedIssueId: null,       // tema seleccionado en tab votaciones
  mapChamber: "all",           // filtro de camara para scatter
  legFilters: { search: "", chamber: "all", bloc: "all", province: "all" },
  declFilters: { search: "", bloc: "all", type: "all" },
};

// ----------------------------------------------------------------------------
// 3. DOM REFS
// ----------------------------------------------------------------------------

const $ = (id) => document.getElementById(id);

const dom = {
  heroSearch: $("heroSearch"),
  heroResults: $("heroResults"),
  recentVotes: $("recentVotes"),
  declSearch: $("declSearch"),
  declBloc: $("declBloc"),
  declType: $("declType"),
  declCount: $("declCount"),
  declFeed: $("declFeed"),
  legSearch: $("legSearch"),
  legChamber: $("legChamber"),
  legBloc: $("legBloc"),
  legProvince: $("legProvince"),
  legCount: $("legCount"),
  legBody: $("legBody"),
  legTable: $("legTable"),
  blocBars: $("blocBars"),
  bubbleChart: $("bubbleChart"),
  mapChamber: $("mapChamber"),
  blocMembers: $("blocMembers"),
  issueList: $("issueList"),
  votacionesMain: $("votacionesMain"),
  profileModal: $("profileModal"),
  profileContent: $("profileContent"),
  modalClose: $("modalClose"),
};

// ----------------------------------------------------------------------------
// 4. UTILIDADES
// ----------------------------------------------------------------------------

function normalize(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function unique(arr) { return [...new Set(arr)]; }

function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// Clase de chip segun posicion de voto
function voteChipClass(position) {
  const p = position.toLowerCase();
  if (p.includes("favor")) return "chip-green";
  if (p.includes("contra")) return "chip-red";
  if (p.includes("abst")) return "chip-yellow";
  if (p.includes("ausente") || p.includes("sin registro")) return "chip-gray";
  return "chip-yellow";
}

// Genera un SVG avatar como fallback cuando no hay foto
function avatarUri(member) {
  const color = getBlocColor(member.bloc);
  const initials = member.name.split(" ").slice(0, 2).map(w => w[0]).join("");
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="40" fill="${color}" fill-opacity="0.3"/>
      <text x="40" y="46" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#eff8ff">${initials}</text>
    </svg>
  `)}`;
}

function photoSrc(member) {
  return member.photo || avatarUri(member);
}

function photoLargeSrc(member) {
  return member.photoLarge || member.photo || avatarUri(member);
}

// Busca un legislador por id en el roster
function findMember(id) {
  return lawmakers.find(m => m.id === id) || null;
}

// Obtiene la posicion de un diputado en un tema legislativo
function memberIssuePosition(memberId, issue) {
  return issue?.positions?.[memberId] || null;
}

// Obtiene la evidencia (desglose de votos) de un diputado en un tema
function memberIssueEvidence(memberId, issue) {
  return issue?.evidenceByMember?.[memberId] || null;
}

// ----------------------------------------------------------------------------
// 5. RENDER
// ----------------------------------------------------------------------------

// --- Tab INICIO ---

function renderInicio() {
  renderRecentVotes();
}

function renderRecentVotes() {
  // Mostramos las ultimas votaciones reales (issues) como cards
  const recent = issueTopics.slice(0, 6);
  dom.recentVotes.innerHTML = recent.map(issue => {
    const favor = issue.counts["A favor"] || 0;
    const contra = issue.counts["En contra"] || 0;
    const absent = (issue.counts["Ausente"] || 0) + (issue.counts["Sin registro"] || 0);
    const total = favor + contra + absent || 1;
    const resultLabel = issue.result === "AFIRMATIVO" ? "Aprobado" : issue.result === "NEGATIVO" ? "Rechazado" : issue.result;
    const resultClass = issue.result === "AFIRMATIVO" ? "chip-green" : issue.result === "NEGATIVO" ? "chip-red" : "chip-yellow";

    return `
      <article class="vote-card" data-issue-id="${issue.id}">
        <div>
          <p class="vote-card-title">${issue.label}</p>
          <p class="vote-card-meta">${formatDate(issue.latestVoteDate)} · ${issue.recentVoteCount} votaciones nominales · <span class="chip ${resultClass}">${resultLabel}</span></p>
        </div>
        <div class="vote-bar-wrap">
          <span class="vote-bar-label-green">${favor}</span>
          <div class="vote-bar">
            <div class="vote-bar-favor" style="width:${(favor/total)*100}%"></div>
            <div class="vote-bar-contra" style="width:${(contra/total)*100}%"></div>
            <div class="vote-bar-absent" style="width:${(absent/total)*100}%"></div>
          </div>
          <span class="vote-bar-label-red">${contra}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderHeroSearch(query) {
  if (!query || query.length < 2) {
    dom.heroResults.innerHTML = "";
    return;
  }
  const q = normalize(query);
  const matches = lawmakers.filter(m => {
    const blob = normalize(`${m.name} ${m.province} ${m.bloc}`);
    return blob.includes(q);
  }).slice(0, 8);

  dom.heroResults.innerHTML = matches.map(m => `
    <div class="hero-result-item" data-member-id="${m.id}">
      <img src="${photoSrc(m)}" alt="">
      <div>
        <p class="hero-result-name">${m.name}</p>
        <p class="hero-result-meta">${m.bloc} · ${m.province} · ${m.chamber}</p>
      </div>
    </div>
  `).join("");
}

// --- Tab LEGISLADORES ---

function populateLegFilters() {
  const chambers = unique(lawmakers.map(m => m.chamber)).sort();
  const blocs = unique(lawmakers.map(m => m.bloc)).sort();
  const provinces = unique(lawmakers.map(m => m.province)).sort();

  dom.legChamber.innerHTML = `<option value="all">Todas las camaras</option>` +
    chambers.map(c => `<option value="${c}">${c}</option>`).join("");
  dom.legBloc.innerHTML = `<option value="all">Todos los bloques</option>` +
    blocs.map(b => `<option value="${b}">${b}</option>`).join("");
  dom.legProvince.innerHTML = `<option value="all">Todas las provincias</option>` +
    provinces.map(p => `<option value="${p}">${p}</option>`).join("");
}

function filteredLegisladores() {
  const f = state.legFilters;
  const q = normalize(f.search);
  return lawmakers.filter(m => {
    if (q && !normalize(`${m.name} ${m.province} ${m.bloc}`).includes(q)) return false;
    if (f.chamber !== "all" && m.chamber !== f.chamber) return false;
    if (f.bloc !== "all" && m.bloc !== f.bloc) return false;
    if (f.province !== "all" && m.province !== f.province) return false;
    return true;
  });
}

function sortedLegisladores(list) {
  const { key, dir } = state.legSort;
  const mult = dir === "asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    const va = a[key], vb = b[key];
    if (typeof va === "number") return (va - vb) * mult;
    return String(va).localeCompare(String(vb)) * mult;
  });
}

function renderLegisladores() {
  const filtered = filteredLegisladores();
  const sorted = sortedLegisladores(filtered);

  dom.legCount.textContent = `${sorted.length} legisladores`;

  // Update sort indicators
  dom.legTable.querySelectorAll("th.sortable").forEach(th => {
    th.classList.remove("sort-asc", "sort-desc");
    if (th.dataset.sort === state.legSort.key) {
      th.classList.add(state.legSort.dir === "asc" ? "sort-asc" : "sort-desc");
    }
  });

  dom.legBody.innerHTML = sorted.map(m => `
    <tr data-member-id="${m.id}">
      <td><img class="thumb" src="${photoSrc(m)}" alt=""></td>
      <td>${m.name}</td>
      <td>${m.bloc}</td>
      <td>${m.province}</td>
      <td>${m.chamber}</td>
      <td>
        <div class="pct-bar">
          <div class="pct-bar-track"><div class="pct-bar-fill blue" style="width:${m.attendance}%"></div></div>
          <span>${m.attendance}%</span>
        </div>
      </td>
      <td>
        <div class="pct-bar">
          <div class="pct-bar-track"><div class="pct-bar-fill green" style="width:${m.govAlignment}%"></div></div>
          <span>${m.govAlignment}%</span>
        </div>
      </td>
    </tr>
  `).join("");
}

// --- Tab BLOQUES ---
//
// Dos visualizaciones:
//   1. Barras horizontales: alineamiento promedio por bloque, ancho proporcional
//      a cantidad de miembros. Linea punteada al 50%. Click expande integrantes.
//   2. Bubble chart: cada bloque es un punto. X = asistencia promedio,
//      Y = alineamiento promedio. Tamano = cantidad de miembros.

function renderBloques() {
  renderBlocBars();
  renderBubbleChart();
  renderBlocExpandedMembers();
}

function getBlocStats() {
  const chamberFilter = state.mapChamber;
  const members = lawmakers.filter(m => chamberFilter === "all" || m.chamber === chamberFilter);
  const map = {};
  for (const m of members) {
    if (!map[m.bloc]) map[m.bloc] = { name: m.bloc, count: 0, totalAlign: 0, totalAttend: 0 };
    map[m.bloc].count++;
    map[m.bloc].totalAlign += m.govAlignment;
    map[m.bloc].totalAttend += m.attendance;
  }
  return Object.values(map)
    .map(b => ({
      ...b,
      avgAlign: Math.round(b.totalAlign / b.count),
      avgAttend: Math.round(b.totalAttend / b.count),
    }))
    .sort((a, b) => b.avgAlign - a.avgAlign);
}

function renderBlocBars() {
  const blocs = getBlocStats();
  const maxCount = Math.max(...blocs.map(b => b.count), 1);

  dom.blocBars.innerHTML = blocs.map(b => {
    // Bar height proportional to member count (min 14px, max 36px)
    const barH = Math.round(14 + (b.count / maxCount) * 22);
    const isActive = state.selectedBlocName === b.name;

    return `
      <div class="bloc-bar-row ${isActive ? "is-active" : ""}" data-bloc="${b.name}">
        <div class="bloc-bar-inner" style="padding-top:4px;padding-bottom:4px">
          <span class="bloc-bar-name" style="color:${getBlocColor(b.name)}">${b.name}</span>
          <div class="bloc-bar-track" style="--bar-h:${barH}px">
            <div class="bloc-bar-fill" style="width:${b.avgAlign}%;--pct:${b.avgAlign / 100}"></div>
          </div>
          <span class="bloc-bar-meta"><strong>${b.avgAlign}%</strong> · ${b.count} leg.</span>
        </div>
        ${isActive ? renderBlocBarMembers(b.name) : ""}
      </div>
    `;
  }).join("");
}

function renderBlocBarMembers(blocName) {
  const chamberFilter = state.mapChamber;
  const members = lawmakers
    .filter(m => m.bloc === blocName && (chamberFilter === "all" || m.chamber === chamberFilter))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (members.length === 0) return "";

  const rows = members.map(m => `
    <tr data-member-id="${m.id}">
      <td><img class="thumb" src="${photoSrc(m)}" alt=""></td>
      <td>${m.name}</td>
      <td>${m.province}</td>
      <td>${m.attendance}%</td>
      <td>${m.govAlignment}%</td>
    </tr>
  `).join("");

  return `
    <div class="bloc-bar-members">
      <table>
        <thead><tr><th></th><th>Nombre</th><th>Provincia</th><th>Asist.</th><th>Alin. gob.</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderBubbleChart() {
  const blocs = getBlocStats();
  if (blocs.length === 0) {
    dom.bubbleChart.innerHTML = `<div class="empty-state">No hay datos para la camara seleccionada.</div>`;
    return;
  }

  const maxCount = Math.max(...blocs.map(b => b.count), 1);

  // X = asistencia promedio (0-100), Y = alineamiento promedio (0-100, invertido for top=high)
  // Bubble size = 24px min, 80px max, proportional to count
  const nodes = blocs.map(b => {
    const x = Math.max(5, Math.min(95, b.avgAttend));
    const y = Math.max(5, Math.min(95, 100 - b.avgAlign)); // invert so high alignment is top
    const size = Math.round(24 + (b.count / maxCount) * 56);
    const color = getBlocColor(b.name);

    return `
      <div class="bubble-node" data-bloc="${b.name}"
        style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;background:${color}40;border-color:${color}88">
        <span>${b.count}</span>
        <div class="bubble-tooltip">
          ${b.name}<br>
          ${b.count} miembros · ${b.avgAttend}% asist. · ${b.avgAlign}% alin. gob.
        </div>
      </div>
    `;
  }).join("");

  // Axis scale numbers
  const axisNums = [0, 25, 50, 75, 100];
  const xLabels = axisNums.map(v => `<span class="bubble-axis-num x-axis" style="left:${v}%">${v}%</span>`).join("");
  const yLabels = axisNums.map(v => `<span class="bubble-axis-num y-axis" style="bottom:${v}%">${v}%</span>`).join("");

  // Persistent labels for large blocs (>5 members)
  const labels = blocs.filter(b => b.count > 5).map(b => {
    const x = Math.max(5, Math.min(95, b.avgAttend));
    const y = Math.max(5, Math.min(95, 100 - b.avgAlign));
    const size = Math.round(24 + (b.count / maxCount) * 56);
    const labelY = y + (size / 2 / 4.2) + 4; // just below the bubble (in %)
    // Short name: first 2 words max
    const shortName = b.name.split(" ").slice(0, 3).join(" ");
    return `<span class="bubble-label" style="left:${x}%;top:calc(${y}% + ${size/2 + 6}px)">${shortName}</span>`;
  }).join("");

  dom.bubbleChart.innerHTML = nodes + xLabels + yLabels + labels;
}

function renderBlocExpandedMembers() {
  // This renders below the bubble chart when a bloc is selected
  // (the bar chart handles its own inline expansion)
  if (!state.selectedBlocName) {
    dom.blocMembers.innerHTML = "";
    return;
  }

  const chamberFilter = state.mapChamber;
  const members = lawmakers
    .filter(m => m.bloc === state.selectedBlocName && (chamberFilter === "all" || m.chamber === chamberFilter))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (members.length === 0) {
    dom.blocMembers.innerHTML = "";
    return;
  }

  const rows = members.map(m => `
    <tr data-member-id="${m.id}">
      <td><img class="thumb" src="${photoSrc(m)}" alt=""></td>
      <td>${m.name}</td>
      <td>${m.province}</td>
      <td>${m.chamber}</td>
      <td>${m.attendance}%</td>
      <td>${m.govAlignment}%</td>
    </tr>
  `).join("");

  dom.blocMembers.innerHTML = `
    <div class="bloc-expanded-members">
      <p class="bloc-expanded-title" style="color:${getBlocColor(state.selectedBlocName)}">${state.selectedBlocName} — ${members.length} integrantes</p>
      <table class="bloc-expanded-table">
        <thead><tr><th></th><th>Nombre</th><th>Provincia</th><th>Camara</th><th>Asistencia</th><th>Alin. gob.</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

// --- Tab VOTACIONES ---

function renderVotaciones() {
  renderIssueList();
  renderIssueDetail();
}

function renderIssueList() {
  dom.issueList.innerHTML = issueTopics.map(issue => {
    const favor = issue.counts["A favor"] || 0;
    const contra = issue.counts["En contra"] || 0;
    return `
      <button class="issue-btn ${state.selectedIssueId === issue.id ? "is-active" : ""}" data-issue-id="${issue.id}">
        <p class="issue-btn-title">${issue.label}</p>
        <div class="issue-btn-meta">
          <span>${formatDate(issue.latestVoteDate)}</span>
          <span style="color:var(--green)">${favor}</span> / <span style="color:var(--red)">${contra}</span>
        </div>
      </button>
    `;
  }).join("");
}

function renderIssueDetail() {
  const issue = issueTopics.find(i => i.id === state.selectedIssueId);
  if (!issue) {
    dom.votacionesMain.innerHTML = `<div class="empty-state">Selecciona un tema para ver el detalle de las votaciones.</div>`;
    return;
  }

  const favor = issue.counts["A favor"] || 0;
  const contra = issue.counts["En contra"] || 0;
  const absent = (issue.counts["Ausente"] || 0) + (issue.counts["Sin registro"] || 0);
  const abstencion = issue.counts["Abstencion"] || 0;
  const total = favor + contra + absent + abstencion || 1;

  const resultLabel = issue.result === "AFIRMATIVO" ? "Aprobado" : issue.result === "NEGATIVO" ? "Rechazado" : issue.result;
  const resultClass = issue.result === "AFIRMATIVO" ? "chip-green" : issue.result === "NEGATIVO" ? "chip-red" : "chip-yellow";

  // Agrupar votos por bloque
  const blocVotes = {};
  for (const [memberId, position] of Object.entries(issue.positions)) {
    const member = findMember(memberId);
    if (!member) continue;
    if (!blocVotes[member.bloc]) blocVotes[member.bloc] = { favor: 0, contra: 0, abstencion: 0, ausente: 0 };
    const bv = blocVotes[member.bloc];
    if (position === "A favor") bv.favor++;
    else if (position === "En contra") bv.contra++;
    else if (position === "Abstencion") bv.abstencion++;
    else bv.ausente++;
  }

  const blocRows = Object.entries(blocVotes)
    .sort((a, b) => (b[1].favor + b[1].contra) - (a[1].favor + a[1].contra))
    .map(([bloc, bv]) => {
      const bt = bv.favor + bv.contra + bv.abstencion + bv.ausente || 1;
      return `
        <tr>
          <td style="color:${getBlocColor(bloc)};font-weight:600">${bloc}</td>
          <td class="count-green">${bv.favor}</td>
          <td class="count-red">${bv.contra}</td>
          <td class="count-yellow">${bv.abstencion}</td>
          <td class="count-gray">${bv.ausente}</td>
          <td>
            <div class="bloc-vote-bar">
              <div class="vote-bar-favor" style="width:${(bv.favor/bt)*100}%"></div>
              <div class="vote-bar-contra" style="width:${(bv.contra/bt)*100}%"></div>
              <div class="vote-bar-absent" style="width:${(bv.ausente/bt)*100}%"></div>
            </div>
          </td>
        </tr>
      `;
    }).join("");

  // Sample votes links
  const sampleLinks = (issue.sampleVotes || []).slice(0, 4).map(v =>
    `<a href="${v.url}" target="_blank" rel="noreferrer">${formatDate(v.date)} — ${v.title}</a>`
  ).join("<br>");

  dom.votacionesMain.innerHTML = `
    <div class="issue-detail-header">
      <p class="issue-detail-title">${issue.label}</p>
      <p class="issue-detail-meta">
        ${issue.representativeTitle}<br>
        ${formatDate(issue.representativeDate)} · ${issue.recentVoteCount} votaciones nominales ·
        <span class="chip ${resultClass}">${resultLabel}</span>
      </p>
      <div class="issue-bar-big">
        <span class="vote-bar-label-green" style="font-size:1.1rem;font-weight:800">${favor}</span>
        <div class="vote-bar">
          <div class="vote-bar-favor" style="width:${(favor/total)*100}%"></div>
          <div class="vote-bar-contra" style="width:${(contra/total)*100}%"></div>
          <div class="vote-bar-absent" style="width:${(absent+abstencion)/total*100}%"></div>
        </div>
        <span class="vote-bar-label-red" style="font-size:1.1rem;font-weight:800">${contra}</span>
      </div>
      <p class="issue-detail-meta">
        A favor: ${favor} · En contra: ${contra} · Abstencion: ${abstencion} · Ausente/sin reg.: ${absent}
      </p>
    </div>

    <h3 style="font-size:1rem;margin-bottom:10px">Voto por bloque</h3>
    <div class="table-wrap">
      <table class="bloc-vote-table">
        <thead>
          <tr>
            <th>Bloque</th>
            <th>A favor</th>
            <th>En contra</th>
            <th>Abst.</th>
            <th>Ausente</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${blocRows}</tbody>
      </table>
    </div>

    ${sampleLinks ? `
      <div style="margin-top:20px">
        <h3 style="font-size:1rem;margin-bottom:8px">Actas oficiales</h3>
        <p style="color:var(--text-dim);font-size:0.85rem;line-height:1.8">${sampleLinks}</p>
      </div>
    ` : ""}

    <div style="margin-top:18px">
      <a href="${issue.officialUrl}" target="_blank" rel="noreferrer" style="font-size:0.9rem">Ver acta de referencia en HCDN →</a>
    </div>
  `;
}

// --- Tab DECLARACIONES ---

function populateDeclFilters() {
  const blocs = unique(lawmakers.map(m => m.bloc)).sort();
  dom.declBloc.innerHTML = `<option value="all">Todos los bloques</option>` +
    blocs.map(b => `<option value="${b}">${b}</option>`).join("");
}

function filteredDeclarations() {
  const f = state.declFilters;
  const q = normalize(f.search);
  return demoDeclarations.filter(d => {
    const member = findMember(d.memberId);
    if (!member) return false;
    if (f.bloc !== "all" && member.bloc !== f.bloc) return false;
    if (f.type !== "all" && d.type !== f.type) return false;
    if (q) {
      const blob = normalize(`${member.name} ${d.text} ${member.bloc}`);
      if (!blob.includes(q)) return false;
    }
    return true;
  });
}

function renderDeclaraciones() {
  const filtered = filteredDeclarations();
  dom.declCount.textContent = `${filtered.length} declaraciones`;

  dom.declFeed.innerHTML = filtered.map(d => {
    const member = findMember(d.memberId);
    if (!member) return "";
    const typeClass = d.type === "Tweet" ? "decl-type-tweet" : d.type === "Entrevista" ? "decl-type-entrevista" : "decl-type-declaracion";
    const handle = twitterHandles[d.memberId];
    const handleText = handle ? ` · @${handle}` : "";

    return `
      <article class="decl-card" data-member-id="${member.id}">
        <div class="decl-card-head">
          <img src="${photoSrc(member)}" alt="">
          <div>
            <p class="decl-card-name">${member.name}</p>
            <p class="decl-card-meta">${member.bloc} · ${member.province}${handleText}</p>
          </div>
        </div>
        <p class="decl-card-body">${d.text}</p>
        <div class="decl-card-footer">
          <span class="decl-type-badge ${typeClass}">${d.type}</span>
          <span>${formatDate(d.date)}</span>
        </div>
      </article>
    `;
  }).join("");
}

// --- PERFIL MODAL ---

function openProfile(memberId) {
  const m = findMember(memberId);
  if (!m) return;

  const issue = issueTopics.find(i => i.id === state.selectedIssueId);

  // Historial de votos reales (de issues-data.js)
  const voteHistory = issueTopics.map(iss => {
    const pos = memberIssuePosition(m.id, iss);
    if (!pos || pos === "Sin registro" || pos === "No integraba") return null;
    const evidence = memberIssueEvidence(m.id, iss);
    return { label: iss.label, position: pos, date: iss.latestVoteDate, evidence };
  }).filter(Boolean);

  // Posturas por tema
  const stances = Object.entries(m.themes || {}).map(([key, val]) => `
    <div class="stance-item">
      <div>
        <p class="stance-topic">${topicLabels[key] || key}</p>
        <p class="stance-conf">Confianza: ${val.confidence}</p>
      </div>
      <span class="chip ${voteChipClass(val.stance)}">${val.stance}</span>
    </div>
  `).join("");

  const voteRows = voteHistory.length > 0 ? voteHistory.map(v => `
    <div class="vote-history-item">
      <div>
        <p class="vote-history-title">${v.label}</p>
        <p class="vote-history-meta">${formatDate(v.date)}${v.evidence ? ` · ${v.evidence.aFavor} a favor, ${v.evidence.enContra} en contra de ${v.evidence.relevantVotes} votaciones` : ""}</p>
      </div>
      <span class="chip ${voteChipClass(v.position)}">${v.position}</span>
    </div>
  `).join("") : `<p style="color:var(--text-dim);font-size:0.9rem">No hay votaciones nominales conectadas para este legislador. Solo disponible para Diputados con datos scrapeados de HCDN.</p>`;

  const officialLink = m.officialProfile
    ? `<p class="profile-link"><a href="${m.officialProfile}" target="_blank" rel="noreferrer">Ver perfil oficial en HCDN →</a></p>`
    : "";

  const handle = twitterHandles[m.id];
  const twitterLink = handle
    ? `<p class="profile-link"><a href="https://x.com/${handle}" target="_blank" rel="noreferrer">@${handle} en X →</a></p>`
    : "";

  // Declarations for this member
  const memberDecls = demoDeclarations.filter(d => d.memberId === m.id);
  const declSection = memberDecls.length > 0 ? `
    <div class="profile-section">
      <p class="profile-section-title">Declaraciones recientes</p>
      <div class="vote-history">
        ${memberDecls.map(d => {
          const typeClass = d.type === "Tweet" ? "decl-type-tweet" : d.type === "Entrevista" ? "decl-type-entrevista" : "decl-type-declaracion";
          return `
            <div class="vote-history-item">
              <div>
                <p class="vote-history-title" style="font-size:0.85rem">${d.text.slice(0, 120)}${d.text.length > 120 ? "..." : ""}</p>
                <p class="vote-history-meta">${formatDate(d.date)}</p>
              </div>
              <span class="decl-type-badge ${typeClass}">${d.type}</span>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

  dom.profileContent.innerHTML = `
    <div class="profile-header">
      <img class="profile-photo" src="${photoLargeSrc(m)}" alt="${m.name}">
      <div>
        <p class="profile-name">${m.name}</p>
        <p class="profile-meta">${m.bloc} · ${m.province} · ${m.chamber}</p>
        <p class="profile-meta">${m.role || ""}</p>
        ${officialLink}
        ${twitterLink}
      </div>
    </div>

    <div class="profile-stats">
      <div class="stat-card">
        <p class="stat-label">Asistencia</p>
        <p class="stat-value">${m.attendance}%</p>
        <div class="stat-bar"><div class="stat-bar-fill" style="width:${m.attendance}%;background:var(--accent)"></div></div>
      </div>
      <div class="stat-card">
        <p class="stat-label">Alineamiento con gobierno</p>
        <p class="stat-value">${m.govAlignment}%</p>
        <div class="stat-bar"><div class="stat-bar-fill" style="width:${m.govAlignment}%;background:${m.govAlignment >= 60 ? "var(--green)" : m.govAlignment <= 30 ? "var(--red)" : "var(--yellow)"}"></div></div>
      </div>
    </div>

    <div class="profile-section">
      <p class="profile-section-title">Historial de votos</p>
      <div class="vote-history">${voteRows}</div>
    </div>

    <div class="profile-section">
      <p class="profile-section-title">Posturas inferidas por tema</p>
      <div class="stance-list">${stances}</div>
    </div>

    ${declSection}
  `;

  dom.profileModal.classList.remove("hidden");
}

function closeProfile() {
  dom.profileModal.classList.add("hidden");
}

// ----------------------------------------------------------------------------
// 6. EVENTOS
// ----------------------------------------------------------------------------

function bindEvents() {
  // --- Tab navigation ---
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      state.activeTab = tab.dataset.tab;
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
      document.getElementById(`view${capitalize(state.activeTab)}`).classList.remove("hidden");
      renderActiveTab();
    });
  });

  // --- INICIO: hero search ---
  dom.heroSearch.addEventListener("input", (e) => renderHeroSearch(e.target.value));
  dom.heroResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-member-id]");
    if (item) openProfile(item.dataset.memberId);
  });

  // Click on vote cards → go to votaciones tab with that issue
  dom.recentVotes.addEventListener("click", (e) => {
    const card = e.target.closest("[data-issue-id]");
    if (!card) return;
    state.selectedIssueId = card.dataset.issueId;
    switchTab("votaciones");
  });

  // --- DECLARACIONES ---
  dom.declSearch.addEventListener("input", (e) => { state.declFilters.search = e.target.value; renderDeclaraciones(); });
  dom.declBloc.addEventListener("change", (e) => { state.declFilters.bloc = e.target.value; renderDeclaraciones(); });
  dom.declType.addEventListener("change", (e) => { state.declFilters.type = e.target.value; renderDeclaraciones(); });
  dom.declFeed.addEventListener("click", (e) => {
    const card = e.target.closest("[data-member-id]");
    if (card) openProfile(card.dataset.memberId);
  });

  // --- LEGISLADORES ---
  dom.legSearch.addEventListener("input", (e) => { state.legFilters.search = e.target.value; renderLegisladores(); });
  dom.legChamber.addEventListener("change", (e) => { state.legFilters.chamber = e.target.value; renderLegisladores(); });
  dom.legBloc.addEventListener("change", (e) => { state.legFilters.bloc = e.target.value; renderLegisladores(); });
  dom.legProvince.addEventListener("change", (e) => { state.legFilters.province = e.target.value; renderLegisladores(); });

  // Sort columns
  dom.legTable.querySelector("thead").addEventListener("click", (e) => {
    const th = e.target.closest("th.sortable");
    if (!th) return;
    const key = th.dataset.sort;
    if (state.legSort.key === key) {
      state.legSort.dir = state.legSort.dir === "asc" ? "desc" : "asc";
    } else {
      state.legSort.key = key;
      state.legSort.dir = "asc";
    }
    renderLegisladores();
  });

  // Click row → open profile
  dom.legBody.addEventListener("click", (e) => {
    const row = e.target.closest("[data-member-id]");
    if (row) openProfile(row.dataset.memberId);
  });

  // --- BLOQUES ---
  // Click on bar row → toggle expand/collapse of that bloc
  dom.blocBars.addEventListener("click", (e) => {
    // If clicking a member row inside the expanded table, open profile
    const memberRow = e.target.closest("[data-member-id]");
    if (memberRow) { openProfile(memberRow.dataset.memberId); return; }
    // Otherwise toggle the bloc
    const row = e.target.closest("[data-bloc]");
    if (!row) return;
    const bloc = row.dataset.bloc;
    state.selectedBlocName = state.selectedBlocName === bloc ? null : bloc;
    renderBloques();
  });

  // Click on bubble → select that bloc
  dom.bubbleChart.addEventListener("click", (e) => {
    const node = e.target.closest("[data-bloc]");
    if (!node) return;
    const bloc = node.dataset.bloc;
    state.selectedBlocName = state.selectedBlocName === bloc ? null : bloc;
    renderBloques();
  });

  dom.mapChamber.addEventListener("change", (e) => {
    state.mapChamber = e.target.value;
    state.selectedBlocName = null;
    renderBloques();
  });

  // Click member in expanded table below bubble chart
  dom.blocMembers.addEventListener("click", (e) => {
    const row = e.target.closest("[data-member-id]");
    if (row) openProfile(row.dataset.memberId);
  });

  // --- VOTACIONES ---
  dom.issueList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-issue-id]");
    if (!btn) return;
    state.selectedIssueId = btn.dataset.issueId;
    renderVotaciones();
  });

  // --- MODAL ---
  dom.modalClose.addEventListener("click", closeProfile);
  dom.profileModal.addEventListener("click", (e) => {
    if (e.target === dom.profileModal) closeProfile();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProfile();
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("is-active", t.dataset.tab === tabName);
  });
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById(`view${capitalize(tabName)}`).classList.remove("hidden");
  renderActiveTab();
}

function renderActiveTab() {
  switch (state.activeTab) {
    case "inicio": renderInicio(); break;
    case "legisladores": renderLegisladores(); break;
    case "bloques": renderBloques(); break;
    case "declaraciones": renderDeclaraciones(); break;
    case "votaciones": renderVotaciones(); break;
  }
}

// ----------------------------------------------------------------------------
// 7. BOOTSTRAP
// ----------------------------------------------------------------------------

populateLegFilters();
populateDeclFilters();
bindEvents();
renderInicio();
