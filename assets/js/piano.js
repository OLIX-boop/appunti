/* ============================================================
   Piano di studio (piano.html): il giorno scelto con le sue spunte,
   la settimana, il calendario fino agli esami e i criteri del 23/12.
   Dati in piano/dati.js; spunte in AM.store con chiave 'piano:<id>'.
   ============================================================ */
(function () {
  'use strict';
  const P = window.PIANO;
  const S = AM.store;
  const GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const GIORNI_LUNGHI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const INIZIO = '2026-12-08';
  const FINE = '2027-01-29';

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chiave = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const daChiave = k => { const [a, m, g] = k.split('-').map(Number); return new Date(a, m - 1, g); };
  const sposta = (k, n) => { const d = daChiave(k); d.setDate(d.getDate() + n); return chiave(d); };
  const traGiorni = (a, b) => Math.round((daChiave(b) - daChiave(a)) / 86400000);
  const breve = k => { const d = daChiave(k); return GIORNI[d.getDay()] + ' ' + d.getDate(); };
  const lungo = k => { const d = daChiave(k); return GIORNI_LUNGHI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()]; };
  const weekend = k => { const g = daChiave(k).getDay(); return g === 0 || g === 6; };
  const oggi = chiave(new Date());

  function giorno(k) {
    const g = P.giorni[k] || (weekend(k) ? { tipo: 'weekend' } : { tipo: 'pausa' });
    const compiti = (g.compiti || []).slice();
    if (g.ripasso) {
      compiti.unshift({ id: k.slice(5).replace('-', '') + '-rip', m: 'geo', t: '15 minuti di ripasso di Geometria: rispondi prima di girare la scheda', min: 15, link: 'geometria/ripasso.html' });
    }
    return Object.assign({}, g, { compiti });
  }
  function settimanaDi(k) { return P.settimane.find(s => k >= s.dal && k <= s.al); }
  function fatti(g) { return g.compiti.filter(c => S.get('piano:' + c.id, false)).length; }

  /* ---------- il giorno scelto ---------- */
  let scelto = new URLSearchParams(location.search).get('g');
  if (!scelto || !/^\d{4}-\d{2}-\d{2}$/.test(scelto)) scelto = oggi < INIZIO ? INIZIO : oggi > FINE ? FINE : oggi;

  function etichetta(k) {
    if (k === oggi) return 'Oggi';
    if (k === sposta(oggi, 1)) return 'Domani';
    if (k === sposta(oggi, -1)) return 'Ieri';
    return lungo(k).charAt(0).toUpperCase() + lungo(k).slice(1);
  }

  function rigaCompito(c) {
    const mat = P.materie[c.m] || P.materie.tutte;
    const ok = S.get('piano:' + c.id, false);
    const azioni = (c.link ? '<a class="btn sm" href="' + esc(c.link) + '">Apri</a>' : '') +
      (c.pdf ? '<a class="btn sm" href="' + esc(c.pdf) + '" download>PDF</a>' : '');
    return '<li class="compito' + (ok ? ' fatto' : '') + '">' +
      '<label><input type="checkbox" data-id="' + esc(c.id) + '"' + (ok ? ' checked' : '') + '>' +
      '<span class="c-testo"><span class="badge c-' + mat.colore + '">' + mat.nome + '</span> ' + esc(c.t) +
      (c.min ? ' <span class="c-min">' + (c.min >= 60 ? Math.floor(c.min / 60) + ' h' + (c.min % 60 ? ' ' + (c.min % 60) + ' min' : '') : c.min + ' min') + '</span>' : '') +
      '</span></label>' + (azioni ? '<span class="c-azioni">' + azioni + '</span>' : '') + '</li>';
  }

  function disegnaGiorno() {
    const g = giorno(scelto);
    const sett = settimanaDi(scelto);
    const box = document.getElementById('giornoBox');
    const tipo = g.tipo === 'weekend' ? 'fuori dal piano' : (P.tipi[g.tipo] || g.tipo);
    let html = '<div class="g-testa">' +
      '<button class="btn sm" data-vai="-1" aria-label="Giorno prima">‹</button>' +
      '<div class="g-data"><div class="g-etichetta">' + etichetta(scelto) + '</div>' +
      (scelto === oggi || scelto === sposta(oggi, 1) || scelto === sposta(oggi, -1) ? '<div class="g-sub">' + lungo(scelto) + '</div>' : '') + '</div>' +
      '<button class="btn sm" data-vai="1" aria-label="Giorno dopo">›</button></div>' +
      '<div class="g-tipo"><span class="badge t-' + g.tipo + '">' + tipo + '</span>' + (g.orario ? ' <span class="muted small">' + esc(g.orario) + '</span>' : '') + '</div>';
    if (g.titolo) html += '<h3 class="g-titolo">' + esc(g.titolo) + '</h3>';

    if (g.tipo === 'weekend') {
      html += '<p class="muted">Sabato e domenica non sono nel piano. Se ti va, bastano i 15 minuti di <a href="geometria/ripasso.html">ripasso</a>.</p>';
    } else if (g.tipo === 'cuscinetto') {
      html += '<div class="box tip"><div class="box-title">Giorno cuscinetto</div><p class="mb0">' +
        (g.nota ? esc(g.nota) : 'Niente compiti nuovi. Se sei in pari: i 15 minuti di ripasso e il resto è libero. Se hai saltato qualcosa, lo recuperi oggi, al massimo 2 ore, partendo dalla materia con l\'esame più vicino.') + '</p></div>';
    } else if (g.tipo === 'pausa') {
      html += '<p class="muted">Pausa: niente studio.</p>';
    } else if (g.tipo === 'esame') {
      html += '<p>In bocca al lupo. Documento, penne, e per Analisi i due fogli (asintotici e Taylor).</p>';
    }

    if (g.compiti.length) {
      const n = fatti(g);
      const base = g.compiti.filter(c => !c.extra), extra = g.compiti.filter(c => c.extra);
      html += '<div class="pbar g-barra"><span style="width:' + Math.round(100 * n / g.compiti.length) + '%"></span></div>' +
        '<div class="muted small">' + n + ' di ' + g.compiti.length + ' fatti</div>' +
        '<h4 class="g-gruppo">Da fare</h4><ul class="compiti">' + base.map(rigaCompito).join('') + '</ul>';
      if (extra.length) html += '<h4 class="g-gruppo">Se resta tempo</h4><ul class="compiti">' + extra.map(rigaCompito).join('') + '</ul>';
      if (g.parziale && sett) html += '<p class="muted">' + (scelto <= oggi ? 'Il resto del giorno non è dettagliato: scrivimelo in chat e lo preparo.' : 'Il resto del giorno arriva al controllo della settimana prima.') + ' Intanto, il programma della settimana:</p>' + sintesi(sett);
    } else if (sett && ['pieno', 'lezione', 'mattina', 'controllo'].includes(g.tipo)) {
      html += '<p class="muted">' + (scelto <= oggi ? 'Questo giorno non è ancora dettagliato: scrivimelo in chat e lo preparo.' : 'Il dettaglio di questo giorno arriva al controllo della settimana prima.') + ' Intanto, il programma della settimana:</p>' + sintesi(sett);
    }
    box.innerHTML = html;
    disegnaSettimana();
  }

  function sintesi(s) {
    const riga = (m, t) => t && t !== '—' ? '<li><span class="badge c-' + P.materie[m].colore + '">' + P.materie[m].nome + '</span> ' + esc(t) + '</li>' : '';
    return '<ul class="sintesi">' + riga('geo', s.geo) + riga('an', s.an) + riga('inf', s.inf) +
      (s.controllo && s.controllo !== '—' ? '<li><span class="badge c-warn">Controllo</span> ' + esc(s.controllo) + '</li>' : '') + '</ul>';
  }

  function chip(k) {
    const g = giorno(k);
    const n = g.compiti.length ? fatti(g) + '/' + g.compiti.length : (g.tipo === 'esame' ? 'esame' : '');
    return '<button class="chip-g t-' + g.tipo + (k === scelto ? ' scelto' : '') + (k === oggi ? ' oggi' : '') + '" data-g="' + k + '">' +
      '<span class="cg-data">' + breve(k) + '</span><span class="cg-n">' + n + '</span></button>';
  }

  function disegnaSettimana() {
    const d = daChiave(scelto);
    const lun = sposta(scelto, -((d.getDay() + 6) % 7));
    let html = '';
    for (let i = 0; i < 5; i++) html += chip(sposta(lun, i));
    document.getElementById('settimanaBox').innerHTML = html;
    const s = settimanaDi(scelto);
    document.getElementById('settimanaTitolo').textContent = s ? s.titolo : 'Settimana';
  }

  function disegnaEsami() {
    document.getElementById('esamiBox').innerHTML = P.esami.map(e => {
      const n = traGiorni(oggi, e.data);
      const quando = n > 1 ? 'tra ' + n + ' giorni' : n === 1 ? 'domani' : n === 0 ? 'oggi' : 'fatto';
      return '<a class="card esame" href="' + esc(e.link) + '"><div class="e-materia">' + e.materia + '</div>' +
        '<div class="e-data">' + lungo(e.data) + '</div><div class="e-quando">' + quando + '</div>' +
        '<div class="muted small">' + esc(e.cosa) + '</div></a>';
    }).join('');
  }

  function disegnaCalendario() {
    document.getElementById('calendarioBox').innerHTML = P.settimane.map(s => {
      const giorni = [];
      for (let k = s.dal; k <= s.al; k = sposta(k, 1)) if (!weekend(k)) giorni.push(k);
      return '<div class="settimana"><h3>' + esc(s.titolo) + ' <span class="muted small">' + breve(s.dal) + ' – ' + breve(s.al) + '</span></h3>' +
        sintesi(s) + '<div class="chips">' + giorni.map(chip).join('') + '</div></div>';
    }).join('');
  }

  function disegnaCriteri() {
    const gruppi = ['geo', 'an', 'inf'].map(m => '<div class="card"><h3><span class="badge c-' + P.materie[m].colore + '">' + P.materie[m].nome + '</span></h3><ul class="compiti">' +
      P.criteri.filter(c => c.m === m).map(c => {
        const ok = S.get('piano:crit:' + c.id, false);
        return '<li class="compito' + (ok ? ' fatto' : '') + '"><label><input type="checkbox" data-crit="' + c.id + '"' + (ok ? ' checked' : '') + '><span class="c-testo">' + esc(c.t) + '</span></label></li>';
      }).join('') + '</ul></div>');
    document.getElementById('criteriBox').innerHTML = gruppi.join('');
  }

  function vai(k) {
    if (k < INIZIO) k = INIZIO;
    if (k > FINE) k = FINE;
    scelto = k;
    history.replaceState(null, '', k === oggi ? location.pathname : '?g=' + k);
    disegnaGiorno();
  }

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.id) { S.set('piano:' + t.dataset.id, t.checked); disegnaGiorno(); disegnaCalendario(); }
    if (t.dataset.crit) { S.set('piano:crit:' + t.dataset.crit, t.checked); t.closest('li').classList.toggle('fatto', t.checked); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vai]');
    if (b) {
      const n = Number(b.dataset.vai);
      let k = sposta(scelto, n);
      while (weekend(k) && !P.giorni[k]) k = sposta(k, n);   // salta sabato e domenica
      vai(k);
      return;
    }
    const c = e.target.closest('[data-g]');
    if (c) { vai(c.dataset.g); document.getElementById('giorno').scrollIntoView({ behavior: 'smooth' }); }
  });

  disegnaEsami();
  disegnaGiorno();
  disegnaCalendario();
  disegnaCriteri();
})();
