# Fondamenti di Informatica — appunti

Appunti personali del corso di **Fondamenti di Informatica** (Politecnico di Milano, A.A. 2026/27),
rielaborati in una pagina unica con **simulazioni eseguibili passo passo**.

👉 **[Leggi gli appunti online](https://olix-boop.github.io/appunti/informatica/)**

Su telefono conviene installarli: apri il link in Safari (o Chrome) → Condividi → **Aggiungi a Home**.
Si comportano come un'app, a schermo intero, e funzionano anche senza connessione una volta caricati.

## Capitoli

| | Capitolo | Contenuto |
|---|---|---|
| 1 | [Problemi, esecutori, algoritmi](https://olix-boop.github.io/appunti/informatica/#cap1) | la terna (I, O, R), l'esecutore, definizione e proprietà di algoritmo, memorizzazione nei contenitori, le tre strutture di controllo, diagrammi di flusso |
| 2 | [Catalogo di algoritmi](https://olix-boop.github.io/appunti/informatica/#cap2) | divisione per sottrazioni ripetute, logaritmo intero, massimo di una sequenza, Euclide, ricerca sequenziale e dicotomica |
| 3 | [La macchina astratta C](https://olix-boop.github.io/appunti/informatica/#cap3) | componenti, identificatori, dichiarazioni e tipi, dal sorgente all'eseguibile, espressioni, condizioni, corto circuito, conversioni di tipo |
| 4 | [Istruzioni e programmi in C](https://olix-boop.github.io/appunti/informatica/#cap4) | assegnamento, `scanf`/`printf`, `if`/`else`, `while`, `do-while`, `for`, programmi completi commentati, linee guida di stile |
| 5 | [Array e stringhe](https://olix-boop.github.io/appunti/informatica/#cap5) | array e indici, confronto e ricerca, rappresentazione in base, massimi locali, stringhe e terminatore `'\0'`, una parola in un testo |
| 6 | [Matrici e tipi di dato](https://olix-boop.github.io/appunti/informatica/#cap6) | matrici e come si percorrono, `typedef` ed `enum`, schemi per il quesito 3 |
| 7 | [Struct e liste sequenziali](https://olix-boop.github.io/appunti/informatica/#cap7) | `struct`, array di struct, lista sequenziale e sue operazioni |
| 8 | [Sottoprogrammi](https://olix-boop.github.io/appunti/informatica/#cap8) | funzioni e procedure, passaggio per valore e per indirizzo, pila dei record di attivazione, come si scrive una testata |
| 9 | [Ricorsione](https://olix-boop.github.io/appunti/informatica/#cap9) | caso base e passo induttivo, cifre di un intero, array e stringhe, lavorare prima o dopo la chiamata, costo |
| 10 | [Allocazione dinamica e liste](https://olix-boop.github.io/appunti/informatica/#cap10) | `malloc` e `free`, liste dinamiche iterative e ricorsive, inversione, smistamento, errori tipici |
| 11 | [Rappresentazione dell'informazione](https://olix-boop.github.io/appunti/informatica/#cap11) | basi, complemento a due, riporto e overflow, virgola fissa e IEEE 754, allenatore per il quesito 1 |
| 12 | [File e riga di comando](https://olix-boop.github.io/appunti/informatica/#cap12) | file di testo e binari, `argc` e `argv`, scheletro del quesito 4 |

## Le parti interattive

Ogni riquadro con il pallino arancione è un **esecutore simulato**: si cambiano i dati in ingresso e
si segue l'esecuzione passo per passo, vedendo a ogni passo la riga corrente, il contenuto dei
contenitori, l'uscita prodotta e una nota che spiega *perché* quel passo viene eseguito.

Fra le altre: la ricerca dicotomica con la vista dell'array e i marcatori Inizio/Media/Fine, la sua
versione sbagliata che entra davvero in ciclo infinito, la pila delle chiamate ricorsive, le liste
dinamiche con le loro frecce, la somma in complemento a due bit per bit, la lettura di un file, e
widget su tabelle di verità, conversioni di tipo, formati di `printf`, codici ASCII, IEEE 754 e `argv`.

## Struttura

```
index.html            tutta l'opera: un capitolo per <section class="chapter">
manifest.webmanifest  per l'installazione sulla schermata Home
assets/style.css      foglio di stile (tema chiaro/scuro)
assets/app.js         navigazione fra capitoli, quiz, simulazioni e widget dei capitoli 1–5
assets/capitoli.js    simulazioni e widget dei capitoli 5–12
sw.js                 cache per l'uso senza connessione (prima la rete)
assets/icon-*.png     icone dell'app
```

Una sola pagina: cambiare capitolo non carica un nuovo documento, cambia solo quale sezione è
visibile (indirizzi del tipo `#cap3`). Così la navigazione resta dentro l'app anche sul telefono,
e il tasto Indietro continua a funzionare. Nessuna dipendenza esterna: basta aprire `index.html`
in un browser, anche senza connessione.

### Per aggiungere un capitolo

Una nuova `<section class="chapter" id="capN" data-title="…" hidden>` in `index.html`, una voce nella
`<nav>` e una scheda nella sezione `#home`. Gli `id` interni vanno prefissati (`cN-…`) per non
collidere con quelli degli altri capitoli. Le simulazioni si registrano in `assets/capitoli.js` con
`FI.algo("nome", {…})` e si inseriscono con `<div data-algo="nome"></div>`, i widget con
`FI.widget("nome", …)` e `<div data-widget="nome"></div>`. Dopo ogni modifica si aggiornano il `?v=` in
`index.html` e il nome della cache in `sw.js`.

Il codice C segue le linee guida del corso ed è compilato con `gcc -ansi -pedantic -Wall -Wextra`.

## Fin dove arriva

Copre il materiale su WeBeep al 22 dicembre 2026 (ultima lezione: la 12). Le lezioni scritte non trattano
i file, la riga di comando e il complemento a due: i capitoli 11 e 12 si basano sulle slide delle
esercitazioni, sui laboratori e sui programmi d'esempio, e lo dichiarano. I temi d'esame non sono risolti.

---

Il materiale didattico del corso (slide e testi del docente) **non** è incluso in questo repository per Informatica:
queste pagine sono una rielaborazione personale, non una ridistribuzione.
