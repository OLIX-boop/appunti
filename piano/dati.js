/* ============================================================
   Piano di studio per gli esami di gennaio 2027 (pagina piano.html).
   Concordato il 07/12/2026: entro il 23/12 si studia tutto, dal 4/01 solo
   consolidamento nell'ordine degli esami. Le settimane si rifiniscono a ogni
   controllo: i giorni senza `compiti` mostrano solo la sintesi della settimana.
   Gli id dei compiti sono le chiavi delle spunte (AM.store 'piano:<id>'): non cambiarli.
   ============================================================ */
(function () {
  'use strict';

  window.PIANO = {
    esami: [
      { id: 'an', materia: 'Analisi 1', data: '2027-01-13', cosa: 'seconda prova in itinere · 1 ora', link: 'analisi/seconda.html' },
      { id: 'geo', materia: 'Geometria', data: '2027-01-20', cosa: 'appello completo · Parte A/B 1h45, poi Parte C', link: 'geometria/index.html' },
      { id: 'inf', materia: 'Informatica', data: '2027-01-29', cosa: 'scritto su carta', link: 'informatica/index.html' }
    ],

    // m = materia del compito: geo, an, inf, tutte
    materie: {
      geo: { nome: 'Geometria', colore: 'ok' },
      an: { nome: 'Analisi', colore: 'accent' },
      inf: { nome: 'Informatica', colore: 'purple' },
      tutte: { nome: 'Piano', colore: 'warn' }
    },

    tipi: {
      pieno: 'giorno pieno',
      mattina: 'mezza giornata',
      lezione: 'giorno con lezione',
      controllo: 'controllo',
      cuscinetto: 'cuscinetto',
      vigilia: 'vigilia leggera',
      esame: 'esame',
      libero: 'libero',
      pausa: 'pausa'
    },

    settimane: [
      { dal: '2026-12-08', al: '2026-12-13', titolo: 'Settimana 1 · Sezioni 12-11-10',
        geo: 'Sezioni 12, 11 e 10 (le più recenti), più l\'esercitazione di mercoledì',
        an: 'dimostrazioni 15–17 (zeri, valori intermedi, Weierstrass) e limiti con il foglio degli asintotici',
        inf: 'la diagnosi del giorno zero e le linee guida',
        controllo: 'martedì 8, giorno zero; venerdì sera mi scrivi com\'è andata' },
      { dal: '2026-12-14', al: '2026-12-20', titolo: 'Settimana 2 · Sezioni 9-8-5',
        geo: 'Sezioni 9 e 8 (autovalori, determinanti), poi la 5 (applicazioni lineari): i tipi d\'esame più frequenti, con più tempo per basi e dimensione di un sottospazio e per gli autospazi di un endomorfismo',
        an: 'dimostrazioni 18–23, studio di funzione, Taylor con il suo foglio',
        inf: 'poco: un esercizio su carta e un quesito sul complemento a due, con il controllo in decimale; il tempo che avanza va a Geometria',
        controllo: 'giovedì 17: rifai i punti 2.3 e 2.4 dell\'esercizio del giorno zero' },
      { dal: '2026-12-21', al: '2026-12-23', titolo: 'Settimana 3 · fine del primo giro',
        geo: 'Sezioni 6 e 7; le 0-4 restano nel ripasso quotidiano',
        an: 'integrali e dimostrazioni 24–28 man mano che la prof le spiega',
        inf: 'un tema intero su carta, a tempo',
        controllo: 'martedì 22, simulazione di Geometria A/B da 1h45' },
      { dal: '2026-12-24', al: '2027-01-03', titolo: 'Vacanze',
        geo: 'dal 28 al 30 solo i 15 minuti di ripasso, se ti va', an: '—', inf: '—',
        controllo: '—' },
      { dal: '2027-01-04', al: '2027-01-13', titolo: 'Settimana di Analisi',
        geo: 'un blocco al giorno da 60–75 minuti: schede, un esercizio d\'esame, due domande di Parte C',
        an: 'in testa: dimostrazioni a foglio bianco, seconde prove vecchie a tempo',
        inf: '—',
        controllo: 'venerdì 8 e lunedì 11, simulazioni da 60 minuti' },
      { dal: '2027-01-14', al: '2027-01-20', titolo: 'Settimana di Geometria',
        geo: 'simulazioni complete (A/B e Parte C) e punti deboli',
        an: '—', inf: '—',
        controllo: 'venerdì 15, simulazione completa' },
      { dal: '2027-01-21', al: '2027-01-29', titolo: 'Settimana di Informatica',
        geo: '—', an: '—',
        inf: 'un tema vecchio al giorno, su carta e a tempo, poi corretto',
        controllo: 'lunedì 25, simulazione' }
    ],

    // ripasso: true aggiunge in cima i 15 minuti di ripasso di Geometria
    giorni: {
      '2026-12-08': {
        tipo: 'controllo', titolo: 'Giorno zero', orario: 'da mezzogiorno · circa 5 ore', ripasso: true,
        compiti: [
          { id: '1208-g0', m: 'geo', t: 'Diagnosi G1 e G2: i 10 quiz e un esercizio del tema di giugno 2026, a tempo, poi correggi', min: 70, pdf: 'piano/pdf/giorno-zero.pdf' },
          { id: '1208-i0', m: 'inf', t: 'Diagnosi I1 e I2: complemento a due e lista ricorsiva, a tempo, poi correggi', min: 50, pdf: 'piano/pdf/giorno-zero.pdf' },
          { id: '1208-g12', m: 'geo', t: 'Sezione 12, coniche e quadriche: prima lettura dei paragrafi 1–9, con gli schemi', min: 75, link: 'geometria/sezioni/12-quadriche.html' },
          { id: '1208-g12e', m: 'geo', t: 'Esercizi G12.1–G12.3', min: 45, link: 'geometria/esercizi.html#G12.1' },
          { id: '1208-chat', m: 'tutte', t: 'Scrivimi in chat i quattro punteggi della griglia del giorno zero', min: 5 },
          { id: '1208-t15', m: 'an', t: 'Leggi la dimostrazione n° 15, esistenza degli zeri, a passi coperti', min: 20, link: 'analisi/teoremi.html#T15', extra: true }
        ]
      },
      '2026-12-09': {
        tipo: 'lezione', titolo: 'Esercitazione di Geometria', orario: 'lezioni 8–13 · esercitazione online 13:30–18:30', ripasso: true,
        compiti: [
          { id: '1209-es', m: 'geo', t: 'Esercitazione: prova ogni esercizio prima che lo risolva il tutor, e segna quelli che non sapevi iniziare', min: 300 },
          { id: '1209-t15', m: 'an', t: 'Ripeti a voce la dimostrazione n° 15', min: 10, link: 'analisi/teoremi.html#T15', extra: true }
        ]
      },
      '2026-12-10': {
        tipo: 'pieno', titolo: 'Sezione 11 e prime dimostrazioni di Analisi', orario: 'circa 5 ore', ripasso: true,
        compiti: [
          { id: '1210-g11', m: 'geo', t: 'Sezione 11, forme quadratiche: prima lettura dei paragrafi 1–5 (il 5, segnatura e forma di Sylvester, è nuovo)', min: 60, link: 'geometria/sezioni/11-forme.html' },
          { id: '1210-g11e', m: 'geo', t: 'Esercizi G11.1–G11.5', min: 60, link: 'geometria/esercizi.html#G11.1' },
          { id: '1210-rifai', m: 'geo', t: 'Rifai i quiz 1 e 3 del giorno zero senza guardare la soluzione: segnatura con determinante e traccia, trasposta di un prodotto', min: 10, pdf: 'piano/pdf/giorno-zero.pdf' },
          { id: '1210-gsegno', m: 'geo', t: 'Teorema del segno dagli autovalori (fascia 1): a passi coperti, poi a foglio bianco', min: 20, link: 'geometria/teoremi.html#G-segno-autovalori' },
          { id: '1210-t1516', m: 'an', t: 'Dimostrazioni n° 15 e 16 (zeri, valori intermedi) a passi coperti, poi la 15 a foglio bianco', min: 60, link: 'analisi/teoremi.html#T15' },
          { id: '1210-lim', m: 'an', t: 'Limiti con il foglio degli asintotici: esercizi E4.23–E4.27', min: 45, link: 'analisi/esercizi.html#E4.23' },
          { id: '1210-g12e', m: 'geo', t: 'Esercizi G12.4–G12.7', min: 45, link: 'geometria/esercizi.html#G12.4', extra: true },
          { id: '1210-gal8', m: 'geo', t: 'Quadriche: esercizio S1 del foglio di esercizi raccomandati del prof (EserciziGAL8), con la sua soluzione', min: 30, extra: true }
        ]
      },
      '2026-12-11': {
        tipo: 'mattina', titolo: 'Sezione 10', orario: 'mattina · lezione 15:30–18 · circa 2 ore', ripasso: true,
        compiti: [
          { id: '1211-g10', m: 'geo', t: 'Sezione 10, spazi euclidei: prima lettura dei paragrafi 1–11, fino al teorema spettrale (i 12–15 vanno nella settimana del 14)', min: 60, link: 'geometria/sezioni/10-euclidei.html' },
          { id: '1211-g10e', m: 'geo', t: 'Esercizi G10.1–G10.3', min: 30, link: 'geometria/esercizi.html#G10.1' },
          { id: '1211-gteo', m: 'geo', t: 'Teorema spettrale e Cauchy-Schwarz (fascia 1) a passi coperti, poi rifai i quiz 8 e 10 del giorno zero', min: 25, link: 'geometria/teoremi.html#G-spettrale' },
          { id: '1211-chat', m: 'tutte', t: 'Stasera scrivimi in chat com\'è andata la settimana: cosa hai fatto e cosa hai saltato', min: 5 },
          { id: '1211-t17', m: 'an', t: 'Dimostrazione n° 17, teorema di Weierstrass', min: 20, link: 'analisi/teoremi.html#T17', extra: true },
          { id: '1211-lg', m: 'inf', t: 'Linee guida del corso (PDF su WeBeep): impara le regole che tolgono punti', min: 20, extra: true }
        ]
      },
      '2026-12-14': { tipo: 'lezione', orario: 'lezione 8:30–10, poi studio' },
      '2026-12-15': { tipo: 'pieno' },
      '2026-12-16': { tipo: 'pieno' },
      '2026-12-17': { tipo: 'controllo', titolo: 'Controllo della settimana 2' },
      '2026-12-18': { tipo: 'cuscinetto', orario: 'giorno con lezione' },
      '2026-12-21': { tipo: 'lezione', orario: 'lezione al mattino, poi studio' },
      '2026-12-22': { tipo: 'controllo', titolo: 'Controllo di Natale: simulazione di Geometria A/B da 1h45' },
      '2026-12-23': { tipo: 'cuscinetto', titolo: 'Ultimo giorno di lezione', orario: 'giorno con lezione' },
      '2026-12-24': { tipo: 'pausa', titolo: 'Vigilia di Natale' },
      '2026-12-25': { tipo: 'pausa', titolo: 'Natale' },
      '2026-12-28': { tipo: 'libero', titolo: 'Libero', ripasso: true },
      '2026-12-29': { tipo: 'libero', titolo: 'Libero', ripasso: true },
      '2026-12-30': { tipo: 'libero', titolo: 'Libero', ripasso: true },
      '2026-12-31': { tipo: 'pausa', titolo: 'Via per Capodanno' },
      '2027-01-01': { tipo: 'pausa', titolo: 'Capodanno' },
      '2027-01-04': { tipo: 'pieno' },
      '2027-01-05': { tipo: 'pieno' },
      '2027-01-06': { tipo: 'cuscinetto', titolo: 'Epifania' },
      '2027-01-07': { tipo: 'pieno' },
      '2027-01-08': { tipo: 'controllo', titolo: 'Simulazione di Analisi da 60 minuti' },
      '2027-01-11': { tipo: 'controllo', titolo: 'Seconda simulazione di Analisi' },
      '2027-01-12': { tipo: 'vigilia', titolo: 'Vigilia di Analisi: dimostrazioni a voce, un\'occhiata ai fogli, poi riposo' },
      '2027-01-13': { tipo: 'esame', titolo: 'Esame di Analisi 1' },
      '2027-01-14': { tipo: 'pieno' },
      '2027-01-15': { tipo: 'controllo', titolo: 'Simulazione completa di Geometria' },
      '2027-01-18': { tipo: 'pieno' },
      '2027-01-19': { tipo: 'vigilia', titolo: 'Vigilia di Geometria: Parte C a voce, poi riposo' },
      '2027-01-20': { tipo: 'esame', titolo: 'Esame di Geometria' },
      '2027-01-21': { tipo: 'pieno' },
      '2027-01-22': { tipo: 'cuscinetto' },
      '2027-01-25': { tipo: 'controllo', titolo: 'Simulazione di Informatica' },
      '2027-01-26': { tipo: 'pieno' },
      '2027-01-27': { tipo: 'pieno' },
      '2027-01-28': { tipo: 'vigilia', titolo: 'Vigilia di Informatica: linee guida e un esercizio leggero, poi riposo' },
      '2027-01-29': { tipo: 'esame', titolo: 'Esame di Informatica' }
    },

    criteri: [
      { m: 'geo', id: 'g1', t: 'Ogni tipo di esercizio d\'esame (sono 8) risolto da solo almeno due volte' },
      { m: 'geo', id: 'g2', t: 'La simulazione A/B del 22/12 almeno a 20/32' },
      { m: 'geo', id: 'g3', t: 'Le 20 dimostrazioni di fascia 1 scritte almeno una volta a foglio bianco' },
      { m: 'geo', id: 'g4', t: 'Nessuna scheda di ripasso arretrata' },
      { m: 'an', id: 'a1', t: 'Dimostrazioni 15–23, più quelle spiegate entro il 23, a foglio bianco in 10 minuti l\'una' },
      { m: 'an', id: 'a2', t: 'I fogli degli asintotici e di Taylor usati senza esitare' },
      { m: 'an', id: 'a3', t: 'Almeno 3 seconde prove vecchie fatte a tempo' },
      { m: 'an', id: 'a4', t: 'Studio di funzione completo senza errori di metodo' },
      { m: 'inf', id: 'i1', t: 'Le linee guida a memoria' },
      { m: 'inf', id: 'i2', t: 'L\'esercizio 1 (complemento a due) sempre giusto' },
      { m: 'inf', id: 'i3', t: 'La teoria delle lezioni ripassata' },
      { m: 'inf', id: 'i4', t: 'Un tema intero fatto su carta, a tempo' }
    ]
  };
})();
