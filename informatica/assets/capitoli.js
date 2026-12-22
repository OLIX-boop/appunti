/* ===========================================================
   Fondamenti di Informatica - appunti
   Simulatori dei capitoli 6-12. Il motore sta in app.js:
   qui ci sono solo i disegni (pila, liste, matrici) e le
   singole esecuzioni, registrate con FI.algo e FI.widget.
   =========================================================== */
(function () {
  "use strict";

  const FI = window.FI, esc = FI.esc;

  /* ---------------------------------------------------------
     Disegni
     --------------------------------------------------------- */

  /* pila dei record di attivazione. fr: dal primo chiamato all'ultimo,
     ognuno { fn, v: { nome: valore }, nota }. */
  function pila(fr) {
    return '<div class="pila">' + fr.map((r, i) => {
      const corso = i === fr.length - 1;
      return '<div class="rda' + (corso ? " corso" : "") + '"><div class="rda-t">' + esc(r.fn) +
        "<span>" + esc(r.nota || (corso ? "in esecuzione" : "sospesa")) + "</span></div>" +
        '<div class="rda-v">' + Object.keys(r.v).map((k) => "<div>" + esc(k) + " = <b>" + esc(r.v[k]) + "</b></div>").join("") + "</div></div>";
    }).reverse().join("") + '<div class="pila-base">fondo della pila</div></div>';
  }

  /* lista disegnata: nodi nell'ordine in cui stanno sullo schermo.
     nodi: { id, info, prox: id | null | undefined, st: "nuovo|attivo|spazz|libero", t }
     punt: [nome, id | null | undefined] */
  let conta = 0;
  function lista(nodi, punt) {
    const P = 92, W = 58, INFO = 34, X0 = 14, Y = 52, H = 32;
    const pos = {}, m = "lvf" + (++conta);
    nodi.forEach((n, i) => { pos[n.id] = i; });
    const sotto = {}, righe = [];
    (punt || []).forEach((p) => {
      if (p[1] === undefined) return;
      if (p[1] === null || pos[p[1]] === undefined) righe.push(p[0] + " = NULL");
      else (sotto[p[1]] = sotto[p[1]] || []).push(p[0]);
    });
    const alt = Math.max(1, ...Object.values(sotto).map((a) => a.length));
    const w = X0 * 2 + Math.max(1, nodi.length) * P, h = Y + H + 26 + alt * 16;
    let s = '<svg class="lv" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="nodi della lista e puntatori">' +
      '<defs><marker id="' + m + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="context-stroke"/></marker></defs>';
    nodi.forEach((n, i) => {
      const x = X0 + i * P, cx = x + INFO + (W - INFO) / 2, cy = Y + H / 2;
      s += '<g class="nodo ' + (n.st || "") + '">';
      if (n.solo) {
        s += '<rect x="' + x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="4"/><text x="' + (x + W / 2) + '" y="' + cy + '">' + esc(n.info) + "</text>";
      } else {
        s += '<rect x="' + x + '" y="' + Y + '" width="' + INFO + '" height="' + H + '" rx="4"/>' +
          '<rect x="' + (x + INFO) + '" y="' + Y + '" width="' + (W - INFO) + '" height="' + H + '" rx="4"/>' +
          '<text x="' + (x + INFO / 2) + '" y="' + cy + '">' + esc(n.info) + "</text>";
      }
      s += "</g>";
      if (n.t) s += '<text class="stato" x="' + (x + W / 2) + '" y="' + (Y - 9) + '">' + esc(n.t) + "</text>";
      if (n.solo) return;
      if (n.prox === undefined) s += '<text x="' + cx + '" y="' + cy + '">?</text>';
      else if (n.prox === null) s += '<path class="nullo" d="M' + (x + INFO + 4) + " " + (Y + H - 5) + "L" + (x + W - 4) + " " + (Y + 5) + '"/>';
      else {
        const j = pos[n.prox], tx = X0 + j * P;
        if (j === i + 1) s += '<path class="fr" marker-end="url(#' + m + ')" d="M' + cx + " " + cy + "H" + (tx - 1) + '"/>';
        else {
          const su = Y - 14 - Math.min(26, 7 * Math.abs(j - i)), arrivo = tx + (j < i ? INFO / 2 + 6 : INFO / 2 - 6);
          s += '<path class="fr" marker-end="url(#' + m + ')" d="M' + cx + " " + cy + "C" + cx + " " + su + " " + arrivo + " " + su + " " + arrivo + " " + (Y - 1) + '"/>';
        }
      }
    });
    Object.keys(sotto).forEach((id) => {
      const x = X0 + pos[id] * P + INFO / 2;
      s += '<path class="fr pt" marker-end="url(#' + m + ')" d="M' + x + " " + (Y + H + 20) + "V" + (Y + H + 2) + '"/>';
      sotto[id].forEach((nome, k) => { s += '<text class="pn" x="' + x + '" y="' + (Y + H + 28 + k * 16) + '">' + esc(nome) + "</text>"; });
    });
    return s + "</svg>" + (righe.length ? '<div class="lv-null">' + righe.map(esc).join(" &nbsp;·&nbsp; ") + "</div>" : "");
  }

  function interi(testo, max, cosa) {
    const A = String(testo).trim().split(/[\s,;]+/).filter(Boolean).map(Number);
    if (A.some((v) => !Number.isInteger(v))) throw new Error((cosa || "La lista") + " deve contenere solo numeri interi, separati da uno spazio.");
    if (A.length > max) throw new Error("Al massimo " + max + " elementi, altrimenti il disegno non si legge.");
    return A;
  }
  const catena = (A) => A.map((v, i) => ({ id: "n" + i, info: v, prox: i < A.length - 1 ? "n" + (i + 1) : null }));
  const cerca = (N, id) => N.filter((n) => n.id === id)[0];
  const seg = (b) => (b ? "<b>vera</b>" : "<b>falsa</b>");

  /* ---------------------------------------------------------
     Capitolo 6 · Matrici
     --------------------------------------------------------- */

  /* matrice come tabella; cls(i, j) da' la classe della casella */
  function matrice(M, cls) {
    return '<table class="mat"><tr><th></th>' + M[0].map((_, j) => "<th>" + j + "</th>").join("") + "</tr>" +
      M.map((r, i) => "<tr><th>" + i + "</th>" + r.map((v, j) => '<td class="' + (cls ? cls(i, j) || "" : "") + '">' + esc(v) + "</td>").join("") + "</tr>").join("") + "</table>";
  }
  function leggiMatrice(testo, max) {
    const M = String(testo).split("/").map((r) => interi(r, max, "Ogni riga"));
    if (M.length > max || !M[0].length || M.some((r) => r.length !== M[0].length)) throw new Error("Righe separate da /, tutte con lo stesso numero di elementi, al massimo " + max + " per lato.");
    return M;
  }
  function quadrata(testo, max) {
    const M = leggiMatrice(testo, max);
    if (M.length !== M[0].length) throw new Error("La matrice deve essere quadrata: tante righe quante colonne.");
    return M;
  }

  FI.algo("mat-visita", {
    title: "Sei modi di percorrere una matrice quadrata",
    lang: "c", vars: ["i", "j"], dati: "Matrice",
    inputs: [
      { name: "v", label: "visita", type: "select", options: [["0", "per righe"], ["2", "per colonne"], ["4", "diagonale principale"], ["6", "diagonale secondaria"], ["8", "sopra la diagonale"], ["10", "sotto la diagonale"]] },
      { name: "n", label: "N", value: 4, min: 2, max: 6 }
    ],
    code: [
      "for (i = 0; i < N; i++)            /* per righe */",
      "  for (j = 0; j < N; j++) ... m[i][j]",
      "for (j = 0; j < N; j++)            /* per colonne */",
      "  for (i = 0; i < N; i++) ... m[i][j]",
      "for (i = 0; i < N; i++)            /* principale */",
      "  ... m[i][i]",
      "for (i = 0; i < N; i++)            /* secondaria */",
      "  ... m[i][N - 1 - i]",
      "for (i = 0; i < N; i++)            /* sopra */",
      "  for (j = i + 1; j < N; j++) ... m[i][j]",
      "for (i = 0; i < N; i++)            /* sotto */",
      "  for (j = 0; j < i; j++) ... m[i][j]"
    ],
    run(inp, t) {
      const n = inp.n, v = Number(inp.v);
      if (!Number.isInteger(n) || n < 2 || n > 6) throw new Error("N deve essere un intero fra 2 e 6.");
      const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i * n + j)), gia = {};
      const tocca = (i, j) => {
        t.set("i", i); t.set("j", v === 4 || v === 6 ? "-" : j);
        t.extra({ html: matrice(M, (a, b) => (a === i && b === j ? "on" : gia[a + "," + b] ? "si" : "")) });
        t.out = [(t.out[0] || "") + M[i][j] + " "];
        t.step(v + 1, "Casella <code>m[" + i + "][" + j + "]</code>, la numero " + (Object.keys(gia).length + 1) + " della visita.");
        gia[i + "," + j] = 1;
      };
      for (let a = 0; a < n; a++) {
        if (v === 0) for (let b = 0; b < n; b++) tocca(a, b);
        if (v === 2) for (let b = 0; b < n; b++) tocca(b, a);
        if (v === 4) tocca(a, a);
        if (v === 6) tocca(a, n - 1 - a);
        if (v === 8) for (let b = a + 1; b < n; b++) tocca(a, b);
        if (v === 10) for (let b = 0; b < a; b++) tocca(a, b);
      }
      t.extra({ html: matrice(M, (a, b) => (gia[a + "," + b] ? "si" : "no")) });
      t.step(-1, "Visitate " + Object.keys(gia).length + " caselle su " + n * n + ". I valori sono numerati nell'ordine in cui stanno in memoria.");
    }
  });

  FI.algo("mat-simmetrica", {
    title: "Matrice simmetrica: fermarsi al primo no",
    lang: "c", vars: ["i", "j", "sim"], dati: "Matrice",
    inputs: [{ name: "m", label: "righe separate da /", type: "text", value: "1 2 3 / 2 5 6 / 3 7 9" }],
    code: [
      "sim = 1;",
      "i = 0;",
      "while (i < n && sim) {",
      "  j = i + 1;",
      "  while (j < n && sim) {",
      "    if (m[i][j] != m[j][i])",
      "      sim = 0;",
      "    j++;",
      "  }",
      "  i++;",
      "}",
      "return sim;"
    ],
    run(inp, t) {
      const M = quadrata(inp.m, 6), n = M.length; let i, j, sim = 1;
      const vedi = (a, b) => t.extra({ html: matrice(M, (x, y) => (x === a && y === b ? "on" : x === b && y === a ? "si" : x === y ? "no" : "")) });
      vedi(); t.set("sim", 1); t.step(0, "Si parte supponendo che sia simmetrica: basta <b>un</b> controesempio per cambiare idea.");
      i = 0; t.set("i", i); t.step(1);
      for (;;) {
        t.step(2, "<code>" + i + " &lt; " + n + " &amp;&amp; " + sim + "</code> è " + seg(i < n && sim) + ".");
        if (!(i < n && sim)) break;
        j = i + 1; t.set("j", j); t.step(3, "Si parte da <code>i + 1</code>: sulla diagonale non c'è niente da confrontare, sotto si è già guardato.");
        while (j < n && sim) {
          vedi(i, j); const div = M[i][j] !== M[j][i];
          t.step(5, "<code>m[" + i + "][" + j + "] = " + M[i][j] + "</code> e <code>m[" + j + "][" + i + "] = " + M[j][i] + "</code>: diversi? " + seg(div) + ".");
          if (div) { sim = 0; t.set("sim", 0); t.step(6, "Trovato il controesempio: i due cicli si fermano da soli, senza <code>break</code>."); }
          j++; t.set("j", j); t.step(7);
        }
        i++; t.set("i", i); vedi(); t.step(9);
      }
      t.print("restituisce " + sim); t.step(11);
    }
  });

  FI.algo("mat-distanze", {
    title: "Mappa delle distanze dalla meta",
    lang: "c", vars: ["D", "cambiato"], dati: "Mappa (X = ostacolo, · = non ancora raggiunta)", senzaUscita: true,
    inputs: [{ name: "m", label: "righe: . libera, # ostacolo, M meta", type: "text", value: "....# / .##.. / .M#.. / ....." }],
    code: [
      "D = 1;",
      "do {",
      "  cambiato = 0;",
      "  for (i = 0; i < R; i++)",
      "    for (j = 0; j < C; j++)",
      "      if (m[i][j] == LIBERA && haVicino(m, i, j, D - 1)) {",
      "        m[i][j] = D;",
      "        cambiato = 1;",
      "      }",
      "  D++;",
      "} while (cambiato);"
    ],
    run(inp, t) {
      const M = inp.m.split("/").map((r) => r.trim().split(""));
      if (M.length > 7 || M[0].length > 8 || M.some((r) => r.length !== M[0].length) || M.some((r) => r.some((x) => ".#M".indexOf(x) < 0))) throw new Error("Usa solo . # M, righe separate da / e tutte lunghe uguali (al massimo 7 righe per 8 colonne).");
      if (M.join("").split("M").length !== 2) throw new Error("Ci vuole esattamente una meta M.");
      const V = M.map((r) => r.map((x) => (x === "M" ? 0 : x === "#" ? "X" : "·")));
      let D = 1, ca, nuove = {};
      const vedi = () => t.extra({ html: matrice(V, (i, j) => (nuove[i + "," + j] ? "on" : V[i][j] === 0 ? "ok" : V[i][j] === "X" ? "no" : V[i][j] === "·" ? "" : "si")) });
      vedi(); t.set("D", D); t.step(0, "La meta dista 0 da se stessa.");
      do {
        ca = 0; nuove = {}; t.set("cambiato", 0); vedi(); t.step(2, "Cerco tutte le caselle a distanza <b>" + D + "</b>.");
        const tro = [];
        V.forEach((r, i) => r.forEach((x, j) => { if (x === "·" && [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]].some((p) => V[p[0]] && V[p[0]][p[1]] === D - 1)) tro.push([i, j]); }));
        tro.forEach((p) => { V[p[0]][p[1]] = D; nuove[p[0] + "," + p[1]] = 1; });
        if (tro.length) { ca = 1; t.set("cambiato", 1); vedi(); t.step(6, tro.length === 1 ? "Una casella ha un vicino a distanza " + (D - 1) + ": riceve " + D + "." : tro.length + " caselle hanno un vicino a distanza " + (D - 1) + ": ricevono " + D + "."); }
        else t.step(5, "Nessuna casella nuova.");
        D++; t.set("D", D); t.step(9);
      } while (ca);
      nuove = {}; vedi(); t.step(10, "Una passata senza cambiamenti: finito. Le caselle rimaste · non sono raggiungibili.");
    }
  });

  /* ---------------------------------------------------------
     Capitolo 7 · Liste sequenziali
     --------------------------------------------------------- */

  const DIM = 8;
  const caselle = (A) => Array.from({ length: DIM }, (_, i) => (A[i] === undefined ? "*" : A[i]));

  FI.algo("ls-ordinata", {
    title: "Inserimento in una lista sequenziale ordinata",
    lang: "c", vars: ["quanti", "i"], dati: "l.dati (* = non significativo)", senzaUscita: true,
    inputs: [{ name: "l", label: "lista ordinata", type: "text", value: "4 7 9 12 25" }, { name: "x", label: "elemento", value: 8 }],
    code: [
      "i = pl->quanti - 1;",
      "while (i >= 0 && pl->dati[i] > elem) {",
      "  pl->dati[i + 1] = pl->dati[i];",
      "  i--;",
      "}",
      "pl->dati[i + 1] = elem;",
      "pl->quanti = pl->quanti + 1;"
    ],
    run(inp, t) {
      const A = interi(inp.l, DIM - 1); let q = A.length, i;
      for (let k = 1; k < q; k++) if (A[k] < A[k - 1]) throw new Error("La lista di partenza deve essere ordinata.");
      const vedi = (m) => t.extra({ arr: caselle(A), mid: m, range: [0, q - 1], marks: i >= 0 ? { i: i } : {} });
      t.set("quanti", q); i = q - 1; t.set("i", i); vedi(); t.step(0, "Si parte dall'<b>ultimo</b> elemento significativo.");
      for (;;) {
        const ok = i >= 0 && A[i] > inp.x;
        vedi(); t.step(1, i < 0 ? "<code>i &gt;= 0</code> è <b>falsa</b>: il nuovo è il più piccolo di tutti, e <code>dati[-1]</code> non viene letto." : "<code>" + A[i] + " &gt; " + inp.x + "</code> è " + seg(ok) + ".");
        if (!ok) break;
        A[i + 1] = A[i]; vedi(i + 1); t.step(2, A[i] + " si sposta di un posto verso destra. Partendo da sinistra si sarebbe sovrascritto il vicino.");
        i--; t.set("i", i); vedi(); t.step(3);
      }
      A[i + 1] = inp.x; vedi(i + 1); t.step(5, "Il posto libero è <code>i + 1</code>.");
      q++; t.set("quanti", q); vedi(i + 1); t.step(6);
    }
  });

  FI.algo("ls-elimina", {
    title: "Eliminazione da una lista sequenziale",
    lang: "c", vars: ["quanti", "i"], dati: "l.dati (* = non significativo)", senzaUscita: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "12 4 25 7 9 14" }, { name: "x", label: "elemento", value: 7 }],
    code: [
      "i = 0;",
      "while (i < pl->quanti && pl->dati[i] != elem)",
      "  i++;",
      "if (i < pl->quanti) {",
      "  pl->quanti = pl->quanti - 1;",
      "  while (i < pl->quanti) {",
      "    pl->dati[i] = pl->dati[i + 1];",
      "    i++;",
      "  }",
      "}"
    ],
    run(inp, t) {
      const A = interi(inp.l, DIM); let q = A.length, i = 0;
      const vedi = (m) => t.extra({ arr: caselle(A), mid: m, range: [0, q - 1], marks: i < DIM ? { i: i } : {} });
      t.set("quanti", q); t.set("i", 0); vedi(); t.step(0);
      for (;;) {
        const ok = i < q && A[i] !== inp.x; vedi(); t.step(1, i >= q ? "<code>i &lt; quanti</code> è <b>falsa</b>: elementi finiti." : "<code>" + A[i] + " != " + inp.x + "</code> è " + seg(ok) + ".");
        if (!ok) break;
        i++; t.set("i", i); vedi(); t.step(2);
      }
      t.step(3, i < q ? "Trovato in posizione " + i + "." : "Non c'è: la lista resta com'era.");
      if (i < q) {
        q--; t.set("quanti", q); vedi(); t.step(4, "Prima si riduce il numero: così nel ciclo <code>i + 1</code> non esce dagli elementi significativi.");
        while (i < q) { A[i] = A[i + 1]; vedi(i); t.step(6, "«Non spingere ma tirare»: il successivo viene tirato indietro."); i++; t.set("i", i); vedi(); t.step(7); }
        t.step(5, "<code>" + i + " &lt; " + q + "</code> è <b>falsa</b>. L'ultimo valore c'è ancora due volte, ma la copia in fondo <b>non è più significativa</b>.");
      }
    }
  });

  /* ---------------------------------------------------------
     Capitolo 8 · Sottoprogrammi
     --------------------------------------------------------- */

  FI.algo("scambia", {
    title: "Scambio di due variabili: per valore e per indirizzo",
    lang: "c", vars: [], senzaUscita: true, dati: "Pila dei record di attivazione",
    inputs: [
      { name: "v", label: "versione", type: "select", options: [["val", "scambia(x, y)"], ["ind", "scambia(&x, &y)"]] },
      { name: "x", value: 5 }, { name: "y", value: 7 }
    ],
    code: [
      "/* p e q: copie oppure indirizzi */",
      "temp = p;     /* con gli indirizzi: temp = *p;  */",
      "p = q;        /* con gli indirizzi: *p = *q;    */",
      "q = temp;     /* con gli indirizzi: *q = temp;  */",
      "/* fine: il record di scambia sparisce */"
    ],
    run(i, t) {
      const ind = i.v === "ind", M = { x: i.x, y: i.y }, S = { p: ind ? "&x" : i.x, q: ind ? "&y" : i.y, temp: "?" };
      const vedi = (solo) => t.extra({ html: pila([{ fn: "main", v: M }].concat(solo ? [] : [{ fn: "scambia", v: S }])) });
      vedi(true); t.step(-1, "Il main ha le sue due variabili, x e y.");
      vedi(); t.step(0, ind ? "Si copiano gli <b>indirizzi</b>: p e q sanno dove stanno x e y nel main." : "Si copiano i <b>valori</b>: p e q sono contenitori nuovi, che non sanno niente di x e y.");
      if (ind) {
        S.temp = M.x; vedi(); t.step(1, "<code>*p</code> è la variabile puntata da p, cioè la x del main.");
        M.x = M.y; vedi(); t.step(2, "Scrivo in <code>*p</code>: cambia la x <b>del main</b>.");
        M.y = S.temp; vedi(); t.step(3, "Scrivo in <code>*q</code>: cambia la y del main.");
      } else {
        S.temp = S.p; vedi(); t.step(1, "Lavoro sulla copia.");
        S.p = S.q; vedi(); t.step(2, "Cambia p, non x.");
        S.q = S.temp; vedi(); t.step(3, "Cambia q, non y. Dentro scambia lo scambio è riuscito.");
      }
      vedi(true); t.step(4, ind ? "Le variabili del main <b>sono scambiate</b>." : "Le copie spariscono con il record: nel main <b>non è cambiato niente</b>.");
    }
  });

  FI.algo("pila-power", {
    title: "La pila mentre power chiama moltiplica",
    lang: "c", vars: [], senzaUscita: true, dati: "Pila dei record di attivazione",
    inputs: [{ name: "b", label: "b", value: 2 }, { name: "e", label: "e", value: 3, min: 0, max: 6 }],
    code: [
      "int moltiplica(int x, int y) {",
      "  int r;",
      "  r = x * y;",
      "  return r;",
      "}",
      "int power(int b, int e) {",
      "  int i, p;",
      "  p = 1;",
      "  for (i = 1; i <= e; i++)",
      "    p = moltiplica(p, b);",
      "  return p;",
      "}",
      "/* nel main */  k = power(2, 3);"
    ],
    run(i, t) {
      if (!Number.isInteger(i.b) || !Number.isInteger(i.e) || i.e < 0 || i.e > 6) throw new Error("Servono due interi, con e compreso fra 0 e 6.");
      const M = { k: "?" }, P = { b: i.b, e: i.e, i: "?", p: "?" };
      const vedi = (...r) => t.extra({ html: pila(r) });
      const m = { fn: "main", v: M }, pw = { fn: "power", v: P };
      vedi(m); t.step(12, "Il main incontra la chiamata: prima calcola gli argomenti, poi si <b>sospende</b>.");
      vedi(m, pw); t.step(5, "In cima alla pila nasce il record di power, con b ed e copiati.");
      P.p = 1; vedi(m, pw); t.step(7);
      let p = 1;
      for (let k = 1; k <= i.e; k++) {
        P.i = k; vedi(m, pw); t.step(8, "i = " + k + ": <code>i &lt;= e</code> è vera.");
        const R = { x: p, y: i.b, r: "?" }, ml = { fn: "moltiplica", v: R };
        vedi(m, pw, ml); t.step(0, "Chiamata numero " + k + ": un record <b>nuovo</b> per moltiplica; power aspetta.");
        R.r = p * i.b; vedi(m, pw, ml); t.step(2);
        p = R.r; vedi(m, pw, ml); t.step(3, "Restituisce " + p + ".");
        P.p = p; vedi(m, pw); t.step(9, "Il record di moltiplica è stato tolto dalla cima e power riprende da dove era.");
      }
      P.i = i.e + 1; vedi(m, pw); t.step(8, "<code>i &lt;= e</code> è falsa: fuori dal ciclo.");
      vedi(m, pw); t.step(10, "Restituisce " + p + ".");
      M.k = p; vedi(m); t.step(12, "Resta solo il main. La pila non è mai stata più alta di tre record, anche con " + i.e + " chiamate a moltiplica.");
    }
  });

  /* ---------------------------------------------------------
     Capitolo 9 · Ricorsione
     --------------------------------------------------------- */

  FI.algo("fatt-ric", {
    title: "Fattoriale ricorsivo",
    lang: "c", vars: [], dati: "Pila delle chiamate",
    inputs: [{ name: "n", value: 3, min: 0, max: 8 }],
    code: [
      "int fattRic(int n) {",
      "  int temp;",
      "  if (n == 0)",
      "    return 1;",
      "  temp = n * fattRic(n - 1);",
      "  return temp;",
      "}"
    ],
    run(i, t) {
      if (!Number.isInteger(i.n) || i.n < 0 || i.n > 8) throw new Error("Scegli un intero fra 0 e 8. Con n negativo n == 0 non diventa mai vera e la catena non termina.");
      const fr = [{ fn: "main", v: { ris: "?" } }];
      const vedi = () => t.extra({ html: pila(fr) });
      function f(n) {
        const r = { fn: "fattRic", v: { n: n, temp: "?" } };
        fr.push(r); vedi(); t.step(0, "Nuovo ambiente, con la sua <code>n = " + n + "</code>.");
        t.step(2, "<code>" + n + " == 0</code> è " + seg(n === 0) + ".");
        if (n === 0) { t.step(3, "<b>Caso base</b>: restituisce 1 senza chiamare più nessuno. Da qui si torna indietro."); fr.pop(); return 1; }
        r.v.temp = n + " * …"; vedi(); t.step(4, "Per finire il prodotto serve " + (n - 1) + "!: questa chiamata si <b>sospende</b>.");
        const s = f(n - 1);
        r.v.temp = n * s; vedi(); t.step(4, "È tornato " + s + ": ora " + n + " * " + s + " = <b>" + n * s + "</b>.");
        t.step(5); fr.pop(); return n * s;
      }
      vedi(); t.step(-1, "Il main chiama <code>fattRic(" + i.n + ")</code>.");
      fr[0].v.ris = f(i.n); vedi(); t.print("fattoriale = " + fr[0].v.ris);
      t.step(-1, "La pila è arrivata a " + (i.n + 1) + " ambienti di fattRic, uno per ogni valore da " + i.n + " a 0.");
    }
  });

  FI.algo("palindroma-ric", {
    title: "Palindroma ricorsiva, con due puntatori",
    lang: "c", vars: [], dati: "Stringa e pila delle chiamate",
    inputs: [{ name: "s", label: "parola", type: "text", value: "anilina" }],
    code: [
      "int palindroma(char *pc, char *uc) {",
      "  if (pc >= uc)",
      "    return 1;",
      "  if (*pc != *uc)",
      "    return 0;",
      "  return palindroma(pc + 1, uc - 1);",
      "}"
    ],
    run(i, t) {
      const S = i.s.trim();
      if (!S.length || S.length > 14) throw new Error("Scrivi una parola da 1 a 14 caratteri.");
      const fr = [], A = S.split("").concat("\\0");
      const vedi = (a, b) => t.extra({ arr: A, range: [a, b], mid: a, marks: { pc: a, uc: b }, html: pila(fr) });
      function f(a, b) {
        fr.push({ fn: "palindroma", v: { pc: "&s[" + a + "]", uc: "&s[" + b + "]" } });
        vedi(a, b); t.step(1, "<code>pc &gt;= uc</code> è " + seg(a >= b) + (a >= b ? ": la parte rimasta ha " + (a === b ? "un carattere" : "zero caratteri") + "." : "."));
        let r;
        if (a >= b) { r = 1; t.step(2, "Caso base: vuota o di un carattere, quindi palindroma."); }
        else {
          t.step(3, "<code>'" + esc(S[a]) + "' != '" + esc(S[b]) + "'</code> è " + seg(S[a] !== S[b]) + ".");
          if (S[a] !== S[b]) { r = 0; t.step(4, "Altro caso base: estremi diversi, si smette subito."); }
          else { t.step(5, "Estremi uguali: decide la parte interna."); r = f(a + 1, b - 1); vedi(a, b); t.step(5, "Torna " + r + ", che passa così com'è al chiamante."); }
        }
        fr.pop(); return r;
      }
      t.print(f(0, S.length - 1) ? "palindroma" : "non palindroma");
      t.extra({ arr: A, html: pila([{ fn: "main", v: {} }]) }); t.step(-1, "Riduzione: a ogni chiamata la parte da controllare perde due caratteri.");
    }
  });

  FI.algo("inverti-seq", {
    title: "Stampare al contrario senza array",
    lang: "c", vars: [], dati: "Pila delle chiamate",
    inputs: [{ name: "s", label: "valori letti (tappo −1)", type: "text", value: "4 9 2 -1" }],
    code: [
      "#define TAPPO -1",
      "void inverti() {",
      "  int n;",
      "  scanf(\"%d\", &n);",
      "  if (n != TAPPO) {",
      "    inverti();",
      "    printf(\"%d \", n);",
      "  }",
      "}"
    ],
    run(i, t) {
      const A = interi(i.s, 9, "La sequenza");
      if (A.indexOf(-1) < 0) throw new Error("Manca il tappo -1: la lettura non finirebbe mai.");
      const fr = [], out = []; let k = 0;
      const vedi = () => t.extra({ html: pila(fr) });
      (function f() {
        const r = { fn: "inverti", v: { n: "?" } }; fr.push(r); vedi();
        t.step(2, "Un contenitore n tutto suo, ancora vuoto.");
        const n = A[k++]; r.v.n = n; vedi(); t.step(3, "Legge " + n + ".");
        t.step(4, "<code>" + n + " != -1</code> è " + seg(n !== -1) + "." + (n === -1 ? " È il tappo: caso base." : ""));
        if (n !== -1) {
          t.step(5, "<b>Prima</b> la chiamata: " + n + " resta conservato in questo ambiente.");
          f(); vedi(); out.push(n); t.out = [out.join(" ")]; t.step(6, "<b>Poi</b> la stampa: tocca a " + n + ".");
        }
        fr.pop();
      })();
      t.extra({ html: pila([{ fn: "main", v: {} }]) }); t.step(-1, "Nessun array: i valori erano nelle tante n, una per ambiente.");
    }
  });

  FI.algo("almeno-n", {
    title: "Almeno N minuscole consecutive (N = 4)",
    lang: "c", vars: ["k"], dati: "Stringa",
    inputs: [{ name: "s", label: "stringa", type: "text", value: "erAvamoCD" }],
    code: [
      "int almenoN(char *s, int k) {",
      "  if (k >= N)",
      "    return 1;",
      "  if (*s == '\\0')",
      "    return 0;",
      "  if (*s >= 'a' && *s <= 'z')",
      "    return almenoN(s + 1, k + 1);",
      "  return almenoN(s + 1, 0);",
      "}"
    ],
    run(i, t) {
      const S = i.s; if (S.length > 16) throw new Error("Al massimo 16 caratteri.");
      const A = S.split("").concat("\\0");
      let k = 0, p = 0, r = null;
      while (r === null) {
        t.set("k", k); t.extra({ arr: A, mid: p < A.length ? p : undefined, range: k ? [p - k, p - 1] : [-1, -1], marks: { s: p } });
        t.step(1, "<code>" + k + " &gt;= 4</code> è " + seg(k >= 4) + ".");
        if (k >= 4) { r = 1; t.step(2, "Trovate quattro minuscole di fila: non serve guardare il resto."); break; }
        t.step(3, "<code>*s == '\\0'</code> è " + seg(p === S.length) + ".");
        if (p === S.length) { r = 0; t.step(4, "Stringa finita con k = " + k + "."); break; }
        const min = S[p] >= "a" && S[p] <= "z";
        t.step(5, "<code>'" + esc(S[p]) + "'</code> minuscola? " + seg(min) + ".");
        if (min) { t.step(6, "La sequenza attiva si allunga: passo <b>k + 1</b>."); k++; }
        else { t.step(7, "Sequenza interrotta: si riparte da <b>0</b>."); k = 0; }
        p++;
      }
      t.print("restituisce " + r); t.step(r ? 2 : 4, "Il parametro k porta l'informazione da una chiamata alla successiva.");
    }
  });

  FI.widget("fib", function (host) {
    host.classList.add("playground");
    host.innerHTML = '<div class="pg-row"><div class="tr-field" style="flex:1;min-width:200px"><label>n</label>' +
      '<input type="range" min="2" max="40" value="6" style="width:100%"></div></div><div class="pg-out"></div>';
    const r = host.querySelector("input"), o = host.querySelector(".pg-out");
    const calc = () => {
      const n = Number(r.value), ch = [1, 1], tre = [0, 0, 0, 1], f = [1, 1];
      for (let i = 2; i <= n; i++) { ch[i] = 1 + ch[i - 1] + ch[i - 2]; f[i] = f[i - 1] + f[i - 2]; if (i > 3) tre[i] = tre[i - 1] + tre[i - 2]; }
      const it = (v) => v.toLocaleString("it-IT");
      o.textContent = "fib(" + n + ") = " + it(f[n]) + "\n\nversione ricorsiva semplice : " + it(ch[n]) + " chiamate" +
        "\n   di cui a fib(3)          : " + it(tre[n]) +
        "\ncon l'array memo            : " + it(2 * n - 1) + " chiamate";
    };
    r.addEventListener("input", calc); calc();
  });

  FI.algo("hanoi", {
    title: "Le torri di Hanoi",
    lang: "c", vars: [], dati: "Pioli",
    inputs: [{ name: "n", label: "dischi", value: 3, min: 1, max: 5 }],
    code: [
      "void hanoi(int n, char da, char a, char con) {",
      "  if (n != 0) {",
      "    hanoi(n - 1, da, con, a);",
      "    printf(\"%c -> %c\\n\", da, a);",
      "    hanoi(n - 1, con, a, da);",
      "  }",
      "}"
    ],
    run(i, t) {
      if (!Number.isInteger(i.n) || i.n < 1 || i.n > 5) throw new Error("Da 1 a 5 dischi: con 5 le mosse sono già 31.");
      const P = { A: [], B: [], C: [] }; for (let k = i.n; k > 0; k--) P.A.push(k);
      const vedi = () => t.extra({ html: '<table class="mat">' + Object.keys(P).map((k) => "<tr><th>" + k + "</th>" + (P[k].length ? P[k].map((d) => '<td class="si">' + d + "</td>").join("") : '<td class="vuota">vuoto</td>') + "</tr>").join("") + "</table>" });
      let m = 0;
      (function f(n, da, a, con) {
        if (!n) return;
        vedi(); t.step(2, "Per spostare " + n + " dischi da " + da + " ad " + a + ": prima i " + (n - 1) + " più piccoli vanno su " + con + ".");
        f(n - 1, da, con, a);
        P[a].push(P[da].pop()); m++; vedi(); t.print(da + " -> " + a); t.step(3, "Mossa " + m + ": il disco " + n + " va su " + a + ".");
        t.step(4, "Ora i " + (n - 1) + " dischi parcheggiati su " + con + " vanno su " + a + ".");
        f(n - 1, con, a, da);
      })(i.n, "A", "C", "B");
      t.step(-1, "Mosse: " + m + " = 2^" + i.n + " − 1.");
    }
  });

  /* ---------------------------------------------------------
     Capitolo 10 · Allocazione dinamica e liste
     --------------------------------------------------------- */

  FI.algo("spazzatura", {
    title: "Spazzatura e riferimenti fluttuanti",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "v", label: "che cosa succede dopo", type: "select", options: [["sp", "1. sovrascrivo punt1"], ["fl", "2. resta un puntatore"], ["ok", "3. libero bene"]] }],
    code: [
      "int *punt1, *punt2;",
      "punt1 = malloc(sizeof(int));",
      "*punt1 = 18;",
      "punt2 = malloc(sizeof(int));",
      "*punt2 = 19;",
      "/* 1. sovrascrivo l'unico indirizzo di 18 */",
      "punt1 = punt2;",
      "/* 2. libero, ma resta un altro puntatore */",
      "free(punt2);",
      "punt2 = punt1;",
      "free(punt1);",
      "punt1 = NULL;",
      "/* 3. libero nel modo giusto */",
      "free(punt1);",
      "punt1 = NULL;",
      "free(punt2);",
      "punt2 = NULL;"
    ],
    run(i, t) {
      const N = []; let p1, p2;
      const vedi = () => t.extra({ html: lista(N, [["punt1", p1], ["punt2", p2]]) });
      const via = (n) => { n.st = "libero"; n.t = "liberata"; n.info = "?"; };
      vedi(); t.step(0, "Due puntatori nello stack, per ora senza un indirizzo valido.");
      N.push({ id: "a", info: "?", solo: 1, st: "nuovo" }); p1 = "a"; vedi(); t.step(1, "La malloc fa due cose: riserva memoria nello <b>heap</b> e ne restituisce l'indirizzo.");
      N[0].info = 18; N[0].st = ""; vedi(); t.step(2, "La variabile non ha un nome: si raggiunge solo con <code>*punt1</code>.");
      N.push({ id: "b", info: "?", solo: 1, st: "nuovo" }); p2 = "b"; vedi(); t.step(3);
      N[1].info = 19; N[1].st = ""; vedi(); t.step(4);
      if (i.v === "sp") {
        p1 = "b"; N[0].st = "spazz"; N[0].t = "spazzatura"; vedi();
        t.step(6, "Nessuno conosce più l'indirizzo di 18: memoria <b>occupata ma irraggiungibile</b>. È uno spreco, e non si può più rimediare.");
      } else if (i.v === "fl") {
        via(N[1]); vedi(); t.step(8, "19 è liberato.");
        p2 = "a"; vedi(); t.step(9, "Ora <b>due</b> puntatori indicano la stessa variabile.");
        via(N[0]); vedi(); t.step(10, "La free libera la <b>memoria</b>, non cambia i puntatori: tutti e due indicano ancora quel posto.");
        p1 = null; vedi(); t.step(11, "punt1 è sistemato, ma <b>punt2 è fluttuante</b>: indica memoria che non è più tua. Il valore può cambiare in ogni momento: è un <b>errore</b>, più grave della spazzatura.");
      } else {
        via(N[0]); vedi(); t.step(13, "Si libera finché l'indirizzo c'è ancora.");
        p1 = null; vedi(); t.step(14, "Poi NULL: punt1 non resta fluttuante.");
        via(N[1]); vedi(); t.step(15);
        p2 = null; vedi(); t.step(16, "Una <b>free</b> per ogni <b>malloc</b>, e nessun puntatore rimasto indietro.");
      }
    }
  });

  FI.algo("lista-inserisci", {
    title: "Inserimento in una lista ordinata (iterativo)",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista ordinata", type: "text", value: "10 20 40 50" }, { name: "x", label: "elemento", value: 30 }],
    code: [
      "Lista insInOrdine(Lista L, int elem) {",
      "  Nodo *nuovo, *prec;",
      "  nuovo = malloc(sizeof(Nodo));",
      "  nuovo->info = elem;",
      "  if (L == NULL || elem < L->info) {",
      "    nuovo->prox = L;",
      "    return nuovo;",
      "  }",
      "  prec = L;",
      "  while (prec->prox != NULL && elem > prec->prox->info)",
      "    prec = prec->prox;",
      "  nuovo->prox = prec->prox;",
      "  prec->prox = nuovo;",
      "  return L;",
      "}"
    ],
    run(i, t) {
      const A = interi(i.l, 7);
      for (let k = 1; k < A.length; k++) if (A[k] < A[k - 1]) throw new Error("La lista di partenza deve essere ordinata.");
      const N = catena(A); let L = A.length ? "n0" : null, prec;
      const nuovo = { id: "x", info: "?", prox: undefined, st: "nuovo" };
      const vedi = () => t.extra({ html: lista(N, [["L", L], ["prec", prec], ["nuovo", N.indexOf(nuovo) >= 0 ? "x" : undefined]]) });
      vedi(); t.step(1);
      N.push(nuovo); vedi(); t.step(2, "Il nodo nuovo esiste, ma nessuno della lista lo conosce.");
      nuovo.info = i.x; vedi(); t.step(3);
      const testa = L === null || i.x < A[0];
      t.step(4, L === null ? "Lista vuota: la seconda parte della condizione non viene nemmeno guardata." : "<code>" + i.x + " &lt; " + A[0] + "</code> è " + seg(testa) + ".");
      if (testa) { nuovo.prox = L; vedi(); t.step(5, "Il nuovo punta alla vecchia testa."); L = "x"; vedi(); t.step(6, "La testa è cambiata: per questo la funzione la <b>restituisce</b>."); return; }
      let k = 0; prec = "n0"; vedi(); t.step(8, "Serve il nodo <b>prima</b> del punto di inserimento: è la sua freccia che va cambiata.");
      for (;;) {
        const fine = k === A.length - 1, ok = !fine && i.x > A[k + 1];
        t.step(9, fine ? "<code>prec-&gt;prox != NULL</code> è falsa: si inserisce in fondo." : "<code>" + i.x + " &gt; " + A[k + 1] + "</code> è " + seg(ok) + ".");
        if (!ok) break;
        k++; prec = "n" + k; vedi(); t.step(10);
      }
      nuovo.prox = N[k].prox; vedi(); t.step(11, "<b>Prima</b> il nuovo si aggancia al resto della lista…");
      N[k].prox = "x"; vedi(); t.step(12, "…<b>poi</b> prec si aggancia al nuovo. Al contrario si perderebbe il resto della lista.");
      N.splice(N.indexOf(nuovo), 1); N.splice(k + 1, 0, nuovo); vedi(); t.step(13, "La stessa lista ridisegnata in fila.");
    }
  });

  FI.algo("lista-cancella", {
    title: "Cancellazione di un elemento (iterativa)",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "8 3 5 9" }, { name: "x", label: "elemento", value: 5 }],
    code: [
      "Lista cancella(Lista L, int elem) {",
      "  Nodo *prec, *punt;",
      "  if (L == NULL)",
      "    return L;",
      "  if (L->info == elem) {",
      "    punt = L->prox;",
      "    free(L);",
      "    return punt;",
      "  }",
      "  prec = L;",
      "  while (prec->prox != NULL && prec->prox->info != elem)",
      "    prec = prec->prox;",
      "  if (prec->prox != NULL) {",
      "    punt = prec->prox;",
      "    prec->prox = punt->prox;",
      "    free(punt);",
      "  }",
      "  return L;",
      "}"
    ],
    run(i, t) {
      const A = interi(i.l, 7), N = catena(A); let L = A.length ? "n0" : null, prec, punt;
      const vedi = () => t.extra({ html: lista(N, [["L", L], ["prec", prec], ["punt", punt]]) });
      const via = (n) => { n.st = "libero"; n.t = "liberata"; n.info = "?"; n.prox = undefined; };
      vedi(); t.step(2, "<code>L == NULL</code> è " + seg(L === null) + ".");
      if (L === null) { t.step(3); return; }
      t.step(4, "<code>" + A[0] + " == " + i.x + "</code> è " + seg(A[0] === i.x) + ".");
      if (A[0] === i.x) {
        punt = N[0].prox; vedi(); t.step(5, "Salvo l'indirizzo del secondo nodo <b>prima</b> di liberare il primo.");
        via(N[0]); vedi(); t.step(6, "L resta fluttuante solo per un attimo: è una copia locale e sparisce al return.");
        L = undefined; vedi(); t.step(7, "La nuova testa torna al chiamante."); return;
      }
      let k = 0; prec = "n0"; vedi(); t.step(9);
      for (;;) {
        const fine = k === A.length - 1, ok = !fine && A[k + 1] !== i.x;
        t.step(10, fine ? "<code>prec-&gt;prox</code> è NULL: la lista è finita." : "<code>" + A[k + 1] + " != " + i.x + "</code> è " + seg(ok) + ".");
        if (!ok) break;
        k++; prec = "n" + k; vedi(); t.step(11);
      }
      const c0 = k < A.length - 1; t.step(12, "<code>prec-&gt;prox != NULL</code> è " + seg(c0) + (c0 ? ": il ciclo si è fermato perché ha trovato l'elemento." : ": l'elemento non c'è, non si tocca niente."));
      if (c0) {
        const n = N[k + 1]; punt = n.id; n.st = "attivo"; vedi(); t.step(13, "punt tiene il nodo da cancellare.");
        N[k].prox = n.prox; vedi(); t.step(14, "<b>Aggiro</b> il nodo: la freccia di prec lo salta.");
        via(n); vedi(); t.step(15, "Solo adesso lo libero. Senza free sarebbe spazzatura.");
      }
      t.step(17);
    }
  });

  FI.algo("lista-inverti", {
    title: "Inversione di una lista (iterativa)",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "1 2 3 4" }],
    code: [
      "Lista invertiLista(Lista L) {",
      "  Nodo *ris, *curr, *temp;",
      "  curr = L;",
      "  ris = NULL;",
      "  while (curr != NULL) {",
      "    temp = curr->prox;",
      "    curr->prox = ris;",
      "    ris = curr;",
      "    curr = temp;",
      "  }",
      "  return ris;",
      "}"
    ],
    run(i, t) {
      const A = interi(i.l, 7), N = catena(A); let ris, curr = A.length ? "n0" : null, temp;
      const vedi = () => t.extra({ html: lista(N, [["curr", curr], ["ris", ris], ["temp", temp]]) });
      vedi(); t.step(2, "curr: il primo nodo ancora <b>da invertire</b>.");
      ris = null; vedi(); t.step(3, "ris: la testa della parte <b>già invertita</b>, per ora vuota.");
      while (curr !== null) {
        const n = cerca(N, curr); vedi(); t.step(4);
        temp = n.prox; vedi(); t.step(5, "Metto in salvo l'indirizzo del resto della lista.");
        n.prox = ris; vedi(); t.step(6, "La freccia si gira: ora va all'indietro.");
        ris = curr; vedi(); t.step(7, "La parte invertita ha una nuova testa.");
        curr = temp; vedi(); t.step(8, "Avanti di un nodo: stessa situazione dell'inizio, con un nodo invertito in più.");
      }
      t.step(4, "<code>curr != NULL</code> è falsa."); t.step(10, "ris è la testa della lista invertita.");
    }
  });

  FI.algo("infondo-ric", {
    title: "Inserimento in fondo ricorsivo, come procedura",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "7 4 9" }, { name: "x", label: "elemento", value: 2 }],
    code: [
      "void insInFondoRic(Lista *pL, int elem) {",
      "  Nodo *punt;",
      "  if (*pL == NULL) {",
      "    punt = malloc(sizeof(Nodo));",
      "    punt->info = elem;",
      "    punt->prox = NULL;",
      "    *pL = punt;",
      "  }",
      "  else",
      "    insInFondoRic(&((*pL)->prox), elem);",
      "}",
      "/* nel main */  insInFondoRic(&L, 2);"
    ],
    run(i, t) {
      const A = interi(i.l, 5), N = catena(A); let L = A.length ? "n0" : null;
      const fr = [{ fn: "main", v: { L: L ? "→ " + A[0] : "NULL" } }];
      const vedi = (p) => t.extra({ html: lista(N, [["L", L], ["punt", p]]) + '<div style="margin-top:8px">' + pila(fr) + "</div>" });
      vedi(); t.step(11, "Si passa l'indirizzo di L, perché L potrebbe dover cambiare.");
      (function f(k) {
        const dove = k === 0 ? "&L" : "&(prox del nodo " + A[k - 1] + ")", r = { fn: "insInFondoRic", v: { pL: dove } };
        fr.push(r); if (N[k]) N[k].st = "attivo"; vedi();
        const vuoto = k === A.length;
        t.step(2, "<code>*pL</code> è " + (vuoto ? "<b>NULL</b>: qui la lista è vuota, caso base." : "la freccia verso " + A[k] + ": non è NULL."));
        if (!vuoto) {
          t.step(9, "Passo l'indirizzo del campo <code>prox</code> del nodo " + A[k] + ": la coda della lista è una lista."); N[k].st = "";
          f(k + 1); vedi(); t.step(10, "Non c'è altro da fare: la freccia giusta è già stata cambiata.");
        } else {
          const n = { id: "x", info: "?", prox: undefined, st: "nuovo" }; N.push(n); vedi("x"); t.step(3);
          n.info = i.x; vedi("x"); t.step(4); n.prox = null; vedi("x"); t.step(5);
          if (k === 0) { L = "x"; fr[0].v.L = "→ " + i.x; } else N[k - 1].prox = "x";
          vedi("x"); t.step(6, "Scrivo in <code>*pL</code>, cioè " + (k === 0 ? "nella <b>L del main</b>." : "nel campo <b>prox del nodo " + A[k - 1] + "</b>. Il nuovo nodo è agganciato."));
        }
        fr.pop();
      })(0);
      vedi(); t.step(11, "La lista del main è stata modificata senza restituire niente.");
    }
  });

  FI.algo("inverti-ric", {
    title: "Inversione di una lista (ricorsiva)",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "1 2 3 4" }],
    code: [
      "Lista invertiRic(Lista L) {",
      "  Nodo *ris;",
      "  if (L == NULL || L->prox == NULL)",
      "    return L;",
      "  ris = invertiRic(L->prox);",
      "  L->prox->prox = L;",
      "  L->prox = NULL;",
      "  return ris;",
      "}"
    ],
    run(i, t) {
      const A = interi(i.l, 5), N = catena(A), fr = [];
      if (!A.length) { t.extra({ html: lista([], [["L", null]]) }); t.step(2, "Lista vuota: caso base."); t.step(3); return; }
      const vedi = (k, ris) => t.extra({ html: lista(N, [["L", "n" + k], ["ris", ris]]) + '<div style="margin-top:8px">' + pila(fr) + "</div>" });
      (function f(k) {
        const r = { fn: "invertiRic", v: { L: "→ " + A[k], ris: "?" } }; fr.push(r); vedi(k);
        const base = k === A.length - 1;
        t.step(2, base ? "Un nodo solo: è già invertito." : "Ci sono almeno due nodi.");
        if (base) { t.step(3, "Il nodo " + A[k] + " sarà la testa di tutto: il suo indirizzo risale fino in cima."); fr.pop(); return "n" + k; }
        t.step(4, "«Invertimi la coda», dal nodo " + A[k + 1] + " in poi.");
        const ris = f(k + 1); r.v.ris = "→ " + A[A.length - 1]; vedi(k, ris);
        t.step(4, "La coda è tornata invertita. <code>L-&gt;prox</code> punta <b>ancora</b> a " + A[k + 1] + ", che ne è diventato l'ultimo nodo.");
        N[k + 1].prox = "n" + k; vedi(k, ris); t.step(5, "L'ultimo della coda invertita ora punta a " + A[k] + ".");
        N[k].prox = null; vedi(k, ris); t.step(6, A[k] + " diventa l'ultimo. Senza questa riga ci sarebbe un anello.");
        t.step(7); fr.pop(); return ris;
      })(0);
      t.extra({ html: lista(N, [["testa", "n" + (A.length - 1)]]) }); t.step(-1, "Il chiamante scrive <code>L = invertiRic(L);</code>");
    }
  });

  FI.algo("maggiori-succ", {
    title: "Cancellare ogni elemento non maggiore del successivo",
    lang: "c", vars: [], senzaUscita: true, largo: true,
    inputs: [{ name: "l", label: "lista", type: "text", value: "15 19 8 21 9" }],
    code: [
      "void soloMaggioriRic(Lista *pL) {",
      "  int cancella;",
      "  Nodo *punt;",
      "  if (*pL != NULL && (*pL)->prox != NULL) {",
      "    cancella = (*pL)->info <= (*pL)->prox->info;",
      "    soloMaggioriRic(&((*pL)->prox));",
      "    if (cancella) {",
      "      punt = *pL;",
      "      *pL = punt->prox;",
      "      free(punt);",
      "    }",
      "  }",
      "}"
    ],
    run(i, t) {
      const A = interi(i.l, 5), N = catena(A), fr = []; let L = A.length ? "n0" : null;
      const vedi = (p) => t.extra({ html: lista(N, [["L", L], ["punt", p]]) + '<div style="margin-top:8px">' + pila(fr) + "</div>" });
      (function f(k) {
        const r = { fn: "soloMaggioriRic", v: { "*pL": k < A.length ? "→ " + A[k] : "NULL", cancella: "?" } }; fr.push(r); vedi();
        const due = k < A.length - 1; t.step(3, due ? "Almeno due nodi." : "Meno di due nodi: caso base, non si tocca niente.");
        if (due) {
          const via = A[k] <= A[k + 1]; r.v.cancella = via ? 1 : 0; vedi();
          t.step(4, "<code>" + A[k] + " &lt;= " + A[k + 1] + "</code> è " + seg(via) + ". Il confronto si fa <b>adesso</b>: dopo la chiamata il nodo " + A[k + 1] + " potrebbe non esistere più.");
          t.step(5); f(k + 1);
          vedi(); t.step(6, "La coda è sistemata. cancella vale " + (via ? 1 : 0) + ".");
          if (via) {
            const n = N[k]; vedi(n.id); t.step(7);
            if (k === 0) L = n.prox; else N[k - 1].prox = n.prox;
            vedi(n.id); t.step(8, "Cambia la freccia che <b>arriva</b> al nodo " + A[k] + ".");
            n.st = "libero"; n.t = "liberata"; n.info = "?"; n.prox = undefined; vedi(); t.step(9);
          }
        }
        fr.pop();
      })(0);
      fr.push({ fn: "main", v: {} }); vedi(); t.step(-1, "Rimangono solo gli elementi maggiori del successivo, più l'ultimo.");
    }
  });

  /* ---------------------------------------------------------
     Capitolo 11 · Rappresentazione dell'informazione
     --------------------------------------------------------- */

  /* tabella generica: righe di celle [testo, classe], prima cella = intestazione */
  function tabella(testa, righe, cls) {
    return '<div class="tbl-scroll"><table class="mat ' + (cls || "") + '">' + (testa ? "<tr>" + testa.map((h) => "<th>" + esc(h) + "</th>").join("") + "</tr>" : "") +
      righe.map((r) => "<tr><th>" + esc(r[0]) + "</th>" + r.slice(1).map((c) => (Array.isArray(c) ? '<td class="' + c[1] + '">' + esc(c[0]) + "</td>" : "<td>" + esc(c) + "</td>")).join("") + "</tr>").join("") + "</table></div>";
  }
  /* complemento a due su n bit, come stringa */
  const c2 = (v, n) => { let u = v < 0 ? v + 2 ** n : v, s = ""; for (let i = 0; i < n; i++) { s = (u % 2) + s; u = Math.floor(u / 2); } return s; };
  const valC2 = (s) => parseInt(s, 2) - (s[0] === "1" ? 2 ** s.length : 0);
  const minBit = (a, b) => { let k = 2; while ([a, b].some((v) => v < -(2 ** (k - 1)) || v > 2 ** (k - 1) - 1)) k++; return k; };
  /* somma su n bit: { s, c (riporto), o (overflow) } */
  function sommaC2(a, b) {
    const n = a.length, t = parseInt(a, 2) + parseInt(b, 2), s = (t % 2 ** n).toString(2).padStart(n, "0");
    return { s, c: t >= 2 ** n, o: a[0] === b[0] && s[0] !== a[0] };
  }
  const meno = (v) => String(v).replace("-", "−");

  FI.algo("bin-divisioni", {
    title: "Da base 10 a base 2: divisioni successive",
    lang: "c", vars: ["n", "k"], dati: "Divisioni per 2",
    inputs: [{ name: "n", label: "n", value: 26, min: 0, max: 4095 }],
    code: [
      "k = 0;",
      "do {",
      "  cifre[k] = n % 2;",
      "  n = n / 2;",
      "  k++;",
      "} while (n > 0);",
      "for (i = k - 1; i >= 0; i--)",
      "  printf(\"%d\", cifre[i]);"
    ],
    run(inp, t) {
      let n = inp.n, k = 0; const R = [];
      if (!Number.isInteger(n) || n < 0 || n > 4095) throw new Error("n deve essere un intero fra 0 e 4095.");
      const vedi = (cls) => t.extra({ html: tabella(["numero", "quoziente", "resto"], R.map((r, i) => [r[0], r[1] === null ? "?" : r[1], [r[2], cls || (i === R.length - 1 ? "on" : "si")]])) });
      t.set("n", n); t.set("k", 0); t.step(0);
      do {
        R.push([n, null, n % 2]); vedi();
        t.step(2, n + (n % 2 ? " è dispari: resto <b>1</b>." : " è pari: resto <b>0</b>.") + " È la cifra di posizione " + k + ", che pesa 2<sup>" + k + "</sup>.");
        R[R.length - 1][1] = Math.floor(n / 2); n = Math.floor(n / 2); t.set("n", n); vedi(); t.step(3);
        k++; t.set("k", k); t.step(5, n > 0 ? "Il quoziente non è zero: si continua." : "Quoziente zero: finito.");
      } while (n > 0);
      vedi("ok"); t.out = [R.map((r) => r[2]).reverse().join("")];
      t.step(7, "I resti si leggono <b>dall'ultimo al primo</b>, cioè dal basso verso l'alto.");
    }
  });

  FI.algo("c2-somma", {
    title: "Somma e differenza in complemento a due",
    lang: "c", vars: ["i", "riporto"], dati: "In colonna", senzaUscita: true, largo: true,
    inputs: [
      { name: "a", label: "A", value: -106, min: -512, max: 511 },
      { name: "op", label: "operazione", type: "select", options: [["+", "A + B"], ["-", "A − B"]] },
      { name: "b", label: "B", value: 57, min: -512, max: 511 },
      { name: "n", label: "bit", value: 8, min: 3, max: 10 }
    ],
    code: [
      "/* a, b, s: array di n bit; in posizione 0 c'e' il meno significativo */",
      "riporto = 0;",
      "for (i = 0; i < n; i++) {",
      "  s[i] = (a[i] + b[i] + riporto) % 2;",
      "  riporto = (a[i] + b[i] + riporto) / 2;",
      "}",
      "overflow = a[n-1] == b[n-1] && s[n-1] != a[n-1];"
    ],
    run(inp, t) {
      const n = inp.n, A = inp.a, B = inp.op === "-" ? -inp.b : inp.b, min = -(2 ** (n - 1)), max = 2 ** (n - 1) - 1;
      if (![n, inp.a, inp.b].every(Number.isInteger) || n < 3 || n > 10) throw new Error("Servono numeri interi, e da 3 a 10 bit.");
      [["A", A], [inp.op === "-" ? "−B" : "B", B]].forEach((p) => { if (p[1] < min || p[1] > max) throw new Error(p[0] + " = " + p[1] + " non sta su " + n + " bit, che vanno da " + min + " a " + max + "."); });
      const a = c2(A, n), b = c2(B, n), s = Array(n).fill(""), c = Array(n + 1).fill("");
      const nb = inp.op === "-" ? "−B" : "B";
      const vedi = (q, fine) => t.extra({ html: tabella(null, [
        ["rip."].concat(c.map((v, j) => [v, v === "" ? "vuota no" : j === 0 ? (fine ? "ok" : "") : j - 1 === q ? "si" : "no"])),
        ["A", ["", "no"]].concat([...a].map((v, j) => [v, j === q ? "si" : fine && j === 0 ? "ok" : ""])),
        [nb, ["", "no"]].concat([...b].map((v, j) => [v, j === q ? "si" : fine && j === 0 ? "ok" : ""])),
        ["somma", ["", "no"]].concat(s.map((v, j) => [v, j === q ? "on" : fine && j === 0 ? "ok" : v === "" ? "vuota" : ""]))
      ], "fitta") });
      vedi(-1); t.set("riporto", 0);
      t.step(1, inp.op === "-" ? "A − B si calcola come <b>A + (−B)</b>: A = " + meno(A) + ", −B = " + meno(B) + "." : "A = " + meno(A) + ", B = " + meno(B) + ". Si somma come con i numeri naturali, dalla colonna di destra.");
      let r = 0;
      for (let i = 0; i < n; i++) {
        const j = n - 1 - i, tot = Number(a[j]) + Number(b[j]) + r;
        t.set("i", i); s[j] = tot % 2; vedi(j);
        t.step(3, a[j] + " + " + b[j] + " + riporto " + r + " = " + tot + ", in binario " + tot.toString(2).padStart(2, "0") + ": si scrive " + (tot % 2) + ".");
        r = tot >> 1; c[j] = r; t.set("riporto", r); vedi(j);
        t.step(4, r ? "Riporto 1 alla colonna a sinistra." : "Nessun riporto.");
      }
      const ris = valC2(s.join("")), vero = A + B, o = a[0] === b[0] && String(s[0]) !== a[0];
      vedi(-1, true);
      t.step(6, "Riporto dalla colonna più significativa: <b>" + (r ? "sì" : "no") + "</b>. Overflow: <b>" + (o ? "sì" : "no") + "</b>, perché " +
        (a[0] !== b[0] ? "gli addendi hanno segno diverso." : o ? "due addendi con lo stesso segno danno un risultato di segno opposto." : "il risultato ha lo stesso segno dei due addendi."));
      t.step(-1, "Risultato su " + n + " bit: " + s.join("") + " = " + meno(ris) + ". Valore vero: " + meno(vero) + (o ? ". Differiscono di 2<sup>" + n + "</sup> = " + 2 ** n + "." : ": coincidono."));
    }
  });

  FI.algo("fraz-molt", {
    title: "Parte frazionaria: moltiplicazioni successive",
    lang: "c", vars: ["i"], dati: "Moltiplicazioni per 2",
    inputs: [{ name: "x", label: "parte frazionaria", type: "text", value: "0.7" }, { name: "k", label: "bit", value: 10, min: 1, max: 14 }],
    code: [
      "i = 0;",
      "while (x != 0 && i < k) {",
      "  x = x * 2;",
      "  if (x >= 1) {",
      "    cifre[i] = 1;",
      "    x = x - 1;",
      "  } else",
      "    cifre[i] = 0;",
      "  i++;",
      "}"
    ],
    run(inp, t) {
      const m = String(inp.x).trim().replace(",", ".").match(/^0?\.(\d{1,6})$/), k = inp.k;
      if (!m) throw new Error("Scrivi un numero fra 0 e 1, con al massimo 6 cifre: per esempio 0.7");
      if (!Number.isInteger(k) || k < 1 || k > 14) throw new Error("Da 1 a 14 bit.");
      const D = 10 ** m[1].length, R = [], visti = {}; let x = Number(m[1]), i = 0, per = null;
      const f = (v) => String(Number((v / D).toFixed(6)));
      const vedi = () => t.extra({ html: tabella(["x", "x · 2", "cifra", "resta"], R.map((r, j) => [r[0], r[1], [r[2], j === R.length - 1 ? "on" : per && j >= per[0] && j < per[1] ? "ok" : "si"], r[3]])) });
      visti[x] = 0; t.set("i", 0); t.step(0);
      while (x !== 0 && i < k) {
        const p = x * 2, c = p >= D ? 1 : 0, y = p - c * D;
        R.push([f(x), f(p), c, f(y)]); t.out = ["0." + R.map((r) => r[2]).join("")];
        x = y; i++; t.set("i", i);
        let nota = c ? "Il prodotto arriva a 1: cifra <b>1</b>, e l'1 si toglie." : "Il prodotto è minore di 1: cifra <b>0</b>.";
        if (x === 0) nota += " Resta 0: la conversione finisce, ed è <b>esatta</b>.";
        else if (!per && visti[x] !== undefined) { per = [visti[x], i]; nota += " Resta " + f(x) + ", <b>già visto</b>: da qui le cifre si ripetono."; }
        else if (visti[x] === undefined) visti[x] = i;
        vedi(); t.step(c ? 4 : 7, nota);
      }
      const cif = R.map((r) => r[2]).join("");
      t.step(-1, per ? "Il periodo è <b>" + cif.slice(per[0], per[1]) + "</b>, a partire dalla cifra " + (per[0] + 1) + ". Fermarsi a " + k + " bit vuol dire troncare." :
        x === 0 ? "Le cifre si leggono dalla <b>prima all'ultima</b>. Il numero è una somma finita di 1/2, 1/4, 1/8…" : "Finiti i bit: il numero è troncato. Con più bit si vedrebbe se c'è un periodo.");
    }
  });

  /* allenatore del quesito 1: numeri a caso, controllo campo per campo */
  FI.widget("quesito1", function (host) {
    host.classList.add("playground");
    const campi = [["k", "k (bit)"], ["N", "N su k bit"], ["M", "M su k bit"], ["S", "N + M"], ["Sc", "riporto?"], ["So", "overflow?"], ["D", "N − M"], ["Dc", "riporto?"], ["Do", "overflow?"]];
    const siNo = { Sc: 1, So: 1, Dc: 1, Do: 1 };
    host.innerHTML = '<p class="q1-testo"></p><div class="q1-campi">' + campi.map((c) => '<div class="tr-field"><label>' + c[1] + "</label>" +
      (siNo[c[0]] ? '<select data-c="' + c[0] + '"><option value="">…</option><option value="1">sì</option><option value="0">no</option></select>'
        : '<input data-c="' + c[0] + '" type="text" inputmode="numeric" autocomplete="off">') + "</div>").join("") +
      '</div><div class="pg-row" style="margin-top:12px"><button class="btn primary" data-b="v">Controlla</button><button class="btn" data-b="s">Mostra la soluzione</button><button class="btn" data-b="n">Altri numeri</button></div><div class="q1-esito" aria-live="polite"></div>';
    const q = (s) => host.querySelector(s), esito = q(".q1-esito"); let G;
    const caso = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    function nuovo() {
      const temi = ["-186/114", "-172/121", "-167/120"]; let n, m;
      do { n = -caso(0x21, 0xf5); m = caso(33, 250); } while (temi.includes(n + "/" + m));
      const k = minBit(n, m), N = c2(n, k), M = c2(m, k), O = c2(-m, k), S = sommaC2(N, M), D = sommaC2(N, O);
      G = { n, m, O, r: { k: String(k), N, M, S: S.s, Sc: S.c ? "1" : "0", So: S.o ? "1" : "0", D: D.s, Dc: D.c ? "1" : "0", Do: D.o ? "1" : "0" } };
      q(".q1-testo").innerHTML = "<strong>N = −" + (-n).toString(16).toUpperCase() + "<sub>16</sub></strong> e <strong>M = " + m + "<sub>10</sub></strong>. Trova il minimo numero k di bit che basta a rappresentarli entrambi in complemento a due, convertili, calcola N + M e N − M.";
      host.querySelectorAll("[data-c]").forEach((e) => { e.value = ""; e.className = ""; }); esito.innerHTML = "";
    }
    function perche(c, v) {
      const r = G.r, k = Number(r.k);
      if (c === "k") return Number(v) < k ? "con " + v + " bit si va da " + meno(-(2 ** (v - 1))) + " a " + (2 ** (v - 1) - 1) + ": uno dei due resta fuori" : "bastano meno bit";
      if (siNo[c]) return c[1] === "c" ? "guarda se esce un 1 a sinistra della prima colonna" : "confronta i segni dei due addendi con quello del risultato";
      if (!/^[01]+$/.test(v)) return "servono solo 0 e 1";
      if (v.length !== k) return "deve avere " + k + " cifre, ne ha " + v.length + (v.length === k + 1 ? ": il riporto non fa parte del risultato" : "");
      if (c === "N" && v === c2(-G.n, k)) return "questo è +" + -G.n + ": manca il complemento";
      if (c === "N" && v === c2(G.n - 1, k)) return "hai invertito i bit senza aggiungere 1";
      if (c === "D" && v === r.S) return "questa è N + M";
      return "il valore scritto è " + meno(valC2(v)) + (c === "N" ? ", serve " + meno(G.n) : c === "M" ? ", serve " + G.m : "");
    }
    q('[data-b="v"]').addEventListener("click", () => {
      let ok = 0; const err = [];
      campi.forEach((p) => {
        const e = q('[data-c="' + p[0] + '"]'), v = e.value.replace(/\s/g, ""); e.className = "";
        if (v === "") return;
        if (v === G.r[p[0]]) { ok++; e.className = "giusto"; } else { e.className = "sbagliato"; err.push("<li><strong>" + (p[0][1] ? (p[0][0] === "S" ? "N + M, " : "N − M, ") : "") + p[1] + "</strong> " + esc(perche(p[0], v)) + ".</li>"); }
      });
      esito.innerHTML = "<p>" + ok + " su " + campi.length + (ok === campi.length ? ": tutto giusto." : " giusti.") + "</p>" + (err.length ? "<ul>" + err.join("") + "</ul>" : "");
    });
    q('[data-b="s"]').addEventListener("click", () => {
      const r = G.r, k = Number(r.k), w = k + 9, riga = (a, b) => a.padEnd(6) + b.padStart(w - 6) + "\n";
      const col = (n2, b, s, c) => riga("  N", r.N) + riga("+ " + n2, b) + "      " + "-".repeat(w - 6) + "\n" + riga("", (c === "1" ? "(1)" : "") + s);
      const dice = (v, vero, c, o) => " = " + meno(valC2(v)) + "   riporto " + (c === "1" ? "sì" : "no") + ", overflow " + (o === "1" ? "sì (il valore vero è " + meno(vero) + ")" : "no");
      esito.innerHTML = '<div class="pg-out">' + esc("N = " + meno(G.n) + ", M = " + G.m + "\nsu " + (k - 1) + " bit: da " + meno(-(2 ** (k - 2))) + " a " + (2 ** (k - 2) - 1) + ", non basta\nsu " + k + " bit: da " + meno(-(2 ** (k - 1))) + " a " + (2 ** (k - 1) - 1) + "  ->  k = " + k +
        "\n\n|N| = " + c2(-G.n, k) + "  ->  N  = " + r.N + "\n M  = " + r.M + "  ->  −M = " + G.O + "\n\n" + col("M", r.M, r.S, r.Sc) + dice(r.S, G.n + G.m, r.Sc, r.So) + "\n\n" + col("−M", G.O, r.D, r.Dc) + dice(r.D, G.n - G.m, r.Dc, r.Do)) + "</div>";
    });
    q('[data-b="n"]').addEventListener("click", nuovo); nuovo();
  });

  /* dal decimale alla parola IEEE 754 a 32 bit, per controllare un conto fatto a mano */
  FI.widget("ieee", function (host) {
    host.classList.add("playground");
    host.innerHTML = '<div class="pg-row"><div class="tr-field"><label>numero decimale</label><input type="text" value="-13.6" autocomplete="off"></div></div><div class="ieee-parola"></div><div class="pg-out"></div>';
    const i = host.querySelector("input"), p = host.querySelector(".ieee-parola"), o = host.querySelector(".pg-out");
    const calc = () => {
      const x = Number(i.value.trim().replace(",", "."));
      if (i.value.trim() === "" || !Number.isFinite(x)) { p.innerHTML = ""; o.textContent = "Scrivi un numero, per esempio -13.6"; return; }
      const dv = new DataView(new ArrayBuffer(4)); dv.setFloat32(0, x);
      const b = dv.getUint32(0).toString(2).padStart(32, "0"), s = b[0], E = b.slice(1, 9), M = b.slice(9), e = parseInt(E, 2), v = dv.getFloat32(0);
      p.innerHTML = [["s", s], ["E", E], ["M", M]].map((c) => '<div class="ieee-c ieee-' + c[0] + '"><span>' + c[0] + "</span><code>" + c[1] + "</code></div>").join("");
      const righe = ["s = " + s + (s === "1" ? "  negativo" : "  positivo")];
      if (e === 0) righe.push("E = 0, riservato: " + (/1/.test(M) ? "mantissa denormalizzata" : "è lo zero"));
      else if (e === 255) righe.push("E = 255, riservato: " + (v > 0 ? "+" : "−") + "infinito, il numero è troppo grande");
      else righe.push("E = " + e + "  quindi  e = " + e + " − 127 = " + meno(e - 127), "m = 1." + (M.replace(/0+$/, "") || "0"));
      righe.push("valore memorizzato = " + meno(v) + (v === x ? "  (esatto)" : "  (arrotondato)"));
      o.textContent = righe.join("\n");
    };
    i.addEventListener("input", calc); calc();
  });

  /* ---------------------------------------------------------
     Capitolo 12 · File e riga di comando
     --------------------------------------------------------- */

  /* il contenuto di un file, carattere per carattere; pos: prossimo da leggere */
  function nastro(s, pos, da) {
    const c = [...s].map((x, i) => '<span class="' + (i === pos ? "qui" : i >= da && i < pos ? "ora" : i < pos ? "letto" : "") + '">' + (x === "\n" ? "\\n" : x === " " ? "&nbsp;" : esc(x)) + "</span>").join("");
    return '<div class="nastro">' + c + '<span class="fine' + (pos >= s.length ? " qui" : "") + '">fine</span></div>';
  }
  const daCampo = (v) => { const s = String(v).replace(/\s*\/\s*/g, "\n"); if (s.length > 60) throw new Error("Al massimo 60 caratteri."); return s; };

  FI.algo("file-fscanf", {
    title: "Leggere tutti gli interi di un file",
    lang: "c", vars: ["x", "somma"], dati: "Contenuto del file", largo: true, senzaUscita: true,
    inputs: [{ name: "f", label: "file ( / = a capo )", type: "text", value: "12 5 / -3 / 40 /" }],
    code: [
      "fp = fopen(\"dati.txt\", \"r\");",
      "somma = 0;",
      "while (fscanf(fp, \"%d\", &x) == 1)",
      "  somma = somma + x;",
      "fclose(fp);"
    ],
    run(inp, t) {
      const s = daCampo(inp.f); let p = 0, somma = 0, da = 0;
      const vedi = () => t.extra({ html: nastro(s, p, da) });
      vedi(); t.step(0, "Il file è una fila di caratteri. <code>fp</code> ricorda il <b>punto a cui si è arrivati</b>: per ora l'inizio.");
      t.set("somma", 0); t.step(1);
      for (;;) {
        da = p; while (p < s.length && /\s/.test(s[p])) p++;
        const m = s.slice(p).match(/^[+-]?\d+/);
        if (!m) {
          vedi();
          t.step(2, p >= s.length ? "Non c'è più niente da leggere: <code>fscanf</code> restituisce <b>EOF</b>, che non è 1. Il ciclo finisce." :
            "<code>" + esc(s[p]) + "</code> non può far parte di un intero: <code>fscanf</code> restituisce <b>0</b> e il ciclo finisce. Il resto del file non viene letto.");
          break;
        }
        p += m[0].length; t.set("x", Number(m[0])); vedi();
        t.step(2, "Salta gli spazi e gli a capo, legge <b>" + m[0] + "</b> e restituisce <b>1</b>: un valore letto.");
        somma += Number(m[0]); t.set("somma", somma); da = p; vedi(); t.step(3);
      }
      t.step(4, "La somma è " + somma + ".");
    }
  });

  FI.algo("file-fgets", {
    title: "Leggere un file riga per riga",
    lang: "c", vars: [], dati: "File e array riga", largo: true,
    inputs: [{ name: "f", label: "file ( / = a capo )", type: "text", value: "due parole/ciao/fine" }, { name: "d", label: "DIM", value: 12, min: 3, max: 16 }],
    code: [
      "char riga[DIM];",
      "while (fgets(riga, DIM, fp) != NULL) {",
      "  riga[strcspn(riga, \"\\n\")] = '\\0';",
      "  printf(\"[%s]\\n\", riga);",
      "}"
    ],
    run(inp, t) {
      const s = daCampo(inp.f), D = inp.d; let p = 0;
      if (!Number.isInteger(D) || D < 3 || D > 16) throw new Error("DIM deve stare fra 3 e 16.");
      let riga = Array(D).fill("?"), da = 0;
      const nome = (c) => (c === "\n" ? "\\n" : c === "\0" ? "\\0" : c === " " ? "␣" : c);
      const vedi = (n, on) => t.extra({ html: nastro(s, p, da) + '<div class="nastro-t">riga</div><div class="tbl-scroll"><table class="mat"><tr>' + riga.map((_, i) => "<th>" + i + "</th>").join("") + "</tr><tr>" +
        riga.map((c, i) => '<td class="' + (i === on ? "on" : i < n ? (c === "\n" || c === "\0" ? "ok" : "si") : "no") + '">' + esc(nome(c)) + "</td>").join("") + "</tr></table></div>" });
      vedi(0); t.step(0, "L'array ha " + D + " caselle, non inizializzate.");
      for (;;) {
        da = p; if (p >= s.length) { vedi(0); t.step(1, "Il file è finito: <code>fgets</code> restituisce <b>NULL</b>."); break; }
        const letti = []; while (p < s.length && letti.length < D - 1) { letti.push(s[p]); p++; if (letti[letti.length - 1] === "\n") break; }
        letti.forEach((c, i) => { riga[i] = c; }); riga[letti.length] = "\0"; vedi(letti.length + 1);
        const nl = letti[letti.length - 1] === "\n";
        t.step(1, nl ? "Letta una riga, <b>a capo compreso</b>; in fondo il terminatore." : p >= s.length ? "Ultima riga, senza a capo: ci si ferma alla fine del file." :
          "Lo spazio finisce prima della riga: letti solo " + (D - 1) + " caratteri. Il resto arriverà al <b>prossimo giro</b>, come se fosse un'altra riga.");
        const k = nl ? letti.length - 1 : letti.length; riga = riga.slice(); riga[k] = "\0"; vedi(k + 1, k);
        t.step(2, nl ? "L'a capo diventa terminatore." : "Nessun a capo: si riscrive il terminatore dov'era già.");
        t.print("[" + letti.slice(0, k).join("") + "]"); vedi(k + 1); t.step(3);
      }
    }
  });

  FI.widget("argv", function (host) {
    host.classList.add("playground");
    host.innerHTML = '<div class="pg-row"><div class="tr-field" style="flex:1;min-width:220px"><label>riga di comando</label><input type="text" style="width:100%" autocomplete="off" spellcheck="false"></div></div><div class="argv-t"></div>';
    const i = host.querySelector("input"), o = host.querySelector(".argv-t"); i.value = 'media voti.txt 18 "due parole"';
    const calc = () => {
      const A = (i.value.match(/(?:[^\s"]|"[^"]*"?)+/g) || []).map((a) => a.replace(/"/g, ""));
      o.innerHTML = "<p><code>argc</code> vale <strong>" + A.length + "</strong></p>" + tabella(["", "stringa", "caratteri, con il terminatore"], A.map((a, k) => ["argv[" + k + "]", ['"' + a + '"', k ? "si" : ""], a.length + " + 1"]));
    };
    i.addEventListener("input", calc); calc();
  });

  FI.algo("cerca-parola", {
    title: "Cercare una parola in un testo",
    lang: "c", vars: ["i", "cont", "inizio"], dati: "Testo e parola", largo: true,
    inputs: [{ name: "t", label: "testo", type: "text", value: "ccccpxxxx" }, { name: "p", label: "parola", type: "text", value: "cccp" }],
    code: [
      "i = 0; cont = 0; inizio = 0;",
      "while (testo[i] != '\\0' && parola[cont] != '\\0')",
      "  if (testo[i] == parola[cont]) {",
      "    cont++;",
      "    i++;",
      "  } else {",
      "    inizio++;",
      "    i = inizio;",
      "    cont = 0;",
      "  }",
      "if (parola[cont] == '\\0')   /* trovata in inizio */"
    ],
    run(inp, t) {
      const T = inp.t.trim(), P = inp.p.trim(); let i = 0, cont = 0, inizio = 0;
      if (!T || !P || /\s/.test(T + P)) throw new Error("Servono un testo e una parola, senza spazi.");
      if (T.length > 14 || P.length > 8) throw new Error("Al massimo 14 caratteri per il testo e 8 per la parola.");
      const riga = (nome, s, on, da, a) => '<div class="nastro-t">' + nome + '</div><div class="tbl-scroll"><table class="mat fitta"><tr>' + [...s, "\\0"].map((_, k) => "<th>" + k + "</th>").join("") + "</tr><tr>" +
        [...s, "\\0"].map((c, k) => '<td class="' + (k === on ? "on" : k >= da && k < a ? "ok" : "") + '">' + esc(c) + "</td>").join("") + "</tr></table></div>";
      const vedi = () => { t.set("i", i); t.set("cont", cont); t.set("inizio", inizio); t.extra({ html: riga("testo", T, i, inizio, i) + riga("parola", P, cont, 0, cont) }); };
      vedi(); t.step(0, "Il primo tentativo comincia dalla posizione 0.");
      while (i < T.length && cont < P.length) {
        t.step(1, "Né il testo né la parola sono finiti.");
        const si = T[i] === P[cont];
        t.step(2, "<code>'" + esc(T[i]) + "' == '" + esc(P[cont]) + "'</code> → <b>" + (si ? "VERA" : "FALSA") + "</b>");
        if (si) { cont++; i++; vedi(); t.step(4, "Coincidono: avanzo in tutti e due. Finora " + (cont === 1 ? "1 carattere giusto." : cont + " caratteri giusti.")); }
        else { const era = i; inizio++; i = inizio; cont = 0; vedi(); t.step(8, "Tentativo fallito. Riparto da <b>" + inizio + "</b>" + (era >= inizio + 1 ? ", <b>più indietro</b> di dov'ero (" + era + "): quei caratteri possono servire ancora." : ".")); }
      }
      const ok = cont === P.length;
      t.step(1, ok ? "La <b>parola</b> è finita: tutti i caratteri coincidono." : "Il <b>testo</b> è finito prima della parola.");
      t.print(ok ? P + " trovata in posizione " + inizio : P + " assente");
      t.step(10, ok ? "Uscito perché <code>parola[cont]</code> è il terminatore: trovata." : "<code>parola[cont]</code> non è il terminatore: assente.");
    }
  });
})();
