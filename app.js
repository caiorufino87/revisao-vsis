{
const $ = s => document.querySelector(s);
const temaById = Object.fromEntries(TEMAS.map(t => [t.id, t]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NIVEL = { b: "Básico", a: "Aprofundado" };
const TIPO = { me: "Múltipla escolha", ce: "Certo ou errado", rel: "Relacione as colunas" };

/* armazenamento local (pode não existir) */
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

/* ilustrações */
$("#pic-hero").innerHTML = SCENES.hero();
$("#pic-sint").innerHTML = SCENES.tablet();
$("#pic-quiz").innerHTML = SCENES.quiz();
$("#pic-prova").innerHTML = SCENES.prova();

/* embaralhamento estável das alternativas (certo/errado fica fixo) */
function rng(seed){ return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
function shuffle(arr, r){ const a = arr.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const ORDER = QUESTOES.map((q, i) => q.tipo === "ce" ? [0, 1] : shuffle(q.o.map((_, k) => k), rng(i * 7919 + 17)));
const letra = (q, pos) => q.tipo === "ce" ? ["C", "E"][pos] : "ABCDE"[pos];

/* ---------- rotas ---------- */
const VIEWS = ["inicio", "sinteses", "questoes", "simulado"];
function route(){
  const h = location.hash.slice(1);
  const v = VIEWS.includes(h) ? h : "inicio";
  VIEWS.forEach(x => { $("#v-" + x).hidden = x !== v; });
  document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
  if (v === "inicio") renderHome();
  if (v === "sinteses") renderSint();
  if (v === "questoes") renderQ();
  if (v === "simulado") renderSim();
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);

/* ---------- início ---------- */
let qAns = store.get("vsis2-q", {});
function renderHome(){
  $("#tema-cards").innerHTML = TEMAS.map(t => {
    const idx = QUESTOES.map((q, i) => i).filter(i => QUESTOES[i].t === t.id);
    const feitas = idx.filter(i => qAns[i] !== undefined).length;
    const nb = idx.filter(i => QUESTOES[i].n === "b").length;
    return `<article class="tcard">
      <h3>${esc(t.nome)}</h3>
      <div class="meta"><span class="pill ${t.peso === "Alto" ? "hi" : ""}">Peso ${esc(t.peso.toLowerCase())}</span>
        <span class="pill">${idx.length} questões</span><span class="pill b">${nb} ${nb === 1 ? "básica" : "básicas"}</span><span class="pill a">${idx.length - nb} ${idx.length - nb === 1 ? "aprofundada" : "aprofundadas"}</span></div>
      <p class="note" style="margin:0">${esc(t.ementa)}</p>
      <div class="prog" title="${feitas} de ${idx.length} respondidas"><i style="width:${Math.round(feitas / idx.length * 100)}%"></i></div>
      <div class="links"><a href="#sinteses" data-go-s="${t.id}">Síntese</a><a href="#questoes" data-go-q="${t.id}">Questões (${feitas}/${idx.length})</a></div>
    </article>`;
  }).join("");
}
document.addEventListener("click", e => {
  const s = e.target.closest("[data-go-s]"); if (s) sintSel = s.dataset.goS;
  const q = e.target.closest("[data-go-q]"); if (q){ qSel = q.dataset.goQ; lvSel = "todos"; }
});

/* ---------- sínteses ---------- */
let sintSel = "todos";
const chips = sel => [["todos", "Todos"], ...TEMAS.map(t => [t.id, t.curto])]
  .map(([id, n]) => `<button class="chip ${sel === id ? "on" : ""}" data-id="${id}">${esc(n)}</button>`).join("");
function renderSint(){
  $("#sint-chips").innerHTML = chips(sintSel);
  const lista = sintSel === "todos" ? TEMAS : TEMAS.filter(t => t.id === sintSel);
  $("#sint-body").innerHTML = lista.map(t => `<article class="sint" id="s-${t.id}">
    <h3>${esc(t.nome)}</h3>
    <p class="ementa">${esc(t.ementa)}</p>
    <dl>${t.sintese.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <h3 class="sub">Perguntas rápidas</h3>
    <div class="flash">${t.flash.map(([p, r]) => `<button class="fc"><span>Pergunta · toque para ver</span>${esc(p)}<div class="a">${esc(r)}</div></button>`).join("")}</div>
  </article>`).join("");
}
$("#sint-chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; sintSel = b.dataset.id; renderSint(); });
$("#sint-body").addEventListener("click", e => { const b = e.target.closest(".fc"); if (b) b.classList.toggle("open"); });

/* ---------- cartão de questão ---------- */
function qCard(i, num, chosen, reveal, mode){
  const q = QUESTOES[i], t = temaById[q.t];
  let cols = "";
  if (q.tipo === "rel"){
    cols = `<div class="cols"><div><div class="h">Coluna 1</div><ol>${q.itens.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
      <div><div class="h">Coluna 2</div><ul>${q.afirm.map(x => `<li>( &nbsp; ) ${esc(x)}</li>`).join("")}</ul></div></div>
      <p class="enun" style="margin-bottom:10px">A sequência correta, de cima para baixo, é:</p>`;
  }
  const opts = ORDER[i].map((k, pos) => {
    let cls = "opt";
    if (chosen === k) cls += " sel";
    if (reveal){ if (k === q.c) cls += " ok"; else if (chosen === k) cls += " bad"; }
    return `<button class="${cls}" data-q="${i}" data-k="${k}" ${reveal ? "disabled" : ""}><span class="l">${letra(q, pos)}</span><span>${esc(q.o[k])}</span></button>`;
  }).join("");
  let exp = "";
  if (reveal){
    const certo = chosen === q.c;
    exp = `<div class="exp"><div class="v ${certo ? "ok" : "bad"}">${chosen === undefined ? "Não respondida." : certo ? "Correto!" : "Incorreto."} Gabarito: ${q.tipo === "ce" ? q.o[q.c] : letra(q, ORDER[i].indexOf(q.c))}</div>${esc(q.e)}</div>`;
  }
  return `<article class="q" id="${mode}-${num}">
    <div class="qh"><span class="n">${num}</span><span class="pill">${esc(t.curto)}</span><span class="pill ${q.n}">${NIVEL[q.n]}</span><span>${TIPO[q.tipo]}</span>${q.sim && mode === "q" ? '<span class="pill hi">no simulado</span>' : ""}</div>
    <p class="enun">${esc(q.q)}</p>${cols}<div class="opts ${q.tipo === "ce" ? "ce" : ""}">${opts}</div>${exp}</article>`;
}

/* ---------- questões ---------- */
let qSel = "todos", lvSel = "todos";
function renderQ(){
  $("#q-chips").innerHTML = chips(qSel);
  $("#q-lv").innerHTML = [["todos", "Todos os níveis"], ["b", "Básico"], ["a", "Aprofundado"]]
    .map(([id, n]) => `<button class="chip ${lvSel === id ? "on" : ""}" data-lv="${id}">${n}</button>`).join("");
  const idx = QUESTOES.map((q, i) => i).filter(i => (qSel === "todos" || QUESTOES[i].t === qSel) && (lvSel === "todos" || QUESTOES[i].n === lvSel));
  $("#q-list").innerHTML = idx.length ? idx.map((i, n) => qCard(i, n + 1, qAns[i], qAns[i] !== undefined, "q")).join("") : '<p class="note">Nenhuma questão com esse filtro.</p>';
  const feitas = idx.filter(i => qAns[i] !== undefined);
  const acertos = feitas.filter(i => qAns[i] === QUESTOES[i].c).length;
  $("#q-score").textContent = `${acertos} acertos em ${feitas.length} respondidas (de ${idx.length} neste filtro)`;
}
$("#q-chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; qSel = b.dataset.id; renderQ(); });
$("#q-lv").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; lvSel = b.dataset.lv; renderQ(); });
$("#q-list").addEventListener("click", e => {
  const b = e.target.closest(".opt"); if (!b || b.disabled) return;
  qAns[b.dataset.q] = +b.dataset.k; store.set("vsis2-q", qAns);
  const card = b.closest(".q"), y = card.getBoundingClientRect().top;
  renderQ();
  const novo = document.getElementById(card.id);
  if (novo) window.scrollBy(0, novo.getBoundingClientRect().top - y);
});
let resetArm = false;
$("#q-reset").addEventListener("click", e => {
  if (!resetArm){ resetArm = true; e.target.textContent = "Toque de novo para confirmar"; setTimeout(() => { resetArm = false; e.target.textContent = "Apagar minhas respostas"; }, 4000); return; }
  qAns = {}; store.set("vsis2-q", qAns); resetArm = false; e.target.textContent = "Apagar minhas respostas"; renderQ();
});

/* ---------- simulado ---------- */
const SIM_IDX = QUESTOES.map((q, i) => i).filter(i => QUESTOES[i].sim);
const N = SIM_IDX.length;
let sim = store.get("vsis2-sim", null);
if (sim && !sim.ordem.every(i => QUESTOES[i] && QUESTOES[i].sim)) sim = null;
let timer = null;
const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const saveSim = () => store.set("vsis2-sim", sim);
function startSim(){ sim = { ordem: shuffle(SIM_IDX, rng(Date.now() % 100000)), ans: {}, ini: Date.now(), fim: null }; saveSim(); renderSim(); window.scrollTo(0, 0); }
function tick(){
  clearInterval(timer);
  if (!sim || sim.fim) return;
  const upd = () => { $("#s-status").textContent = `${Object.keys(sim.ans).length}/${N} respondidas · ${fmt(Date.now() - sim.ini)}`; };
  upd(); timer = setInterval(upd, 1000);
}
function renderSim(){
  clearInterval(timer);
  const body = $("#s-body");
  if (!sim){
    const dist = TEMAS.map(t => { const n = SIM_IDX.filter(i => QUESTOES[i].t === t.id).length; return n ? `<span class="pill">${esc(t.curto)}: ${n}</span>` : ""; }).join("");
    $("#s-status").textContent = "As mais prováveis de cair, com gabarito só no final.";
    body.innerHTML = `<div class="intro">
      <h3>Como na prova: ${N} questões objetivas</h3>
      <ul><li>Questões escolhidas entre as que mais podem ser cobradas, com mais peso para os sistemas centrais da ementa.</li>
      <li>Mistura de múltipla escolha, certo ou errado e relacione as colunas, nos níveis básico e aprofundado.</li>
      <li>Você só vê o gabarito e os comentários quando clicar em <b>Corrigir simulado</b>. A ordem muda a cada tentativa.</li></ul>
      <div class="dist">${dist}</div>
      <button class="btn" id="s-start">Começar simulado</button></div>`;
    return;
  }
  const done = !!sim.fim;
  const nav = sim.ordem.map((i, n) => {
    let c = sim.ans[i] !== undefined ? "done" : "";
    if (done) c = sim.ans[i] === QUESTOES[i].c ? "ok" : "bad";
    return `<a href="#simulado" class="${c}" data-jump="${n + 1}">${n + 1}</a>`;
  }).join("");
  let res = "";
  if (done){
    const ac = sim.ordem.filter(i => sim.ans[i] === QUESTOES[i].c).length;
    const rows = TEMAS.map(t => {
      const its = sim.ordem.filter(i => QUESTOES[i].t === t.id); if (!its.length) return "";
      const a = its.filter(i => sim.ans[i] === QUESTOES[i].c).length;
      return `<div class="row"><span>${esc(t.curto)}</span><div class="prog"><i style="width:${a / its.length * 100}%"></i></div><b>${a}/${its.length}</b></div>`;
    }).join("");
    const nota = (ac / N * 10).toFixed(1).replace(".", ",");
    res = `<div class="result"><div class="big">${ac}/${N}</div>
      <p style="margin:8px 0 0">Nota equivalente: <b>${nota}</b> de 10 · tempo ${fmt(sim.fim - sim.ini)}. ${ac / N >= .7 ? "Acima da média 7,0." : "Abaixo da média 7,0: revise os sistemas com menos acertos."}</p>
      <div class="rows">${rows}</div>
      <div class="finish"><button class="btn" id="s-again">Refazer simulado</button><a class="btn ghost" href="#sinteses">Revisar sínteses</a></div></div>`;
    $("#s-status").textContent = `Corrigido: ${ac}/${N}`;
  }
  const qs = sim.ordem.map((i, n) => qCard(i, n + 1, sim.ans[i], done, "s")).join("");
  const falta = N - Object.keys(sim.ans).length;
  const fim = done ? "" : `<div class="finish"><button class="btn" id="s-end">Corrigir simulado</button>
    <span class="note" id="s-warn">${falta ? `Faltam ${falta} questões.` : "Todas respondidas."}</span>
    <button class="btn ghost" id="s-quit">Recomeçar do zero</button></div>`;
  body.innerHTML = res + `<nav class="navq" aria-label="Ir para a questão">${nav}</nav>` + qs + fim;
  tick();
}
let endArm = false;
$("#s-body").addEventListener("click", e => {
  const t = e.target;
  if (t.id === "s-start" || t.id === "s-again" || t.id === "s-quit"){ startSim(); return; }
  const j = t.closest("[data-jump]");
  if (j){ e.preventDefault(); document.getElementById("s-" + j.dataset.jump)?.scrollIntoView({ behavior: "smooth" }); return; }
  if (t.id === "s-end"){
    const falta = N - Object.keys(sim.ans).length;
    if (falta && !endArm){ endArm = true; $("#s-warn").textContent = `Ainda faltam ${falta}. Clique de novo para corrigir assim mesmo.`; return; }
    endArm = false; sim.fim = Date.now(); saveSim(); renderSim(); window.scrollTo(0, 0); return;
  }
  const b = t.closest(".opt");
  if (b && !b.disabled && sim && !sim.fim){
    sim.ans[b.dataset.q] = +b.dataset.k; saveSim(); endArm = false;
    b.closest(".opts").querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", o === b));
    const n = Object.keys(sim.ans).length;
    const nv = document.querySelectorAll(".navq a")[sim.ordem.indexOf(+b.dataset.q)]; if (nv) nv.classList.add("done");
    const w = $("#s-warn"); if (w) w.textContent = n < N ? `Faltam ${N - n} questões.` : "Todas respondidas.";
  }
});

route();
}
