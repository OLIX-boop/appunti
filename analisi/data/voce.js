/* ============================================================
   voce.js — come dire a voce le dimostrazioni di teoremi.js
   Per ogni teorema:
     apri   = la frase con cui cominciare (enunciato detto bene)
     passi  = un consiglio per ciascun passo, nello stesso ordine di `steps`
     chiudi = come chiudere e la domanda che spesso arriva dopo
   Sono consigli redazionali, non indicazioni della docente.
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const VOCE = {
    'T-par': {
      apri: r`«Sia $m$ un intero. Dimostro che $m$ è pari se e solo se $m^2$ è pari.» Annuncia subito che le direzioni sono due.`,
      passi: [
        r`«Se $m$ è pari, $m=2h$ con $h$ intero, quindi $m^2=4h^2=2\cdot 2h^2$, che è pari.» Di' sempre che il fattore fra parentesi è un intero.`,
        r`«Se $m$ è dispari, $m=2h+1$ e $m^2=2(2h^2+2h)+1$: dispari.» Questo caso ti serve per l'altro verso: dillo.`,
        r`«Per il verso inverso uso la contronominale: “$m^2$ pari ⇒ $m$ pari” equivale a “$m$ dispari ⇒ $m^2$ dispari”, che ho appena mostrato.» La parola chiave è <em>contronominale</em>, non «assurdo».`
      ],
      chiudi: r`Aggiungi: «È il lemma che uso per dimostrare che $\sqrt2$ è irrazionale.» Spesso la domanda successiva è proprio quella.`
    },

    'T01': {
      apri: r`«Voglio dimostrare che non esiste un razionale il cui quadrato sia $2$. Procedo per assurdo.» Dichiara il metodo nella prima frase.`,
      passi: [
        r`«Suppongo $\sqrt2=\frac mn$ con $m,n$ interi e $n\ne0$.»`,
        r`«Posso supporre la frazione ridotta ai minimi termini, cioè $m$ e $n$ coprimi.» Dillo ad alta voce: è l'ipotesi che produrrà l'assurdo, ed è quella che si dimentica.`,
        r`«Elevando al quadrato ottengo $m^2=2n^2$, quindi $m^2$ è pari.»`,
        r`«Per il lemma sulla parità dei quadrati anche $m$ è pari: $m=2k$.» Cita il lemma per nome.`,
        r`«Sostituendo: $4k^2=2n^2$, cioè $n^2=2k^2$; quindi anche $n$ è pari.» Fai notare che il ragionamento è lo stesso di prima.`,
        r`«Allora $m$ e $n$ sono entrambi pari, contro l'ipotesi che fossero coprimi. Assurdo.» Ripeti quale ipotesi è violata.`
      ],
      chiudi: r`Chiudi con «quindi $\sqrt2\notin\Q$». Se ti chiedono perché serve la coprimalità: senza, non c'è nessuna contraddizione da cui partire.`
    },

    'T-sum': {
      apri: r`«Dimostro per induzione che la somma dei numeri da $0$ a $n$ vale $\frac{n(n+1)}2$.»`,
      passi: [
        r`«Per $n=0$ entrambi i membri valgono $0$.» Breve: la base si dice in una frase.`,
        r`«Suppongo vera la formula per $n$ e la dimostro per $n+1$.» Dichiara ipotesi e tesi separatamente.`,
        r`«Spezzo la somma fino a $n+1$ nella somma fino a $n$, su cui uso l'ipotesi induttiva, più $(n+1)$; raccolgo $(n+1)$ e ottengo $\frac{(n+1)(n+2)}2$.» Indica il punto esatto in cui usi l'ipotesi.`
      ],
      chiudi: r`«Per il principio di induzione la formula vale per ogni $n$.» Conviene citare anche il trucco di Gauss (somma scritta due volte) come controllo intuitivo.`
    },

    'T02': {
      apri: r`«Sia $h$ reale con $h>-1$. Dimostro per induzione che $(1+h)^n\ge1+nh$ per ogni $n$ naturale.» Nell'enunciato l'ipotesi $h>-1$ non va mai saltata.`,
      passi: [
        r`«Per $n=0$: $1\ge1$, vera con l'uguale.»`,
        r`«Ipotesi induttiva: $(1+h)^n\ge1+nh$. Tesi: $(1+h)^{n+1}\ge1+(n+1)h$.»`,
        r`«Osservo subito che da $h>-1$ segue $1+h>0$: mi servirà per moltiplicare senza cambiare verso.» Anticiparlo fa vedere che sai dove sta il punto delicato.`,
        r`«Scrivo $(1+h)^{n+1}=(1+h)^n(1+h)$, così compare la quantità dell'ipotesi induttiva.»`,
        r`«Moltiplico l'ipotesi induttiva per $1+h$, che è positivo, e ottengo $(1+h)^{n+1}\ge(1+nh)(1+h)$.» Di' esplicitamente «positivo, quindi il verso si conserva».`,
        r`«Svolgo: $(1+nh)(1+h)=1+(n+1)h+nh^2$.»`,
        r`«Il termine $nh^2$ è maggiore o uguale a zero, quindi posso toglierlo e resta $1+(n+1)h$.» Concludi citando il principio di induzione.`
      ],
      chiudi: r`Domanda frequente: «Dove hai usato $h>-1$?» Risposta: nel passo in cui moltiplichi per $1+h$. Seconda possibile: «A cosa serve?» A dimostrare che $q^n\to+\infty$ se $q>1$.`
    },

    'T-geo': {
      apri: r`«Sia $q\ne1$. Dimostro che $1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}$.» Dichiara subito $q\ne1$: senza, la formula divide per zero.`,
      passi: [
        r`«Per $n=0$ ottengo $1$ da entrambe le parti.»`,
        r`«Supposta vera per $n$, aggiungo $q^{n+1}$, faccio denominatore comune e ottengo $\frac{1-q^{n+2}}{1-q}$.»`,
        r`Se ti chiedono un'altra strada: «Moltiplico $S_n$ per $1-q$: i termini si cancellano a due a due e resta $1-q^{n+1}$.» È più veloce e fa bella figura.`
      ],
      chiudi: r`Aggiungi: «Per $q=1$ la somma vale semplicemente $n+1$.» E il collegamento: da qui segue la somma della serie geometrica.`
    },

    'T-tri': {
      apri: r`«Per ogni $a,b$ reali vale $|a+b|\le|a|+|b|$.»`,
      passi: [
        r`«Parto dalla doppia disuguaglianza $-|x|\le x\le|x|$, valida per ogni $x$, e la scrivo per $a$ e per $b$.»`,
        r`«Le sommo membro a membro.»`,
        r`«Una disuguaglianza del tipo $-c\le x\le c$ con $c\ge0$ equivale a $|x|\le c$: ecco la tesi.» Questo passaggio va detto, non dato per scontato.`,
        r`Se c'è tempo: «Ne segue anche la triangolare inversa, $\bigl||a|-|b|\bigr|\le|a-b|$.»`
      ],
      chiudi: r`Possibile domanda: «Quando vale l'uguale?» Quando $a$ e $b$ hanno lo stesso segno, o uno dei due è nullo.`
    },

    'T03': {
      apri: r`«Scrivo $z_1$ e $z_2$ in forma trigonometrica. Dimostro che il prodotto ha per modulo il prodotto dei moduli e per argomento la somma degli argomenti; poi la formula per le potenze, per induzione.»`,
      passi: [
        r`«Moltiplico le due forme e uso $i^2=-1$ per separare parte reale e parte immaginaria.»`,
        r`«Riconosco le formule di addizione del coseno e del seno.» Nomina le due formule: è il cuore della dimostrazione.`,
        r`«Per le potenze: per $n=0$ la formula dà $1$.»`,
        r`«Se vale per $n$, scrivo $z^{n+1}=z^n\cdot z$ e applico la formula del prodotto appena dimostrata.» Di' che usi il risultato precedente.`
      ],
      chiudi: r`Attenzione alla domanda trabocchetto: «Non bastava la forma esponenziale?» No, perché $e^{i\theta}$ è definito proprio tramite seno e coseno: usarlo sarebbe circolare.`
    },

    'T04': {
      apri: r`«Sia $w\ne0$ un complesso e $n\ge1$. Dimostro che l'equazione $z^n=w$ ha esattamente $n$ soluzioni distinte e le scrivo.»`,
      passi: [
        r`«Cerco $z$ in forma trigonometrica e applico de Moivre a $z^n$.»`,
        r`«Due complessi sono uguali se hanno lo stesso modulo e argomenti che differiscono di un multiplo di $2\pi$.» Senza questa frase il sistema non ha giustificazione.`,
        r`«Il modulo è la radice $n$-esima reale positiva di $\rho$; gli argomenti sono $\frac{\theta+2k\pi}n$ con $k$ intero.»`,
        r`«Divido $k$ per $n$: $k=nq+h$ con resto $h$ fra $0$ e $n-1$. Il termine $2q\pi$ non cambia il numero, quindi bastano gli $h$; e questi danno radici distinte perché i loro argomenti distano meno di $2\pi$.» È il passo che distingue chi l'ha capita: dillo con calma.`,
        r`«Geometricamente sono i vertici di un poligono regolare di $n$ lati, sulla circonferenza di raggio $\sqrt[n]\rho$.»`
      ],
      chiudi: r`Domanda tipica: «Come sono disposte le radici dell'unità?» Vertici di un poligono regolare inscritto nella circonferenza unitaria, uno dei quali è $1$.`
    },

    'T-mon': {
      apri: r`«Sia $f$ definita su $A$. Dimostro che $f$ è crescente se e solo se il rapporto incrementale è sempre maggiore o uguale a zero.» Definisci $R$ prima di usarlo.`,
      passi: [
        r`«Il rapporto non cambia se scambio i due punti, quindi posso supporre $x_1\lt x_2$, così il denominatore è positivo.» È l'osservazione che rende tutto semplice: mettila per prima.`,
        r`«Se $f$ cresce il numeratore è $\ge0$, il denominatore è $>0$, quindi $R\ge0$.»`,
        r`«Viceversa scrivo $f(x_2)-f(x_1)=R\cdot(x_2-x_1)$: prodotto di due fattori non negativi.» Chiudi con il caso stretto.`
      ],
      chiudi: r`Ricordati l'esempio di $\frac1x$: decrescente su ciascuna semiretta, ma non su $\R\setminus\{0\}$.`
    },

    'T05': {
      apri: r`«Se una successione ha limite, questo è unico. Procedo per assurdo, con la disuguaglianza triangolare.»`,
      passi: [
        r`«Suppongo che $a_n$ tenda sia a $\ell_1$ sia a $\ell_2$, con $\ell_1\ne\ell_2$, e scrivo le due definizioni di limite.»`,
        r`«Prendo $\nu_\eps$ uguale al massimo dei due indici: da lì in poi valgono entrambe.» Il «massimo dei due» va detto sempre.`,
        r`«Aggiungo e tolgo $a_n$ e uso la disuguaglianza triangolare: $|\ell_1-\ell_2|\lt2\eps$.»`,
        r`«Siccome vale per ogni $\eps$, scelgo $\eps$ pari a metà della distanza fra i due limiti e trovo $|\ell_1-\ell_2|\lt|\ell_1-\ell_2|$: assurdo.» Spiega perché proprio la metà.`
      ],
      chiudi: r`Puoi aggiungere l'immagine: con quell'$\eps$ le due strisce attorno ai limiti sono disgiunte, e la successione non può stare definitivamente in entrambe.`
    },

    'T06': {
      apri: r`«Se $a_n$ converge a $L$ finito, allora esiste $M$ tale che $|a_n|\le M$ per ogni $n$.»`,
      passi: [
        r`«Applico la definizione di limite con $\eps=1$.» Di' che puoi farlo perché la definizione vale per ogni $\eps$.`,
        r`«Da quell'indice in poi, con la triangolare, $|a_n|\lt1+|L|$.»`,
        r`«I termini prima sono in numero finito, quindi i loro moduli hanno un massimo.» Questa è l'idea: la definizione controlla solo la coda.`,
        r`«Prendo $M$ come il massimo fra quei moduli e $1+|L|$.»`
      ],
      chiudi: r`Domanda quasi certa: «Vale il viceversa?» No: $(-1)^n$ è limitata ma non converge.`
    },

    'T07': {
      apri: r`«Se $a_n$ tende a $L>0$, allora $a_n$ è definitivamente positiva; anzi, definitivamente maggiore di $\frac L2$.»`,
      passi: [
        r`«Scelgo $\eps=\frac L2$, che è positivo perché $L$ lo è.» Giustifica la scelta.`,
        r`«Per la definizione di limite, definitivamente $L-\frac L2\lt a_n\lt L+\frac L2$.»`,
        r`«In particolare $a_n>\frac L2>0$. Se $L=+\infty$ uso la definizione con $M=1$.»`,
        r`«Allo stesso modo, se $L\lt0$ la successione è definitivamente negativa.»`,
        r`«Corollario: se $a_n\ge0$ definitivamente e $a_n\to a$, allora $a\ge0$. Per assurdo: se fosse $a\lt0$, la successione sarebbe definitivamente negativa.»`
      ],
      chiudi: r`Sottolinea che la disuguaglianza stretta non passa al limite: $\frac1n>0$ ma il limite è $0$.`
    },

    'T08': {
      apri: r`«Se $a_n\le b_n\le c_n$ definitivamente e $a_n$, $c_n$ tendono allo stesso $L$ finito, allora anche $b_n$ tende a $L$.» Precisa che non si suppone che $b_n$ abbia limite.`,
      passi: [
        r`«Fisso $\eps>0$: devo trovare un indice oltre il quale $|b_n-L|\lt\eps$.»`,
        r`«Scrivo le tre ipotesi, ognuna con il suo indice.»`,
        r`«Prendo il massimo dei tre indici: da lì valgono tutte insieme e ottengo la catena $L-\eps\lt a_n\le b_n\le c_n\lt L+\eps$.»`,
        r`«Quindi $b_n$ sta fra $L-\eps$ e $L+\eps$; per l'arbitrarietà di $\eps$ tende a $L$.»`
      ],
      chiudi: r`Esempio da citare: $\frac{\sin n}n\to0$, perché sta fra $-\frac1n$ e $\frac1n$.`
    },

    'T-infl': {
      apri: r`«Se $a_n$ è limitata e $b_n$ è infinitesima, il prodotto è infinitesimo.»`,
      passi: [
        r`«La limitatezza mi dà $|a_n|\le M$; e $b_n\to0$ equivale a $|b_n|\to0$.»`,
        r`«Allora $0\le|a_nb_n|\le M|b_n|$, che tende a zero: carabinieri.»`,
        r`«Da $|a_nb_n|\to0$ torno a $a_nb_n\to0$.»`
      ],
      chiudi: r`Controesempio pronto: senza limitatezza non vale, $n\cdot\frac1n=1$.`
    },

    'T-alg': {
      apri: r`«Se $a_n\to L$ e $b_n\to M$, entrambi finiti, la somma tende a $L+M$ e il prodotto a $LM$. Dimostro la somma.» A lezione è stata fatta la somma: parti da quella.`,
      passi: [
        r`«Stimo la distanza della somma dal limite con la triangolare.»`,
        r`«Rendo ciascun pezzo minore di $\frac\eps2$, oltre il massimo dei due indici.» Se usi $\eps$ per entrambe e arrivi a $2\eps$, va bene lo stesso: dillo.`,
        r`Per il prodotto: «Aggiungo e tolgo $a_nM$.»`,
        r`«Uso che $a_n$, convergendo, è limitata.» Cita il teorema per nome.`
      ],
      chiudi: r`Possibile domanda: «E con i limiti infiniti?» Valgono le regole dell'aritmetica estesa, tranne le forme indeterminate: elencale.`
    },

    'T-conf': {
      apri: r`«Se $a_n\ge b_n$ definitivamente e i limiti $a$ e $b$ esistono finiti, allora $a\ge b$. È un corollario della permanenza del segno.»`,
      passi: [
        r`«Considero la differenza $c_n=a_n-b_n$, che è definitivamente maggiore o uguale a zero.»`,
        r`«Per l'algebra dei limiti tende ad $a-b$.»`,
        r`«Per il corollario della permanenza del segno il limite è $\ge0$, cioè $a\ge b$.»`
      ],
      chiudi: r`Anche qui: la disuguaglianza stretta non si conserva ($\frac1n>0$, ma i limiti sono uguali).`
    },

    'T09': {
      apri: r`«Ogni successione monotòna ha limite. Faccio il caso crescente: il limite è l'estremo superiore, finito o $+\infty$.»`,
      passi: [
        r`«Se è limitata superiormente, per la completezza di $\R$ esiste finito $L=\sup$.» Nomina la completezza: è il motivo per cui il teorema funziona in $\R$ e non in $\Q$.`,
        r`«Fisso $\eps$: per la caratterizzazione del sup, $L-\eps$ non è un maggiorante, quindi c'è un $a_N>L-\eps$.»`,
        r`«Siccome la successione cresce, tutti i termini dopo $N$ sono ancora maggiori di $L-\eps$.» Qui entra la monotonia: dillo.`,
        r`«E sono tutti minori o uguali a $L$, perché $L$ è un maggiorante. Quindi $|a_n-L|\lt\eps$ definitivamente.»`,
        r`«Se non è limitata, ogni $M$ è superato da qualche termine e, per monotonia, da tutti i successivi: tende a $+\infty$.»`
      ],
      chiudi: r`Applicazione da citare: il numero di Nepero, limite di una successione crescente e limitata.`
    },

    'T-not': {
      apri: r`«Elenco i limiti notevoli e dimostro i principali, come a lezione.» All'orale conviene partire dall'elenco e poi scegliere tu da quale cominciare.`,
      passi: [
        r`«Per $a>1$ uso Bernoulli con $h=a-1$: $a^n\ge1+n(a-1)$, che diverge.»`,
        r`«Per $\sqrt[n]a$ pongo $b_n=\sqrt[n]a-1\ge0$, applico Bernoulli e chiudo con i carabinieri.»`,
        r`«Per $\frac{\sin x}x$ uso la disuguaglianza $\cos x\lt\frac{\sin x}x\lt1$, che viene dal confronto delle aree.» Fai il disegno, se puoi.`,
        r`«Per il logaritmo scrivo il quoziente come logaritmo di $(1+a_n)^{1/a_n}$, che tende a $e$.»`,
        r`Ricorda la forma con gli o-piccoli: è quella che userai negli esercizi.`,
        r`«Per passare dalla variabile reale alle successioni uso il teorema sul limite della funzione composta.»`,
        r`Errore da evitare a voce: $\frac{1-\cos x}{x^2}$ tende a $\frac12$, non a $1$.`
      ],
      chiudi: r`Se ti chiedono «quale preferisci dimostrare?», scegli Bernoulli per $a^n$: è il più breve e mostra un collegamento.`
    },

    'T-inf': {
      apri: r`«Per $n\to+\infty$ vale la gerarchia: logaritmi, potenze, esponenziali, fattoriale, $n^n$, ciascuno trascurabile rispetto al successivo.»`,
      passi: [
        r`«Potenza su esponenziale: il rapporto fra termini consecutivi tende a $\frac1a\lt1$, quindi per il criterio del rapporto per successioni tende a zero.»`,
        r`«Esponenziale su fattoriale: il rapporto vale $\frac a{n+1}$, che tende a zero.»`,
        r`«Fattoriale su $n^n$: il rapporto tende a $\frac1e$.» Qui ritorna il numero di Nepero: fallo notare.`,
        r`«Logaritmo su potenza: parto da $2^x>x$, ricavo $\log_a x\lt x\log_a2$ e concludo con i carabinieri.»`
      ],
      chiudi: r`Spiega perché serve: nei limiti $\frac\infty\infty$ comanda il termine di ordine più alto.`
    },

    'T10': {
      apri: r`«Se la serie $\sum a_m$ converge, allora il termine generale tende a zero.» Chiarisci subito che è solo una condizione <em>necessaria</em>.`,
      passi: [
        r`«Chiamo $S_m$ la somma parziale; per ipotesi tende a un numero reale $S$.»`,
        r`«Per definizione $S_m=S_{m-1}+a_m$, quindi $a_m=S_m-S_{m-1}$.» È tutta qui l'idea: dillo con calma.`,
        r`«Anche $S_{m-1}$ tende a $S$, quindi per l'algebra dei limiti $a_m\to S-S=0$.»`,
        r`«Non è sufficiente: la serie armonica ha termine generale che tende a zero ma diverge.»`
      ],
      chiudi: r`Aggiungi l'uso pratico: letta per contrapposizione, se $a_m\not\to0$ la serie non converge (esempio della lezione: $\arctan\sqrt{m^3+2}\to\frac\pi2$).`
    },

    'T-pos': {
      apri: r`«Una serie a termini non negativi è regolare: converge oppure diverge a $+\infty$.»`,
      passi: [
        r`«$S_{m+1}=S_m+a_{m+1}\ge S_m$ perché $a_{m+1}\ge0$: le somme parziali crescono.»`,
        r`«Per il teorema sulla regolarità delle successioni monotòne il limite esiste: finito o $+\infty$.» Nomina il teorema.`
      ],
      chiudi: r`Fai notare perché è importante: tutti i criteri di confronto si appoggiano su questo fatto.`
    },

    'T-serie-geo': {
      apri: r`«La serie geometrica di ragione $q$ converge se $|q|\lt1$, con somma $\frac1{1-q}$; diverge se $q\ge1$; è indeterminata se $q\le-1$.» Dai subito i tre casi.`,
      passi: [
        r`«Per $q\ne1$ conosco la somma parziale: $S_m=\frac{1-q^{m+1}}{1-q}$, dimostrata per induzione.»`,
        r`«Se $|q|\lt1$, $q^{m+1}\to0$ e la somma è $\frac1{1-q}$.»`,
        r`«Se $q>1$, $q^{m+1}\to+\infty$ e, dividendo per $1-q$ negativo, $S_m\to+\infty$.»`,
        r`«Per $q=1$ le somme valgono $m+1$; per $q\le-1$ la potenza oscilla e il limite non esiste.»`
      ],
      chiudi: r`Utile da aggiungere: se la serie parte da $k=k_0$, la somma è «primo termine fratto $1-q$».`
    },

    'T11': {
      apri: r`«Siano $0\le a_m\le b_m$. Se converge la serie maggiore converge anche la minore; se diverge la minore diverge anche la maggiore.» Dillo nell'ordine: prima l'ipotesi sul segno.`,
      passi: [
        r`«Chiamo $S_m$ e $t_m$ le somme parziali: sommando le disuguaglianze ottengo $S_m\le t_m$.»`,
        r`«Le due serie sono a termini non negativi, quindi regolari: esistono i limiti $s$ e $t$, finiti o $+\infty$.» È il punto in cui usi $a_m\ge0$: sottolinealo.`,
        r`«Se $t$ è finito, per il confronto fra successioni $s\le t$, quindi anche $s$ è finito.»`,
        r`«Se $s=+\infty$, sempre per il confronto $t\ge s$, quindi $t=+\infty$.»`,
        r`«Se la disuguaglianza vale solo definitivamente non cambia nulla: un numero finito di termini non cambia il carattere.»`
      ],
      chiudi: r`Esempio da citare: $\sum\frac{\arctan\sqrt{k+2}}{k^4}$ converge, perché maggiorata da una serie armonica generalizzata con esponente $4$.`
    },

    'T12': {
      apri: r`«Siano $a_m\ge0$, $b_m>0$, e il limite di $\frac{a_m}{b_m}$ esista uguale a $\ell$. Se $\sum b_m$ converge e $\ell$ è finito, converge anche $\sum a_m$; se $\sum b_m$ diverge e $\ell>0$, anche $\sum a_m$ diverge.» Fai attenzione agli intervalli di $\ell$: sono la domanda trabocchetto.`,
      passi: [
        r`«Scrivo la definizione di limite: definitivamente $\ell-\eps\lt\frac{a_m}{b_m}\lt\ell+\eps$.»`,
        r`«Moltiplico per $b_m$, che è positivo, quindi il verso resta.» Di' sempre perché puoi moltiplicare.`,
        r`«Per il primo punto mi basta la disuguaglianza di destra, $a_m\lt(\ell+\eps)b_m$, e il criterio del confronto.»`,
        r`«Per il secondo scelgo $\eps=\frac\ell3$, così il coefficiente a sinistra resta positivo: $\frac{2\ell}3b_m\lt a_m$.» Spiega perché $\eps$ non può essere qualsiasi.`,
        r`«Se $\ell=+\infty$ uso la definizione con $M$: $a_m>M\,b_m$.»`,
        r`«In pratica uso $b_m=\frac1{m^\alpha}$ e guardo $m^\alpha a_m$. Se $a_m\sim b_m$, le due serie hanno lo stesso carattere.»`
      ],
      chiudi: r`Possibile domanda: «Se $\ell=0$ e $\sum b_m$ diverge?» Non si conclude niente: va detto.`
    },

    'T13': {
      apri: r`«Sia $a_n>0$ e il rapporto $\frac{a_{n+1}}{a_n}$ tenda a $\ell$. Se $\ell\lt1$ la serie converge, se $\ell>1$ diverge, se $\ell=1$ il criterio non decide.»`,
      passi: [
        r`«Scelgo un numero $x$ fra $\ell$ e $1$ e prendo $\eps=x-\ell$: definitivamente il rapporto è minore di $x$.» L'idea di prendere un $x$ in mezzo è il cuore: annunciala.`,
        r`«Quindi $a_{m+1}\lt x\,a_m$; per comodità suppongo che valga da $m=1$.»`,
        r`«Iterando, $a_m\lt a_1x^{m-1}$.»`,
        r`«Il secondo membro è il termine di una serie geometrica di ragione $x\lt1$, che converge: concludo con il confronto.»`,
        r`«Se $\ell>1$ scelgo $\eps=\ell-1$: il rapporto è definitivamente maggiore di $1$, la successione cresce, non va a zero e la serie diverge.»`,
        r`«Con $\ell=1$ non decide: $\sum\frac1n$ diverge e $\sum\frac1{n^2}$ converge, e in entrambi il rapporto tende a $1$.»`
      ],
      chiudi: r`Di' quando lo usi: con fattoriali ed esponenziali. Esempio: $\sum\frac1{m!}$, rapporto $\frac1{m+1}\to0$.`
    },

    'T14': {
      apri: r`«Definisco la convergenza assoluta: converge la serie dei moduli. Dimostro che implica la convergenza semplice.» Prima la definizione, poi il teorema.`,
      passi: [
        r`«Parto da $-|a_n|\le a_n\le|a_n|$ e sommo $|a_n|$: $0\le a_n+|a_n|\le2|a_n|$.»`,
        r`«Quindi $\sum(a_n+|a_n|)$ è a termini non negativi.»`,
        r`«È maggiorata da $\sum2|a_n|$, che converge per ipotesi: per il confronto converge.»`,
        r`«Scrivo $a_n=(a_n+|a_n|)-|a_n|$: differenza di due serie convergenti, quindi converge.»`,
        r`«Il viceversa è falso: $\sum\frac{(-1)^n}n$ converge per Leibniz, ma la serie dei moduli è l'armonica.»`
      ],
      chiudi: r`Fai capire a cosa serve: per studiare una serie a segno variabile si guarda prima la serie dei moduli.`
    },

    'T-asi': {
      apri: r`«Definisco l'asintoto: $y=mx+q$ è asintoto per $x\to+\infty$ se $f(x)-mx-q\to0$. Dimostro che c'è se e solo se $\frac{f(x)}x$ e $f(x)-mx$ hanno limiti finiti.» Di' subito la parola «finiti».`,
      passi: [
        r`«Per il verso diretto parto dalla definizione: $f(x)-mx-q$ tende a zero.»`,
        r`«Divido per $x$: $\frac{f(x)}x-m-\frac qx$ tende a zero, e siccome $\frac qx\to0$, $\frac{f(x)}x\to m$.» Spiega perché il quoziente per $x$ resta infinitesimo.`,
        r`«$q$ lo leggo dalla definizione: $f(x)-mx\to q$.»`,
        r`«Il viceversa: se i due limiti sono finiti, il secondo è proprio la definizione di asintoto.»`
      ],
      chiudi: r`Chiudi con il controesempio del prof: $2x+\sin x$ ha $m=2$, ma $f(x)-2x=\sin x$ non ha limite.`
    },

    'T-cont': {
      apri: r`«Mostro che esponenziali, polinomi, seno e coseno sono continui, cioè che il limite in $x_0$ è il valore in $x_0$.» Elenca le famiglie prima di cominciare.`,
      passi: [
        r`«Per $a^x$ in zero, con $a>1$ e $\eps\lt1$, risolvo $1-\eps\lt a^x\lt1+\eps$ passando ai logaritmi.» Di' perché $\eps\lt1$: serve $1-\eps>0$.`,
        r`«L'intervallo trovato non è simmetrico, quindi prendo come $\delta$ il più piccolo dei due estremi in modulo. Se $a\lt1$ uso la base $\frac1a$.»`,
        r`«In un punto qualsiasi raccolgo $a^{x_0}$: resta $a^{x-x_0}-1$, che tende a zero per il passo precedente.»`,
        r`«Per i polinomi basta sapere che $x\to x_0$ e usare l'algebra dei limiti.»`,
        r`«Per il seno uso la prostaferesi e le stime $|\cos|\le1$, $|\sin t|\le|t|$: la differenza è al più $|x-x_0|$.»`,
        r`«Concludo con i carabinieri; il coseno è uguale, la tangente è un quoziente.»`
      ],
      chiudi: r`Aggiungi che le inverse ($\log$, $\arcsin$, $\operatorname{arctg}$) sono continue per il teorema sulla funzione inversa.`
    },

    'T15': {
      apri: r`«Sia $f$ continua su $[a,b]$ con $f(a)\lt0$ e $f(b)>0$. Dimostro che si annulla in un punto interno, con il metodo di bisezione.» Nomina il metodo subito: orienta chi ascolta.`,
      passi: [
        r`«Prendo il punto medio $c$. Se $f(c)=0$ ho finito; altrimenti tengo la metà in cui $f$ cambia segno, così agli estremi resta negativa a sinistra e positiva a destra.»`,
        r`«Ripetendo costruisco gli estremi $a_n$ e $b_n$: $f(a_n)\lt0$, $f(b_n)>0$, e la lunghezza è $\frac{b-a}{2^n}$.» Scrivi la lunghezza: ti serve due passi dopo.`,
        r`«$a_n$ cresce, $b_n$ decresce, e stanno fra $a$ e $b$: per il teorema sulle monotone hanno limite, e lo stesso $\xi$, perché la differenza va a zero.»`,
        r`«Per la continuità di $f$ in $\xi$, $f(a_n)$ e $f(b_n)$ tendono a $f(\xi)$.» È il punto in cui usi l'ipotesi principale: dillo.`,
        r`«Passando al limite, $f(\xi)\le0$ e $f(\xi)\ge0$: quindi $f(\xi)=0$.» Sottolinea il passaggio da $\lt$ a $\le$.`
      ],
      chiudi: r`Spesso chiedono il ruolo delle ipotesi: cita il dominio $[-1,0]\cup[1,2]$ (non è un intervallo) e $\frac12+\operatorname{sgn}x$ (non è continua).`
    },

    'T16': {
      apri: r`«Una funzione continua su un intervallo assume tutti i valori fra il suo estremo inferiore e il suo estremo superiore. Lo deduco dal teorema degli zeri.»`,
      passi: [
        r`«Preso $y_0$ fra $\inf$ e $\sup$, $y_0$ non è un minorante e non è un maggiorante: trovo $a$ con $f(a)\lt y_0$ e $b$ con $f(b)>y_0$.» Cita la caratterizzazione di $\inf$ e $\sup$.`,
        r`«Considero $g=f-y_0$: è continua, negativa in $a$ e positiva in $b$.»`,
        r`«Siccome $I$ è un intervallo, contiene il segmento fra $a$ e $b$, e il teorema degli zeri dà $x_0$ con $g(x_0)=0$, cioè $f(x_0)=y_0$.» Di' esplicitamente dove serve «intervallo».`
      ],
      chiudi: r`Concludi con l'osservazione: l'immagine di un intervallo tramite una funzione continua è un intervallo.`
    },

    'T17': {
      apri: r`«Sia $f$ continua sull'intervallo chiuso e limitato $[a,b]$. Dimostro che ha massimo e minimo in tre passi: è limitata superiormente, il $\sup$ è assunto, il minimo segue.» Annuncia i tre passi.`,
      passi: [
        r`«Per assurdo $f$ è illimitata superiormente: allora lo è in una delle due metà, e iterando costruisco intervalli incapsulati su cui è illimitata.»`,
        r`«Gli estremi sono monotoni e limitati, convergono allo stesso $x_0$, e $x_0$ sta in $[a,b]$ perché l'intervallo è chiuso.» È qui che usi «chiuso»: dillo.`,
        r`«Per la continuità in $x_0$ con $\eps=1$, vicino a $x_0$ si ha $f(x)\lt f(x_0)+1$.»`,
        r`«Da un certo $m$ in poi $[a_m,b_m]$ sta in quell'intorno, dove $f$ è limitata: contraddizione.»`,
        r`«Per assurdo il $\sup$ $M$ non è assunto: allora $f\lt M$ e $\frac1{M-f}$ è continua.» Spiega perché il denominatore non si annulla.`,
        r`«Per il passo 1 è limitata da $K$: ne segue $f\le M-\frac1K$, un maggiorante più piccolo del $\sup$. Assurdo.»`,
        r`«Per il minimo applico il passo 2 a $-f$.»`
      ],
      chiudi: r`Tieni pronti i tre controesempi: $x$ su $(-1,1)$, $x$ su $\R$, $\frac1x$ con $f(0)=1$ su $[0,1]$.`
    },

    'T18': {
      apri: r`«Sia $x_0$ interno al dominio e $f$ derivabile in $x_0$. Dimostro che $f$ è continua in $x_0$, cioè che $f(x)-f(x_0)\to0$.» Di' subito che cosa vuoi far tendere a zero.`,
      passi: [
        r`«Per $x\ne x_0$ moltiplico e divido per $x-x_0$: compare il rapporto incrementale.»`,
        r`«Il rapporto incrementale tende a $f'(x_0)$, che è finito; $x-x_0$ tende a zero.» La parola chiave è «finito».`,
        r`«Il prodotto tende a $f'(x_0)\cdot0=0$, quindi $f(x)\to f(x_0)$: $f$ è continua.»`,
        r`«Il viceversa è falso: $|x|$ è continua in zero, ma il rapporto incrementale vale $1$ a destra e $-1$ a sinistra.»`
      ],
      chiudi: r`La domanda dopo è quasi sempre «e il viceversa?»: rispondi con $|x|$ prima che te lo chiedano.`
    },

    'T19': {
      apri: r`«Definisco: $f$ è differenziabile in $x_0$ se $f(x)=f(x_0)+\lambda(x-x_0)+o(x-x_0)$ per qualche $\lambda$ reale. Dimostro che è equivalente alla derivabilità, con $\lambda=f'(x_0)$.»`,
      passi: [
        r`«Se $f$ è derivabile, il rapporto incrementale meno $f'(x_0)$ tende a zero.»`,
        r`«Faccio il denominatore comune: il numeratore $f(x)-f(x_0)-f'(x_0)(x-x_0)$ diviso per $x-x_0$ tende a zero, cioè è un o-piccolo di $x-x_0$.» Cita la definizione di o-piccolo.`,
        r`«Quindi $f$ è differenziabile con $\lambda=f'(x_0)$.»`,
        r`«Viceversa divido la relazione per $x-x_0$: il rapporto incrementale è $\lambda$ più $\frac{o(x-x_0)}{x-x_0}$.»`,
        r`«L'ultimo termine tende a zero, quindi il rapporto incrementale tende a $\lambda$, finito: $f$ è derivabile e $f'(x_0)=\lambda$.»`
      ],
      chiudi: r`Dai il significato: $f(x_0)+f'(x_0)(x-x_0)$ è la retta tangente, e l'errore commesso è un o-piccolo.`
    },

    'T-der': {
      apri: r`«Calcolo le derivate delle funzioni elementari: alcune con il rapporto incrementale, le altre con i teoremi sulla funzione inversa e composta.»`,
      passi: [
        r`«Per costante, $x$ e $x^2$ basta scrivere il rapporto incrementale e semplificare $h$.»`,
        r`«Per il seno uso la formula di addizione e i limiti notevoli $\frac{\sin h}h\to1$ e $\frac{\cos h-1}h\to0$.»`,
        r`«Per il logaritmo raccolgo $\frac1x$ e uso il limite notevole $\frac{\log_a(1+t)}t\to\log_ae$.»`,
        r`«L'esponenziale è l'inversa del logaritmo: $Da^x$ è il reciproco di $D\log_ay$ calcolato in $y=a^x$.»`,
        r`«Per $x^\alpha$ scrivo $e^{\alpha\log x}$ e derivo la composta.»`,
        r`«Per l'arcoseno uso l'inversa; il coseno è positivo in $\left(-\frac\pi2,\frac\pi2\right)$, quindi prendo la radice positiva.» Di' perché il segno è $+$.`
      ],
      chiudi: r`Ricorda che $\frac{a^x}{\log_ae}=a^x\log a$: se ti chiedono $D2^x$, rispondi $2^x\log2$.`
    },

    'T-algder': {
      apri: r`«Siano $f$ e $g$ derivabili in $x$. Dimostro le regole per somma, prodotto e quoziente.»`,
      passi: [
        r`«Per la somma il rapporto incrementale si spezza in due, e uso l'algebra dei limiti.»`,
        r`«Per il prodotto aggiungo e tolgo $f(x)g(x+h)$, così compaiono i due rapporti incrementali.»`,
        r`«$g(x+h)$ tende a $g(x)$ perché $g$ è derivabile, quindi continua.» È il passaggio che si dimentica: dillo.`,
        r`«Per il quoziente derivo prima $\frac1g$ e poi uso la regola del prodotto.»`
      ],
      chiudi: r`Chiudi con un esempio: la derivata della tangente, $\frac1{\cos^2x}$.`
    },

    'T20': {
      apri: r`«Sia $x_0$ un punto di massimo relativo interno ad $(a,b)$ e $f$ derivabile in $x_0$. Dimostro che $f'(x_0)=0$.» Nomina le due ipotesi, interno e derivabile: sono quelle che ti chiederanno.`,
      passi: [
        r`«Siccome $x_0$ è interno, c'è un intorno contenuto in $(a,b)$ in cui $f(x)\le f(x_0)$.»`,
        r`«Il numeratore del rapporto incrementale è sempre $\le0$: il rapporto è $\le0$ per $h>0$ e $\ge0$ per $h\lt0$.» Fai il segno ad alta voce, un lato alla volta.`,
        r`«Passando al limite, la derivata destra è $\le0$ e la sinistra $\ge0$.»`,
        r`«Siccome $f$ è derivabile, le due coincidono con $f'(x_0)$, che quindi è zero.»`
      ],
      chiudi: r`Aggiungi subito che il viceversa è falso, con $x^3$, e che senza derivabilità non vale, con $|x|$.`
    },

    'T21': {
      apri: r`«Sia $f$ continua in $[a,b]$, derivabile in $(a,b)$, con $f(a)=f(b)$. Dimostro che la derivata si annulla in un punto interno, usando Weierstrass e Fermat.»`,
      passi: [
        r`«Per Weierstrass $f$ ha massimo e minimo assoluti su $[a,b]$.»`,
        r`«Se stanno tutti e due agli estremi, per l'ipotesi $f(a)=f(b)$ massimo e minimo coincidono: $f$ è costante e la derivata è sempre nulla.»`,
        r`«Altrimenti uno dei due è interno: lì $f$ è derivabile e per Fermat la derivata è zero.» Di' perché si può usare Fermat: punto interno, estremo, derivabile.`
      ],
      chiudi: r`Se chiedono il ruolo delle ipotesi: $|x|$ su $[-1,1]$ non è derivabile in $0$ e la derivata non si annulla mai.`
    },

    'T22': {
      apri: r`«Sia $f$ continua in $[a,b]$ e derivabile in $(a,b)$. Dimostro che esiste $\xi$ con $f(b)-f(a)=f'(\xi)(b-a)$, riconducendomi a Rolle.» Disegna subito secante e tangente parallela.`,
      passi: [
        r`«Considero $g$, la differenza fra $f$ e la retta secante per $(a,f(a))$ e $(b,f(b))$.»`,
        r`«$g$ è continua, derivabile, e vale zero in $a$ e in $b$: posso applicare Rolle.»`,
        r`«Esiste $\xi$ con $g'(\xi)=0$, cioè $f'(\xi)$ uguale alla pendenza della secante.»`
      ],
      chiudi: r`Chiudi con il significato: in un punto interno la tangente è parallela alla secante. E nomina le conseguenze: funzioni costanti, test di monotonia.`
    },

    'T23': {
      apri: r`«Sia $I$ un intervallo e $f$ derivabile in $I$. Dimostro che derivata nulla vuol dire funzione costante, e che $f$ è crescente se e solo se $f'\ge0$.» Sottolinea la parola «intervallo».`,
      passi: [
        r`«Prendo $x_1\lt x_2$ in $I$; siccome $I$ è un intervallo, tutto $[x_1,x_2]$ sta in $I$.»`,
        r`«Per Lagrange $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)=0$: $f$ prende lo stesso valore in due punti qualsiasi.»`,
        r`«Se $f$ è crescente il rapporto incrementale è $\ge0$, e passando al limite anche $f'\ge0$.»`,
        r`«Viceversa Lagrange dà $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)\ge0$: $f$ è crescente.»`
      ],
      chiudi: r`Tieni pronti i controesempi senza intervallo: $\operatorname{arctg}x+\operatorname{arctg}\frac1x$ su $\R\setminus\{0\}$, e $\frac1x$, che ha derivata negativa ma non è decrescente.`
    },

    'T-staz': {
      apri: r`«Sia $x_0$ un punto critico di $f$, derivabile in un intervallo. Mostro come il segno di $f'$ a destra e a sinistra decide se è un massimo, un minimo o nessuno dei due.»`,
      passi: [
        r`«Applico il test di monotonia sui due intervallini a sinistra e a destra di $x_0$.»`,
        r`«Se $f'$ passa da negativo a positivo, $f$ scende e poi sale: $f(x)\ge f(x_0)$ vicino a $x_0$, minimo relativo.»`,
        r`«Con i segni opposti è un massimo; con lo stesso segno $f$ è monotòna e $x_0$ non è un estremo, è un flesso.»`
      ],
      chiudi: r`Fai l'esempio della prof: $2x^3-6x$, massimo relativo in $-1$ e minimo relativo in $1$.`
    },

    'T-limder': {
      apri: r`«Sia $f$ continua in $[a,b]$ e derivabile fuori da $x_0$, e supponiamo che $f'(x)\to L$ finito per $x\to x_0$. Dimostro che $f$ è derivabile in $x_0$ con $f'(x_0)=L$.» Di' subito che la continuità in $x_0$ è un'ipotesi.`,
      passi: [
        r`«Da destra applico Lagrange su $[x_0,x_0+h]$: il rapporto incrementale è $f'(\xi)$ con $\xi$ fra $x_0$ e $x_0+h$.»`,
        r`«Per $h\to0^+$ il punto $\xi$ va in $x_0$, e $f'(\xi)$ tende a $L$.»`,
        r`«Da sinistra è uguale su $[x_0+h,x_0]$.»`,
        r`«I limiti destro e sinistro del rapporto incrementale valgono $L$: $f$ è derivabile e $f'(x_0)=L$.»`
      ],
      chiudi: r`Precisa che se il limite di $f'$ non esiste non si conclude niente: $x^2\sin\frac1x$ è derivabile in zero.`
    },

    'T24': {
      apri: r`«Sia $f$ derivabile $m$ volte in $x_0$. Dimostro che $f(x)-P_m(x)$ è un $o\big((x-x_0)^m\big)$; lo faccio per $m=3$, come a lezione.» Scrivi subito la tesi come limite uguale a zero.`,
      passi: [
        r`«La tesi è che il rapporto fra $f-P_3$ e $(x-x_0)^3$ tenda a zero: è una forma zero su zero.»`,
        r`«Applico de l'Hôpital: il denominatore diventa $3(x-x_0)^2$, e il numeratore è la stessa differenza per $f'$.»`,
        r`«Lo applico ancora: resta $f''(x)-f''(x_0)-f'''(x_0)(x-x_0)$ diviso $6(x-x_0)$.»`,
        r`«Qui mi fermo, perché di $f'''$ vicino a $x_0$ non so niente. Spezzo la frazione e trovo il rapporto incrementale di $f''$, che tende a $f'''(x_0)$: il limite è zero.»`,
        r`«Siccome l'ultimo limite esiste, valgono a ritroso tutte le uguaglianze di de l'Hôpital. Per $m$ qualsiasi lo si applica $m-1$ volte.»`
      ],
      chiudi: r`Se ti chiedono la differenza con il resto di Lagrange: Peano dice come va l'errore per $x\to x_0$, Lagrange ne dà una formula in un punto fissato, ma chiede $f$ derivabile $m+1$ volte nell'intervallo.`
    },

    'T25': {
      apri: r`«Sia $F$ una primitiva di $f$ nell'intervallo $(a,b)$. Dimostro che le primitive di $f$ sono esattamente le funzioni $F+c$.» Sottolinea la parola «intervallo».`,
      passi: [
        r`«Ogni $F+c$ è una primitiva, perché la derivata della costante è zero.»`,
        r`«Se $G$ è un'altra primitiva, $G-F$ ha derivata $f-f=0$ in tutto l'intervallo.»`,
        r`«Per il corollario di Lagrange una funzione con derivata nulla in un intervallo è costante: $G=F+c$.»`
      ],
      chiudi: r`Tieni pronto il controesempio senza intervallo: $\frac1x$ su $\R\setminus\{0\}$, con costanti diverse a destra e a sinistra dello zero.`
    },

    'T-sost': {
      apri: r`«La formula di sostituzione è la regola della funzione composta letta al contrario.» Scrivi la formula con $u=g(x)$.`,
      passi: [
        r`«Devo verificare che $F(g(x))$, con $F$ primitiva di $f$, sia una primitiva di $f(g(x))\,g'(x)$.»`,
        r`«La derivo con la regola della composta: viene $F'(g(x))\,g'(x)$, cioè $f(g(x))\,g'(x)$.»`,
        r`«Negli esercizi si scrive $du=g'(x)\,dx$ e alla fine si torna alla variabile $x$.»`
      ],
      chiudi: r`Fai l'esempio della prof: $\frac{e^x}{1+e^{2x}}$ con $u=e^x$ dà $\operatorname{arctg}(e^x)+c$.`
    },

    'T-parti': {
      apri: r`«La formula di integrazione per parti viene dalla regola di derivazione del prodotto.»`,
      passi: [
        r`«La derivata di $fg$ è $f'g+fg'$.»`,
        r`«Quindi $fg$ è una primitiva di $f'g+fg'$, e per la linearità $fg$ è la somma degli integrali di $f'g$ e di $fg'$.»`,
        r`«Porto dall'altra parte l'integrale di $f'g$ e ottengo la formula.»`
      ],
      chiudi: r`Fai un esempio: $\int\log x\,dx$, scritto come $\int\log x\cdot1\,dx$, dà $x(\log x-1)+c$.`
    },

    'T26': {
      apri: r`«Sia $f$ integrabile in $[a,b]$ con inf $m$ e sup $M$. Dimostro che l'integrale sta fra $m(b-a)$ e $M(b-a)$, e che se $f$ è continua è uguale a $f(\xi)(b-a)$ per qualche $\xi$.» Fai il disegno dei due rettangoli.`,
      passi: [
        r`«Parto da $m\le f(x)\le M$ per ogni $x$, che è la definizione di inf e sup.»`,
        r`«Integro e uso la monotonia dell'integrale: gli integrali delle costanti sono le aree dei rettangoli.»`,
        r`«Divido per $b-a$: il valor medio $\eta$ sta fra $m$ e $M$.»`,
        r`«Se $f$ è continua, per Weierstrass e il teorema dei valori intermedi assume ogni valore fra $m$ e $M$, quindi esiste $\xi$ con $f(\xi)=\eta$.»`
      ],
      chiudi: r`Di' dove serve la continuità: per una funzione a gradino il valor medio può non essere un valore della funzione.`
    },
    'T27': {
      apri: r`«Sia $f$ continua in $[a,b]$ e $F(x)=\int_a^xf(t)\,dt$. Dimostro che $F'=f$, e che per ogni primitiva $G$ vale $\int_a^bf=G(b)-G(a)$.» Di' subito che le parti sono due.`,
      passi: [
        r`«Scrivo il rapporto incrementale di $F$ in un punto interno $x$.»`,
        r`«Per $h>0$, con l'additività, resta $\frac1h\int_x^{x+h}f$.»`,
        r`«Per la media integrale, che posso usare perché $f$ è continua, quell'integrale vale $h\,f(\xi_h)$ con $\xi_h$ fra $x$ e $x+h$.»`,
        r`«Per $h\lt0$ spezzo l'altro integrale e arrivo allo stesso $f(\xi_h)$.»`,
        r`«Per $h\to0$, $\xi_h\to x$ e per la continuità $f(\xi_h)\to f(x)$: quindi $F'(x)=f(x)$.» Nomina la continuità due volte: per la media e per il limite.`,
        r`«$G-F$ ha derivata nulla in un intervallo, quindi per il corollario di Lagrange è costante.»`,
        r`«In $x=a$ la costante è $G(a)$, perché $F(a)=0$; con $x=b$ ottengo la formula.»`
      ],
      chiudi: r`Spesso arriva «a che cosa serve?»: dà l'esistenza delle primitive delle funzioni continue e calcola gli integrali definiti con una primitiva.`
    },
    'T-partidef': {
      apri: r`«Per parti nell'integrale definito: la regola del prodotto più la formula fondamentale.»`,
      passi: [
        r`«$(fg)'=f'g+fg'$, quindi $fg$ è una primitiva di $f'g+fg'$, che è continua.»`,
        r`«Per la formula fondamentale l'integrale fra $a$ e $b$ di $f'g+fg'$ è $f(b)g(b)-f(a)g(a)$.»`,
        r`«Per la linearità porto l'integrale di $f'g$ dall'altra parte.»`
      ],
      chiudi: r`Fai un esempio: $\int_0^1x\,e^x\,dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1e^x\,dx=1$.`
    },
    'T-sostdef': {
      apri: r`«Con $x=g(u)$, $g$ invertibile con derivata continua, l'integrale fra $a$ e $b$ diventa l'integrale fra $g^{-1}(a)$ e $g^{-1}(b)$ di $f(g(u))\,g'(u)$.»`,
      passi: [
        r`«Se $G$ è una primitiva di $f$, per la derivata della composta $G\circ g$ è una primitiva di $f(g(u))\,g'(u)$.»`,
        r`«Per la formula fondamentale il secondo membro vale $G(g(g^{-1}(b)))-G(g(g^{-1}(a)))=G(b)-G(a)$.»`,
        r`«Che è proprio $\int_a^bf$.»`
      ],
      chiudi: r`Di' che il conto non usa il verso di $g$, e che con $g$ decrescente si può scambiare gli estremi e scrivere $|g'|$.`
    },
    'T28': {
      apri: r`«Sia $f$ continua e $\ge0$ in $[a,+\infty)$, maggiorata da una $g$ integrabile in senso improprio. Dimostro che anche $f$ lo è, con integrale minore o uguale.»`,
      passi: [
        r`«Per ogni $t>a$, dalla monotonia dell'integrale, $F(t)=\int_a^tf\le\int_a^tg=G(t)$.»`,
        r`«$f\ge0$ e $g\ge f\ge0$, quindi $F$ e $G$ sono crescenti e per la regolarità delle funzioni monotòne hanno limite.»`,
        r`«Il limite di $G$ è finito perché $g$ è integrabile in senso improprio.»`,
        r`«Passo al limite nella disuguaglianza: il limite di $F$ è finito, quindi $f$ è integrabile e l'integrale di $f$ è al più quello di $g$.»`
      ],
      chiudi: r`Di' dove serve $f\ge0$: senza, la funzione integrale può non essere monotòna e non avere limite. Poi cita la versione per la divergenza.`
    }
  };

  const AM = (window.AM = window.AM || {});
  AM.VOCE = VOCE;
})();
