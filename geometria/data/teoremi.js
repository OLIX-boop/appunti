/* ============================================================
   teoremi.js — risultati principali di Geometria e Algebra Lineare
   Notazione del corso (Prof. Gumenyuk):
     K       il campo (R oppure C)
     [A|b]   matrice completa del sistema Ax = b
     l_i     numero di zeri iniziali della riga i
     r       rango = numero di pivot della matrice ridotta
     0-pivot pivot che cade nella colonna dei termini noti
   mark "*"  risultato centrale · "**" da conoscere
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const TEOREMI = [

  /* ================= SEZIONE 1: sistemi e MEG ================= */
  {
    id: 'G-op', sez: 1, mark: '*', q: 'ALG pp. 84-94',
    titolo: 'Le operazioni elementari non cambiano le soluzioni',
    enunciato: r`Sia $[A\,|\,\vb]$ la matrice completa di un sistema lineare. Se $[A'\,|\,\vb']$ si ottiene da $[A\,|\,\vb]$ mediante una delle <strong>operazioni elementari sulle righe</strong>
<ol><li>scambiare due righe;</li>
<li>moltiplicare una riga per uno scalare $\lambda\ne0$;</li>
<li>sommare a una riga un multiplo di un'altra riga,</li></ol>
allora i due sistemi sono <strong>equivalenti</strong>: hanno esattamente lo stesso insieme di soluzioni.`,
    idea: r`Ogni operazione è <em>invertibile</em>, e ciascuna trasforma una soluzione in una soluzione. Invertibilità + conservazione danno l'uguaglianza dei due insiemi.`,
    steps: [
      { cue: r`Che cosa bisogna dimostrare, esattamente?`, body: r`L'uguaglianza di due insiemi: $S=S'$, dove $S$ sono le soluzioni del sistema di partenza e $S'$ quelle del trasformato. Si prova per doppia inclusione, $S\subseteq S'$ e $S'\subseteq S$.` },
      { cue: r`Inclusione $S\subseteq S'$, operazione (2)`, body: r`Sia $\vx\in S$: tutte le equazioni sono uguaglianze valide. Se moltiplico l'$i$-esima per $\lambda$, da $\sum_j a_{ij}x_j=b_i$ segue $\sum_j(\lambda a_{ij})x_j=\lambda b_i$: l'equazione nuova è ancora soddisfatta, le altre non sono toccate. Dunque $\vx\in S'$.` },
      { cue: r`Inclusione $S\subseteq S'$, operazione (3)`, body: r`Se $\vx$ soddisfa la riga $i$ e la riga $k$, allora soddisfa anche la loro combinazione: sommando membro a membro $\sum_j a_{ij}x_j=b_i$ e $\lambda\sum_j a_{kj}x_j=\lambda b_k$ si ottiene proprio la riga nuova. L'operazione (1) è ovvia: cambia solo l'ordine delle equazioni.` },
      { cue: r`Perché vale anche l'inclusione opposta? (è il punto che quasi tutti saltano)`, body: r`Perché <strong>ogni operazione elementare è invertibile, e l'inversa è dello stesso tipo</strong>: lo scambio si annulla riscambiando; la moltiplicazione per $\lambda\ne0$ si annulla moltiplicando per $\lambda^{-1}$ (ed è qui che serve $\lambda\ne0$); l'aggiunta di $\lambda R_k$ si annulla aggiungendo $-\lambda R_k$. Applicando il ragionamento precedente all'operazione inversa si ottiene $S'\subseteq S$. Dunque $S=S'$. $\blacksquare$` }
    ],
    note: r`L'ipotesi $\lambda\ne0$ nell'operazione (2) è indispensabile: moltiplicare una riga per $0$ la cancella e può <em>aggiungere</em> soluzioni. Esempio: da $x=1$ si otterrebbe $0=0$, vera per ogni $x$. È l'unico punto in cui l'operazione perderebbe l'invertibilità.`
  },
  {
    id: 'G-meg', sez: 1, mark: '**', q: 'ALG pp. 84-94',
    titolo: 'Teorema del MEG: riduzione a scala',
    enunciato: r`Esiste un algoritmo — il <strong>metodo di eliminazione di Gauss</strong> — che trasforma una matrice qualsiasi in una matrice <strong>a scala</strong> mediante un numero <em>finito</em> di operazioni elementari sulle righe.`,
    idea: r`A lezione è enunciato <em>senza dimostrazione</em>: quello che conta è saper eseguire l'algoritmo e sapere perché termina.`,
    steps: [
      { cue: r`Definizione: quando una matrice è a scala?`, body: r`Detto $\ell_i$ il <strong>numero di zeri iniziali</strong> della riga $i$ (con $\ell_i=n$ se la riga è tutta nulla), la matrice è <em>a scala</em> se $$\ell_1<\ell_2<\dots<\ell_k \quad\text{finché }\ell_i\lt n,$$ cioè gli zeri iniziali crescono strettamente fino alle eventuali righe nulle, che stanno in fondo.` },
      { cue: r`Che cos'è un pivot?`, body: r`Il <strong>pivot</strong> della riga $i$ (non nulla) è il suo primo elemento non nullo, che occupa il posto $(i,\ \ell_i+1)$. In una matrice a scala i pivot scendono verso destra a ogni riga.` },
      { cue: r`Lo schema dell'algoritmo`, body: r`Si individua la prima colonna non tutta nulla; si porta in cima con uno scambio una riga con elemento non nullo in quella colonna (il pivot); si annullano con l'operazione (3) tutti gli elementi sotto il pivot; si ripete sulla sottomatrice che resta, ignorando la riga e la colonna appena sistemate.` },
      { cue: r`Perché termina?`, body: r`Perché a ogni passo la sottomatrice da trattare perde almeno una riga e una colonna: dopo al più $\min\{m,n\}$ passi non resta nulla da fare. È questo a rendere il numero di operazioni <strong>finito</strong>. $\blacksquare$` }
    ],
    note: r`Il risultato <em>non</em> è unico: matrici a scala diverse possono derivare dalla stessa $A$ secondo le scelte fatte. È però unico il <strong>numero di pivot</strong>, cioè il rango. Per l'unicità della forma servirebbe la riduzione a scala <em>ridotta</em> (Gauss-Jordan).`
  },
  {
    id: 'G-zero', sez: 1, mark: '*', q: 'ALG pp. 84-94',
    titolo: 'Criterio dello 0-pivot (compatibilità)',
    enunciato: r`Sia $[A\,|\,\vb]\xrightarrow{\ \text{MEG}\ }[U\,|\,\vb']$ con $[U\,|\,\vb']$ a scala. Allora il sistema $A\vx=\vb$ è <strong>incompatibile</strong> (non ammette soluzioni) se e solo se in $[U\,|\,\vb']$ compare un pivot nella <strong>colonna dei termini noti</strong> — uno <em>0-pivot</em>, cioè una riga della forma $$[\,0\ \ 0\ \cdots\ 0\ \,|\ c\,]\qquad\text{con } c\neq0.$$`,
    idea: r`Quella riga è l'equazione $0=c$: falsa comunque si scelgano le incognite.`,
    steps: [
      { cue: r`Se c'è uno 0-pivot, perché non ci sono soluzioni?`, body: r`La riga corrispondente è l'equazione $$0\cdot x_1+0\cdot x_2+\dots+0\cdot x_n=c,\qquad c\ne0,$$ cioè $0=c$: falsa per <em>ogni</em> $\vx\in\K^n$. Il sistema ridotto non ha soluzioni, e per il teorema sulle operazioni elementari nemmeno quello di partenza.` },
      { cue: r`Se non c'è, perché le soluzioni esistono?`, body: r`Allora ogni riga non nulla di $[U\,|\,\vb']$ ha il pivot in una colonna dei <em>coefficienti</em>. Si assegnano valori arbitrari alle incognite libere e si ricavano le incognite pivotali con la <strong>sostituzione all'indietro</strong>, partendo dall'ultima riga non nulla: ogni pivot è $\ne0$, quindi ogni divisione è lecita. Si ottiene così almeno una soluzione. $\blacksquare$` },
      { cue: r`La lettura in termini di rango`, body: r`Uno 0-pivot c'è esattamente quando la matrice completa ha un pivot in più della matrice dei coefficienti: $$\text{incompatibile}\iff \rg[A\,|\,\vb]=\rg A+1.$$ È la forma in cui il criterio diventa il teorema di Rouché-Capelli.` }
    ],
    note: r`Errore tipico: cercare lo 0-pivot <em>prima</em> di aver completato la riduzione a scala. Una riga può apparire "impossibile" a metà strada e sistemarsi dopo, o viceversa. Il criterio si applica solo alla matrice <strong>già a scala</strong>.`
  },
  {
    id: 'G-rango', sez: 1, mark: '*', q: 'ALG pp. 84-94',
    titolo: 'Il rango e la disuguaglianza $r\le\min\{m,n\}$',
    enunciato: r`Sia $A$ di tipo $m\times n$ e sia $U$ una sua riduzione a scala. Il <strong>rango</strong> $r=\rg A$ è il numero di pivot di $U$. Vale $$r\le m\qquad\text{e}\qquad r\le n,\qquad\text{dunque}\qquad r\le\min\{m,n\}.$$`,
    idea: r`Ogni pivot occupa una riga tutta sua e una colonna tutta sua.`,
    steps: [
      { cue: r`Perché $r\le m$?`, body: r`Ogni riga di $U$ contiene <strong>al più un pivot</strong> (il primo elemento non nullo della riga). Quindi il numero di pivot non supera il numero di righe: $r\le m$.` },
      { cue: r`Perché $r\le n$?`, body: r`In una matrice a scala gli indici di colonna dei pivot sono <strong>strettamente crescenti</strong> ($\ell_1<\ell_2<\dots$), dunque due pivot non stanno mai nella stessa colonna. Quindi $$r=\#\{\text{pivot}\}\le\#\{\text{colonne}\}=n.\qquad\blacksquare$$` },
      { cue: r`Perché il rango è ben definito?`, body: r`Perché — e questo si ammette a lezione — <em>tutte</em> le riduzioni a scala di $A$ hanno lo stesso numero di pivot, pur potendo differire come matrici. Senza questo fatto la definizione dipenderebbe dalle scelte fatte durante il MEG.` }
    ],
    note: r`$\rg A$ conta i pivot della matrice dei <em>coefficienti</em>; $\rg[A\,|\,\vb]$ conta quelli della matrice <em>completa</em>. I due numeri differiscono al più di $1$, e differiscono esattamente quando c'è uno 0-pivot.`
  },

  /* ============ SEZIONE 2: algebra delle matrici ============ */
  {
    id: 'G-noncomm', sez: 2, mark: '*', q: 'ALG pp. 75-81',
    titolo: 'Il prodotto di matrici non è commutativo',
    enunciato: r`In generale $AB\ne BA$, anche quando entrambi i prodotti sono definiti e dello stesso tipo. Inoltre esistono <strong>divisori dello zero</strong>: $AB=O$ non implica $A=O$ oppure $B=O$.`,
    idea: r`Bastano due controesempi $2\times2$, da tenere a memoria.`,
    steps: [
      { cue: r`Controesempio alla commutatività`, body: r`$$A=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad B=\begin{bmatrix}0&0\\1&0\end{bmatrix} \Longrightarrow AB=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad BA=\begin{bmatrix}0&0\\0&1\end{bmatrix}.$$ Dunque $AB\ne BA$.` },
      { cue: r`Controesempio sui divisori dello zero`, body: r`Con la stessa $A$: $$A^{2}=\begin{bmatrix}0&1\\0&0\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}=O,$$ pur essendo $A\ne O$. Una matrice non nulla con $A^k=O$ si dice <em>nilpotente</em>.` },
      { cue: r`Che cosa si perde, in pratica?`, body: r`Non si può semplificare: da $AB=AC$ <strong>non</strong> segue $B=C$ (a meno che $A$ non sia invertibile). E $(A+B)^2=A^2+AB+BA+B^2$, che si riduce alla formula del quadrato del binomio solo se $A$ e $B$ commutano. $\blacksquare$` }
    ],
    note: r`Ulteriore asimmetria: se $A$ è $m\times n$ e $B$ è $n\times k$, il prodotto $AB$ esiste ma $BA$ è definito solo se $k=m$. La commutatività può fallire già a livello di <em>tipi</em>, prima ancora che di valori.`
  },
  {
    id: 'G-trasp', sez: 2, mark: '**', q: 'ALG pp. 75-81',
    titolo: 'Trasposta di un prodotto',
    enunciato: r`Siano $A$ di tipo $m\times n$ e $B$ di tipo $n\times k$. Allora $$(AB)^{T}=B^{T}A^{T}.$$ In particolare l'ordine dei fattori <strong>si inverte</strong>.`,
    idea: r`Si confrontano le entrate $(i,j)$ dei due membri; sono la stessa somma.`,
    steps: [
      { cue: r`Controllo dei tipi (da fare sempre per primo)`, body: r`$AB$ è $m\times k$, quindi $(AB)^{T}$ è $k\times m$. Dall'altra parte $B^{T}$ è $k\times n$ e $A^{T}$ è $n\times m$, quindi $B^{T}A^{T}$ è $k\times m$. I tipi coincidono: il confronto ha senso. (Con l'ordine <em>non</em> invertito, $A^TB^T$ in generale non sarebbe neppure definito.)` },
      { cue: r`Il conto sulle entrate`, body: r`$$\bigl[(AB)^{T}\bigr]_{ij}=[AB]_{ji}=\sum_{s=1}^{n}a_{js}b_{si}.$$` },
      { cue: r`L'altro membro`, body: r`$$\bigl[B^{T}A^{T}\bigr]_{ij}=\sum_{s=1}^{n}[B^{T}]_{is}[A^{T}]_{sj}=\sum_{s=1}^{n}b_{si}a_{js}.$$ Le due somme hanno gli stessi addendi (il prodotto di scalari è commutativo), quindi coincidono per ogni $i,j$. $\blacksquare$` }
    ],
    note: r`Regola generale da ricordare: trasposizione e inversione <strong>rovesciano l'ordine</strong> — $(AB)^T=B^TA^T$ e $(AB)^{-1}=B^{-1}A^{-1}$ — mentre la somma no: $(A+B)^T=A^T+B^T$.`
  },
  {
    id: 'G-struttura', sez: 2, mark: '*', q: 'ALG pp. 94-105',
    titolo: 'Struttura delle soluzioni di un sistema lineare',
    enunciato: r`Sia $A\vx=\vb$ compatibile e sia $\vx_0$ una sua soluzione <em>particolare</em>. Allora l'insieme di <strong>tutte</strong> le soluzioni è
$$S=\{\vx_0+\vv\ :\ \vv\in S_0\},$$ dove $S_0$ è l'insieme delle soluzioni del <strong>sistema omogeneo associato</strong> $A\vx=\vzero$.<br><br>
Inoltre, se $r=\rg A$, esistono $\vv_1,\dots,\vv_{n-r}\in\K^{n}$ tali che $$S_0=\{t_1\vv_1+\dots+t_{n-r}\vv_{n-r}\ :\ t_1,\dots,t_{n-r}\in\K\}.$$`,
    idea: r`Sottrarre due soluzioni annulla il termine noto: la differenza risolve l'omogeneo.`,
    steps: [
      { cue: r`Inclusione $\supseteq$: perché $\vx_0+\vv$ è soluzione?`, body: r`Se $A\vx_0=\vb$ e $A\vv=\vzero$, allora per la <strong>linearità</strong> del prodotto matrice-vettore $$A(\vx_0+\vv)=A\vx_0+A\vv=\vb+\vzero=\vb.$$` },
      { cue: r`Inclusione $\subseteq$: il passaggio chiave`, body: r`Sia $\vx$ una soluzione qualsiasi. Poniamo $\vv:=\vx-\vx_0$. Allora $$A\vv=A\vx-A\vx_0=\vb-\vb=\vzero,$$ dunque $\vv\in S_0$ e $\vx=\vx_0+\vv$ ha la forma richiesta. $\blacksquare$` },
      { cue: r`Da dove vengono gli $n-r$ parametri?`, body: r`Dal MEG: dopo la riduzione a scala, le colonne con pivot corrispondono alle $r$ <strong>incognite di base</strong>, le altre alle <strong>incognite libere</strong>, che sono $n-r$. Assegnando a turno il valore $1$ a una libera e $0$ alle altre, e risolvendo all'indietro, si ottengono i vettori $\vv_1,\dots,\vv_{n-r}$.` },
      { cue: r`Osservazione che vale punti all'esame`, body: r`I vettori $\vv_1,\dots,\vv_{n-r}$ dipendono <strong>solo da $A$</strong>, non da $\vb$; è $\vx_0$ a dipendere da entrambi. Perciò, cambiando il termine noto, la «direzione» dell'insieme delle soluzioni non cambia: si sposta soltanto.` }
    ],
    note: r`Lettura geometrica: $S$ è $S_0$ <em>traslato</em> di $\vx_0$. Se $r=n$ non ci sono parametri liberi e la soluzione è unica; se $r\lt n$ ce ne sono $n-r$ e le soluzioni sono infinite (su $\K$ infinito). Il sistema omogeneo non è mai incompatibile: $\vx=\vzero$ è sempre soluzione.`
  },
  {
    id: 'G-rc', sez: 2, mark: '*', q: 'ALG pp. 94-105',
    titolo: 'Teorema di Rouché-Capelli',
    enunciato: r`Il sistema $A\vx=\vb$, con $A$ di tipo $m\times n$, è <strong>compatibile</strong> se e solo se
$$\rg A=\rg[A\,|\,\vb].$$
In tal caso, posto $r$ il valore comune:
<ul><li>se $r=n$ la soluzione è <strong>unica</strong>;</li>
<li>se $r\lt n$ le soluzioni sono <strong>infinite</strong>, descritte da $n-r$ parametri liberi.</li></ul>`,
    idea: r`È il criterio dello 0-pivot riscritto con i ranghi.`,
    steps: [
      { cue: r`Il legame fra i due ranghi`, body: r`Riduciamo a scala la matrice completa: $[A\,|\,\vb]\to[U\,|\,\vb']$. Le stesse operazioni riducono $A$ a $U$. Ogni pivot di $U$ è un pivot di $[U\,|\,\vb']$, e l'unico pivot in più possibile è quello nella colonna dei termini noti. Quindi $$\rg[A\,|\,\vb]=\rg A\quad\text{oppure}\quad \rg[A\,|\,\vb]=\rg A+1.$$` },
      { cue: r`Traduzione del criterio dello 0-pivot`, body: r`Il secondo caso si verifica <em>esattamente</em> quando compare uno 0-pivot, cioè quando il sistema è incompatibile. Dunque $$\text{compatibile}\iff\rg A=\rg[A\,|\,\vb].$$` },
      { cue: r`Il caso $r=n$`, body: r`Se $r=n$, ogni colonna dei coefficienti contiene un pivot: non restano incognite libere. La sostituzione all'indietro determina univocamente $x_n$, poi $x_{n-1}$, e così via. La soluzione è unica.` },
      { cue: r`Il caso $r\lt n$`, body: r`Restano $n-r\ge1$ incognite libere, a cui si può assegnare qualunque valore in $\K$: per ogni scelta si ottiene una soluzione diversa. Le soluzioni sono infinite e formano, per il teorema sulla struttura, un traslato di uno spazio con $n-r$ parametri. $\blacksquare$` }
    ],
    note: r`Il teorema <strong>non richiede $m=n$</strong>: vale per matrici rettangolari qualsiasi. Attenzione a non confondere «infinite soluzioni» con «tutte le $\vx$»: sono infinite ma vincolate. E il numero di parametri è $n-r$, dove $n$ è il numero di <em>incognite</em>, non di equazioni.`
  },
  {
    id: 'G-omog', sez: 2, mark: '*', q: 'ALG pp. 94-105',
    titolo: 'Sistemi omogenei: soluzioni non banali',
    enunciato: r`Il sistema omogeneo $A\vx=\vzero$ è sempre compatibile ($\vx=\vzero$ è soluzione, detta <em>banale</em>). Ammette soluzioni <strong>non banali</strong> se e solo se $r\lt n$, cioè $\rg A\lt n$.<br><br>
In particolare, se $m\lt n$ (meno equazioni che incognite) esistono sempre soluzioni non banali.`,
    idea: r`Tutto discende da Rouché-Capelli, perché l'omogeneo non può mai essere incompatibile.`,
    steps: [
      { cue: r`Perché è sempre compatibile?`, body: r`Perché $A\vzero=\vzero$: la soluzione banale c'è sempre. Equivalentemente, la colonna dei termini noti è nulla, quindi non può mai ospitare un pivot: nessuno 0-pivot è possibile e $\rg A=\rg[A\,|\,\vzero]$.` },
      { cue: r`Quando ci sono anche soluzioni non banali?`, body: r`Per Rouché-Capelli la soluzione è unica se e solo se $r=n$; ma l'unica soluzione, in tal caso, è quella banale. Dunque esistono soluzioni non banali $\iff r\lt n$.` },
      { cue: r`Il corollario con $m\lt n$`, body: r`Sappiamo che $r\le\min\{m,n\}\le m$. Se $m\lt n$ allora $r\le m\lt n$, quindi $r\lt n$ ed esistono soluzioni non banali. $\blacksquare$` }
    ],
    note: r`Questo corollario è usatissimo: «un sistema omogeneo con più incognite che equazioni ha sempre soluzioni non banali». Più avanti diventerà: $n$ vettori in uno spazio di dimensione $\lt n$ sono sempre linearmente dipendenti.`
  },
  {
    id: 'G-inv1', sez: 2, mark: '*', q: 'ALG cap. 3',
    titolo: 'Unicità della matrice inversa',
    enunciato: r`Sia $A$ quadrata di ordine $n$. Se esiste $B$ con $AB=BA=I_n$, allora tale $B$ è <strong>unica</strong>; si scrive $B=A^{-1}$ e $A$ si dice <em>invertibile</em>.`,
    idea: r`Il trucco classico: si prendono due inverse e si incastrano in un prodotto triplo.`,
    steps: [
      { cue: r`Impostazione`, body: r`Supponiamo che $B$ e $C$ siano entrambe inverse di $A$: $$AB=BA=I_n\qquad\text{e}\qquad AC=CA=I_n.$$` },
      { cue: r`Il passaggio (da ricordare a memoria)`, body: r`$$B=BI_n=B(AC)=(BA)C=I_nC=C.$$ Si è usata l'<strong>associatività</strong> del prodotto e la proprietà $I_n$ elemento neutro. Dunque $B=C$. $\blacksquare$` },
      { cue: r`Dove serve ciascuna ipotesi?`, body: r`Per scrivere $B=B I_n$ serve $AC=I_n$ (inversa <em>destra</em> di $A$); per scrivere $I_nC=C$ serve $BA=I_n$ (inversa <em>sinistra</em>). Servono cioè entrambe le uguaglianze, una per ciascuna delle due candidate.` }
    ],
    note: r`Per matrici <strong>quadrate</strong> si dimostra che una sola delle due condizioni basta: se $AB=I_n$ allora automaticamente $BA=I_n$. Per matrici rettangolari questo è falso, e possono esistere inverse solo da un lato.`
  },
  {
    id: 'G-inv2', sez: 2, mark: '*', q: 'ALG cap. 3',
    titolo: 'Condizioni di invertibilità e inversa di un prodotto',
    enunciato: r`Sia $A$ quadrata di ordine $n$. Sono <strong>equivalenti</strong>:
<ol><li>$A$ è invertibile;</li>
<li>$\rg A=n$ (rango massimo);</li>
<li>il sistema omogeneo $A\vx=\vzero$ ha solo la soluzione banale;</li>
<li>per ogni $\vb\in\K^{n}$ il sistema $A\vx=\vb$ ha una e una sola soluzione;</li>
<li>$\det A\ne0$.</li></ol>
Inoltre, se $A$ e $B$ sono invertibili dello stesso ordine, $AB$ è invertibile e $$(AB)^{-1}=B^{-1}A^{-1}.$$`,
    idea: r`Le equivalenze si leggono tutte attraverso Rouché-Capelli; la formula del prodotto si verifica per calcolo diretto.`,
    steps: [
      { cue: r`(1) $\Rightarrow$ (4)`, body: r`Se esiste $A^{-1}$, moltiplicando $A\vx=\vb$ a sinistra per $A^{-1}$ si ottiene $\vx=A^{-1}\vb$: la soluzione esiste ed è forzata, quindi unica.` },
      { cue: r`(4) $\Rightarrow$ (2) e (2) $\Leftrightarrow$ (3)`, body: r`Se per ogni $\vb$ la soluzione è unica, per Rouché-Capelli deve essere $r=n$. Viceversa, con $r=n$ non ci sono incognite libere e l'omogeneo ha solo la soluzione banale: questo dà (2) $\Leftrightarrow$ (3).` },
      { cue: r`(2) $\Rightarrow$ (1): come si costruisce l'inversa?`, body: r`Se $\rg A=n$, il MEG riduce $A$ a una matrice a scala con $n$ pivot, e proseguendo (Gauss-Jordan) fino a $I_n$. Applicando <em>le stesse</em> operazioni alla matrice affiancata si ottiene $$[A\,|\,I_n]\ \xrightarrow{\ \text{MEG}\ }\ [I_n\,|\,A^{-1}],$$ che è anche l'algoritmo pratico per calcolare l'inversa.` },
      { cue: r`La formula $(AB)^{-1}=B^{-1}A^{-1}$`, body: r`Basta verificare la definizione: $$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AI_nA^{-1}=AA^{-1}=I_n,$$ e simmetricamente $(B^{-1}A^{-1})(AB)=I_n$. Per l'unicità dell'inversa, $B^{-1}A^{-1}$ <em>è</em> l'inversa di $AB$. $\blacksquare$` }
    ],
    note: r`L'ordine si inverte: $(AB)^{-1}=B^{-1}A^{-1}$, <strong>non</strong> $A^{-1}B^{-1}$. Si capisce dall'analogia con vestirsi e svestirsi: per disfare «prima calze, poi scarpe» si tolgono prima le scarpe. E attenzione: la somma di matrici invertibili può non essere invertibile ($A$ e $-A$).`
  },
  {
    id: 'G-cramer', sez: 2, mark: '*', q: 'Lez. 2, Teor. 2',
    titolo: 'Teorema di Cramer',
    enunciato: r`Un sistema lineare $A\vx=\vb$ di $n$ equazioni in $n$ incognite ammette <strong>una unica soluzione</strong> se e solo se $r(A)=n$.`,
    idea: r`È un corollario di Rouché-Capelli: in un sistema quadrato, rango massimo vuol dire compatibile e senza incognite libere.`,
    steps: [
      { cue: r`Se $r(A)=n$, quanto vale il rango della completa?`, body: r`$[A|\vb]$ ha $n$ righe, quindi $r([A|\vb])\le n$. D'altra parte $r([A|\vb])\ge r(A)=n$. Dunque $r([A|\vb])=r(A)=n$.` },
      { cue: r`Che cosa dice allora Rouché-Capelli?`, body: r`I due ranghi coincidono: il sistema è compatibile. E $r=n=\#\text{incognite}$: non ci sono incognite libere, quindi la soluzione è unica, per <strong>ogni</strong> $\vb\in\K^{n}$.` },
      { cue: r`Il viceversa?`, body: r`Se c'è una unica soluzione, per Rouché-Capelli il sistema è compatibile con $n-r(A)=0$ parametri liberi, cioè $r(A)=n$. $\blacksquare$` },
      { cue: r`E se $r(A)\ne n$?`, body: r`Per alcuni $\vb$ il sistema non ha soluzioni, per altri ne ha infinite: mai esattamente una.` }
    ],
    note: r`Non è la <strong>regola di Cramer</strong> della Lezione 9, che dà la formula $x_j=\det A_j/\det A$. Il teorema dice <em>quando</em> la soluzione è unica, la regola dice <em>quanto vale</em>.`
  },

  /* ====== SEZIONE 3: vettori e spazi vettoriali ====== */
  {
    id: 'G-prod', sez: 3, mark: '*', q: 'Lez. 3',
    titolo: 'Invertibilità del prodotto di matrici',
    enunciato: r`Siano $A,B$ matrici <strong>quadrate</strong> dello stesso ordine $n$. Allora
$$AB\ \text{è invertibile}\iff A\ \text{e}\ B\ \text{sono entrambe invertibili},$$
e in tal caso $(AB)^{-1}=B^{-1}A^{-1}$.`,
    idea: r`Un verso si verifica per calcolo diretto; l'altro si legge dalla moltiplicatività del determinante.`,
    steps: [
      { cue: r`Verso $\Leftarrow$`, body: r`Se esistono $A^{-1}$ e $B^{-1}$, si verifica che $B^{-1}A^{-1}$ è l'inversa di $AB$: $$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AI_nA^{-1}=I_n,$$ e simmetricamente $(B^{-1}A^{-1})(AB)=I_n$. Per l'unicità dell'inversa, $(AB)^{-1}=B^{-1}A^{-1}$.` },
      { cue: r`Verso $\Rightarrow$: quale strumento conviene?`, body: r`Il <strong>determinante</strong>, perché è moltiplicativo: $\det(AB)=\det A\cdot\det B$. Se $AB$ è invertibile allora $\det(AB)\ne0$, dunque $\det A\cdot\det B\ne0$.` },
      { cue: r`Conclusione`, body: r`Un prodotto di scalari è non nullo solo se entrambi i fattori lo sono: $\det A\ne0$ e $\det B\ne0$, cioè $A$ e $B$ sono invertibili. $\blacksquare$` },
      { cue: r`Variante senza determinante`, body: r`Posto $C=(AB)^{-1}$: da $A(BC)=I_n$ segue che $A$ ha inversa destra, da $(CA)B=I_n$ che $B$ ha inversa sinistra. Per matrici quadrate ciascuna delle due condizioni implica l'invertibilità.` }
    ],
    note: r`L'ipotesi «quadrate» è essenziale. Con $A$ di tipo $1\times2$ e $B$ di tipo $2\times1$, il prodotto $AB$ è $1\times1$ e può essere invertibile, mentre per $A$ e $B$ la parola «inversa» non ha nemmeno senso.`
  },
  {
    id: 'G-somma', sez: 3, mark: '*', q: 'ALG §1.3',
    titolo: 'La somma di vettori liberi è ben posta',
    enunciato: r`Siano $\vec u,\vec v$ vettori liberi. Fissato un punto $A$, si pongano $B:=\tau_{\vec u}(A)$ e $C:=\tau_{\vec v}(B)$. Allora il vettore libero rappresentato da $\overrightarrow{AC}$ <strong>non dipende dalla scelta di $A$</strong>, ed è quindi determinato univocamente da $\vec u$ e $\vec v$. Lo si chiama $\vec u+\vec v$.`,
    idea: r`Cambiando il punto di partenza, tutta la figura trasla: i segmenti orientati ottenuti sono equipollenti, dunque rappresentano lo stesso vettore libero.`,
    steps: [
      { cue: r`Perché serve dimostrarlo?`, body: r`Perché la definizione contiene una <strong>scelta arbitraria</strong> — il punto $A$. Se il risultato ne dipendesse, non definirebbe un'operazione fra vettori ma una funzione anche del punto: sarebbe <em>mal posta</em>.` },
      { cue: r`L'impostazione`, body: r`Siano $A$ e $A'$ due punti qualsiasi, e siano $B=\tau_{\vec u}(A)$, $C=\tau_{\vec v}(B)$, $B'=\tau_{\vec u}(A')$, $C'=\tau_{\vec v}(B')$. Bisogna mostrare che $\overrightarrow{AC}$ e $\overrightarrow{A'C'}$ sono equipollenti.` },
      { cue: r`Il passaggio chiave`, body: r`La traslazione che porta $A$ in $A'$ porta anche $B$ in $B'$ (entrambi ottenuti applicando $\tau_{\vec u}$) e quindi $C$ in $C'$ (applicando $\tau_{\vec v}$). Le traslazioni <strong>conservano direzione, verso e lunghezza</strong>.` },
      { cue: r`Conclusione`, body: r`Dunque $\overrightarrow{A'C'}$ si ottiene da $\overrightarrow{AC}$ per traslazione: i due segmenti orientati sono equipollenti e rappresentano lo stesso vettore libero. $\blacksquare$` },
      { cue: r`Il corollario che si legge nel disegno`, body: r`Partendo da $A$ con $\vec v$ e poi $\vec u$ si arriva allo stesso punto $C$: i due cammini chiudono un <strong>parallelogramma</strong>. È la dimostrazione geometrica di $\vec u+\vec v=\vec v+\vec u$.` }
    ],
    note: r`È lo stesso tipo di verifica che serve ogni volta che si definisce un'operazione su <em>classi di equivalenza</em>: bisogna controllare che il risultato non cambi cambiando rappresentante.`
  },
  {
    id: 'G-assiomi', sez: 3, mark: '**', q: 'ALG §4.1',
    titolo: 'Conseguenze elementari degli assiomi',
    enunciato: r`In ogni spazio vettoriale $V$ su $\K$:
<br>(a) il vettore nullo è <strong>unico</strong>; &nbsp;(b) l'opposto di ogni vettore è <strong>unico</strong>;
<br>(c) $0\cdot\vv=\vzero$; &nbsp;(d) $(-1)\vv=-\vv$; &nbsp;(e) $\lambda\vzero=\vzero$.`,
    idea: r`Nessuna di queste è un assioma: si ricavano tutte dagli otto, e le dimostrazioni sono di due righe.`,
    steps: [
      { cue: r`(a) Unicità dello zero`, body: r`Siano $\vzero$ e $\vzero'$ entrambi neutri. Allora $$\vzero=\vzero+\vzero'=\vzero',$$ dove la prima uguaglianza usa la neutralità di $\vzero'$ e la seconda quella di $\vzero$ (con la commutatività).` },
      { cue: r`(b) Unicità dell'opposto`, body: r`Se $\vw$ e $\vw'$ sono entrambi opposti di $\vv$: $$\vw=\vw+\vzero=\vw+(\vv+\vw')=(\vw+\vv)+\vw'=\vzero+\vw'=\vw'.$$ Si usano solo (ii), (iii) e (iv).` },
      { cue: r`(c) $0\cdot\vv=\vzero$ — l'idea è «aggiungi e togli»`, body: r`Per l'assioma (vi): $$0\vv=(0+0)\vv=0\vv+0\vv.$$ Sommando a entrambi i membri l'opposto di $0\vv$ si ottiene $\vzero=0\vv$. $\blacksquare$` },
      { cue: r`(d) $(-1)\vv=-\vv$`, body: r`Si verifica che $(-1)\vv$ fa da opposto: $$\vv+(-1)\vv\overset{\text{(viii)}}{=}1\vv+(-1)\vv\overset{\text{(vi)}}{=}\bigl(1+(-1)\bigr)\vv=0\vv\overset{\text{(c)}}{=}\vzero.$$ Per l'unicità dell'opposto, $(-1)\vv=-\vv$. $\blacksquare$` },
      { cue: r`(e) $\lambda\vzero=\vzero$`, body: r`Per (v): $\lambda\vzero=\lambda(\vzero+\vzero)=\lambda\vzero+\lambda\vzero$; sommando l'opposto di $\lambda\vzero$ si conclude. $\blacksquare$` }
    ],
    note: r`Nota quali assiomi servono dove: (c) usa la distributiva sugli <em>scalari</em> (vi), mentre (e) usa quella sui <em>vettori</em> (v). Sono simmetriche ma distinte, e all'esame conviene citare il numero dell'assioma usato.`
  },
  {
    id: 'G-span', sez: 3, mark: '*', q: 'Lez. 3, Prop. 1',
    titolo: 'Lo span è un sottospazio',
    enunciato: r`Siano $\vv_1,\dots,\vv_n$ vettori di uno spazio vettoriale $V$ su $\K$. Allora
$$\operatorname{span}\{\vv_1,\dots,\vv_n\}=\Big\{\sum_{j=1}^{n}\alpha_j\vv_j\ :\ \alpha_j\in\K\Big\}$$
è un <strong>sottospazio</strong> di $V$: non è vuoto ed è chiuso rispetto alla somma e al prodotto per scalare.`,
    idea: r`Sommando due combinazioni dei $\vv_j$, o moltiplicandone una per uno scalare, si ottiene ancora una combinazione dei $\vv_j$: basta raccogliere i coefficienti.`,
    steps: [
      { cue: r`Che cosa bisogna verificare?`, body: r`La definizione di sottospazio: $W:=\operatorname{span}\{\vv_1,\dots,\vv_n\}\ne\emptyset$, $\vu+\vw\in W$ e $\lambda\vu\in W$ per ogni $\vu,\vw\in W$ e $\lambda\in\K$.` },
      { cue: r`Perché non è vuoto?`, body: r`Contiene $\vv_1=1\vv_1+0\vv_2+\dots+0\vv_n$, e anche $\vzero=0\vv_1+\dots+0\vv_n$.` },
      { cue: r`Somma: che cosa si ottiene da $\vu=\sum\alpha_j\vv_j$ e $\vw=\sum\beta_j\vv_j$?`, body: r`Riordinando con (i) e (ii) e raccogliendo con la distributiva (vi): $$\vu+\vw=\sum_{j=1}^{n}(\alpha_j+\beta_j)\vv_j\in W.$$` },
      { cue: r`Multipli`, body: r`Con (v) e (vii): $$\lambda\vu=\sum_{j=1}^{n}(\lambda\alpha_j)\vv_j\in W.$$ Le due chiusure valgono, quindi $W$ è un sottospazio. $\blacksquare$` }
    ],
    note: r`Conseguenza usata subito: le soluzioni di $A\vx=\vzero$ sono $\{\vzero\}$ oppure uno span, quindi un sottospazio di $\K^n$. Quelle di $A\vx=\vb$ con $\vb\ne\vzero$ <strong>non</strong> lo sono, perché non contengono $\vzero$.`
  },

  /* ============ SEZIONE 4: numeri complessi ============ */
  {
    id: 'G-tfa', sez: 4, mark: '**', q: 'ALG App. I',
    titolo: 'Teorema fondamentale dell\'algebra',
    enunciato: r`Ogni polinomio $P(z)=a_nz^{n}+\dots+a_1z+a_0$ di grado $n\ge1$ a coefficienti in $\C$ ammette almeno una radice in $\C$. Iterando, $$P(z)=a_n(z-z_1)(z-z_2)\cdots(z-z_n),$$ con le radici contate secondo molteplicità.`,
    idea: r`Si enuncia e si usa; la dimostrazione esula dal corso.`,
    steps: [
      { cue: r`Che cosa significa «algebricamente chiuso»`, body: r`Che ogni equazione polinomiale non costante ha soluzione dentro $\C$: passando da $\R$ a $\C$ non si risolve solo $x^{2}=-1$, ma <em>ogni</em> equazione polinomiale.` },
      { cue: r`Il corollario sui coefficienti reali`, body: r`Se i coefficienti sono <strong>reali</strong>, le radici non reali compaiono a coppie coniugate: se $P(z_0)=0$ allora $P(\bar z_0)=0$. Di conseguenza un polinomio reale di grado dispari ha sempre almeno una radice reale.` },
      { cue: r`Perché conta in algebra lineare`, body: r`Perché il polinomio caratteristico di una matrice ha sempre $n$ radici in $\C$: su $\C$ ogni matrice quadrata ha autovalori, mentre su $\R$ può non averne (una rotazione del piano, per esempio). È il motivo per cui $\C$ compare in un corso di geometria.` }
    ],
    note: r`Collegamento diretto con Analisi 1: la stessa Appendice tratta forma trigonometrica, de Moivre e radici $n$-esime. Se li hai già studiati lì, qui non c'è nulla di nuovo — cambia solo l'uso che se ne fa.`
  },

  /* ======= SEZIONE 5: applicazioni lineari, basi, dimensione, rango ======= */
  {
    id: 'G-comp', sez: 5, mark: '**', q: 'Lez. 4, Teor. 1',
    titolo: 'La composta di applicazioni lineari è lineare',
    enunciato: r`Se $L:U\to V$ e $M:V\to W$ sono lineari, allora $M\circ L:U\to W$ è lineare. In particolare, per $A\in\M_{\K}(m,n)$ e $B\in\M_{\K}(p,m)$, $$L_B\circ L_A=L_{BA}.$$`,
    idea: r`Si applica la linearità due volte: prima quella di $L$, poi quella di $M$.`,
    steps: [
      { cue: r`Omogeneità`, body: r`$$(M\circ L)(\lambda\vu)=M\big(L(\lambda\vu)\big)=M\big(\lambda L(\vu)\big)=\lambda M\big(L(\vu)\big)=\lambda(M\circ L)(\vu).$$` },
      { cue: r`Additività`, body: r`$$(M\circ L)(\vu+\vv)=M\big(L(\vu)+L(\vv)\big)=M(L(\vu))+M(L(\vv)).$$ $\blacksquare$` },
      { cue: r`Perché $L_B\circ L_A=L_{BA}$?`, body: r`Per l'associatività del prodotto: $B(A\vx)=(BA)\vx$ per ogni $\vx\in\K^n$. Comporre mappe lineari è moltiplicare le loro matrici, nell'ordine «da destra a sinistra».` }
    ],
    note: r`La matrice della composta è $BA$, non $AB$: si applica prima $A$. Con il prodotto non commutativo l'ordine sbagliato dà un'altra mappa, o un prodotto che non ha nemmeno senso per i tipi.`
  },
  {
    id: 'G-kerim', sez: 5, mark: '*', q: 'Lez. 4, Prop. 1-2',
    titolo: 'Nucleo e immagine sono sottospazi',
    enunciato: r`Sia $L:V\to W$ lineare. Allora $\ker L=\{\vv\in V: L(\vv)=\vzero\}$ è un sottospazio di $V$ e $\Imag L=L(V)$ è un sottospazio di $W$.`,
    idea: r`$L(\vzero)=\vzero$ dà la non vuotezza; la linearità porta somme e multipli dentro e fuori da $L$.`,
    steps: [
      { cue: r`Primo passo comune: perché $L(\vzero)=\vzero$?`, body: r`$L(\vzero)=L(0\cdot\vzero)=0\cdot L(\vzero)=\vzero$. Quindi $\vzero\in\ker L$ e $\vzero\in\Imag L$: nessuno dei due è vuoto.` },
      { cue: r`Chiusura del nucleo`, body: r`Se $L(\vu)=L(\vv)=\vzero$: $L(\vu+\vv)=\vzero+\vzero=\vzero$ e $L(\lambda\vu)=\lambda\vzero=\vzero$.` },
      { cue: r`Chiusura dell'immagine: come si scrive un elemento di $\Imag L$?`, body: r`Come $\vw=L(\vv)$. Allora $L(\vv_1)+L(\vv_2)=L(\vv_1+\vv_2)\in\Imag L$ e $\lambda L(\vv_1)=L(\lambda\vv_1)\in\Imag L$. $\blacksquare$` }
    ],
    note: r`Per $L_A$: $\ker A$ è l'insieme delle soluzioni di $A\vx=\vzero$, e $\Imag L_A$ è lo span delle colonne di $A$. Nell'immagine la linearità si usa «al contrario»: si riconosce una somma di immagini come immagine di una somma.`
  },
  {
    id: 'G-controimm', sez: 5, mark: '*', q: 'Lez. 4, Teor. 2',
    titolo: 'Struttura delle controimmagini',
    enunciato: r`Sia $L:V\to W$ lineare e $\vw_0\in W$. Allora o $\vw_0\notin\Imag L$ (e $L^{-1}(\vw_0)=\emptyset$), oppure, fissato un qualunque $\vv_0$ con $L(\vv_0)=\vw_0$, $$L^{-1}(\vw_0)=\{\vv_0+\vu\ :\ \vu\in\ker L\}.$$`,
    idea: r`Due controimmagini dello stesso vettore differiscono per un elemento del nucleo. È la struttura delle soluzioni di $A\vx=\vb$ in versione astratta.`,
    steps: [
      { cue: r`Che cosa c'è da dimostrare?`, body: r`Solo il secondo caso, che è un'uguaglianza fra insiemi: doppia inclusione.` },
      { cue: r`$\supseteq$: $\vv_0+\vu$ va in $\vw_0$?`, body: r`$L(\vv_0+\vu)=L(\vv_0)+L(\vu)=\vw_0+\vzero=\vw_0$.` },
      { cue: r`$\subseteq$: dato $\vv$ con $L(\vv)=\vw_0$, quale $\vu$ scegliere?`, body: r`$\vu:=\vv-\vv_0$. Allora $L(\vu)=L(\vv)-L(\vv_0)=\vw_0-\vw_0=\vzero$, quindi $\vu\in\ker L$ e $\vv=\vv_0+\vu$. $\blacksquare$` }
    ],
    note: r`Esempi del prof: per $L_A$ è la struttura delle soluzioni di $A\vx=\vb$ (Sezione 2); per la derivata il nucleo sono le costanti, e il teorema dice che le primitive di una funzione differiscono per una costante.`
  },
  {
    id: 'G-iniettiva', sez: 5, mark: '*', q: 'Lez. 4, Corollario',
    titolo: 'Iniettiva se e solo se il nucleo è banale',
    enunciato: r`Un'applicazione lineare $L:V\to W$ è iniettiva se e solo se $\ker L=\{\vzero\}$.`,
    idea: r`Per la struttura delle controimmagini, ogni $\vw_0\in\Imag L$ ha esattamente «tante controimmagini quanti elementi del nucleo».`,
    steps: [
      { cue: r`$\Rightarrow$: chi è già nel nucleo?`, body: r`$\vzero$, perché $L(\vzero)=\vzero$. Se $L$ è iniettiva, $\vzero$ ha al più una controimmagine, quindi $\ker L=\{\vzero\}$.` },
      { cue: r`$\Leftarrow$: quale teorema si usa?`, body: r`La struttura delle controimmagini. Per ogni $\vw_0\in\Imag L$: $L^{-1}(\vw_0)=\{\vv_0+\vu:\vu\in\ker L\}=\{\vv_0\}$. Ogni vettore ha al più una controimmagine: $L$ è iniettiva. $\blacksquare$` },
      { cue: r`Variante diretta, senza il teorema`, body: r`Se $L(\vv_1)=L(\vv_2)$, allora $L(\vv_1-\vv_2)=\vzero$, cioè $\vv_1-\vv_2\in\ker L=\{\vzero\}$, quindi $\vv_1=\vv_2$.` }
    ],
    note: r`Il guadagno pratico: per decidere l'iniettività non si confrontano coppie di vettori, si risolve <strong>un</strong> sistema omogeneo. Per $L_A$: iniettiva $\iff$ $A\vx=\vzero$ ha solo la soluzione banale $\iff r(A)=n$.`
  },
  {
    id: 'G-LAinv', sez: 5, mark: '*', q: 'Lez. 4, Prop. 2',
    titolo: r`$L_A$ è biettiva se e solo se $A$ è invertibile`,
    enunciato: r`Sia $A$ una matrice quadrata di ordine $n$ a elementi in $\K$. La mappa $L_A:\K^n\to\K^n$ è biettiva se e solo se $A$ è invertibile, e in tal caso $$L_A^{-1}=L_{A^{-1}}.$$`,
    idea: r`«$L_A$ biettiva» vuol dire «$A\vx=\vy$ ha una e una sola soluzione per ogni $\vy$»: è una delle condizioni di invertibilità della Lezione 2.`,
    steps: [
      { cue: r`Traduci la biettività in un enunciato sui sistemi`, body: r`$L_A$ è biettiva se e solo se per ogni $\vy\in\K^n$ esiste un unico $\vx\in\K^n$ con $L_A(\vx)=\vy$, cioè se il sistema $A\vx=\vy$ ha un'unica soluzione per ogni $\vy$.` },
      { cue: r`Quale teorema si usa?`, body: r`Le condizioni di invertibilità (Teorema 4 della Lezione 2): per $A$ quadrata, $A\vx=\vy$ ha un'unica soluzione per ogni $\vy$ se e solo se $A$ è invertibile, e la soluzione è $\vx=A^{-1}\vy$.` },
      { cue: r`Chi è l'inversa?`, body: r`$L_A^{-1}(\vy)$ è l'unica controimmagine di $\vy$, cioè l'unica soluzione di $A\vx=\vy$: $A^{-1}\vy=L_{A^{-1}}(\vy)$ per ogni $\vy$. $\blacksquare$` }
    ],
    note: r`Serve $A$ quadrata: per $A$ di tipo $m\times n$ con $m\ne n$ la mappa $L_A$ non è mai biettiva (lo si vede con rango + nullità). Prima di questa proposizione, a lezione: se $L$ è lineare e biettiva, anche $L^{-1}$ è lineare (Teorema 3, senza dimostrazione).`
  },
  {
    id: 'G-rappr', sez: 5, mark: '*', q: 'Lez. 4, teorema di rappresentazione',
    titolo: 'Teorema di rappresentazione',
    enunciato: r`Per ogni mappa lineare $L:\K^n\to\K^m$ esiste un'unica matrice $A\in\M_{\K}(m,n)$ tale che $L=L_A$, e $$A=\big[L(\mathbf e_1)\,|\,L(\mathbf e_2)\,|\cdots|\,L(\mathbf e_n)\big].$$ Più in generale (Teorema 5), scelte una base $B=\{\vv_j\}$ di $V$ e una base $C$ di $W$, le coordinate di $L(\vv)$ sono $\mathbf c=A\mathbf b$, dove la colonna $j$ di $A$ contiene le coordinate di $L(\vv_j)$ rispetto a $C$.`,
    idea: r`Una mappa lineare è determinata dalle immagini dei vettori di una base: si mettono in colonna.`,
    steps: [
      { cue: r`Se $L=L_A$, quanto vale $L(\mathbf e_j)$?`, body: r`$A\mathbf e_j$, cioè la $j$-esima colonna di $A$. Quindi le colonne di $A$ sono obbligate: unicità.` },
      { cue: r`Perché quella matrice funziona su ogni $\vx$?`, body: r`$L(\vx)=L\big(\sum_j x_j\mathbf e_j\big)=\sum_j x_jL(\mathbf e_j)$ per linearità, e una combinazione delle colonne di $A$ con coefficienti $x_j$ è proprio $A\vx$. $\blacksquare$` },
      { cue: r`Un esempio della lezione`, body: r`$L(x,y)=(x+y,\ x-y,\ 2x)$: $L(\mathbf e_1)=(1,1,2)$ e $L(\mathbf e_2)=(1,-1,0)$, quindi $A=\begin{bmatrix}1&1\\1&-1\\2&0\end{bmatrix}$. Per la derivata $P_2\to P_1$, con basi $\{1,x,x^2\}$ e $\{1,x\}$, $A=\begin{bmatrix}0&1&0\\0&0&2\end{bmatrix}$.` }
    ],
    note: r`A lezione la dimostrazione formale è saltata e il caso generale è senza dimostrazione: questi passi sono l'idea data dal prof. Con basi non canoniche, nelle colonne vanno le <strong>coordinate</strong> di $L(\vv_j)$ rispetto alla base del codominio.`
  },
  {
    id: 'G-basiKn', sez: 5, mark: '*', q: 'Lez. 4, basi in K^n',
    titolo: r`Basi in $\K^n$ e matrici invertibili`,
    enunciato: r`Siano $\vv_1,\dots,\vv_n\in\K^n$ e $S=[\vv_1|\vv_2|\cdots|\vv_n]$. Allora $\{\vv_1,\dots,\vv_n\}$ è una base di $\K^n$ se e solo se $S$ è invertibile, e in tal caso il vettore delle coordinate di $\vx$ è $\mathbf c=S^{-1}\vx$.`,
    idea: r`$\sum_k x_k\vv_k=S\vx$: la definizione di base diventa «$S\vx=\vv$ ha un'unica soluzione per ogni $\vv$».`,
    steps: [
      { cue: r`Che cosa chiede la definizione di base?`, body: r`Che per ogni $\vv\in\K^n$ esista un unico $\vx$ con $\sum_k x_k\vv_k=\vv$.` },
      { cue: r`Come si riscrive?`, body: r`Come il sistema $S\vx=\vv$, perché $S\vx$ è la combinazione delle colonne di $S$ con coefficienti $x_k$.` },
      { cue: r`Perché si conclude?`, body: r`$S$ è quadrata: per le condizioni di invertibilità, $S\vx=\vv$ ha un'unica soluzione per ogni $\vv$ se e solo se $S$ è invertibile, e la soluzione è $S^{-1}\vv$. $\blacksquare$` }
    ],
    note: r`Prima di tutto si contano i vettori: una base di $\K^n$ ne ha esattamente $n$. Esempi del prof: $\{(1,2),(3,6)\}$ non è una base di $\R^2$ ($\det=0$); $\{(1,0,1),(1,2,3),(1,1,1)\}$ lo è, e $(2,1,4)$ ha coordinate $(2,1,-1)$.`
  },
  {
    id: 'G-passaggio', sez: 5, mark: '*', q: 'Lez. 5, Teor. 1',
    titolo: 'Passaggio tra due basi',
    enunciato: r`Siano $B=\{\vv_1,\dots,\vv_n\}$ e $\tilde B=\{\tilde\vv_1,\dots,\tilde\vv_n\}$ basi di $V$, e siano $\mathbf c$, $\tilde{\mathbf c}$ le coordinate dello stesso $\vv$ rispetto a $B$ e a $\tilde B$. Allora $$\mathbf c=S\tilde{\mathbf c},\qquad\tilde{\mathbf c}=S^{-1}\mathbf c,$$ dove la colonna $j$ di $S$ contiene le coordinate di $\tilde\vv_j$ rispetto a $B$ ($S$ = matrice di passaggio da $B$ a $\tilde B$).`,
    idea: r`Si scrivono i vettori nuovi nella base vecchia e si sostituisce: l'unicità delle coordinate fa il resto.`,
    steps: [
      { cue: r`I due ingredienti`, body: r`$\vv=\sum_j\tilde c_j\tilde\vv_j$ e $\tilde\vv_j=\sum_i s_{ij}\vv_i$.` },
      { cue: r`Si sostituisce e si raccoglie`, body: r`$$\vv=\sum_i\Big(\sum_j s_{ij}\tilde c_j\Big)\vv_i.$$` },
      { cue: r`Dove si usa che $B$ è una base?`, body: r`Nell'unicità delle coordinate rispetto a $B$: deve essere $c_i=\sum_j s_{ij}\tilde c_j$, cioè $\mathbf c=S\tilde{\mathbf c}$. Scambiando i ruoli delle basi si trova una matrice $T$ con $\tilde{\mathbf c}=T\mathbf c$ per ogni $\mathbf c$, quindi $ST=TS=I$: $S$ è invertibile e $T=S^{-1}$. $\blacksquare$` }
    ],
    note: r`$S$ porta le coordinate <strong>nuove</strong> in quelle <strong>vecchie</strong>. Negli appunti il teorema è enunciato senza questo conto. Esempio del prof: da $\{(1,2),(2,1)\}$ a $\{(1,1),(1,-1)\}$ si ha $S=\begin{bmatrix}1/3&-1\\1/3&1\end{bmatrix}$ e $\tilde c_1=\frac32(c_1+c_2)$, $\tilde c_2=\frac12(c_2-c_1)$.`
  },
  {
    id: 'G-trasf', sez: 5, mark: '**', q: 'Lez. 5, Teor. 2',
    titolo: 'Come cambia la matrice rappresentativa',
    enunciato: r`Sia $L:V\to W$ lineare; $B,\tilde B$ basi di $V$ e $C,\tilde C$ basi di $W$. Se $A$ rappresenta $L$ rispetto a $B,C$ e $\tilde A$ rispetto a $\tilde B,\tilde C$, allora $$\tilde A=S_W^{-1}AS_V,$$ con $S_V$ passaggio da $B$ a $\tilde B$ e $S_W$ passaggio da $C$ a $\tilde C$.`,
    idea: r`Si va dalle coordinate nuove alle vecchie nel dominio ($S_V$), si applica $A$, si torna alle nuove nel codominio ($S_W^{-1}$).`,
    steps: [
      { cue: r`Le notazioni`, body: r`Per $\vv\in V$: $\mathbf b,\tilde{\mathbf b}$ coordinate di $\vv$; $\mathbf c,\tilde{\mathbf c}$ coordinate di $L(\vv)$.` },
      { cue: r`Le quattro relazioni note`, body: r`(1) $\mathbf c=A\mathbf b$; (2) $\tilde{\mathbf c}=\tilde A\tilde{\mathbf b}$ (rappresentazione); (3) $\mathbf b=S_V\tilde{\mathbf b}$; (4) $\tilde{\mathbf c}=S_W^{-1}\mathbf c$ (passaggio).` },
      { cue: r`Combinale`, body: r`$\tilde{\mathbf c}=S_W^{-1}\mathbf c=S_W^{-1}A\mathbf b=S_W^{-1}AS_V\tilde{\mathbf b}$; confrontando con (2), $\tilde A\tilde{\mathbf b}=(S_W^{-1}AS_V)\tilde{\mathbf b}$.` },
      { cue: r`Perché si conclude l'uguaglianza delle matrici?`, body: r`Perché vale per ogni $\tilde{\mathbf b}\in\K^n$ ($\vv$ è arbitrario): con $\tilde{\mathbf b}=\mathbf e_j$ coincidono le colonne $j$. $\blacksquare$` }
    ],
    note: r`Esempio del prof: la rotazione $R_\theta$, vista su $\C^2$ nella base $\{(1,i),(1,-i)\}$, diventa $\operatorname{diag}(e^{-i\theta},e^{i\theta})$. Trovare una base che renda diagonale la matrice è il problema degli autovalori.`
  },
  {
    id: 'G-dip', sez: 5, mark: '*', q: 'Lez. 6, Prop. 1',
    titolo: 'Dipendenti se e solo se uno è combinazione degli altri',
    enunciato: r`Siano $n\ge2$ e $\vv_1,\dots,\vv_n\in V$. Sono linearmente dipendenti se e solo se almeno uno di essi è combinazione lineare degli altri. In particolare, due vettori sono dipendenti se e solo se uno è multiplo dell'altro.`,
    idea: r`Nella combinazione nulla si isola un vettore con coefficiente non nullo e si divide per quel coefficiente.`,
    steps: [
      { cue: r`$\Rightarrow$: da dove si parte?`, body: r`Da $c_1\vv_1+\dots+c_n\vv_n=\vzero$ con qualche $c_k\ne0$.` },
      { cue: r`Che cosa permette $c_k\ne0$?`, body: r`Di dividere: $$\vv_k=-\sum_{j\ne k}\frac{c_j}{c_k}\vv_j,$$ quindi $\vv_k$ è combinazione degli altri.` },
      { cue: r`$\Leftarrow$: quale combinazione nulla si scrive?`, body: r`Da $\vv_k=\sum_{j\ne k}\alpha_j\vv_j$ segue $\sum_{j\ne k}\alpha_j\vv_j-1\cdot\vv_k=\vzero$, con il coefficiente $-1\ne0$. Quindi sono dipendenti. $\blacksquare$` }
    ],
    note: r`L'enunciato dice «<strong>almeno uno</strong>», non «ognuno»: in $(1,0),(2,0),(0,1)$ il terzo vettore non è combinazione degli altri due, eppure i tre sono dipendenti. E con tre o più vettori non basta controllare che nessuno sia multiplo di un altro.`
  },
  {
    id: 'G-dipL', sez: 5, mark: '**', q: 'Lez. 6, Prop. 3',
    titolo: 'Le applicazioni lineari conservano la dipendenza',
    enunciato: r`Sia $L:V\to W$ lineare. Se $\vv_1,\dots,\vv_k$ sono linearmente dipendenti, allora anche $L(\vv_1),\dots,L(\vv_k)$ lo sono. Equivalentemente: se $L(\vv_1),\dots,L(\vv_k)$ sono indipendenti, allora $\vv_1,\dots,\vv_k$ sono indipendenti.`,
    idea: r`Si applica $L$ alla combinazione nulla: i coefficienti restano gli stessi.`,
    steps: [
      { cue: r`L'ipotesi`, body: r`Esistono $c_1,\dots,c_k$ non tutti nulli con $\sum_j c_j\vv_j=\vzero$.` },
      { cue: r`Si applica $L$: che cosa si ottiene?`, body: r`$$\sum_j c_j L(\vv_j)=L\Big(\sum_j c_j\vv_j\Big)=L(\vzero)=\vzero,$$ con gli <strong>stessi</strong> coefficienti, non tutti nulli. $\blacksquare$` },
      { cue: r`Come si usa in pratica?`, body: r`Nella forma contronominale. Per $\cos x,\cos2x,\sin x$ con $L(f)=(f(0),f'(0),f''(0))$ le immagini $(1,0,-1),(1,0,-4),(0,1,0)$ hanno rango $3$: sono indipendenti, quindi lo sono anche le tre funzioni.` }
    ],
    note: r`Il viceversa è falso: la mappa nulla manda vettori indipendenti in vettori nulli, quindi dipendenti. Si conclude l'indipendenza dei vettori di partenza, mai quella delle immagini.`
  },
  {
    id: 'G-nullita', sez: 5, mark: '*', q: 'Lez. 6, Teor. 2',
    titolo: 'Teorema di rango + nullità',
    enunciato: r`Sia $L:V\to W$ lineare, con $V$ di dimensione finita. Allora $$r(L)+\dim\ker L=\dim V,$$ dove $r(L):=\dim\Imag L$. Per una matrice $A\in\M_{\K}(m,n)$: $\dim\ker A=n-r(A)$.`,
    idea: r`Le $n$ incognite si dividono in $r$ pivotali, che misurano l'immagine, e $n-r$ libere, che misurano il nucleo.`,
    steps: [
      { cue: r`Il primo addendo, per $L=L_A$`, body: r`$\Imag L_A=\operatorname{Col}(A)$, perché $A\vx=x_1\mathbf a_1+\dots+x_n\mathbf a_n$. Per il teorema sul rango per colonne, $r(L_A)=\dim\operatorname{Col}(A)=r(A)$.` },
      { cue: r`Il nucleo: che cosa dà la riduzione a scala?`, body: r`$n-r$ incognite libere e $\ker A=\operatorname{span}\{\vv_1,\dots,\vv_{n-r}\}$, con $\vv_k$ ottenuto ponendo $1$ alla $k$-esima libera e $0$ alle altre.` },
      { cue: r`Perché sono una base?`, body: r`Nelle componenti delle incognite libere, $\sum_k c_k\vv_k$ vale proprio $(c_1,\dots,c_{n-r})$: se la combinazione è nulla, tutti i $c_k$ sono nulli. Quindi i $\vv_k$ sono indipendenti e $\dim\ker A=n-r(A)$.` },
      { cue: r`Conclusione`, body: r`$r(L_A)+\dim\ker L_A=r(A)+n-r(A)=n=\dim\K^n$. $\blacksquare$ Per una $L$ qualunque si passa alla matrice rappresentativa rispetto a due basi (Lezione 4).` }
    ],
    note: r`La somma è la dimensione del <strong>dominio</strong>, non del codominio. Esempi del prof: $A$ di tipo $3\times4$ con $r=3$ ha $\dim\ker A=1$; $L(p)=\int_0^1p$ su $P_2$ ha $r=1$ e $\dim\ker L=2$, con $\ker L=\operatorname{span}\{-\frac12+x,\,-\frac13+x^2\}$.`
  },

  /* ====== SEZIONE 6: posizione reciproca, ortogonalità, fasci ====== */
  {
    id: 'G-rette3d', sez: 6, mark: '*', q: 'Lez. 7, Teor. 1',
    titolo: 'Posizione reciproca di due rette nello spazio',
    enunciato: r`Siano $l_1:\ \vec r=\vec r_1+t\vec u$ e $l_2:\ \vec r=\vec r_2+s\vec v$ due rette nello spazio e $\vec b:=\vec r_2-\vec r_1$.
<ol type="i"><li>Se $\vec u,\vec v$ sono linearmente dipendenti, allora $l_1\parallel l_2$; in tal caso $l_1\ne l_2$ se e solo se $\vec u,\vec b$ sono indipendenti.</li>
<li>Se $\vec u,\vec v,\vec b$ sono linearmente indipendenti, allora $l_1,l_2$ sono sghembe.</li>
<li>Se $\vec u,\vec v$ sono indipendenti ma $\vec u,\vec v,\vec b$ sono dipendenti, allora $l_1,l_2$ sono incidenti.</li></ol>`,
    idea: r`È Rouché-Capelli applicato al sistema dell'intersezione, letto col rango per colonne.`,
    steps: [
      { cue: r`Da dove si parte?`, body: r`Dal sistema $t\vec u-s\vec v=\vec b$, con $A=[\vec u|-\vec v]$. Cambiare segno a una colonna non cambia il rango: $r(A)=r([\vec u|\vec v])$ e $r([A|\vec b])=r([\vec u|\vec v|\vec b])$.` },
      { cue: r`Caso (i)`, body: r`Con $\vec u,\vec v$ dipendenti e non nulli, $r(A)=1$. Se $\vec b$ è multiplo di $\vec u$, $r([A|\vec b])=1$: infinite soluzioni, $l_1=l_2$. Se $\vec u,\vec b$ sono indipendenti, $r([A|\vec b])=2$: nessuna soluzione, parallele distinte.` },
      { cue: r`Caso (ii)`, body: r`$r([A|\vec b])=3>2=r(A)$: nessun punto comune. Poiché $\vec u,\vec v$ sono indipendenti, le rette non sono parallele. Quindi sono sghembe.` },
      { cue: r`Caso (iii)`, body: r`$r(A)=2$ e $\vec b\in\operatorname{span}\{\vec u,\vec v\}$ dà $r([A|\vec b])=2=\#\text{incognite}$: soluzione unica, le rette sono incidenti. $\blacksquare$` }
    ],
    note: r`Nel piano il caso (ii) non può capitare: i vettori stanno in $\R^{2}$ e tre vettori di $\R^{2}$ sono sempre dipendenti. Ecco perché nel piano non esistono rette sghembe.`
  },
  {
    id: 'G-inclusione', sez: 6, mark: '**', q: 'Add. Lez. 7, Prop. 1-2',
    titolo: 'Inclusione di sottospazi e dipendenza lineare',
    enunciato: r`<strong>(1)</strong> Se $U=\operatorname{span}\{\vu_1,\dots,\vu_k\}$ e $V$ sono sottospazi di $W$, allora $U\subset V\iff\vu_j\in V$ per ogni $j$.<br>
<strong>(2)</strong> Se $\vv_1,\dots,\vv_m\in W$ sono indipendenti e $\vu\in W$, allora $\vu\in\operatorname{span}\{\vv_1,\dots,\vv_m\}\iff\vu,\vv_1,\dots,\vv_m$ sono dipendenti.`,
    idea: r`La (1) riduce un'inclusione di insiemi infiniti a un numero finito di controlli; la (2) trasforma l'appartenenza a uno span in un conto di rango.`,
    steps: [
      { cue: r`(1), $\Rightarrow$`, body: r`Ogni generatore sta nel sottospazio generato: $\vu_j\in U\subset V$.` },
      { cue: r`(1), $\Leftarrow$: quale proprietà di $V$ si usa?`, body: r`$V$ è un sottospazio, quindi contiene tutte le combinazioni lineari dei suoi elementi. Ogni elemento di $U$ è una combinazione lineare dei $\vu_j\in V$.` },
      { cue: r`(2), $\Rightarrow$`, body: r`Se $\vu=\sum_i\alpha_i\vv_i$, allora $\vu-\sum_i\alpha_i\vv_i=\vzero$ è una relazione non banale: il coefficiente di $\vu$ è $1$.` },
      { cue: r`(2), $\Leftarrow$: dove entra l'indipendenza?`, body: r`Sia $c\vu+\sum_ic_i\vv_i=\vzero$ con coefficienti non tutti nulli. Se $c=0$ si avrebbe una relazione non banale fra i $\vv_i$, contro l'ipotesi. Quindi $c\ne0$ e $\vu=\sum_i\left(-\frac{c_i}{c}\right)\vv_i$. $\blacksquare$` }
    ],
    note: r`Applicazione: $l\parallel\Pi$ in senso largo $\iff\vec u,\vec v_1,\vec v_2$ sono dipendenti, con $\vec u$ direzione di $l$ e $\vec v_1,\vec v_2$ direzioni di $\Pi$.`
  },
  {
    id: 'G-normale', sez: 6, mark: '*', q: 'Lez. 7',
    titolo: 'Il vettore normale a un piano',
    enunciato: r`In un riferimento cartesiano, sia $\Pi:\ ax+by+cz=d$. Allora $(a,b,c)$ è ortogonale a $\Pi$, e un vettore $\vec u$ è perpendicolare a $\Pi$ se e solo se è un multiplo di $(a,b,c)$.`,
    idea: r`La differenza di due punti del piano soddisfa l'equazione omogenea, e l'equazione omogenea è un prodotto scalare nullo.`,
    steps: [
      { cue: r`Che cosa vuol dire $\vec u\perp\Pi$?`, body: r`$\vec u\perp\overrightarrow{AB}$ per ogni $A,B\in\Pi$.` },
      { cue: r`Quale equazione soddisfa $\overrightarrow{AB}$?`, body: r`$\vec r_A,\vec r_B$ soddisfano $ax+by+cz=d$. Sottraendo, $\overrightarrow{AB}$ soddisfa l'omogenea $ax+by+cz=0$.` },
      { cue: r`Come si legge l'omogenea?`, body: r`$ax+by+cz=\langle(x,y,z),(a,b,c)\rangle$. Quindi $\overrightarrow{AB}\perp(a,b,c)$ per ogni $A,B\in\Pi$.` },
      { cue: r`Perché tutti i normali sono multipli?`, body: r`Due vettori non nulli perpendicolari allo stesso piano sono paralleli tra loro. $\blacksquare$` }
    ],
    note: r`Un vettore è invece <strong>parallelo</strong> al piano se e solo se soddisfa l'omogenea associata. Da non scambiare: i coefficienti danno la direzione ortogonale, le soluzioni dell'omogenea quelle parallele.`
  },

  /* ====== SEZIONE 7: somma di sottospazi e Grassmann ====== */
  {
    id: 'G-intersez', sez: 7, mark: '*', q: 'Lez. 8, Prop. 1',
    titolo: "L'intersezione di sottospazi è un sottospazio",
    enunciato: r`Se $W_1,\dots,W_k$ sono sottospazi di $V$, allora $W:=\bigcap_{i=1}^{k}W_i$ è un sottospazio di $V$.`,
    idea: r`Stare nell'intersezione vuol dire stare in tutti: la chiusura si eredita da ciascun $W_i$.`,
    steps: [
      { cue: r`Che cosa va verificato?`, body: r`Che $\alpha\vu+\beta\vv\in W$ per ogni $\vu,\vv\in W$ e $\alpha,\beta\in\K$.` },
      { cue: r`Che cosa significa $\vu,\vv\in W$?`, body: r`Che $\vu,\vv\in W_i$ per ogni $i=1,\dots,k$.` },
      { cue: r`Dove entra l'ipotesi?`, body: r`Ogni $W_i$ è un sottospazio, quindi $\alpha\vu+\beta\vv\in W_i$ per ogni $i$, cioè $\alpha\vu+\beta\vv\in W$. $\blacksquare$` }
    ],
    note: r`Per l'unione è falso: in $\R^{2}$, le rette $y=x$ e $y=-x$ contengono $(1,1)$ e $(-1,1)$, ma non la loro somma $(0,2)$.`
  },
  {
    id: 'G-sommaSub', sez: 7, mark: '*', q: 'Lez. 8, Prop. 2',
    titolo: 'La somma di due sottospazi',
    enunciato: r`$W_1+W_2:=\{\vw_1+\vw_2:\vw_1\in W_1,\vw_2\in W_2\}$ è un sottospazio di $V$. Se $W_1=\operatorname{span}\{\vv_1,\dots,\vv_k\}$ e $W_2=\operatorname{span}\{\vu_1,\dots,\vu_m\}$, allora $W_1+W_2=\operatorname{span}\{\vv_1,\dots,\vv_k,\vu_1,\dots,\vu_m\}$.`,
    idea: r`Per la seconda parte: doppia inclusione.`,
    steps: [
      { cue: r`Perché è un sottospazio?`, body: r`Con $\vu=\vu_1+\vu_2$ e $\vv=\vv_1+\vv_2$: $\alpha\vu+\beta\vv=(\alpha\vu_1+\beta\vv_1)+(\alpha\vu_2+\beta\vv_2)$, somma di un elemento di $W_1$ e uno di $W_2$.` },
      { cue: r`Perché $W_1\subset W_1+W_2$?`, body: r`$\vw_1=\vw_1+\vzero$ e $\vzero\in W_2$. Allo stesso modo per $W_2$.` },
      { cue: r`Inclusione $\operatorname{span}\subset W_1+W_2$`, body: r`Tutti i generatori stanno in $W_1+W_2$, che è un sottospazio: contiene le loro combinazioni lineari.` },
      { cue: r`Inclusione opposta`, body: r`$\vw=\vw_1+\vw_2$ con $\vw_1=\sum_i\alpha_i\vv_i$ e $\vw_2=\sum_j\beta_j\vu_j$: è una combinazione lineare di tutti i generatori. $\blacksquare$` }
    ],
    note: r`$W_1+W_2$ è il più piccolo sottospazio che contiene $W_1$ e $W_2$.`
  },
  {
    id: 'G-diretta', sez: 7, mark: '**', q: 'Lez. 8, Prop. 3',
    titolo: 'Base e dimensione della somma diretta',
    enunciato: r`Se $\{\vu_1,\dots,\vu_n\}$ è una base di $U$ e $\{\vv_1,\dots,\vv_m\}$ è una base di $V$, allora $\{(\vu_i,\vzero)\}_i\cup\{(\vzero,\vv_j)\}_j$ è una base di $U\oplus V$. In particolare $\dim(U\oplus V)=\dim U+\dim V$.`,
    idea: r`Le operazioni su $U\oplus V$ sono componente per componente: tutto si spezza in un problema su $U$ e uno su $V$.`,
    steps: [
      { cue: r`Indipendenza: a che cosa equivale una combinazione nulla?`, body: r`$\sum_i\alpha_i(\vu_i,\vzero)+\sum_j\beta_j(\vzero,\vv_j)=\left(\sum_i\alpha_i\vu_i,\sum_j\beta_j\vv_j\right)=(\vzero,\vzero)$, cioè alle due uguaglianze $\sum_i\alpha_i\vu_i=\vzero$ e $\sum_j\beta_j\vv_j=\vzero$.` },
      { cue: r`Dove si usa che sono basi?`, body: r`I $\vu_i$ e i $\vv_j$ sono indipendenti: tutti i coefficienti sono nulli.` },
      { cue: r`Generatori`, body: r`$(\vu,\vv)=(\vu,\vzero)+(\vzero,\vv)$; scrivendo $\vu$ e $\vv$ nelle rispettive basi si ottiene una combinazione lineare degli elementi dell'insieme. $\blacksquare$` }
    ],
    note: r`Attenzione al contrasto con la somma di sottospazi, dove in generale vale solo $\dim(W_1+W_2)\le\dim W_1+\dim W_2$.`
  },
  {
    id: 'G-grassmann', sez: 7, mark: '*', q: 'Lez. 8, Teor. 1',
    titolo: 'Formula di Grassmann',
    enunciato: r`Se $W_1,W_2$ sono sottospazi di $V$ di dimensione finita, allora $$\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2).$$`,
    idea: r`Si applica rango + nullità alla mappa $(\vw_1,\vw_2)\mapsto\vw_1+\vw_2$: il suo nucleo è una copia di $W_1\cap W_2$.`,
    steps: [
      { cue: r`Quale mappa ha come immagine $W_1+W_2$?`, body: r`$L:W_1\oplus W_2\to V$, $L(\vw_1,\vw_2):=\vw_1+\vw_2$, che è lineare.` },
      { cue: r`Quale teorema si applica?`, body: r`Rango + nullità e la Proposizione 3: $\dim(W_1+W_2)=\dim(W_1\oplus W_2)-\dim\ker L=\dim W_1+\dim W_2-\dim\ker L$.` },
      { cue: r`Chi è il nucleo?`, body: r`$\vw_1+\vw_2=\vzero\iff\vw_2=-\vw_1$. Con $\vv:=\vw_1$ si ha $\vv\in W_1$ e $-\vv\in W_2$, cioè $\vv\in W_2$. Quindi $\ker L=\{(\vv,-\vv):\vv\in W_1\cap W_2\}$.` },
      { cue: r`Perché ha la dimensione di $W_1\cap W_2$?`, body: r`È l'immagine di $\mathcal M:W_1\cap W_2\to W_1\oplus W_2$, $\mathcal M(\vv):=(\vv,-\vv)$, lineare e iniettiva. Per rango + nullità, $\dim\ker L=\dim(W_1\cap W_2)$. $\blacksquare$` }
    ],
    note: r`Uso tipico: il rango di tutti i generatori dà $\dim(W_1+W_2)$, e la formula dà $\dim(W_1\cap W_2)$ senza risolvere sistemi. Se $W_1\cap W_2=\{\vzero\}$ la somma è diretta.`
  },

  /* ====== SEZIONE 8: determinanti ====== */
  {
    id: 'G-detRango', sez: 8, mark: '*', q: 'Lez. 9',
    titolo: 'Determinante e rango',
    enunciato: r`Per ogni matrice $A$ di ordine $n$: $\det A\ne0\iff r(A)=n$.`,
    idea: r`Vero a vista per le matrici a scala; il MEG porta lì senza cambiare nessuna delle due condizioni.`,
    steps: [
      { cue: r`Da quale tipo di matrice si parte?`, body: r`Da una matrice a scala di ordine $n$: è triangolare alta, quindi $\det$ è il prodotto della diagonale.` },
      { cue: r`Quando quella diagonale è tutta non nulla?`, body: r`Se e solo se non ci sono righe nulle, cioè $r=n$.` },
      { cue: r`Come si passa al caso generale?`, body: r`Il MEG usa solo (i) e (iii): il determinante cambia al più di segno, quindi $\det\ne0$ resta invariata. Anche il rango resta invariato. $\blacksquare$` }
    ],
    note: r`È il ponte fra il mondo del MEG e quello dei determinanti: da qui segue tutta la lista delle condizioni equivalenti (a)–(k).`
  },
  {
    id: 'G-laplaceInv', sez: 8, mark: '*', q: 'Lez. 9',
    titolo: "Formula di Laplace per l'inversa",
    enunciato: r`Se $\det A\ne0$ e $C=[C_{ij}]$ è la matrice dei complementi algebrici, allora $$A^{-1}=\frac{1}{\det A}\,C^{T}.$$`,
    idea: r`Si calcola $AC^{T}$: sulla diagonale ci sono sviluppi di Laplace, fuori dalla diagonale determinanti con due righe uguali.`,
    steps: [
      { cue: r`Che cosa si calcola?`, body: r`Il prodotto $AC^{T}$, il cui elemento $(i,j)$ è $\lambda_{ij}=\sum_ka_{ik}C_{jk}$.` },
      { cue: r`Sulla diagonale?`, body: r`$\lambda_{ii}$ è lo sviluppo di Laplace di $\det A$ lungo la riga $i$: $\lambda_{ii}=\det A$.` },
      { cue: r`Fuori dalla diagonale?`, body: r`Per $i\ne j$, $\lambda_{ij}$ è lo sviluppo lungo la riga $j$ della matrice ottenuta mettendo la riga $i$ al posto della riga $j$. Quella matrice ha due righe uguali, quindi $\lambda_{ij}=0$.` },
      { cue: r`Conclusione`, body: r`$AC^{T}=\det(A)\,I$, e dividendo per $\det A\ne0$ si ottiene la formula. $\blacksquare$` }
    ],
    note: r`Si usa $C^{T}$, non $C$: l'elemento $(i,j)$ dell'inversa è $C_{ji}/\det A$.`
  },
  {
    id: 'G-regolaCramer', sez: 8, mark: '*', q: 'Lez. 9, Teor. 3',
    titolo: 'Regola di Cramer',
    enunciato: r`Se $A$ è quadrata con $\det A\ne0$, l'unica soluzione di $A\vx=\vb$ ha componenti $$x_j=\frac{\det A_j}{\det A},\qquad j=1,\dots,n,$$ dove $A_j$ è $A$ con la <strong>colonna $j$ sostituita da $\vb$</strong>.`,
    idea: r`Si scrive $\vx=A^{-1}\vb$, si sostituisce la formula di Laplace e si riconosce uno sviluppo lungo la colonna $j$.`,
    steps: [
      { cue: r`Da dove si parte?`, body: r`$A$ è invertibile, quindi $\vx=A^{-1}\vb$, e $x_j=\sum_i(A^{-1})_{ji}b_i$.` },
      { cue: r`Che cosa si sostituisce?`, body: r`La formula di Laplace: $(A^{-1})_{ji}=\dfrac{C_{ij}}{\det A}$. Quindi $x_j=\dfrac{1}{\det A}\sum_iC_{ij}b_i$.` },
      { cue: r`Il riconoscimento finale`, body: r`$\sum_iC_{ij}b_i$ è lo <strong>sviluppo di Laplace di $\det A_j$ lungo la colonna $j$</strong>: i cofattori di quella colonna non dipendono da essa, quindi sono gli stessi di $A$. $\blacksquare$` }
    ],
    note: r`Serve $A$ quadrata con $\det A\ne0$. Conviene per una sola incognita o con un parametro; per tutto il sistema il MEG costa molto meno.`
  },
  {
    id: 'G-simili', sez: 8, mark: '*', q: 'Lez. 9',
    titolo: 'Matrici simili',
    enunciato: r`Se $B=S^{-1}AS$ con $S$ invertibile, allora $\det B=\det A$ e $B^{n}=S^{-1}A^{n}S$ per ogni $n\in\N_0$. Se $A$ è invertibile, anche $B$ lo è e $B^{-1}=S^{-1}A^{-1}S$.`,
    idea: r`Binet per il determinante; per le potenze i fattori $SS^{-1}$ in mezzo si cancellano.`,
    steps: [
      { cue: r`Determinante`, body: r`Per Binet: $\det B=\det(S^{-1})\det A\det S=\dfrac{1}{\det S}\det A\det S=\det A$.` },
      { cue: r`Potenze: per induzione`, body: r`Per $n=0$ è $I=S^{-1}IS$. Se vale per $n$: $B^{n+1}=BB^{n}=(S^{-1}AS)(S^{-1}A^{n}S)=S^{-1}A(SS^{-1})A^{n}S=S^{-1}A^{n+1}S$.` },
      { cue: r`Inversa`, body: r`$B$ è prodotto di tre invertibili, e $B^{-1}=S^{-1}A^{-1}(S^{-1})^{-1}=S^{-1}A^{-1}S$. $\blacksquare$` }
    ],
    note: r`Il viceversa è falso: $I$ e $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ hanno lo stesso determinante ma non sono simili, perché l'unica matrice simile a $I$ è $I$.`
  },
  {
    id: 'G-area', sez: 8, mark: '**', q: 'Lez. 9',
    titolo: 'Il determinante come area',
    enunciato: r`Se $\vec u,\vec v$ sono indipendenti nel piano e il raggio di $\vec v$ si ottiene ruotando in senso antiorario quello di $\vec u$, allora $\det[\vec u|\vec v]=\operatorname{area}(\Pi)$, dove $\Pi$ è il parallelogramma formato dai due vettori. In senso orario vale $-\operatorname{area}(\Pi)$.`,
    idea: r`Uno scorrimento lungo $\vec v$ non cambia né il determinante né l'area, e riduce tutto a base per altezza.`,
    steps: [
      { cue: r`Quale operazione non cambia nulla?`, body: r`Sostituire $\vec u$ con $\vec u':=\vec u-\lambda\vec v$: è (iii) sulle colonne, e geometricamente uno scorrimento con base e altezza invariate.` },
      { cue: r`Come si sceglie $\lambda$?`, body: r`In modo che $\vec u'\parallel Ox$: la matrice diventa triangolare e $\det[\vec u|\vec v]=u_1'v_2$.` },
      { cue: r`Che cosa vale $u_1'v_2$?`, body: r`Base per altezza, cioè $\operatorname{area}(\Pi')=\operatorname{area}(\Pi)$.` },
      { cue: r`Il caso orario`, body: r`Si scambiano $\vec u$ e $\vec v$: il determinante cambia segno. $\blacksquare$` }
    ],
    note: r`In generale $\det[\vv_1|\dots|\vv_n]=\pm\operatorname{Vol}_n(\Pi)$ e $\operatorname{Vol}_n(L(K))=|\det L|\operatorname{Vol}_n(K)$. La dimostrazione di quest'ultimo fatto, negli appunti, è indicata come non richiesta per l'esame.`
  },

  /* ---------- Sezione 9 · Diagonalizzazione ---------- */
  {
    id: 'G-diag', sez: 9, mark: '*', q: 'Lez. 10',
    titolo: 'Diagonalizzabilità e matrice rappresentativa (Teorema 1)',
    enunciato: r`Sia $L:V\to V$ un endomorfismo, $\dim V=n$, e sia $A$ la sua matrice rispetto a una base $B_0$. Sono equivalenti: (i) $L$ è diagonalizzabile; (ii) esiste $S\in\M_{\K}(n,n)$ invertibile con $S^{-1}AS=D$ diagonale. In tal caso (iii) la colonna $\vx_j$ di $S$ soddisfa $A\vx_j=\lambda_j\vx_j$, dove $\lambda_j$ è il posto $(j,j)$ di $D$.`,
    idea: r`$S$ è la matrice di passaggio dalla base $B_0$ alla base in cui $L$ è diagonale, e viceversa.`,
    steps: [
      { cue: r`(i) ⇒ (ii)`, body: r`Sia $B$ la base in cui la matrice è $D$ e $S$ la matrice di passaggio da $B_0$ a $B$. Per il teorema di trasformazione $D=S^{-1}AS$, e gli elementi di $S$ (coordinate dei vettori di $B$) stanno in $\K$.` },
      { cue: r`(ii) ⇒ (i): la base`, body: r`Le colonne di $S$ sono coordinate rispetto a $B_0$ di vettori $\vv_j$. $S$ invertibile $\Rightarrow r(S)=n\Rightarrow$ colonne indipendenti $\Rightarrow$ $\vv_j$ indipendenti: $n$ vettori indipendenti, quindi una base $B$.` },
      { cue: r`(ii) ⇒ (i): la matrice`, body: r`La matrice di passaggio da $B_0$ a $B$ è $S$, quindi la matrice di $L$ rispetto a $B$ è $S^{-1}AS=D$.` },
      { cue: r`(iii)`, body: r`$A=SDS^{-1}$ e $S^{-1}\vx_j=\mathbf e_j$, quindi $A\vx_j=SD\mathbf e_j=\lambda_jS\mathbf e_j=\lambda_j\vx_j$. $\blacksquare$` }
    ],
    note: r`Da qui: $A$ è diagonalizzabile su $\K$ se e solo se $\K^n$ ha una base di autovettori di $A$, che sono le colonne di $S$.`
  },
  {
    id: 'G-autospazio', sez: 9, mark: '*', q: 'Lez. 10',
    titolo: 'Autovalori e nucleo di A − λI (Proposizione 1)',
    enunciato: r`Sia $A\in\M_{\K}(n,n)$. $\lambda\in\K$ è un autovalore di $A$ se e solo se $\ker(A-\lambda I)\ne\{\vzero\}$, e gli autovettori relativi a $\lambda$ sono gli elementi di $\ker(A-\lambda I)\setminus\{\vzero\}$. Di conseguenza $\lambda$ è un autovalore se e solo se $\det(A-\lambda I)=0$.`,
    idea: r`$\lambda\vx=\lambda I\vx$: l'equazione degli autovettori è un sistema omogeneo.`,
    steps: [
      { cue: r`Riscrivere l'equazione`, body: r`$A\vx=\lambda\vx\iff A\vx=\lambda I\vx\iff(A-\lambda I)\vx=\vzero$.` },
      { cue: r`Gli autovettori`, body: r`$\vx$ è un autovettore se e solo se $\vx\ne\vzero$ e $\vx\in\ker(A-\lambda I)$.` },
      { cue: r`L'autovalore`, body: r`Se il nucleo è banale non ci sono autovettori; altrimenti ci sono, e $\lambda$ è un autovalore.` },
      { cue: r`Il determinante`, body: r`Per Cramer il sistema omogeneo ha soluzioni non banali se e solo se $r(A-\lambda I)\ne n$, cioè $\det(A-\lambda I)=0$. $\blacksquare$` }
    ],
    note: r`Il nucleo $\ker(A-\lambda I)$ è l'autospazio $W_\lambda$, e la sua dimensione è la molteplicità geometrica.`
  },
  {
    id: 'G-lemma-autospazi', sez: 9, mark: '*', q: 'Lez. 10',
    titolo: 'Autospazi di autovalori distinti e criterio di diagonalizzabilità',
    enunciato: r`<strong>Lemma.</strong> Se $\vu_j\in W_{\lambda_j}$ per autovalori distinti $\lambda_1,\dots,\lambda_k$ e $\vu_1+\dots+\vu_k=\vzero$, allora tutti i $\vu_j$ sono nulli.<br><strong>Criterio.</strong> Una matrice quadrata è diagonalizzabile (su $\C$) se e solo se ogni autovalore è regolare, $m_g=m_a$; su $\R$ servono anche autovalori reali.`,
    idea: r`Moltiplicare per $A-\lambda_jI$ cancella l'addendo di $W_{\lambda_j}$ e moltiplica gli altri per $\lambda_i-\lambda_j$.`,
    steps: [
      { cue: r`Isolare $\vu_{i_0}$`, body: r`Moltiplicando la somma per $A-\lambda_jI$ si ottiene $\sum_i(\lambda_i-\lambda_j)\vu_i=\vzero$. Ripetendo per tutti i $j\ne i_0$: $\sum_i\prod_{j\ne i_0}(\lambda_i-\lambda_j)\,\vu_i=\vzero$.` },
      { cue: r`Concludere il lemma`, body: r`Per $i\ne i_0$ il coefficiente contiene $\lambda_i-\lambda_i=0$; quello di $\vu_{i_0}$ è non nullo perché gli autovalori sono distinti. Quindi $\vu_{i_0}=\vzero$.` },
      { cue: r`Criterio: l'unione delle basi è indipendente`, body: r`Una combinazione nulla degli elementi di $B_1\cup\dots\cup B_k$ si raggruppa in vettori $\vu_j\in W_{\lambda_j}$ con somma nulla: per il lemma $\vu_j=\vzero$, e ogni $B_j$ è indipendente.` },
      { cue: r`Criterio: quanti vettori?`, body: r`$\sum m_g(\lambda_j)=\sum m_a(\lambda_j)=\deg P_A=n$ se ogni autovalore è regolare: una base di $\K^n$ di autovettori. $\blacksquare$` }
    ],
    note: r`Corollario: $n$ autovalori distinti bastano, perché sono semplici e quindi regolari ($1\le m_g\le m_a$).`
  },
  {
    id: 'G-det-tr', sez: 9, mark: '**', q: 'Lez. 10',
    titolo: 'Determinante, traccia e autovalori',
    enunciato: r`Se $P_A(\lambda)=(\lambda_1-\lambda)\cdots(\lambda_n-\lambda)$, allora $\det A=\lambda_1\lambda_2\cdots\lambda_n$ e $\tr A=\lambda_1+\dots+\lambda_n$.`,
    idea: r`Il determinante è il valore del polinomio caratteristico in $0$.`,
    steps: [
      { cue: r`Dalla fattorizzazione`, body: r`$P_A(0)=\lambda_1\lambda_2\cdots\lambda_n$.` },
      { cue: r`Dalla definizione`, body: r`$P_A(0)=\det(A-0\,I)=\det A$. $\blacksquare$` }
    ],
    note: r`Il prof dimostra solo la parte sul determinante. Per una $2\times2$ ne segue $P_A(\lambda)=\lambda^2-\tr(A)\lambda+\det A$.`
  },
  {
    id: 'G-invarianza', sez: 9, mark: '*', q: 'Lez. 10',
    titolo: 'Invarianza del polinomio caratteristico (Teorema 2)',
    enunciato: r`Se $A$ e $B$ sono simili, allora $P_A(\lambda)=P_B(\lambda)$. In particolare hanno gli stessi autovalori con le stesse molteplicità algebriche.`,
    idea: r`$\lambda I$ commuta con tutto, quindi $B-\lambda I=S^{-1}(A-\lambda I)S$; poi Binet.`,
    steps: [
      { cue: r`Ipotesi`, body: r`$B=S^{-1}AS$ con $S$ invertibile.` },
      { cue: r`Il trucco`, body: r`$\lambda I=S^{-1}(\lambda I)S$, quindi $B-\lambda I=S^{-1}AS-S^{-1}(\lambda I)S=S^{-1}(A-\lambda I)S$.` },
      { cue: r`Binet`, body: r`$P_B(\lambda)=\det S^{-1}\det(A-\lambda I)\det S=\det(A-\lambda I)=P_A(\lambda)$. $\blacksquare$` }
    ],
    note: r`Il viceversa è falso: $I$ e $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ hanno lo stesso polinomio $(1-\lambda)^2$ ma non sono simili. Conseguenza: il polinomio caratteristico di un endomorfismo non dipende dalla base.`
  },

  /* ---------- Sezione 10 · Spazi euclidei ---------- */
  {
    id: 'G-carnot', sez: 10, mark: '*', q: 'Lez. 11',
    titolo: 'Teoremi di Carnot e di Pitagora (Teorema 1)',
    enunciato: r`In uno spazio euclideo, per ogni $\vu,\vv$: (i) $\|\vu+\vv\|^2=\|\vu\|^2+\|\vv\|^2+2\langle\vu,\vv\rangle$; (ii) se $\vu\perp\vv$, $\|\vu+\vv\|^2=\|\vu\|^2+\|\vv\|^2$.`,
    idea: r`Si sviluppa $\langle\vu+\vv,\vu+\vv\rangle$ con la bilinearità, e la simmetria unisce i due termini misti.`,
    steps: [
      { cue: r`Da dove si parte?`, body: r`$\|\vu+\vv\|^2=\langle\vu+\vv,\vu+\vv\rangle$, per definizione di norma.` },
      { cue: r`Come si sviluppa?`, body: r`Linearità nel primo argomento, poi nel secondo: $\langle\vu,\vu\rangle+\langle\vu,\vv\rangle+\langle\vv,\vu\rangle+\langle\vv,\vv\rangle$.` },
      { cue: r`Dove entra la simmetria?`, body: r`$\langle\vv,\vu\rangle=\langle\vu,\vv\rangle$: resta $\|\vu\|^2+2\langle\vu,\vv\rangle+\|\vv\|^2$, cioè Carnot.` },
      { cue: r`E Pitagora?`, body: r`Se $\vu\perp\vv$ il termine $2\langle\vu,\vv\rangle$ è nullo. $\blacksquare$` }
    ],
    note: r`Ricavando $\langle\vu,\vv\rangle$ da Carnot si ha la polarizzazione: $\langle\vu,\vv\rangle=\frac12(\|\vu+\vv\|^2-\|\vu\|^2-\|\vv\|^2)$.`
  },
  {
    id: 'G-csb', sez: 10, mark: '*', q: 'Lez. 11',
    titolo: 'Disuguaglianza di Cauchy-Schwarz (Teorema 2)',
    enunciato: r`In uno spazio euclideo $|\langle\vv,\vw\rangle|\le\|\vv\|\,\|\vw\|$, con l'uguaglianza se e solo se $\vv$ e $\vw$ sono linearmente dipendenti.`,
    idea: r`Si proietta $\vv$ sulla retta di $\vw$: per Pitagora la proiezione non è più lunga di $\vv$, e la sua lunghezza è $|\langle\vv,\vw\rangle|/\|\vw\|$.`,
    steps: [
      { cue: r`Il caso facile`, body: r`Se $\vw=\vzero$ entrambi i lati sono $0$, e i vettori sono dipendenti.` },
      { cue: r`Con $\vw\ne\vzero$: come si spezza $\vv$?`, body: r`$\vv=\vv_0+\vv_1$ con $\vv_0=\frac{\langle\vv,\vw\rangle}{\|\vw\|^2}\vw$ e $\vv_1=\vv-\vv_0\perp\vw$; quindi $\vv_0\perp\vv_1$.` },
      { cue: r`Dove entra Pitagora?`, body: r`$\|\vv\|^2=\|\vv_0\|^2+\|\vv_1\|^2\ge\|\vv_0\|^2$, e $\|\vv_0\|=\frac{|\langle\vv,\vw\rangle|}{\|\vw\|}$. Moltiplicando per $\|\vw\|$ si ha la tesi.` },
      { cue: r`Quando vale l'uguale?`, body: r`Se e solo se $\|\vv_1\|=0$, cioè $\vv=\vv_0\in\operatorname{span}\{\vw\}$: vettori dipendenti. $\blacksquare$` }
    ],
    note: r`Dà senso all'angolo, $\cos\theta=\frac{\langle\vv,\vw\rangle}{\|\vv\|\|\vw\|}\in[-1,1]$, e con Carnot dà la disuguaglianza triangolare.`
  },
  {
    id: 'G-triangolare', sez: 10, mark: '**', q: 'Lez. 11',
    titolo: 'Disuguaglianza triangolare',
    enunciato: r`In uno spazio euclideo $\|\vu+\vv\|\le\|\vu\|+\|\vv\|$ e $\|\vu-\vv\|\le\|\vu\|+\|\vv\|$.`,
    idea: r`Carnot per il quadrato, Cauchy-Schwarz per il termine misto, poi si toglie il quadrato.`,
    steps: [
      { cue: r`Carnot`, body: r`$\|\vu+\vv\|^2=\|\vu\|^2+\|\vv\|^2+2\langle\vu,\vv\rangle$.` },
      { cue: r`Cauchy-Schwarz`, body: r`$\langle\vu,\vv\rangle\le\|\vu\|\,\|\vv\|$, quindi $\|\vu+\vv\|^2\le(\|\vu\|+\|\vv\|)^2$.` },
      { cue: r`Togliere il quadrato`, body: r`I due lati sono $\ge0$: $\|\vu+\vv\|\le\|\vu\|+\|\vv\|$. Per $\vu-\vv$ si applica a $\vu+(-\vv)$, con $\|-\vv\|=\|\vv\|$. $\blacksquare$` }
    ]
  },
  {
    id: 'G-ortogonale-indip', sez: 10, mark: '*', q: 'Lez. 11',
    titolo: 'Un sistema ortogonale è indipendente (Teorema 3)',
    enunciato: r`Ogni sistema ortogonale di vettori non nulli è linearmente indipendente.`,
    idea: r`Si fa il prodotto scalare di una combinazione nulla con un $\vv_j$: sopravvive solo $c_j\|\vv_j\|^2$.`,
    steps: [
      { cue: r`Per assurdo`, body: r`$\sum c_i\vv_i=\vzero$ con qualche $c_j\ne0$.` },
      { cue: r`Prodotto con $\vv_j$`, body: r`$0=\bigl\langle\sum c_i\vv_i,\vv_j\bigr\rangle=\sum c_i\langle\vv_i,\vv_j\rangle=c_j\|\vv_j\|^2$, perché i termini con $i\ne j$ sono nulli.` },
      { cue: r`La contraddizione`, body: r`$c_j\ne0$ dà $\|\vv_j\|=0$, cioè $\vv_j=\vzero$, contro l'ipotesi. $\blacksquare$` }
    ],
    note: r`Corollario: $n$ vettori non nulli a due a due ortogonali in uno spazio di dimensione $n$ sono una base.`
  },
  {
    id: 'G-fourier', sez: 10, mark: '*', q: 'Lez. 11',
    titolo: 'Coordinate in una base ortogonale (Teorema 4)',
    enunciato: r`Se $\{\vv_1,\dots,\vv_n\}$ è una base ortogonale di $V$, le coordinate di $\vv$ sono $c_i=\frac{\langle\vv,\vv_i\rangle}{\|\vv_i\|^2}$; in una base ortonormale $c_i=\langle\vv,\vv_i\rangle$.`,
    idea: r`Lo stesso trucco del Teorema 3: prodotto scalare con $\vv_j$, e resta un solo termine.`,
    steps: [
      { cue: r`Che cosa vuol dire «coordinate»?`, body: r`$\vv=\sum_i c_i\vv_i$.` },
      { cue: r`Come si isola $c_j$?`, body: r`$\langle\vv,\vv_j\rangle=\sum_i c_i\langle\vv_i,\vv_j\rangle=c_j\|\vv_j\|^2$, per l'ortogonalità.` },
      { cue: r`Si può dividere?`, body: r`Sì: i vettori di una base non sono nulli, quindi $\|\vv_j\|\ne0$. $\blacksquare$` }
    ],
    note: r`Chiesto in Parte C nel gennaio 2026. Si controlla ricomponendo $\vv=\sum c_i\vv_i$.`
  },
  {
    id: 'G-spettrale', sez: 10, mark: '*', q: 'Lez. 12',
    titolo: 'Teorema spettrale: autospazi ortogonali',
    enunciato: r`Una matrice reale è ortogonalmente diagonalizzabile se e solo se è simmetrica. Se $A$ è simmetrica, i suoi autovalori sono reali e autovettori relativi ad autovalori diversi sono ortogonali. (Negli appunti è dimostrata quest'ultima parte.)`,
    idea: r`$\langle A\vv,\vw\rangle$ calcolato in due modi: una volta con l'autovalore di $\vv$, una volta, spostando $A$ dall'altra parte, con quello di $\vw$.`,
    steps: [
      { cue: r`L'identità che serve`, body: r`$\langle A\vx,\vy\rangle=(A\vx)^T\vy=\vx^TA^T\vy=\langle A^T\vy,\vx\rangle$ per ogni matrice reale.` },
      { cue: r`Primo modo`, body: r`Con $A\vv=\lambda_1\vv$: $\langle A\vv,\vw\rangle=\lambda_1\langle\vv,\vw\rangle$.` },
      { cue: r`Secondo modo`, body: r`Con $A^T=A$ e $A\vw=\lambda_2\vw$: $\langle A\vv,\vw\rangle=\langle A\vw,\vv\rangle=\lambda_2\langle\vv,\vw\rangle$.` },
      { cue: r`Conclusione`, body: r`$(\lambda_2-\lambda_1)\langle\vv,\vw\rangle=0$ con $\lambda_1\ne\lambda_2$: $\langle\vv,\vw\rangle=0$. $\blacksquare$` }
    ],
    note: r`In pratica: autovettori di autovalori diversi sono già ortogonali; Gram-Schmidt serve solo dentro un autospazio di dimensione $\ge2$.`
  },
  {
    id: 'G-complemento', sez: 10, mark: '*', q: 'Lez. 14',
    titolo: r`Completamento ortogonale: $V=W\oplus W^\perp$ (Proposizione 2)`,
    enunciato: r`Se $W$ è un sottospazio di uno spazio euclideo $V$ di dimensione finita, $W^\perp$ è un sottospazio e $V=W\oplus W^\perp$; in particolare $\dim W^\perp=\dim V-\dim W$.`,
    idea: r`Esistenza con la proiezione ortogonale su $W$; unicità perché $W\cap W^\perp=\{\vzero\}$.`,
    steps: [
      { cue: r`$W^\perp$ è un sottospazio`, body: r`Se $\langle\vu,\vw\rangle=\langle\vv,\vw\rangle=0$ per ogni $\vw\in W$, allora $\langle\alpha\vu+\beta\vv,\vw\rangle=0$ per linearità.` },
      { cue: r`Esistenza della scrittura`, body: r`$\vw:=$ proiezione di $\vv$ su $W$, $\vw^\perp:=\vv-\vw$, che è ortogonale a tutto $W$.` },
      { cue: r`Unicità`, body: r`Da due scritture, $\tilde\vw-\vw=\vw^\perp-\tilde\vw^\perp\in W\cap W^\perp$.` },
      { cue: r`Perché $W\cap W^\perp=\{\vzero\}$?`, body: r`Un vettore in entrambi è ortogonale a sé stesso: $\langle\vx,\vx\rangle=0$, quindi $\vx=\vzero$. $\blacksquare$` }
    ],
    note: r`Per calcolarlo: se $W=\ker A$, $W^\perp=\operatorname{Row}(A)$; se $W=\operatorname{span}\{\vw_i\}$, $W^\perp$ è il nucleo della matrice con i $\vw_i$ come righe.`
  },

  /* ---------- Sezione 11 · Forme quadratiche ---------- */
  {
    id: 'G-segno-autovalori', sez: 11, mark: '*', q: 'Lez. 12bis',
    titolo: 'Definità e segno degli autovalori (Teorema 4)',
    enunciato: r`Una matrice simmetrica reale è definita positiva (negativa) se e solo se tutti i suoi autovalori sono $>0$ ($\lt0$), semidefinita se sono tutti $\ge0$ ($\le0$), indefinita se ne ha uno positivo e uno negativo.`,
    idea: r`Nella base ortonormale di autovettori la forma è $\lambda_1y_1^2+\dots+\lambda_ny_n^2$.`,
    steps: [
      { cue: r`Teorema spettrale`, body: r`$A=SDS^T$ con $S$ ortogonale e $D=\diag(\lambda_1,\dots,\lambda_n)$ reale.` },
      { cue: r`Spostare $S$`, body: r`$\langle S\mathbf a,\mathbf b\rangle=\langle\mathbf a,S^T\mathbf b\rangle$, quindi $Q(\vx)=\langle DS^T\vx,S^T\vx\rangle=Q_0(S^T\vx)$, con $Q_0(\vy)=\sum\lambda_iy_i^2$.` },
      { cue: r`Il segno di $Q_0$`, body: r`Una somma di quadrati con coefficienti $\lambda_i$ ha il segno dei $\lambda_i$.` },
      { cue: r`Perché vale anche per $Q$?`, body: r`$\vx\mapsto S^T\vx$ è biiettiva: $Q$ e $Q_0$ prendono gli stessi valori. $\blacksquare$` }
    ],
    note: r`Per una $2\times2$: $\det A>0$ definita (positiva se $a_{11}>0$), $\det A\lt0$ indefinita, $\det A=0$ semidefinita.`
  }
  ];

  /* Le tre fasce per l'esame (scelta nostra, non del prof, decisa il 07/12/2026).
     La Parte C chiede ogni volta un enunciato con dimostrazione, ma non c'è un elenco
     ufficiale: in fascia 1 vanno le dimostrazioni brevi e centrali, comprese le quattro
     già uscite; in fascia 2 l'enunciato esatto e l'idea; in fascia 3 basta saperli usare. */
  const FASCE = {
    1: ['G-trasp', 'G-struttura', 'G-inv1', 'G-prod', 'G-span', 'G-kerim', 'G-iniettiva', 'G-dip', 'G-nullita',
        'G-intersez', 'G-grassmann', 'G-simili', 'G-autospazio', 'G-lemma-autospazi', 'G-invarianza',
        'G-csb', 'G-ortogonale-indip', 'G-fourier', 'G-spettrale', 'G-segno-autovalori'],
    2: ['G-zero', 'G-rc', 'G-omog', 'G-inv2', 'G-cramer', 'G-comp', 'G-controimm', 'G-LAinv', 'G-rappr',
        'G-passaggio', 'G-trasf', 'G-sommaSub', 'G-diretta', 'G-detRango', 'G-diag', 'G-det-tr',
        'G-carnot', 'G-triangolare', 'G-complemento'],
    3: ['G-op', 'G-meg', 'G-rango', 'G-noncomm', 'G-somma', 'G-assiomi', 'G-tfa', 'G-basiKn', 'G-dipL',
        'G-rette3d', 'G-inclusione', 'G-normale', 'G-laplaceInv', 'G-regolaCramer', 'G-area']
  };
  // dimostrazioni già chieste nella Parte C (da data/esami.js)
  const USCITI = { 'G-grassmann': 'gennaio 2025', 'G-prod': 'febbraio 2025', 'G-simili': 'settembre 2025', 'G-fourier': 'gennaio 2026' };
  TEOREMI.forEach(function (t) {
    t.fascia = +Object.keys(FASCE).find(function (f) { return FASCE[f].indexOf(t.id) >= 0; });
    if (USCITI[t.id]) t.uscito = USCITI[t.id];
  });

  const AM = (window.AM = window.AM || {});
  AM.TEOREMI_GEO = TEOREMI;
})();
