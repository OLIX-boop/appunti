/* ============================================================
   Piano di studio per gli esami di gennaio 2027 (pagina piano.html).
   Concordato il 07/12/2026: entro il 23/12 si studia tutto, dal 4/01 solo
   consolidamento nell'ordine degli esami. Le settimane si rifiniscono a ogni
   controllo: i giorni senza `compiti` mostrano solo la sintesi della settimana, e quelli
   con `parziale: true` mostrano i loro compiti e poi la sintesi.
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
      { dal: '2026-12-14', al: '2026-12-20', titolo: 'Settimana 2 · Sezioni 9-8-5, quadriche e forme quadratiche',
        geo: 'ogni giorno le griglie delle quadriche e delle forme quadratiche a memoria; Sezione 12 fino in fondo, poi le Sezioni 9, 5 e 8 (autospazi, basi e dimensione, determinanti), le forme quadratiche della 11 e la fine della 10',
        an: 'dimostrazioni 17–23, Taylor con il suo foglio, uno studio di funzione completo, i limiti sbagliati per distrazione',
        inf: 'poco: mercoledì 16 le linee guida e la scheda del complemento a due, giovedì 17 il quesito 1 e un sottoprogramma su carta',
        controllo: 'giovedì 17: punti 2.3 e 2.4 del giorno zero, quadriche e forme quadratiche senza schema; la sera mi scrivi com\'è andata' },
      { dal: '2026-12-21', al: '2026-12-24', titolo: 'Settimana 3 · fine del primo giro',
        geo: 'delle Sezioni 6 e 7 la parte che serve per la simulazione; le 0-4 restano nel ripasso quotidiano',
        an: 'uno studio di funzione con il valore assoluto, poi integrali (sostituzione, per parti, funzioni razionali); le dimostrazioni 24–28 e gli integrali impropri vanno nei primi giorni di gennaio',
        inf: 'lunedì 21 il PDF di file e riga di comando (il quesito 4, 12 punti); il tema intero a tempo passa alla settimana di Informatica',
        controllo: 'giovedì 24 mattina, simulazione di Geometria A/B da 1h45' },
      { dal: '2026-12-25', al: '2027-01-03', titolo: 'Vacanze',
        geo: 'dal 28 al 30 solo i 15 minuti di ripasso, se ti va', an: '—',
        inf: 'se ti va, solo esercizi: i blocchi 2 e 3 del PDF del complemento a due e 2–3 sessioni da 60 minuti su liste e ricorsione (eserciziario, capitoli 4 e 5); lunedì 28 il PDF su virgola fissa e IEEE 754',
        controllo: '—' },
      { dal: '2027-01-04', al: '2027-01-13', titolo: 'Settimana di Analisi',
        geo: 'un blocco al giorno da 60–75 minuti: schede, un esercizio d\'esame, due domande di Parte C',
        an: 'in testa: dimostrazioni a foglio bianco, il facsimile della seconda prova e tre prove sul suo modello, a tempo',
        inf: '—',
        controllo: 'il facsimile lunedì 4, poi le prove da 60 minuti giovedì 7, venerdì 8 e lunedì 11' },
      { dal: '2027-01-14', al: '2027-01-20', titolo: 'Settimana di Geometria',
        geo: 'simulazioni complete (A/B e Parte C) e punti deboli',
        an: '—', inf: '—',
        controllo: 'venerdì 15, simulazione completa' },
      { dal: '2027-01-21', al: '2027-01-29', titolo: 'Settimana di Informatica',
        geo: '—', an: '—',
        inf: 'un tema al giorno nei giorni pieni, su carta e a tempo, poi corretto: prima quelli del 2022, poi quelli del 2026; il 10/09/2026 per la simulazione di lunedì 25',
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
      '2026-12-14': {
        tipo: 'lezione', titolo: 'Fine della Sezione 12 e Weierstrass', orario: 'lezione 8:30–10, poi circa 3 ore e mezza', ripasso: true,
        compiti: [
          { id: '1214-griglia', m: 'geo', t: 'Prima di tutto: scrivi a memoria la griglia delle quadriche (lo zero dà il nome, i segni l\'aggettivo), poi controllala', min: 5, link: 'geometria/come-si-risolve.html#coniche' },
          { id: '1214-g12', m: 'geo', t: 'Sezione 12, prima lettura dei paragrafi 10–12: piani di simmetria, quadriche di rotazione, lo schema completo', min: 45, link: 'geometria/sezioni/12-quadriche.html#simmetria' },
          { id: '1214-g12e', m: 'geo', t: 'Esercizi G12.4–G12.7', min: 60, link: 'geometria/esercizi.html#G12.4' },
          { id: '1214-t1718', m: 'an', t: 'Dimostrazioni n° 17 (Weierstrass) e 18 (derivabile, quindi continua) a passi coperti, poi la 17 a foglio bianco', min: 45, link: 'analisi/teoremi.html#T17' },
          { id: '1214-lim', m: 'an', t: 'Rifai senza guardare i limiti sbagliati fra E4.23 ed E4.27, poi scrivi su un foglio la lista delle tue «fregature»', min: 20, link: 'analisi/esercizi.html#E4.23' },
          { id: '1214-gal8', m: 'geo', t: 'Quadriche: esercizio S1 del foglio di esercizi raccomandati del prof (EserciziGAL8), con la sua soluzione', min: 30, extra: true }
        ]
      },
      '2026-12-15': {
        tipo: 'pieno', titolo: 'Autospazi e la prima conica d\'esame', orario: 'circa 5 ore', ripasso: true,
        compiti: [
          { id: '1215-griglia', m: 'geo', t: 'Le due griglie a memoria: le quadriche, poi le forme quadratiche (segnatura → nome, e quale strumento usare); controllale nelle schede 6 e 7', min: 5, link: 'geometria/come-si-risolve.html#coniche-griglia' },
          { id: '1215-g9', m: 'geo', t: 'Sezione 9, paragrafi 4–7: autospazi, molteplicità, criterio di diagonalizzabilità (è il punto 2.4 del giorno zero)', min: 50, link: 'geometria/sezioni/9-diagonalizzazione.html#polinomio' },
          { id: '1215-g9e', m: 'geo', t: 'Esercizi G9.1, G9.3 e G9.15: autospazi e diagonalizzabilità con parametro', min: 50, link: 'geometria/esercizi.html#G9.1' },
          { id: '1215-coniche', m: 'geo', t: 'Come si risolve, scheda «Coniche e quadriche»: il tema di gennaio 2026 a passi coperti, provando ogni passo prima di girarlo', min: 45, link: 'geometria/come-si-risolve.html#coniche' },
          { id: '1215-t1920', m: 'an', t: 'Dimostrazioni n° 19 e 20 (differenziabilità, Fermat) a passi coperti', min: 45, link: 'analisi/teoremi.html#T19' },
          { id: '1215-taylor', m: 'an', t: 'Limiti con Taylor e il suo foglio: E5.37, E5.38 ed E5.39', min: 45, link: 'analisi/esercizi.html#E5.37' },
          { id: '1215-g128', m: 'geo', t: 'Il primo «Allenati» della scheda delle coniche: G12.8, tema di settembre 2025', min: 30, link: 'geometria/esercizi.html#G12.8', extra: true }
        ]
      },
      '2026-12-16': {
        tipo: 'pieno', titolo: 'Basi, dimensione e Rolle', orario: 'circa 5 ore', ripasso: true,
        compiti: [
          { id: '1216-griglia', m: 'geo', t: 'Le due griglie a memoria, quadriche e forme quadratiche, poi controllale nelle schede 6 e 7', min: 5, link: 'geometria/come-si-risolve.html#coniche-griglia' },
          { id: '1216-g5', m: 'geo', t: 'Sezione 5, paragrafi 2, 4 e 10: nucleo e immagine, basi e dimensione, basi di span e nucleo (è il punto 2.3 del giorno zero)', min: 60, link: 'geometria/sezioni/5-lineari.html#nucleo' },
          { id: '1216-g5e', m: 'geo', t: 'Come si risolve, scheda «Applicazioni lineari»: gli esercizi G5.30 e G5.31, temi veri', min: 60, link: 'geometria/come-si-risolve.html#mappa' },
          { id: '1216-g8', m: 'geo', t: 'Sezione 8, solo trasposta, colonne e Binet (paragrafi 3 e 6): sono le proprietà che escono nei quiz', min: 30, link: 'geometria/sezioni/8-determinanti.html#trasposta' },
          { id: '1216-forme', m: 'geo', t: 'Forme quadratiche: rileggi la Sezione 11, paragrafi 3–5 (segno dagli autovalori, Sylvester, segnatura e Cartesio), poi la scheda 7 di Come si risolve: i quattro quiz veri a passi coperti, provando ogni passo prima di girarlo', min: 45, link: 'geometria/come-si-risolve.html#simmetriche' },
          { id: '1216-t2122', m: 'an', t: 'Dimostrazioni n° 21 e 22 (Rolle, Lagrange) a passi coperti, poi la 22 a foglio bianco', min: 50, link: 'analisi/teoremi.html#T21' },
          { id: '1216-lg', m: 'inf', t: 'Linee guida del corso (PDF su WeBeep): impara le regole che tolgono punti', min: 20 },
          { id: '1216-c2', m: 'inf', t: 'Complemento a due, dalle slide delle esercitazioni (Dropbox del laboratorio, «Rappresentazione dell\'informazione», pp. 32–58): Parte A e blocco 1 del PDF, il quesito tipo a passi', min: 20, pdf: 'piano/pdf/complemento-a-due.pdf' },
          { id: '1216-g9all', m: 'geo', t: 'Come si risolve, scheda «Autovalori»: G9.9 e G9.10', min: 45, link: 'geometria/come-si-risolve.html#autovalori', extra: true }
        ]
      },
      '2026-12-17': {
        tipo: 'controllo', titolo: 'Controllo della settimana 2', orario: 'circa 5 ore', ripasso: true,
        compiti: [
          { id: '1217-rifai', m: 'geo', t: 'Rifai i punti 2.3 e 2.4 dell\'esercizio 2 del giorno zero senza guardare la soluzione', min: 30, pdf: 'piano/pdf/giorno-zero.pdf' },
          { id: '1217-quadr', m: 'geo', t: 'Controllo: le 8 quadriche e le 7 forme quadratiche senza schema, poi l\'esercizio d\'esame di gennaio 2025 (blocchi 1, 2 e 3 del PDF)', min: 75, pdf: 'piano/pdf/controllo-17-dicembre.pdf' },
          { id: '1217-g10', m: 'geo', t: 'Sezione 10, paragrafi 12–15: isometrie, orientazione, completamento ortogonale, prodotto vettoriale; poi G10.7 e G10.8', min: 60, link: 'geometria/sezioni/10-euclidei.html#isometrie' },
          { id: '1217-t23', m: 'an', t: 'Dimostrazione n° 23 (monotonia e funzioni costanti) a passi coperti', min: 25, link: 'analisi/teoremi.html#T23' },
          { id: '1217-studio', m: 'an', t: 'Uno studio di funzione completo: E5.30', min: 50, link: 'analisi/esercizi.html#E5.30' },
          { id: '1217-inf', m: 'inf', t: 'Informatica su carta: complemento a due e un sottoprogramma C, rispettando le linee guida (blocco 4 del PDF)', min: 45, pdf: 'piano/pdf/controllo-17-dicembre.pdf' },
          { id: '1217-chat', m: 'tutte', t: 'Stasera scrivimi in chat com\'è andata: i risultati dei blocchi del PDF e cosa hai saltato', min: 5 }
        ]
      },
      '2026-12-18': { tipo: 'cuscinetto', titolo: 'Estremi, flessi e W⊥', orario: 'giorno con lezione · circa 1 ora', ripasso: true,
        nota: 'Oggi tre compiti brevi, scelti dal controllo di giovedì: circa un\'ora in tutto. Se hai anche qualcosa da recuperare, fermati comunque a 2 ore.',
        compiti: [
          { id: '1218-perp', m: 'geo', t: 'Completamento ortogonale: rileggi «Come si trova una base di W⊥» (Sezione 10), poi rifai G10.7 da capo. Siamo in ℝ⁴: niente prodotto vettoriale, si guardano le equazioni', min: 20, link: 'geometria/sezioni/10-euclidei.html#complemento-calcolo' },
          { id: '1218-studio1', m: 'an', t: 'Studio di funzione E5.52, facile apposta: f′ per massimi e minimi, f″ per concavità e flessi', min: 20, link: 'analisi/esercizi.html#E5.52' },
          { id: '1218-studio2', m: 'an', t: 'Studio di funzione E5.31: una fratta con gli asintoti, senza valori assoluti', min: 25, link: 'analisi/esercizi.html#E5.31' }
        ]
      },
      '2026-12-21': { tipo: 'lezione', orario: 'lezione al mattino, poi studio', parziale: true,
        compiti: [
          { id: '1221-studio', m: 'an', t: 'Studio di funzione E5.53, con il valore assoluto: dividi i casi, poi controlla il punto di giunzione', min: 30, link: 'analisi/esercizi.html#E5.53' },
          { id: '1221-file', m: 'inf', t: 'File e riga di comando, il quesito 4 da 12 punti: Parte A e blocchi 1–3 del PDF su carta, poi le correzioni', min: 75, pdf: 'piano/pdf/file-e-riga-di-comando.pdf' },
          { id: '1221-ric', m: 'inf', t: 'Ricorsione sulle liste: rileggi le «parti» del progetto ricorsivo (Lezione 10) e funzioni e procedure sulle liste (Lezione 11), PDF su WeBeep; poi le slide delle esercitazioni «Allocazione della memoria» (variabili automatiche, statiche e dinamiche, spazzatura e riferimenti fluttuanti)', min: 60, extra: true }
        ]
      },
      '2026-12-22': { tipo: 'libero', titolo: 'Giorno leggero: solo ripasso e lettura', orario: 'circa 40 minuti', ripasso: true,
        compiti: [
          { id: '1222-g7', m: 'geo', t: 'Sezione 7, paragrafi 2, 3 e 5 (intersezione, somma, formula di Grassmann): solo la prima lettura, cioè la frase, lo schema e la domanda. Niente esercizi', min: 25, link: 'geometria/sezioni/7-grassmann.html#intersezione' },
          { id: '1222-prim', m: 'an', t: 'Rileggi la tabella delle primitive immediate (paragrafo 3), poi E6.1', min: 20, link: 'analisi/sezioni/6-integrali.html#immediati', extra: true }
        ]
      },
      '2026-12-23': { tipo: 'cuscinetto', titolo: 'Ultimo giorno di lezione: integrali', orario: 'giorno con lezione · circa 2 ore', ripasso: true,
        nota: 'Oggi il cuscinetto va agli integrali: sono le tre tecniche che servono nel facsimile del 4 gennaio. Domani mattina la simulazione di Geometria, poi pausa.',
        compiti: [
          { id: '1222-int', m: 'an', t: 'Integrali per sostituzione e per parti (paragrafi 4 e 5), poi E6.2 ed E6.3', min: 45, link: 'analisi/sezioni/6-integrali.html#sostituzione' },
          { id: '1223-raz', m: 'an', t: 'Integrali di funzioni razionali (paragrafo 6), poi E6.7', min: 35, link: 'analisi/sezioni/6-integrali.html#razionali' },
          { id: '1223-def', m: 'an', t: 'Integrali definiti con la sostituzione, cambiando anche gli estremi: E6.13', min: 15, link: 'analisi/esercizi.html#E6.13' },
          { id: '1223-altri', m: 'an', t: 'Un integrale in più per tecnica: E6.4 (per parti due volte) ed E6.8 (razionale con radice doppia)', min: 25, link: 'analisi/esercizi.html#E6.4', extra: true }
        ]
      },
      '2026-12-24': { tipo: 'controllo', titolo: 'Simulazione di Geometria, poi pausa', orario: 'solo la mattina · circa 3 ore',
        compiti: [
          { id: '1222-g6', m: 'geo', t: 'Per scaldarti, Sezione 6, paragrafi 3 e 7: due rette nello spazio e ortogonalità', min: 20, link: 'geometria/sezioni/6-posizione.html#rette-spazio' },
          { id: '1222-sim', m: 'geo', t: 'Simulazione A/B sul tema del 12/02/2026: 1h45 a tempo, su carta e senza appunti. Se non hai finito, tira una riga e continua fino a 2h15, il tempo che aveva nel 2026', min: 105, pdf: 'piano/pdf/simulazione-22-dicembre.pdf' },
          { id: '1222-corr', m: 'geo', t: 'Correggi con le soluzioni in fondo allo stesso PDF e riempi la griglia, con i due totali', min: 40 },
          { id: '1222-chat', m: 'tutte', t: 'Scrivimi in chat i due totali e che cosa non sapevi iniziare', min: 5 }
        ]
      },
      '2026-12-25': { tipo: 'pausa', titolo: 'Natale' },
      '2026-12-28': { tipo: 'libero', titolo: 'Libero', ripasso: true,
        compiti: [
          { id: '1228-ieee', m: 'inf', t: 'Virgola fissa e IEEE 754, il quesito 1 di due temi del 2022 (slide delle esercitazioni, pp. 62–103): tutto il PDF, su carta', min: 60, pdf: 'piano/pdf/virgola-fissa-e-ieee754.pdf', extra: true }
        ]
      },
      '2026-12-29': { tipo: 'libero', titolo: 'Libero', ripasso: true },
      '2026-12-30': { tipo: 'libero', titolo: 'Libero', ripasso: true },
      '2026-12-31': { tipo: 'pausa', titolo: 'Via per Capodanno' },
      '2027-01-01': { tipo: 'pausa', titolo: 'Capodanno' },
      '2027-01-04': { tipo: 'pieno', parziale: true,
        compiti: [
          { id: '0104-facsimile', m: 'an', t: 'Il facsimile della seconda prova a tempo: 60 minuti su carta, con i due fogli del formulario; poi la correzione a passi coperti e il conto dei punti sulla pagina', min: 90, link: 'analisi/seconda-prova.html' }
        ]
      },
      '2027-01-05': { tipo: 'pieno', parziale: true,
        compiti: [
          { id: '1223-t2627', m: 'an', t: 'Dimostrazioni n° 26 (media integrale) e 27 (teorema fondamentale) a passi coperti: la 27 usa la 26', min: 45, link: 'analisi/teoremi.html#T26' }
        ]
      },
      '2027-01-06': { tipo: 'cuscinetto', titolo: 'Epifania' },
      '2027-01-07': { tipo: 'pieno', parziale: true,
        compiti: [
          { id: '0107-prova1', m: 'an', t: 'Prova 1 sul modello del facsimile: 60 minuti a tempo, poi la correzione parte per parte e la griglia dei punti', min: 90, pdf: 'piano/pdf/seconda-prova-1.pdf' }
        ]
      },
      '2027-01-08': { tipo: 'controllo', titolo: 'Prova 2 di Analisi sul modello del facsimile', parziale: true,
        compiti: [
          { id: '0108-prova2', m: 'an', t: 'Prova 2: 60 minuti a tempo, poi la correzione e la griglia dei punti; la sera mi scrivi i punteggi delle prove 1 e 2', min: 95, pdf: 'piano/pdf/seconda-prova-2.pdf' }
        ]
      },
      '2027-01-11': { tipo: 'controllo', titolo: 'Prova 3 di Analisi sul modello del facsimile', parziale: true,
        compiti: [
          { id: '0111-prova3', m: 'an', t: 'Prova 3: 60 minuti a tempo, poi la correzione e la griglia dei punti; la sera mi scrivi i punteggi, per scegliere che cosa ripassare il 12', min: 95, pdf: 'piano/pdf/seconda-prova-3.pdf' }
        ]
      },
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
      { m: 'geo', id: 'g2', t: 'La simulazione A/B del 24/12 almeno a 20/32' },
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
