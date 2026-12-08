/* ============================================================
   ripasso.js — schede del ripasso quotidiano di Geometria
   Tre tipi, oltre ai teoremi (teoremi.js) e ai quiz (quiz.js):
     def      definizione da dare con le parole del prof
     perche   domanda «perché?» o «come si vede?», da spiegare
     esempio  esempio da costruire e giustificare (Parte C)
   { id, sez, tipo, q, a, link, uscita }
     q       per def il termine, per gli altri la domanda
     a       la risposta (HTML con formule)
     link    dove sta nel sito, relativo a geometria/
     uscita  prova in cui è stata chiesta in Parte C
   Gli id non si cambiano e non si riusano: sono le chiavi dei
   progressi in localStorage (srs2:g:<id>).
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const RIPASSO = [

/* ================= DEFINIZIONI ================= */

/* --- Sezione 1 --- */
{ id: 'RD1', sez: 1, tipo: 'def', q: r`Matrice a scala`, link: 'sezioni/1-sistemi.html#scala',
  a: r`Sia $\ell_i$ il numero di zeri iniziali della riga $i$ (con $\ell_i=n$ se la riga è nulla). La matrice è a scala se gli $\ell_i$ crescono <strong>strettamente</strong> finché le righe sono non nulle, e le righe nulle stanno tutte in fondo.` },
{ id: 'RD2', sez: 1, tipo: 'def', q: r`Pivot e rango`, link: 'sezioni/1-sistemi.html#rango',
  a: r`Il pivot di una riga non nulla è il suo primo elemento non nullo. Il rango $r(A)$ è il numero di pivot di una riduzione a scala di $A$. Le incognite delle colonne con pivot sono di base, le altre $n-r$ sono libere.` },
{ id: 'RD3', sez: 1, tipo: 'def', q: r`Operazioni elementari sulle righe`, link: 'sezioni/1-sistemi.html#equivalenza',
  a: r`Scambiare due righe, $R_i\leftrightarrow R_k$; moltiplicare una riga per $\lambda\ne0$, $R_i\to\lambda R_i$; sommare a una riga un multiplo di un'altra, $R_i\to R_i+\lambda R_k$ con $i\ne k$. Due matrici legate da una successione finita di queste operazioni si dicono equivalenti per righe.` },

/* --- Sezione 2 --- */
{ id: 'RD4', sez: 2, tipo: 'def', q: r`Prodotto righe per colonne`, link: 'sezioni/2-matrici.html#prodotto',
  a: r`Se $A$ è $m\times n$ e $B$ è $n\times k$ (colonne di $A$ quante le righe di $B$), $AB$ è $m\times k$ e $[AB]_{ij}=\sum_{s=1}^{n}a_{is}b_{sj}$: riga $i$ di $A$ per colonna $j$ di $B$.` },
{ id: 'RD5', sez: 2, tipo: 'def', q: r`Inversa di una matrice quadrata`, link: 'sezioni/2-matrici.html#inversa', uscita: 'settembre 2025',
  a: r`$A$ quadrata di ordine $n$ si dice invertibile se esiste $B$ con $AB=BA=I_n$. Tale $B$, se esiste, è unica e si scrive $A^{-1}$.<br><span class="small muted">All'esame: «quadrata» e tutte e due le uguaglianze. L'unicità in una riga: se anche $B'$ va bene, $B=BI=B(AB')=(BA)B'=B'$.</span>` },
{ id: 'RD6', sez: 2, tipo: 'def', q: r`Trasposta`, link: 'sezioni/2-matrici.html#trasposta',
  a: r`$[A^{T}]_{ij}=a_{ji}$: si scambiano righe e colonne, e se $A$ è $m\times n$ allora $A^{T}$ è $n\times m$. Regola del prodotto: $(AB)^{T}=B^{T}A^{T}$, con l'ordine rovesciato.` },
{ id: 'RD7', sez: 2, tipo: 'def', q: r`Matrice totalmente ridotta`, link: 'sezioni/2-matrici.html#totridotta',
  a: r`È la matrice a scala in cui ogni pivot vale $1$ ed è l'unico elemento non nullo della sua colonna. Fra le matrici a scala equivalenti per righe ad $A$ ce n'è una sola così; la trova il MEG-J (MEG, normalizzazione, seconda eliminazione).` },

/* --- Sezione 3 --- */
{ id: 'RD8', sez: 3, tipo: 'def', q: r`Spazio vettoriale`, link: 'sezioni/3-spazi.html#spazi',
  a: r`Un insieme $V\ne\emptyset$ con una somma $\vu+\vv\in V$ e un prodotto per scalare $\lambda\vv\in V$ ($\lambda\in\K$) che soddisfano gli otto assiomi: (i) commutatività, (ii) associatività, (iii) esiste $\vzero$, (iv) esiste l'opposto, che riguardano solo la somma; (v) $\lambda(\vu+\vv)=\lambda\vu+\lambda\vv$, (vi) $(\lambda+\mu)\vv=\lambda\vv+\mu\vv$, (vii) $\lambda(\mu\vv)=(\lambda\mu)\vv$, (viii) $1\vv=\vv$.` },
{ id: 'RD9', sez: 3, tipo: 'def', q: r`Sottospazio di uno spazio vettoriale`, link: 'sezioni/3-spazi.html#sottospazio', uscita: 'settembre 2025',
  a: r`$W\subseteq V$, $W\ne\emptyset$, è un sottospazio se è chiuso rispetto alla somma ($\vu+\vv\in W$ per ogni $\vu,\vv\in W$) e al prodotto per scalare ($\lambda\vu\in W$ per ogni $\vu\in W$ e $\lambda\in\K$). Con $\lambda=0$ segue che $\vzero\in W$.` },
{ id: 'RD10', sez: 3, tipo: 'def', q: r`Combinazione lineare e span`, link: 'sezioni/3-spazi.html#combinazioni',
  a: r`$\vw$ è combinazione lineare di $\vv_1,\dots,\vv_n$ se $\vw=\alpha_1\vv_1+\dots+\alpha_n\vv_n$ per opportuni $\alpha_j\in\K$. Lo span $\operatorname{span}\{\vv_1,\dots,\vv_n\}$ è l'insieme di tutte le loro combinazioni lineari: è un sottospazio, il più piccolo che contiene i $\vv_j$.` },
{ id: 'RD11', sez: 3, tipo: 'def', q: r`Controimmagine`, link: 'sezioni/3-spazi.html#applicazioni',
  a: r`Data $f:X\to Y$ e $B\subseteq Y$, $f^{-1}(B):=\{x\in X:\ f(x)\in B\}$. Esiste sempre, anche quando $f$ non è invertibile: il simbolo non presuppone l'inversa. Il nucleo di una mappa lineare è la controimmagine di $\{\vzero\}$.` },

/* --- Sezione 5 --- */
{ id: 'RD12', sez: 5, tipo: 'def', q: r`Applicazione lineare`, link: 'sezioni/5-lineari.html#lineari-def',
  a: r`$V,W$ spazi vettoriali sullo stesso campo $\K$. $L:V\to W$ è lineare se è additiva, $L(\vu+\vv)=L(\vu)+L(\vv)$, e omogenea, $L(\lambda\vu)=\lambda L(\vu)$, per ogni $\vu,\vv\in V$ e $\lambda\in\K$.` },
{ id: 'RD13', sez: 5, tipo: 'def', q: r`Nucleo e immagine`, link: 'sezioni/5-lineari.html#nucleo',
  a: r`$\ker L:=\{\vv\in V:\ L(\vv)=\vzero\}\subseteq V$ e $\Imag L:=L(V)=\{L(\vv):\vv\in V\}\subseteq W$. Per una matrice, $\ker A$ è l'insieme delle soluzioni di $A\vx=\vzero$ e $\Imag A$ è lo span delle colonne.` },
{ id: 'RD14', sez: 5, tipo: 'def', q: r`Base e coordinate`, link: 'sezioni/5-lineari.html#base-def',
  a: r`$\vv_1,\dots,\vv_n$ sono una base di $V$ se ogni $\vv\in V$ si scrive in <strong>un solo</strong> modo come $\vv=c_1\vv_1+\dots+c_n\vv_n$. Il vettore $\mathbf c=(c_1,\dots,c_n)\in\K^n$ è il vettore delle coordinate di $\vv$. Equivale a: generatori e linearmente indipendenti.` },
{ id: 'RD15', sez: 5, tipo: 'def', q: r`Dimensione di uno spazio vettoriale`, link: 'sezioni/5-lineari.html#dimensione', uscita: 'febbraio 2025',
  a: r`Se $V$ ha una base di $n$ vettori, ogni base di $V$ ha $n$ vettori (teorema sulla dimensione): $n$ si chiama dimensione, $\dim V=n$. Per definizione $\dim\{\vzero\}=0$, e $\dim V=+\infty$ se nessun sistema finito di vettori genera $V$.<br><span class="small muted">Senza il teorema la definizione non avrebbe senso: va citato.</span>` },
{ id: 'RD16', sez: 5, tipo: 'def', q: r`Isomorfismo`, link: 'sezioni/5-lineari.html#isomorfismi',
  a: r`Una mappa lineare biettiva $L:V\to W$ fra spazi sullo stesso campo; la sua inversa è ancora un isomorfismo. $V$ e $W$ sono isomorfi se ne esiste uno. In dimensione finita: isomorfi $\iff$ stessa dimensione.` },
{ id: 'RD17', sez: 5, tipo: 'def', q: r`Vettori linearmente dipendenti e indipendenti`, link: 'sezioni/5-lineari.html#dip-def', uscita: 'gennaio 2025',
  a: r`$\vv_1,\dots,\vv_n$ sono linearmente dipendenti se esistono $c_1,\dots,c_n\in\K$ <strong>non tutti nulli</strong> con $c_1\vv_1+\dots+c_n\vv_n=\vzero$. Altrimenti sono indipendenti: l'unica combinazione che dà $\vzero$ è quella con tutti i coefficienti nulli.` },
{ id: 'RD18', sez: 5, tipo: 'def', q: r`Insieme di generatori`, link: 'sezioni/5-lineari.html#basi-span',
  a: r`$\vv_1,\dots,\vv_n$ generano $V$ se $\operatorname{span}\{\vv_1,\dots,\vv_n\}=V$, cioè se ogni vettore di $V$ è loro combinazione lineare (non necessariamente in modo unico).` },
{ id: 'RD19', sez: 5, tipo: 'def', q: r`Rango per righe e per colonne`, link: 'sezioni/5-lineari.html#righe-colonne',
  a: r`$\operatorname{Col}(A)\subseteq\K^m$ è lo span delle colonne, $\operatorname{Row}(A)\subseteq\K^n$ quello delle righe. Rango per colonne $=\dim\operatorname{Col}(A)$, per righe $=\dim\operatorname{Row}(A)$. Teorema: sono uguali, e valgono il numero di pivot.` },
{ id: 'RD20', sez: 5, tipo: 'def', q: r`Matrice rappresentativa rispetto a due basi`, link: 'sezioni/5-lineari.html#rappr-generale',
  a: r`$L:V\to W$, $B=\{\vv_1,\dots,\vv_n\}$ base di $V$, $C$ base di $W$. La matrice $A=M^{B}_{C}(L)$ ha come $j$-esima colonna le coordinate di $L(\vv_j)$ rispetto a $C$. Allora $\mathbf c=A\mathbf b$: coordinate di $L(\vv)$ in $C$ = $A$ per coordinate di $\vv$ in $B$.` },
{ id: 'RD21', sez: 5, tipo: 'def', q: r`Matrice di passaggio da $B$ a $\tilde B$`, link: 'sezioni/5-lineari.html#passaggio',
  a: r`La $j$-esima colonna di $S$ è il vettore delle coordinate di $\tilde\vv_j$ rispetto alla base vecchia $B$. Trasforma le coordinate nuove nelle vecchie: $\mathbf c=S\tilde{\mathbf c}$, e $\tilde{\mathbf c}=S^{-1}\mathbf c$.` },

/* --- Sezione 6 --- */
{ id: 'RD22', sez: 6, tipo: 'def', q: r`Rette incidenti, parallele, sghembe`, link: 'sezioni/6-posizione.html#metodo',
  a: r`Incidenti: si incontrano in un punto solo. Parallele: stanno in uno stesso piano e non hanno punti comuni (in senso largo anche coincidenti). Sghembe: nessun punto comune e non complanari; nel piano non esistono.` },
{ id: 'RD23', sez: 6, tipo: 'def', q: r`Prodotto scalare standard in $\R^n$ e ortogonalità`, link: 'sezioni/6-posizione.html#scalare',
  a: r`$\langle\vx,\vy\rangle:=\sum_{i=1}^{n}x_iy_i=\vx^{T}\vy$. Due vettori sono ortogonali, $\vx\perp\vy$, se $\langle\vx,\vy\rangle=0$.` },
{ id: 'RD24', sez: 6, tipo: 'def', q: r`Fascio di rette o di piani`, link: 'sezioni/6-posizione.html#fasci',
  a: r`Un insieme di rette o piani descritto da una o più equazioni con uno o più parametri. Il più usato: i piani per la retta $\pi_1=\pi_2=0$ sono $p\,\pi_1+q\,\pi_2=0$ con $p^2+q^2\ne0$.` },

/* --- Sezione 7 --- */
{ id: 'RD25', sez: 7, tipo: 'def', q: r`Somma di due sottospazi`, link: 'sezioni/7-grassmann.html#somma',
  a: r`$W_1+W_2:=\{\vw\in V:\ \vw=\vw_1+\vw_2\ \text{con}\ \vw_1\in W_1,\ \vw_2\in W_2\}$. È un sottospazio, il più piccolo che contiene $W_1$ e $W_2$; una base si ottiene dall'unione delle basi togliendo i vettori dipendenti.` },
{ id: 'RD26', sez: 7, tipo: 'def', q: r`Somma diretta`, link: 'sezioni/7-grassmann.html#diretta',
  a: r`Esterna: $U\oplus V$ è lo spazio delle coppie $(\vu,\vv)$ con le operazioni componente per componente. Interna: se $W_1\cap W_2=\{\vzero\}$ si scrive $W_1+W_2=W_1\oplus W_2$; ogni vettore si scrive allora in modo unico come $\vw_1+\vw_2$ e $\dim(W_1\oplus W_2)=\dim W_1+\dim W_2$.` },
{ id: 'RD27', sez: 7, tipo: 'def', q: r`Complemento di un sottospazio`, link: 'sezioni/7-grassmann.html#complementi',
  a: r`Un sottospazio $U\subset V$ tale che $W\oplus U=V$ in senso interno, cioè $W+U=V$ e $W\cap U=\{\vzero\}$. Non è unico: in $\R^2$ ogni retta per l'origine diversa da $W$ è un complemento della retta $W$.` },

/* --- Sezione 8 --- */
{ id: 'RD28', sez: 8, tipo: 'def', q: r`Minore complementare e cofattore`, link: 'sezioni/8-determinanti.html#laplace',
  a: r`$A_{ij}$ è la matrice ottenuta da $A$ cancellando la riga $i$ e la colonna $j$; il suo determinante è il minore complementare di $a_{ij}$. Il cofattore (complemento algebrico) è $C_{ij}:=(-1)^{i+j}\det A_{ij}$.` },
{ id: 'RD29', sez: 8, tipo: 'def', q: r`Minore di ordine $k$ e minore che orla`, link: 'sezioni/8-determinanti.html#kronecker',
  a: r`Un minore di ordine $k$ è il determinante di una sottomatrice $k\times k$ (la matrice può non essere quadrata). Un minore di ordine $p+1$ orla uno di ordine $p$ se ne contiene la sottomatrice. Servono per Kronecker: il rango è l'ordine massimo di un minore non nullo.` },
{ id: 'RD30', sez: 8, tipo: 'def', q: r`Matrici simili`, link: 'sezioni/8-determinanti.html#simili',
  a: r`$A,B$ di ordine $n$ sono simili se esiste $S$ invertibile di ordine $n$ con $B=S^{-1}AS$. Sono le matrici dello stesso endomorfismo in due basi diverse.` },
{ id: 'RD31', sez: 8, tipo: 'def', q: r`Endomorfismo e suo determinante`, link: 'sezioni/8-determinanti.html#endomorfismo',
  a: r`Un endomorfismo di $V$ è una mappa lineare $L:V\to V$. Se $\dim V\lt+\infty$, $\det L:=\det A$ con $A$ la matrice rappresentativa rispetto a una base usata sia in partenza sia in arrivo. Non dipende dalla base perché matrici simili hanno lo stesso determinante.` },

/* --- Sezione 9 --- */
{ id: 'RD32', sez: 9, tipo: 'def', q: r`Endomorfismo diagonalizzabile`, link: 'sezioni/9-diagonalizzazione.html#problema', uscita: 'gennaio 2026',
  a: r`Un endomorfismo $L:V\to V$, con $\dim V\lt+\infty$, è diagonalizzabile se esiste una base $B$ di $V$ rispetto a cui la matrice rappresentativa di $L$ è diagonale. Equivale a: esiste una base di $V$ fatta di autovettori di $L$.` },
{ id: 'RD33', sez: 9, tipo: 'def', q: r`Autovalore e autovettore`, link: 'sezioni/9-diagonalizzazione.html#autovettori',
  a: r`$L:V\to V$ lineare. Se $\vv\ne\vzero$ e $L(\vv)=\lambda\vv$, allora $\lambda$ è un autovalore di $L$ e $\vv$ un autovettore relativo a $\lambda$. Il vettore nullo non è mai un autovettore; l'autovalore $0$ invece è ammesso.` },
{ id: 'RD34', sez: 9, tipo: 'def', q: r`Matrice diagonalizzabile`, link: 'sezioni/9-diagonalizzazione.html#matrici',
  a: r`$A\in\M_{\K}(n,n)$ è diagonalizzabile su $\K$ se esistono $S$ invertibile e $D$ diagonale, entrambe in $\M_{\K}(n,n)$, con $S^{-1}AS=D$, cioè $A=SDS^{-1}$. Le colonne di $S$ sono autovettori, gli elementi di $D$ gli autovalori. «Diagonalizzabile» senza campo vuol dire su $\C$.` },
{ id: 'RD35', sez: 9, tipo: 'def', q: r`Autospazio`, link: 'sezioni/9-diagonalizzazione.html#polinomio',
  a: r`Se $\lambda$ è un autovalore di $A$, l'autospazio è $W_\lambda:=\ker(A-\lambda I)$: gli autovettori di $\lambda$ più il vettore nullo.` },
{ id: 'RD36', sez: 9, tipo: 'def', q: r`Polinomio caratteristico`, link: 'sezioni/9-diagonalizzazione.html#polinomio',
  a: r`$P_A(\lambda):=\det(A-\lambda I)$, un polinomio di grado $n$ in $\lambda$. Gli autovalori di $A$ sono le sue radici.<br><span class="small muted">Il prof usa $\det(A-\lambda I)$, non $\det(\lambda I-A)$: differiscono per il segno $(-1)^n$.</span>` },
{ id: 'RD37', sez: 9, tipo: 'def', q: r`Molteplicità algebrica e geometrica; autovalore regolare`, link: 'sezioni/9-diagonalizzazione.html#molteplicita',
  a: r`$m_a(\lambda_0)$ è la molteplicità di $\lambda_0$ come radice di $P_A$; $m_g(\lambda_0):=\dim\ker(A-\lambda_0I)$. Vale $1\le m_g\le m_a$. $\lambda_0$ è regolare se $m_g=m_a$, irregolare se $m_g\lt m_a$.` },
{ id: 'RD38', sez: 9, tipo: 'def', q: r`Traccia`, link: 'sezioni/9-diagonalizzazione.html#traccia',
  a: r`$\tr(A):=\sum_{i=1}^{n}a_{ii}$, la somma della diagonale principale. È uguale alla somma degli autovalori contati con molteplicità, e matrici simili hanno la stessa traccia.` },

/* --- Sezione 10 --- */
{ id: 'RD39', sez: 10, tipo: 'def', q: r`Forma bilineare`, link: 'sezioni/10-euclidei.html#forme-bilineari',
  a: r`$V$ spazio vettoriale reale. $L:V\times V\to\R$ è una forma bilineare se, tenendo fermo uno dei due argomenti, è lineare nell'altro: per ogni $\vv_0$ le mappe $\vv\mapsto L(\vv,\vv_0)$ e $\vv\mapsto L(\vv_0,\vv)$ sono lineari.` },
{ id: 'RD40', sez: 10, tipo: 'def', q: r`Prodotto scalare`, link: 'sezioni/10-euclidei.html#prodotto-scalare',
  a: r`Una forma bilineare $L:V\times V\to\R$ simmetrica, $L(\vu,\vv)=L(\vv,\vu)$, e definita positiva: $L(\vv,\vv)\ge0$ per ogni $\vv$, con $L(\vv,\vv)=0$ solo se $\vv=\vzero$.` },
{ id: 'RD41', sez: 10, tipo: 'def', q: r`Spazio euclideo`, link: 'sezioni/10-euclidei.html#prodotto-scalare',
  a: r`Uno spazio vettoriale reale $V$ dotato di un prodotto scalare: la coppia $(V,\langle\cdot,\cdot\rangle)$. Lo stesso $V$ con due prodotti scalari diversi dà due spazi euclidei diversi.` },
{ id: 'RD42', sez: 10, tipo: 'def', q: r`Norma e distanza`, link: 'sezioni/10-euclidei.html#norma',
  a: r`$\|\vv\|:=\sqrt{\langle\vv,\vv\rangle}$, e $\operatorname{dist}(\vu,\vv):=\|\vv-\vu\|$. La radice ha senso perché il prodotto scalare è definito positivo.` },
{ id: 'RD43', sez: 10, tipo: 'def', q: r`Vettori ortogonali e sistema ortogonale`, link: 'sezioni/10-euclidei.html#basi-ortogonali',
  a: r`$\vv\perp\vu$ se $\langle\vv,\vu\rangle=0$; il vettore nullo è ortogonale a tutti. Un sistema $\{\vv_1,\dots,\vv_k\}$ è ortogonale se $\vv_i\perp\vv_j$ per ogni $i\ne j$.` },
{ id: 'RD44', sez: 10, tipo: 'def', q: r`Base ortogonale, ortonormale, versore`, link: 'sezioni/10-euclidei.html#basi-ortogonali',
  a: r`Una base è ortogonale se è un sistema ortogonale, ortonormale se in più $\|\vv_i\|=1$ per ogni $i$: $\langle\vv_i,\vv_j\rangle=0$ per $i\ne j$ e $=1$ per $i=j$. Un versore è un vettore di norma $1$; si normalizza con $\vu=\vv/\|\vv\|$.` },
{ id: 'RD45', sez: 10, tipo: 'def', q: r`Proiezione ortogonale su una retta e coefficiente di Fourier`, link: 'sezioni/10-euclidei.html#proiezione',
  a: r`La proiezione di $\vv$ sulla retta $W=\operatorname{span}\{\vw\}$ è $\vv_0=\dfrac{\langle\vv,\vw\rangle}{\|\vw\|^2}\vw$; il numero $\dfrac{\langle\vv,\vw\rangle}{\|\vw\|^2}$ è il coefficiente di Fourier di $\vv$ rispetto a $\vw$. Il resto $\vv-\vv_0$ è ortogonale a $\vw$.` },
{ id: 'RD46', sez: 10, tipo: 'def', q: r`Angolo fra due vettori`, link: 'sezioni/10-euclidei.html#angolo',
  a: r`Per $\vv,\vw\ne\vzero$: $\widehat{(\vv,\vw)}:=\arccos\dfrac{\langle\vv,\vw\rangle}{\|\vv\|\,\|\vw\|}$. Cauchy-Schwarz garantisce che la frazione stia in $[-1,1]$.` },
{ id: 'RD47', sez: 10, tipo: 'def', q: r`Matrice ortogonale`, link: 'sezioni/10-euclidei.html#matrici-ortogonali', uscita: 'gennaio 2025',
  a: r`Una matrice quadrata $Q$ a elementi reali è ortogonale se $Q^{T}Q=I$. Equivale a: le colonne (o le righe) di $Q$ formano una base ortonormale di $\R^n$. Allora $Q^{-1}=Q^{T}$ e $\det Q=\pm1$.` },
{ id: 'RD48', sez: 10, tipo: 'def', q: r`Matrice ortogonalmente diagonalizzabile`, link: 'sezioni/10-euclidei.html#diag-ortogonale',
  a: r`$A$ reale quadrata è ortogonalmente diagonalizzabile se esiste $Q$ ortogonale con $Q^{T}AQ$ diagonale. Teorema spettrale: succede se e solo se $A$ è simmetrica.` },
{ id: 'RD49', sez: 10, tipo: 'def', q: r`Isometria`, link: 'sezioni/10-euclidei.html#isometrie',
  a: r`$V,U$ spazi euclidei. Un isomorfismo $L:V\to U$ che preserva il prodotto scalare, $\langle L(\vv_1),L(\vv_2)\rangle_U=\langle\vv_1,\vv_2\rangle_V$ per ogni $\vv_1,\vv_2$. Conserva quindi norme, distanze e angoli. In $\R^n$ con il prodotto standard le isometrie sono le $L_Q$ con $Q$ ortogonale.` },
{ id: 'RD50', sez: 10, tipo: 'def', q: r`Complemento ortogonale di un sottospazio`, link: 'sezioni/10-euclidei.html#complemento', uscita: 'febbraio 2025',
  a: r`$W$ sottospazio di uno spazio euclideo $V$: $W^\perp:=\{\vv\in V:\ \langle\vv,\vw\rangle=0\ \ \forall\,\vw\in W\}$. È un sottospazio, e in dimensione finita $W\oplus W^\perp=V$ e $(W^\perp)^\perp=W$.<br><span class="small muted">Nella Lezione 14 il prof lo chiama «completamento ortogonale»: è lo stesso oggetto.</span>` },
{ id: 'RD51', sez: 10, tipo: 'def', q: r`Orientazione`, link: 'sezioni/10-euclidei.html#orientazione',
  a: r`Due basi $B,\tilde B$ hanno la stessa orientazione se la matrice di passaggio $S$ da $B$ a $\tilde B$ ha $\det S>0$, orientazioni contrarie se $\det S\lt0$. Un automorfismo preserva l'orientazione se $\det L>0$.` },
{ id: 'RD52', sez: 10, tipo: 'def', q: r`Prodotto vettoriale`, link: 'sezioni/10-euclidei.html#vettoriale',
  a: r`$\vec u\times\vec v$ è l'unico $\vec w$ con: $\|\vec w\|=\|\vec u\|\,\|\vec v\|\sin\widehat{(\vec u,\vec v)}$, l'area del parallelogramma; $\vec w\perp\vec u$ e $\vec w\perp\vec v$; $\{\vec u,\vec v,\vec w\}$ orientata a mano destra se $\vec u,\vec v$ sono indipendenti. In coordinate è il «determinante» con $\vec\imath,\vec\jmath,\vec k$ nella prima riga.` },

/* --- Sezione 11 --- */
{ id: 'RD53', sez: 11, tipo: 'def', q: r`Forma quadratica`, link: 'sezioni/11-forme.html#definizione',
  a: r`Un polinomio omogeneo di secondo grado $Q:\R^n\to\R$: ogni termine ha grado esattamente $2$. Si scrive in un solo modo come $Q(\vx)=\langle A\vx,\vx\rangle$ con $A$ simmetrica.` },
{ id: 'RD54', sez: 11, tipo: 'def', q: r`Forma quadratica definita positiva (e le altre)`, link: 'sezioni/11-forme.html#segno', uscita: 'gennaio 2026',
  a: r`$A$ simmetrica e $Q(\vx)=\langle A\vx,\vx\rangle$ sono: definite positive se $Q(\vx)>0$ per ogni $\vx\ne\vzero$; semidefinite positive se $Q(\vx)\ge0$ per ogni $\vx$; indefinite se esistono $\vx',\vx''$ con $Q(\vx')>0$ e $Q(\vx'')\lt0$. Negative: con i segni rovesciati.` },

{ id: 'RD58', sez: 11, tipo: 'def', q: r`Segnatura di una forma quadratica`, link: 'sezioni/11-forme.html#segnatura-def',
  a: r`La terna $(n_+,n_-,n_0)$: quanti autovalori della matrice simmetrica $A$ sono positivi, negativi e nulli, contati con la loro molteplicità. Quindi $n_++n_-+n_0=n$.` },
{ id: 'RD59', sez: 11, tipo: 'def', q: r`Forma canonica metrica e forma canonica di Sylvester`, link: 'sezioni/11-forme.html#forma-sylvester',
  a: r`Metrica: nella base ortonormale di autovettori $Q=\lambda_1y_1^2+\dots+\lambda_ny_n^2$ (il cambio è un'isometria). Sylvester: con $z_j=\sqrt{|\lambda_j|}\,y_j$, in una base non più ortonormale, $Q=z_1^2+\dots+z_{n_+}^2-\bigl(z_{n_++1}^2+\dots+z_{n_++n_-}^2\bigr)$.` },

/* --- Sezione 12 --- */
{ id: 'RD55', sez: 12, tipo: 'def', q: r`Quadrica`, link: 'sezioni/12-quadriche.html#definizione',
  a: r`L'insieme $S=\{\vx\in\R^n:\ \langle\vx,A\vx\rangle+2\langle\vx,\vb\rangle+c=0\}$ con $A$ simmetrica e non nulla: forma quadratica + forma lineare + termine noto. In $\R^2$ si chiama conica.` },
{ id: 'RD56', sez: 12, tipo: 'def', q: r`Classificazione affine e metrica`, link: 'sezioni/12-quadriche.html#classificazione',
  a: r`Affine: si ammettono tutte le trasformazioni affini, e tutte le ellissi diventano $x^2+y^2=1$. Metrica: solo isometrie (traslazioni e rotazioni), che non cambiano le misure: la forma canonica di un'ellisse resta $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.` },
{ id: 'RD57', sez: 12, tipo: 'def', q: r`Centro di una quadrica`, link: 'sezioni/12-quadriche.html#centro',
  a: r`Un punto $\vx_0$ con $A\vx_0=-\vb$. Se esiste almeno un centro la quadrica è a centro. Se $\det A\ne0$ il centro c'è ed è unico; se $\det A=0$ può non esserci o essercene infiniti.` },

/* ================= PERCHÉ ================= */

/* --- Sezione 1 --- */
{ id: 'RP1', sez: 1, tipo: 'perche', q: r`Perché nell'operazione $R_i\to\lambda R_i$ si chiede $\lambda\ne0$?`, link: 'sezioni/1-sistemi.html#equivalenza',
  a: r`Perché ogni operazione elementare deve essere invertibile: solo così il sistema nuovo ha esattamente le soluzioni del vecchio. Con $\lambda=0$ un'equazione diventa $0=0$, sparisce, e si possono guadagnare soluzioni. L'inversa di $R_i\to\lambda R_i$ è $R_i\to\frac1\lambda R_i$.` },
{ id: 'RP2', sez: 1, tipo: 'perche', q: r`Come si vede dalla matrice ridotta che un sistema è impossibile?`, link: 'sezioni/1-sistemi.html#zeropivot',
  a: r`C'è un pivot nella colonna dei termini noti: una riga $[0\ \cdots\ 0\,|\,b]$ con $b\ne0$, cioè l'equazione $0=b$. Equivale a $r(A)\lt r(A|\vb)$.` },
{ id: 'RP3', sez: 1, tipo: 'perche', q: r`Un sistema compatibile ha $n$ incognite e rango $r$: quante soluzioni ha?`, link: 'sezioni/1-sistemi.html#rango',
  a: r`Se $r=n$ una sola; se $r\lt n$ infinite, con $n-r$ incognite libere ($\infty^{n-r}$ soluzioni). Su $\R$ o $\C$ non ci sono altre possibilità: un sistema lineare non ha mai esattamente due soluzioni.` },

/* --- Sezione 2 --- */
{ id: 'RP4', sez: 2, tipo: 'perche', q: r`Perché da $AB=AC$ non si può dedurre $B=C$?`, link: 'sezioni/2-matrici.html#patologie',
  a: r`Controesempio: $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\0&1\end{bmatrix}$, $C=0$. Allora $AB=0=AC$ ma $B\ne C$. Si «semplifica» solo se $A$ è invertibile, moltiplicando a sinistra per $A^{-1}$.` },
{ id: 'RP5', sez: 2, tipo: 'perche', q: r`Perché in generale $(A+B)^2\ne A^2+2AB+B^2$?`, link: 'sezioni/2-matrici.html#patologie',
  a: r`$(A+B)^2=A^2+AB+BA+B^2$, e $AB\ne BA$ in generale. La formula del quadrato vale solo se $A$ e $B$ commutano.` },
{ id: 'RP6', sez: 2, tipo: 'perche', q: r`Perché un sistema omogeneo è sempre compatibile, e quando ha soluzioni non banali?`, link: 'sezioni/2-matrici.html#omogenei',
  a: r`$\vx=\vzero$ è sempre una soluzione. Ce ne sono altre se e solo se $r(A)\lt n$, cioè se resta almeno un'incognita libera; succede sempre se ci sono più incognite che equazioni.` },
{ id: 'RP7', sez: 2, tipo: 'perche', q: r`Perché $(AB)^{-1}=B^{-1}A^{-1}$ e non $A^{-1}B^{-1}$?`, link: 'sezioni/3-spazi.html#prodotto',
  a: r`$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$, e allo stesso modo nell'altro ordine. Si toglie per prima l'ultima applicata, come calze e scarpe. Con $A^{-1}B^{-1}$ il conto si blocca su $ABA^{-1}B^{-1}$.` },
{ id: 'RP8', sez: 2, tipo: 'perche', q: r`Perché ogni soluzione di $A\vx=\vb$ è «una particolare + una dell'omogeneo»?`, link: 'sezioni/2-matrici.html#struttura',
  a: r`Se $A\vx_0=\vb$, allora $A\vx=\vb\iff A(\vx-\vx_0)=\vzero$: ogni soluzione è $\vx_0+\vv$ con $\vv\in\ker A$. Per questo il numero di parametri liberi dipende solo da $A$, non da $\vb$.` },

/* --- Sezione 3 --- */
{ id: 'RP9', sez: 3, tipo: 'perche', q: r`Perché ogni sottospazio contiene $\vzero$, e a che cosa serve saperlo?`, link: 'sezioni/3-spazi.html#sottospazio',
  a: r`Si prende un $\vu\in W$ (esiste perché $W\ne\emptyset$) e $\lambda=0$: $0\cdot\vu=\vzero\in W$. È il controllo più veloce: un piano che non passa per l'origine non è un sottospazio.` },
{ id: 'RP10', sez: 3, tipo: 'perche', q: r`Perché l'unione di due sottospazi in genere non è un sottospazio?`, link: 'sezioni/7-grassmann.html#unione',
  a: r`Asse $x$ ∪ asse $y$ in $\R^2$: $(1,0)+(0,1)=(1,1)$ non sta in nessuno dei due. L'unione è un sottospazio solo se uno dei due contiene l'altro. L'oggetto giusto è la somma $W_1+W_2$.` },
{ id: 'RP11', sez: 3, tipo: 'perche', q: r`Perché le soluzioni di $A\vx=\vb$ con $\vb\ne\vzero$ non formano un sottospazio?`, link: 'sezioni/3-spazi.html#omogeneo',
  a: r`$\vzero$ non è soluzione, perché $A\vzero=\vzero\ne\vb$; e la somma di due soluzioni risolve $A\vx=2\vb$. Sono un sottospazio traslato: $\vx_0+\ker A$.` },
{ id: 'RP12', sez: 3, tipo: 'perche', q: r`Come si dimostra $0\cdot\vv=\vzero$ dagli assiomi?`, link: 'sezioni/3-spazi.html#conseguenze',
  a: r`$0\vv=(0+0)\vv=0\vv+0\vv$ per la (vi). Sommando ai due membri l'opposto di $0\vv$, che esiste per la (iv), resta $\vzero=0\vv$.` },

/* --- Sezione 4 --- */
{ id: 'RP13', sez: 4, tipo: 'perche', q: r`Perché una matrice reale di ordine dispari ha sempre almeno un autovalore reale?`, link: 'sezioni/4-complessi.html#tfa',
  a: r`$P_A$ ha coefficienti reali e grado dispari. Le sue radici non reali vengono a coppie coniugate ($z$ e $\bar z$), quindi in numero pari: con $n$ dispari ne resta almeno una reale.` },
{ id: 'RP14', sez: 4, tipo: 'perche', q: r`Perché su $\C$ ogni matrice quadrata ha almeno un autovalore?`, link: 'sezioni/4-complessi.html#perche',
  a: r`Per il teorema fondamentale dell'algebra: $P_A$ ha grado $n\ge1$, quindi ha $n$ radici in $\C$ contate con molteplicità. Su $\R$ invece può non averne, come la rotazione $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$.` },

/* --- Sezione 5 --- */
{ id: 'RP15', sez: 5, tipo: 'perche', q: r`Perché $L(\vzero)=\vzero$ per ogni mappa lineare, e come si usa?`, link: 'sezioni/5-lineari.html#lineari-def',
  a: r`$L(\vzero)=L(0\cdot\vzero)=0\cdot L(\vzero)=\vzero$. È il test più rapido per scartare: $L(x,y)=(x+1,y)$ non è lineare perché $L(0,0)=(1,0)$.` },
{ id: 'RP16', sez: 5, tipo: 'perche', q: r`Perché nessuna mappa lineare $\R^3\to\R^2$ è iniettiva?`, link: 'sezioni/5-lineari.html#nullita',
  a: r`Rango + nullità: $\dim\ker L=3-r(L)\ge3-2=1$, quindi il nucleo non è $\{\vzero\}$. Allo stesso modo nessuna $\R^2\to\R^3$ è suriettiva: $r(L)\le2\lt3$.` },
{ id: 'RP17', sez: 5, tipo: 'perche', q: r`Perché $L$ lineare è iniettiva se e solo se $\ker L=\{\vzero\}$?`, link: 'sezioni/5-lineari.html#nucleo',
  a: r`Se $L(\vu)=L(\vv)$ allora $L(\vu-\vv)=\vzero$, cioè $\vu-\vv\in\ker L$: con il nucleo banale $\vu=\vv$. Viceversa, se $L$ è iniettiva solo $\vzero$ va in $\vzero=L(\vzero)$.` },
{ id: 'RP18', sez: 5, tipo: 'perche', q: r`Per una base di $\operatorname{Col}(A)$, perché si prendono le colonne di $A$ e non quelle della ridotta?`, link: 'sezioni/8-determinanti.html#kron-base',
  a: r`Le operazioni sulle righe cambiano lo spazio delle colonne, ma conservano le relazioni lineari fra le colonne. La ridotta dice <em>quali</em> colonne sono indipendenti (quelle con pivot); i vettori si prendono da $A$.` },
{ id: 'RP19', sez: 5, tipo: 'perche', q: r`Perché $\dim P_n=n+1$ e non $n$?`, link: 'sezioni/5-lineari.html#dimensione',
  a: r`La base è $1,x,\dots,x^n$: oltre alle $n$ potenze c'è la costante. Per esempio $P_2$, i polinomi $a+bx+cx^2$, ha tre coefficienti liberi.` },
{ id: 'RP20', sez: 5, tipo: 'perche', q: r`Perché la matrice di passaggio da $B$ a $\tilde B$ trasforma le coordinate <em>nuove</em> nelle vecchie?`, link: 'sezioni/5-lineari.html#passaggio',
  a: r`Le sue colonne sono i vettori nuovi scritti nella base vecchia. Quindi $S\tilde{\mathbf c}=\sum_j\tilde c_j\,(\text{coordinate di }\tilde\vv_j\text{ in }B)$, che sono le coordinate in $B$ di $\sum_j\tilde c_j\tilde\vv_j=\vv$. Per le nuove serve $S^{-1}$.` },
{ id: 'RP21', sez: 5, tipo: 'perche', q: r`Perché $n$ vettori indipendenti in uno spazio di dimensione $n$ sono già una base?`, link: 'sezioni/5-lineari.html#condizioni-base',
  a: r`Per le condizioni di base: un sistema indipendente con $\dim V$ elementi è una base, e non serve controllare che generi. In $\K^n$ basta quindi $\det[\vv_1|\cdots|\vv_n]\ne0$.` },

/* --- Sezione 6 --- */
{ id: 'RP22', sez: 6, tipo: 'perche', q: r`Come si capisce da $\vec u,\vec v,\vec b$ la posizione di due rette nello spazio?`, link: 'sezioni/6-posizione.html#rs-teorema',
  a: r`$l_1:\vec r_1+t\vec u$, $l_2:\vec r_2+s\vec v$, $\vec b=\vec r_2-\vec r_1$. $\vec u,\vec v$ dipendenti: parallele (distinte se $\vec u,\vec b$ sono indipendenti). $\vec u,\vec v,\vec b$ indipendenti: sghembe. $\vec u,\vec v$ indipendenti ma $\vec u,\vec v,\vec b$ dipendenti: incidenti.` },
{ id: 'RP23', sez: 6, tipo: 'perche', q: r`Perché $(a,b,c)$ è ortogonale al piano $ax+by+cz=d$?`, link: 'sezioni/6-posizione.html#normale',
  a: r`Se $P$ e $P'$ stanno nel piano, sottraendo le due equazioni si ha $\langle(a,b,c),\,P-P'\rangle=0$: $(a,b,c)$ è ortogonale a ogni vettore che sta nel piano.` },
{ id: 'RP24', sez: 6, tipo: 'perche', q: r`Nel fascio $p\,\pi_1+q\,\pi_2=0$ perché basta una sola condizione per trovare il piano?`, link: 'sezioni/6-posizione.html#fascio-retta',
  a: r`Perché $(p,q)$ e $(2p,2q)$ danno lo stesso piano: conta solo il rapporto $p:q$, cioè un parametro solo. Una condizione dà una relazione fra $p$ e $q$, e se ne sceglie una soluzione non nulla.` },

/* --- Sezione 7 --- */
{ id: 'RP25', sez: 7, tipo: 'perche', q: r`Perché due piani per l'origine di $\R^3$ si incontrano sempre almeno in una retta?`, link: 'sezioni/7-grassmann.html#grassmann',
  a: r`Grassmann: $\dim(U\cap W)=\dim U+\dim W-\dim(U+W)\ge2+2-3=1$, perché $U+W\subseteq\R^3$ ha dimensione al massimo $3$.` },
{ id: 'RP26', sez: 7, tipo: 'perche', q: r`Perché per la somma diretta si chiede $W_1\cap W_2=\{\vzero\}$?`, link: 'sezioni/7-grassmann.html#diretta',
  a: r`È ciò che rende unica la scrittura: se $\vw_1+\vw_2=\vw_1'+\vw_2'$, allora $\vw_1-\vw_1'=\vw_2'-\vw_2$ sta in $W_1\cap W_2=\{\vzero\}$. E Grassmann dà $\dim(W_1\oplus W_2)=\dim W_1+\dim W_2$.` },
{ id: 'RP27', sez: 7, tipo: 'perche', q: r`Come si trova una base di $U+W$, e perché l'unione delle basi non basta?`, link: 'sezioni/7-grassmann.html#somma-base',
  a: r`L'unione delle basi genera $U+W$, ma può essere dipendente: lo è esattamente quando $U\cap W\ne\{\vzero\}$. Si mettono i vettori in colonna e si tengono quelli delle colonne con pivot.` },

/* --- Sezione 8 --- */
{ id: 'RP28', sez: 8, tipo: 'perche', q: r`Perché $\det(\lambda A)=\lambda^n\det A$ e non $\lambda\det A$?`, link: 'sezioni/8-determinanti.html#definizione',
  a: r`Il determinante è lineare in ciascuna riga separatamente. $\lambda A$ ha tutte le $n$ righe moltiplicate per $\lambda$, e ognuna porta fuori un fattore $\lambda$.` },
{ id: 'RP29', sez: 8, tipo: 'perche', q: r`Perché $\det A\ne0$ se e solo se $A$ è invertibile?`, link: 'sezioni/8-determinanti.html#det-rango',
  a: r`Il MEG cambia il determinante solo per fattori non nulli (un segno negli scambi, $\lambda\ne0$), quindi $\det A\ne0\iff$ la ridotta ha $n$ pivot $\iff r(A)=n\iff A$ invertibile. Nell'altro verso, Binet: $\det A\cdot\det A^{-1}=\det I=1$.` },
{ id: 'RP30', sez: 8, tipo: 'perche', q: r`Due matrici con lo stesso determinante sono simili?`, link: 'sezioni/9-diagonalizzazione.html#non-basta',
  a: r`No. $I$ e $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ hanno lo stesso determinante, e anche lo stesso polinomio caratteristico $(1-\lambda)^2$, ma l'unica matrice simile a $I$ è $I$: $S^{-1}IS=I$. Il determinante uguale è necessario, non sufficiente.` },
{ id: 'RP31', sez: 8, tipo: 'perche', q: r`Che effetto hanno le tre operazioni del MEG sul determinante?`, link: 'sezioni/8-determinanti.html#con-meg',
  a: r`Scambio di due righe: cambia segno. $R_i\to\lambda R_i$: si moltiplica per $\lambda$. $R_i\to R_i+\lambda R_k$: non cambia. Alla fine il determinante di una matrice triangolare è il prodotto della diagonale.` },

/* --- Sezione 9 --- */
{ id: 'RP32', sez: 9, tipo: 'perche', q: r`Perché $\lambda$ è un autovalore se e solo se $\det(A-\lambda I)=0$?`, link: 'sezioni/9-diagonalizzazione.html#polinomio',
  a: r`$A\vx=\lambda\vx$ con $\vx\ne\vzero$ $\iff(A-\lambda I)\vx=\vzero$ ha soluzioni non banali $\iff A-\lambda I$ non è invertibile $\iff\det(A-\lambda I)=0$.` },
{ id: 'RP33', sez: 9, tipo: 'perche', q: r`$n$ autovalori distinti ⇒ diagonalizzabile. Vale il viceversa?`, link: 'sezioni/9-diagonalizzazione.html#criterio',
  a: r`No: $I$ ha il solo autovalore $1$ ed è diagonale. Autovalori distinti sono sufficienti, non necessari. Il criterio vero: tutti gli autovalori stanno nel campo e ognuno è regolare, $m_g=m_a$.` },
{ id: 'RP34', sez: 9, tipo: 'perche', q: r`Perché un autovalore semplice è sempre regolare?`, link: 'sezioni/9-diagonalizzazione.html#molteplicita',
  a: r`$1\le m_g\le m_a=1$, quindi $m_g=1=m_a$. Nel criterio di diagonalizzabilità vanno controllati solo gli autovalori multipli.` },
{ id: 'RP35', sez: 9, tipo: 'perche', q: r`A che cosa servono traccia e determinante dopo aver trovato gli autovalori?`, link: 'sezioni/9-diagonalizzazione.html#controlli',
  a: r`Sono controlli gratis: $\tr A=\lambda_1+\dots+\lambda_n$ e $\det A=\lambda_1\cdots\lambda_n$, con le molteplicità. Se non tornano, c'è un errore nel polinomio caratteristico.` },
{ id: 'RP36', sez: 9, tipo: 'perche', q: r`Perché nell'autospazio $W_\lambda$ non tutti i vettori sono autovettori?`, link: 'sezioni/9-diagonalizzazione.html#polinomio',
  a: r`$W_\lambda=\ker(A-\lambda I)$ contiene anche $\vzero$, che per definizione non è un autovettore. Gli autovettori di $\lambda$ sono $W_\lambda\setminus\{\vzero\}$.` },
{ id: 'RP37', sez: 9, tipo: 'perche', q: r`In $S^{-1}AS=D$ perché la colonna $j$ di $S$ deve essere un autovettore del $j$-esimo elemento di $D$?`, link: 'sezioni/9-diagonalizzazione.html#base',
  a: r`$S^{-1}AS=D$ equivale ad $AS=SD$. La colonna $j$ di $AS$ è $A\vv_j$, quella di $SD$ è $\lambda_j\vv_j$: quindi $A\vv_j=\lambda_j\vv_j$, nello stesso ordine.` },

/* --- Sezione 10 --- */
{ id: 'RP38', sez: 10, tipo: 'perche', q: r`Come si trovano le coordinate in una base ortogonale senza risolvere un sistema?`, link: 'sezioni/10-euclidei.html#fourier',
  a: r`$c_j=\dfrac{\langle\vv,\vv_j\rangle}{\|\vv_j\|^2}$, i coefficienti di Fourier. Si fa il prodotto scalare di $\vv=\sum_i c_i\vv_i$ con $\vv_j$: i termini con $i\ne j$ si annullano e resta $c_j\|\vv_j\|^2$. In una base ortonormale $c_j=\langle\vv,\vu_j\rangle$.` },
{ id: 'RP39', sez: 10, tipo: 'perche', q: r`Perché vettori non nulli e a due a due ortogonali sono indipendenti?`, link: 'sezioni/10-euclidei.html#basi-ortogonali',
  a: r`Se $\sum_i c_i\vv_i=\vzero$, il prodotto scalare con $\vv_j$ dà $c_j\|\vv_j\|^2=0$, e $\vv_j\ne\vzero$ obbliga $c_j=0$. Quindi $n$ vettori ortogonali non nulli in uno spazio di dimensione $n$ sono una base.` },
{ id: 'RP40', sez: 10, tipo: 'perche', q: r`Perché una matrice ortogonale ha $\det Q=\pm1$? Vale il viceversa?`, link: 'sezioni/10-euclidei.html#matrici-ortogonali',
  a: r`$1=\det I=\det(Q^{T}Q)=\det Q^{T}\det Q=(\det Q)^2$. Il viceversa è falso: $\begin{bmatrix}2&0\\0&1/2\end{bmatrix}$ ha determinante $1$ ma $Q^{T}Q=\begin{bmatrix}4&0\\0&1/4\end{bmatrix}\ne I$.` },
{ id: 'RP41', sez: 10, tipo: 'perche', q: r`Che cosa dice il teorema spettrale, e che cosa se ne ricava negli esercizi?`, link: 'sezioni/10-euclidei.html#spettrale',
  a: r`Una matrice reale è ortogonalmente diagonalizzabile se e solo se è simmetrica. Quindi una simmetrica ha autovalori tutti reali, è sempre diagonalizzabile, e autospazi di autovalori diversi sono ortogonali: basta una base ortonormale di ogni autospazio (Gram-Schmidt) per avere $Q$.` },
{ id: 'RP42', sez: 10, tipo: 'perche', q: r`Come si calcola $W^\perp$ in $\R^n$, e qual è il controllo?`, link: 'sezioni/10-euclidei.html#complemento-calcolo',
  a: r`Se $W=\operatorname{span}\{\vw_1,\dots,\vw_k\}$, basta l'ortogonalità ai generatori: $W^\perp=\ker M$, con $M$ la matrice che ha i $\vw_i$ come righe. Controllo: $\dim W^\perp=n-\dim W$.` },
{ id: 'RP43', sez: 10, tipo: 'perche', q: r`Quando vale l'uguaglianza in Cauchy-Schwarz?`, link: 'sezioni/10-euclidei.html#csb',
  a: r`$|\langle\vv,\vw\rangle|\le\|\vv\|\,\|\vw\|$, con l'uguale se e solo se $\vv,\vw$ sono linearmente dipendenti, cioè paralleli. È ciò che rende l'angolo ben definito.` },
{ id: 'RP44', sez: 10, tipo: 'perche', q: r`Perché Gram-Schmidt sottrae le proiezioni sui vettori già costruiti?`, link: 'sezioni/10-euclidei.html#gram-schmidt',
  a: r`Togliendo a $\vv_k$ le sue proiezioni sui vettori precedenti resta solo la parte ortogonale a loro. Lo span non cambia, perché si è sottratta una combinazione dei vettori precedenti. Se il resto è $\vzero$, $\vv_k$ dipendeva dai precedenti e si scarta.` },

/* --- Sezione 11 --- */
{ id: 'RP45', sez: 11, tipo: 'perche', q: r`Perché nella matrice di una forma quadratica il coefficiente misto va diviso a metà?`, link: 'sezioni/11-forme.html#definizione',
  a: r`In $\langle A\vx,\vx\rangle$ il termine $x_ix_j$ compare due volte, con $a_{ij}$ e con $a_{ji}$, che in una simmetrica sono uguali. Per $x^2+4xy+3y^2$: $A=\begin{bmatrix}1&2\\2&3\end{bmatrix}$, non con $4$.` },
{ id: 'RP46', sez: 11, tipo: 'perche', q: r`Perché un vettore di prova non dimostra che una forma è definita positiva?`, link: 'sezioni/11-forme.html#segno',
  a: r`$Q(\vx)>0$ per un vettore non dice nulla sugli altri: $Q=x^2-y^2$ ha $Q(1,0)=1>0$ ma è indefinita. I vettori di prova servono a dimostrare il contrario: un $\vx\ne\vzero$ con $Q(\vx)\le0$ dice che non è definita positiva.` },
{ id: 'RP47', sez: 11, tipo: 'perche', q: r`Sylvester per la definita negativa: perché i segni alternano invece di essere tutti negativi?`, link: 'sezioni/11-forme.html#sylvester',
  a: r`La condizione è $(-1)^k\Delta_k>0$: $\Delta_1\lt0$, $\Delta_2>0$, $\Delta_3\lt0$. $\Delta_2$ è il determinante di una $2\times2$ definita negativa, prodotto di due autovalori negativi, quindi positivo.` },
{ id: 'RP48', sez: 11, tipo: 'perche', q: r`Per una $2\times2$ simmetrica, come si legge il segno senza calcolare gli autovalori?`, link: 'sezioni/11-forme.html#due-per-due',
  a: r`$\det A=\lambda_1\lambda_2$. $\det A>0$: definita, positiva se $a_{11}>0$ e negativa se $a_{11}\lt0$. $\det A\lt0$: indefinita. $\det A=0$: semidefinita ma non definita.` },
{ id: 'RP49', sez: 11, tipo: 'perche', q: r`Una simmetrica con la diagonale positiva è definita positiva?`, link: 'sezioni/11-forme.html#segno',
  a: r`No: $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ ha $\det=-3\lt0$, è indefinita; infatti $Q(1,-1)=1-4+1=-2$. Vale solo il contrario: una definita positiva ha $a_{ii}=Q(\mathbf e_i)>0$.` },

{ id: 'RP56', sez: 11, tipo: 'perche', q: r`Perché per una matrice simmetrica la regola di Cartesio dà esattamente il numero degli autovalori positivi?`, link: 'sezioni/11-forme.html#cartesio',
  a: r`In generale i cambi di segno dei coefficienti sono solo un massimo per le radici positive, e la differenza è pari. Il polinomio caratteristico di una simmetrica ha tutte le radici reali (teorema spettrale), e con radici tutte reali il conto è esatto. Le negative si contano su $P_A(-\lambda)$.` },

/* --- Sezione 12 --- */
{ id: 'RP50', sez: 12, tipo: 'perche', q: r`Perché il centro si trova risolvendo $A\vx_0=-\vb$?`, link: 'sezioni/12-quadriche.html#centro',
  a: r`Con $\vx=\vx_0+\tilde\vx$ la parte lineare diventa $2\langle\tilde\vx,A\vx_0+\vb\rangle$: sparisce esattamente quando $A\vx_0=-\vb$. Senza parte lineare l'equazione non cambia scambiando $\tilde\vx$ con $-\tilde\vx$: $\vx_0$ è un centro di simmetria.` },
{ id: 'RP51', sez: 12, tipo: 'perche', q: r`Perché la parabola $y=x^2$ non ha centro?`, link: 'sezioni/12-quadriche.html#parabola',
  a: r`$x^2-y=0$: $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $\vb=(0,-\tfrac12)$. $A\vx_0=-\vb$ chiede $(x_0,0)=(0,\tfrac12)$: la seconda riga dice $0=\tfrac12$, impossibile.` },
{ id: 'RP52', sez: 12, tipo: 'perche', q: r`Autovalori di segno opposto in $\R^2$: che cosa decide fra iperbole e due rette incidenti?`, link: 'sezioni/12-quadriche.html#coniche',
  a: r`Il termine noto dopo la traslazione nel centro. $\lambda_1z_1^2+\lambda_2z_2^2+\tilde c=0$: con $\tilde c\ne0$ è un'iperbole, con $\tilde c=0$ si fattorizza in due rette incidenti.` },
{ id: 'RP53', sez: 12, tipo: 'perche', q: r`Iperboloide a una o a due falde: come si distinguono?`, link: 'sezioni/12-quadriche.html#una-o-due-falde',
  a: r`Si sistema l'equazione con due quadrati $+$, uno $-$ (moltiplicando per $-1$ se serve) e il numero a destra: $x^2+y^2-z^2=d$. $d>0$ una falda, $d=0$ cono, $d\lt0$ due falde. Perché: a quota $z$ resta $x^2+y^2=z^2+d$, che con $d>0$ c'è sempre (un pezzo), con $d\lt0$ manca finché $z^2\lt-d$ (un buco in mezzo, due pezzi). Scorciatoia equivalente: $\tilde c\det A>0$ una falda, $\tilde c\det A\lt0$ due.` },
{ id: 'RP54', sez: 12, tipo: 'perche', q: r`In $\R^3$ basta il segno di $\det A$ per capire il tipo di quadrica?`, link: 'sezioni/12-quadriche.html#schema-quadriche',
  a: r`No: $\det A>0$ va bene sia per autovalori $1,1,1$ (definita) sia per $1,-1,-1$ (indefinita). In $\R^2$ invece $\det A>0$ dice già che gli autovalori sono concordi. In $\R^3$ servono gli autovalori o Sylvester.` },
{ id: 'RP55', sez: 12, tipo: 'perche', q: r`Quando una quadrica di $\R^3$ è di rotazione, e qual è l'asse?`, link: 'sezioni/12-quadriche.html#rotazione',
  a: r`Quando $A$ ha un autovalore doppio non nullo (o triplo), oppure $\lambda=0$ doppio con la quadrica a centro. Con un autovalore doppio non nullo l'asse è unico: la retta per il centro nella direzione dell'autovettore dell'autovalore semplice.` },

/* ================= ESEMPI DA COSTRUIRE ================= */

{ id: 'RE1', sez: 2, tipo: 'esempio', q: r`Due matrici $A,B$ con $AB\ne BA$`, link: 'sezioni/2-matrici.html#patologie',
  a: r`$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$: $AB=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ e $BA=\begin{bmatrix}0&0\\0&1\end{bmatrix}$.` },
{ id: 'RE2', sez: 2, tipo: 'esempio', q: r`Una matrice non nulla con $A^2=0$`, link: 'sezioni/2-matrici.html#patologie',
  a: r`$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$: $A^2=\begin{bmatrix}0&0\\0&0\end{bmatrix}$. Non è invertibile (se lo fosse, $A=A^{-1}A^2=0$), il suo unico autovalore è $0$ e non è diagonalizzabile: sarebbe simile alla matrice nulla, quindi nulla.` },
{ id: 'RE3', sez: 3, tipo: 'esempio', q: r`Un sottoinsieme di $\R^2$ chiuso per la somma ma non per il prodotto per scalare, e uno con il contrario`, link: 'sezioni/3-spazi.html#sottospazio',
  a: r`Il primo quadrante $\{x\ge0,\ y\ge0\}$: la somma resta dentro, ma $(-1)\cdot(1,0)=(-1,0)$ esce. L'unione degli assi $\{xy=0\}$: $\lambda(x,y)$ resta dentro, ma $(1,0)+(0,1)=(1,1)$ esce. Nessuno dei due è un sottospazio.` },
{ id: 'RE4', sez: 5, tipo: 'esempio', q: r`Una mappa lineare suriettiva ma non biiettiva`, link: 'sezioni/5-lineari.html#nucleo', uscita: 'gennaio 2025',
  a: r`$L:\R^3\to\R^2$, $L(x,y,z)=(x,y)$. Lineare: è $L_A$ con $A=\begin{bmatrix}1&0&0\\0&1&0\end{bmatrix}$. Suriettiva: $(a,b)=L(a,b,0)$. Non iniettiva: $L(0,0,1)=(0,0)=L(\vzero)$, cioè $\ker L=\operatorname{span}\{\mathbf e_3\}\ne\{\vzero\}$. Controllo: $r(L)+\dim\ker L=2+1=3$.` },
{ id: 'RE5', sez: 5, tipo: 'esempio', q: r`Una mappa lineare iniettiva ma non suriettiva`, link: 'sezioni/5-lineari.html#nucleo',
  a: r`$L:\R^2\to\R^3$, $L(x,y)=(x,y,0)$. Iniettiva: $L(x,y)=\vzero\Rightarrow x=y=0$, quindi $\ker L=\{\vzero\}$. Non suriettiva: $\Imag L$ è il piano $z=0$, e $(0,0,1)$ non ci sta.` },
{ id: 'RE6', sez: 5, tipo: 'esempio', q: r`Una matrice con $\ker A=\Imag A$`, link: 'sezioni/5-lineari.html#nullita',
  a: r`$A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $A(x,y)=(y,0)$. $\ker A=\{y=0\}=\operatorname{span}\{\mathbf e_1\}$ e $\Imag A=\operatorname{span}\{(1,0)\}$: lo stesso sottospazio. Controllo: $\dim\ker+\dim\Imag=1+1=2$.` },
{ id: 'RE7', sez: 5, tipo: 'esempio', q: r`Uno spazio vettoriale di dimensione infinita`, link: 'sezioni/5-lineari.html#dimensione', uscita: 'settembre 2025',
  a: r`$P$, i polinomi di ogni grado. Dati $p_1,\dots,p_k$, sia $d$ il grado massimo: ogni loro combinazione ha grado $\le d$, quindi $x^{d+1}$ non è nel loro span. Nessun sistema finito genera $P$, quindi $\dim P=+\infty$. In altro modo: $P\supset P_n$ per ogni $n$, e $\dim P_n=n+1$.` },
{ id: 'RE8', sez: 5, tipo: 'esempio', q: r`Tre vettori di $\R^3$ dipendenti ma a due a due indipendenti`, link: 'sezioni/5-lineari.html#dip-def',
  a: r`$(1,0,0)$, $(0,1,0)$, $(1,1,0)$: nessuno è multiplo di un altro, ma il terzo è la somma dei primi due, $\vv_1+\vv_2-\vv_3=\vzero$. Stanno tutti nel piano $z=0$.` },
{ id: 'RE9', sez: 6, tipo: 'esempio', q: r`Due rette sghembe`, link: 'sezioni/6-posizione.html#rs-casi',
  a: r`$l_1:(t,0,0)$ e $l_2:(0,s,1)$. Direzioni $(1,0,0)$ e $(0,1,0)$: non parallele. Punti comuni: $(t,0,0)=(0,s,1)$ chiede $0=1$, impossibile. Né parallele né incidenti: sghembe. Con il criterio: $\vec u=(1,0,0)$, $\vec v=(0,1,0)$, $\vec b=(0,0,1)$ sono indipendenti.` },
{ id: 'RE10', sez: 7, tipo: 'esempio', q: r`Due rette $U,W$ per l'origine di $\R^3$ con $U+W$ uguale al piano $x+y+z=0$`, link: 'sezioni/7-grassmann.html#somma', uscita: 'gennaio 2026',
  a: r`$U=\operatorname{span}\{(1,-1,0)\}$, $W=\operatorname{span}\{(0,1,-1)\}$. Entrambi i vettori soddisfano $x+y+z=0$, quindi $U+W\subseteq\pi$. Non sono paralleli, quindi $U\cap W=\{\vzero\}$ e $\dim(U+W)=1+1=2=\dim\pi$: un sottospazio di $\pi$ con la stessa dimensione è $\pi$.` },
{ id: 'RE11', sez: 7, tipo: 'esempio', q: r`Una somma diretta di due sottospazi che dà tutto $\R^4$`, link: 'sezioni/7-grassmann.html#diretta',
  a: r`$U=\operatorname{span}\{\mathbf e_1,\mathbf e_2\}$, $W=\operatorname{span}\{\mathbf e_3,\mathbf e_4\}$. $U\cap W=\{\vzero\}$ (un vettore di entrambi ha tutte le componenti nulle) e $\dim U+\dim W=4$, quindi $U\oplus W=\R^4$.` },
{ id: 'RE12', sez: 9, tipo: 'esempio', q: r`Una matrice $3\times3$ con tre autospazi distinti`, link: 'sezioni/9-diagonalizzazione.html#esempi-parte-c', uscita: 'febbraio 2025',
  a: r`$A=\diag(1,2,3)$. È triangolare, quindi gli autovalori sono $1,2,3$, distinti; gli autospazi sono $\operatorname{span}\{\mathbf e_1\}$, $\operatorname{span}\{\mathbf e_2\}$, $\operatorname{span}\{\mathbf e_3\}$, tre rette diverse.` },
{ id: 'RE13', sez: 9, tipo: 'esempio', q: r`Una matrice $2\times2$ diagonalizzabile su $\C$ ma non su $\R$`, link: 'sezioni/9-diagonalizzazione.html#esempi-parte-c', uscita: 'gennaio 2026',
  a: r`La rotazione $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. $P_A(\lambda)=\lambda^2+1$, autovalori $\pm i$. Non sono reali, quindi su $\R$ non ci sono autovettori e $A$ non è diagonalizzabile. Su $\C$ sono due autovalori distinti di una $2\times2$, quindi è diagonalizzabile.` },
{ id: 'RE14', sez: 9, tipo: 'esempio', q: r`Una matrice non diagonalizzabile, su nessun campo`, link: 'sezioni/9-diagonalizzazione.html#esempi-parte-c',
  a: r`$A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. Triangolare: l'unico autovalore è $1$, con $m_a(1)=2$. $A-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ ha rango $1$, quindi $m_g(1)=2-1=1\lt2$: irregolare.` },
{ id: 'RE15', sez: 9, tipo: 'esempio', q: r`Una matrice $3\times3$ con un autovalore irregolare`, link: 'sezioni/9-diagonalizzazione.html#molteplicita',
  a: r`$A=\begin{bmatrix}2&1&0\\0&2&0\\0&0&3\end{bmatrix}$. $P_A(\lambda)=(2-\lambda)^2(3-\lambda)$, quindi $m_a(2)=2$. $A-2I=\begin{bmatrix}0&1&0\\0&0&0\\0&0&1\end{bmatrix}$ ha rango $2$, quindi $m_g(2)=3-2=1\lt2$: non diagonalizzabile.` },
{ id: 'RE16', sez: 9, tipo: 'esempio', q: r`Due matrici con lo stesso polinomio caratteristico ma non simili`, link: 'sezioni/9-diagonalizzazione.html#non-basta',
  a: r`$I$ e $\begin{bmatrix}1&1\\0&1\end{bmatrix}$: entrambe hanno $P(\lambda)=(1-\lambda)^2$. Ma $S^{-1}IS=I$ per ogni $S$: l'unica matrice simile a $I$ è $I$.` },
{ id: 'RE17', sez: 9, tipo: 'esempio', q: r`Una matrice $2\times2$ diagonalizzabile, non diagonale, con un solo autovalore`, link: 'sezioni/9-diagonalizzazione.html#criterio',
  a: r`<strong>Non esiste.</strong> Se l'unico autovalore è $\lambda$ e $A$ è diagonalizzabile, allora $D=\lambda I$ e $A=S(\lambda I)S^{-1}=\lambda I$, che è diagonale. All'esame una richiesta impossibile va dimostrata impossibile.` },
{ id: 'RE18', sez: 10, tipo: 'esempio', q: r`Una base ortonormale di $\R^2$ non fatta di multipli della canonica, e le coordinate di $(2,1)$`, link: 'sezioni/10-euclidei.html#fourier', uscita: 'febbraio 2025',
  a: r`$\vu_1=\tfrac1{\sqrt2}(1,1)$, $\vu_2=\tfrac1{\sqrt2}(1,-1)$. $\langle\vu_1,\vu_2\rangle=\tfrac12(1-1)=0$ e $\|\vu_1\|^2=\|\vu_2\|^2=\tfrac12(1+1)=1$: due vettori ortonormali di $\R^2$, quindi una base. Coordinate: $c_1=\langle(2,1),\vu_1\rangle=\tfrac3{\sqrt2}$, $c_2=\langle(2,1),\vu_2\rangle=\tfrac1{\sqrt2}$. Controllo: $\tfrac32(1,1)+\tfrac12(1,-1)=(2,1)$.` },
{ id: 'RE19', sez: 10, tipo: 'esempio', q: r`Una matrice $3\times3$ non diagonale, ortogonalmente diagonalizzabile, con un autovalore multiplo`, link: 'sezioni/10-euclidei.html#esempi-spettrale', uscita: 'settembre 2025',
  a: r`$A=\begin{bmatrix}3&0&2\\0&1&0\\2&0&3\end{bmatrix}$: simmetrica, quindi ortogonalmente diagonalizzabile per il teorema spettrale. $P_A(\lambda)=(1-\lambda)\big[(3-\lambda)^2-4\big]=(1-\lambda)^2(5-\lambda)$: autovalore $1$ doppio e $5$. Controllo: $\tr A=7=1+1+5$, $\det A=5=1\cdot1\cdot5$.` },
{ id: 'RE20', sez: 10, tipo: 'esempio', q: r`Una matrice con determinante $1$ che non è ortogonale`, link: 'sezioni/10-euclidei.html#matrici-ortogonali',
  a: r`$\begin{bmatrix}2&0\\0&1/2\end{bmatrix}$: $\det=1$, ma la prima colonna ha norma $2$, quindi le colonne non sono ortonormali e $Q^{T}Q=\diag(4,\tfrac14)\ne I$.` },
{ id: 'RE21', sez: 10, tipo: 'esempio', q: r`Un prodotto scalare su $\R^2$ diverso da quello standard`, link: 'sezioni/10-euclidei.html#prodotto-scalare',
  a: r`$\langle\vx,\vy\rangle:=2x_1y_1+x_2y_2$. Bilineare: fissato un argomento è lineare nell'altro. Simmetrico: scambiando $\vx,\vy$ non cambia. Definito positivo: $\langle\vx,\vx\rangle=2x_1^2+x_2^2>0$ per $\vx\ne\vzero$. Qui $\|(1,0)\|=\sqrt2$.` },
{ id: 'RE22', sez: 10, tipo: 'esempio', q: r`Una forma bilineare simmetrica che non è un prodotto scalare`, link: 'sezioni/10-euclidei.html#prodotto-scalare',
  a: r`$L(\vx,\vy):=x_1y_1-x_2y_2$ su $\R^2$. È bilineare e simmetrica, ma $L((0,1),(0,1))=-1\lt0$: non è definita positiva.` },
{ id: 'RE23', sez: 10, tipo: 'esempio', q: r`Un'isometria di $\R^2$ che inverte l'orientazione`, link: 'sezioni/10-euclidei.html#orientazione',
  a: r`La simmetria $(x,y)\mapsto(x,-y)$, matrice $\diag(1,-1)$. Le colonne sono ortonormali, quindi è ortogonale e conserva il prodotto scalare; $\det=-1\lt0$, quindi inverte l'orientazione.` },
{ id: 'RE24', sez: 11, tipo: 'esempio', q: r`Una forma quadratica su $\R^2$, non nulla, semidefinita positiva ma non definita`, link: 'sezioni/11-forme.html#segno', uscita: 'gennaio 2025',
  a: r`$Q(x,y)=x^2$. Non nulla: $Q(1,0)=1$. Semidefinita positiva: $x^2\ge0$ per ogni $(x,y)$. Non definita: $Q(0,1)=0$ con $(0,1)\ne\vzero$. Matrice $\diag(1,0)$, autovalori $1$ e $0$.` },
{ id: 'RE25', sez: 11, tipo: 'esempio', q: r`Una forma quadratica indefinita su $\R^2$`, link: 'sezioni/11-forme.html#segno',
  a: r`$Q(x,y)=xy$: $Q(1,1)=1>0$ e $Q(1,-1)=-1\lt0$. Matrice $\begin{bmatrix}0&1/2\\1/2&0\end{bmatrix}$, $\det=-\tfrac14\lt0$: autovalori $\pm\tfrac12$.` },
{ id: 'RE26', sez: 11, tipo: 'esempio', q: r`Una forma quadratica definita negativa su $\R^3$`, link: 'sezioni/11-forme.html#sylvester',
  a: r`$Q=-x^2-y^2-z^2$, matrice $-I$: $Q(\vx)=-\|\vx\|^2\lt0$ per $\vx\ne\vzero$. Con Sylvester: $\Delta_1=-1$, $\Delta_2=1$, $\Delta_3=-1$, segni alterni.` },
{ id: 'RE29', sez: 11, tipo: 'esempio', q: r`Una forma quadratica su $\R^3$ con segnatura $(1,1,1)$`, link: 'sezioni/11-forme.html#segnatura-def',
  a: r`$Q(x,y,z)=x^2-y^2$, con matrice $\operatorname{diag}(1,-1,0)$: gli autovalori sono $1$, $-1$, $0$, uno per segno. È già in forma di Sylvester, ed è indefinita: $Q(1,0,0)=1$, $Q(0,1,0)=-1$.` },
{ id: 'RE27', sez: 12, tipo: 'esempio', q: r`Una conica senza centro e una con infiniti centri`, link: 'sezioni/12-quadriche.html#centro',
  a: r`Senza centro: la parabola $y=x^2$, dove $A\vx_0=-\vb$ chiede $0=\tfrac12$. Infiniti centri: $(x-y)^2=1$, due rette parallele; $A=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$, $\vb=\vzero$, e i centri sono $\ker A$, la retta $y=x$.` },
{ id: 'RE28', sez: 12, tipo: 'esempio', q: r`Una quadrica di rotazione`, link: 'sezioni/12-quadriche.html#rotazione',
  a: r`$x^2+y^2+2z^2=1$: autovalori $1,1,2$, con $1$ doppio non nullo. Centro nell'origine: è un ellissoide di rotazione, con asse l'asse $z$, autospazio dell'autovalore semplice $2$.` }

  ];

  const AM = (window.AM = window.AM || {});
  AM.RIPASSO_GEO = RIPASSO;
})();
