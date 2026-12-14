/* ============================================================
   quesiti.js — i 66 Quesiti Teorici della PRIMA PARTE
   con risposta modello (la traccia che scriveresti all'esame)
   Fonte: "Quesiti Teorici AM1" — Prof. G. Meglioli, a.a. 2026/27
   mark "*" = contiene dimostrazione richiesta allo scritto
   mark "**" = dimostrazione richiesta solo all'orale
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const Q = [
/* ---------- Sezione 1: numeri reali e complessi ---------- */
{ id: '1.1', sez: 1, t: r`Definire gli insiemi numerici $\N,\Z,\Q$. Come si eseguono somma e prodotto in $\Q$? Come sono ordinati gli elementi di $\Q$?`,
  a: r`$\N=\{0,1,2,3,\dots\}$ numeri naturali; $\Z=\{\dots,-2,-1,0,1,2,\dots\}$ interi relativi, ottenuti da $\N$ aggiungendo gli opposti; $$\Q=\left\{\frac mn\;:\;m\in\Z,\ n\in\Z\setminus\{0\}\right\},$$ dove $\frac mn=\frac{m'}{n'}$ se e solo se $mn'=m'n$ (le frazioni equivalenti individuano lo stesso razionale).<br><br><strong>Operazioni:</strong> $$\frac mn+\frac pq=\frac{mq+np}{nq},\qquad \frac mn\cdot\frac pq=\frac{mp}{nq}.$$ <strong>Ordinamento:</strong> supposti $n,q>0$, $$\frac mn\le\frac pq\iff mq\le np.$$ È un ordinamento <em>totale</em> (due razionali sono sempre confrontabili) e <em>denso</em>: fra due razionali distinti ce n'è sempre un altro, per esempio la media aritmetica. Valgono le inclusioni $\N\subset\Z\subset\Q$.` },

{ id: '1.2', sez: 1, t: r`Cosa si intende per allineamento decimale? Di che tipo può essere? Qual è il collegamento tra $\Q$ e gli allineamenti decimali? E quello tra $\Q$ e i punti di una retta?`,
  a: r`Un <strong>allineamento decimale</strong> è una scrittura $\pm\,c_0,c_1c_2c_3\dots$ con $c_0\in\N$ e $c_i\in\{0,\dots,9\}$. Può essere:<ul><li><strong>finito</strong> (es. $1{,}25$);</li><li><strong>infinito periodico</strong> (es. $0{,}\overline3=\frac13$);</li><li><strong>infinito non periodico</strong> (es. $0{,}101001000\dots$).</li></ul>
<strong>Legame con $\Q$:</strong> eseguendo la divisione euclidea fra numeratore e denominatore, ogni razionale dà un allineamento finito o infinito periodico; viceversa ogni allineamento finito o periodico è un razionale. Dunque $$\Q\;\longleftrightarrow\;\{\text{allineamenti finiti o periodici}\}.$$ Convenzione: si escludono gli allineamenti con periodo $9$, perché $0,\overline9=1$ rappresenterebbe due volte lo stesso numero.<br><br><strong>Legame con la retta:</strong> fissati origine e unità di misura, ogni razionale individua un punto della retta, ma <em>non</em> viceversa: la diagonale del quadrato di lato $1$ ha lunghezza $\sqrt2\notin\Q$. $\Q$ lascia quindi dei «buchi» sulla retta, ed è proprio questo a rendere necessario $\R$.` },

{ id: '1.3', sez: 1, t: r`Dare la definizione di $\R$. Qual è il legame tra $\R$ e i punti di una retta?`,
  a: r`$$\R:=\{\text{tutti gli allineamenti decimali: finiti, infiniti periodici e infiniti non periodici}\}.$$ Gli elementi di $\R\setminus\Q$ (allineamenti infiniti non periodici) si dicono <strong>numeri irrazionali</strong>; per esempio $\sqrt2$, $e$, $\pi$.<br><br>$\R$ è un campo ordinato che estende $\Q$ e, a differenza di $\Q$, è <strong>completo</strong>. Il legame con la retta è una <em>corrispondenza biunivoca</em>: fissati un'origine $O$ e un'unità di misura, a ogni numero reale corrisponde uno e un solo punto della retta e viceversa. Per questo $\R$ si chiama <strong>retta reale</strong>: non ha buchi.` },

{ id: '1.4', sez: 1, mark: '**', teo: 'T-par', t: r`Enunciare e dimostrare il teorema sulla parità dei quadrati.`,
  a: r`<strong>Enunciato.</strong> Sia $m\in\Z$. Allora $m$ è pari $\iff m^2$ è pari (equivalentemente: $m$ è dispari $\iff m^2$ è dispari).<br><br>La dimostrazione completa è nella pagina <em>Teoremi</em>: verso diretto per calcolo diretto, verso inverso per <strong>contrapposizione</strong>.` },

{ id: '1.5', sez: 1, mark: '*', teo: 'T01', t: r`Dimostrare che il numero $\sqrt2$ è irrazionale.`,
  a: r`<strong>Enunciato.</strong> Non esiste $q\in\Q$ con $q^2=2$.<br><br>Dimostrazione <em>per assurdo</em>: si suppone $\sqrt2=\frac mn$ con $m,n$ coprimi, si ottiene $m^2=2n^2$, quindi $m$ pari, quindi $n$ pari — contro la coprimalità. Traccia completa passo per passo nella pagina <em>Teoremi</em>.` },

{ id: '1.6', sez: 1, t: r`Illustrare il principio di induzione.`,
  a: r`Sia $P(n)$ una proposizione dipendente da $n\in\N$. Se
<ol><li><strong>base:</strong> $P(0)$ è vera;</li>
<li><strong>passo induttivo:</strong> per ogni $n\in\N$, $P(n)$ vera $\Rightarrow P(n+1)$ vera,</li></ol>
allora $P(n)$ è vera per ogni $n\in\N$.<br><br>
<strong>Variante.</strong> Se la base si verifica in $n_0\in\N$ anziché in $0$, si conclude che $P(n)$ è vera per ogni $n\ge n_0$.<br><br>
<strong>Idea intuitiva:</strong> l'effetto domino. La base fa cadere la prima tessera; il passo induttivo garantisce che ogni tessera faccia cadere la successiva.<br><br>
<strong>Attenzione:</strong> nel passo induttivo non si dimostra $P(n)$ — la si <em>suppone</em> (ipotesi induttiva) e la si usa per ottenere $P(n+1)$. Entrambe le verifiche sono indispensabili: senza base, $P(n):$ «$n=n+1$» soddisferebbe il passo induttivo pur essendo sempre falsa.` },

{ id: '1.7', sez: 1, mark: '**', teo: 'T-sum', t: r`Scrivere la formula che dà la somma dei primi $n$ naturali.`,
  a: r`$$\sum_{k=0}^{n}k=0+1+2+\dots+n=\frac{n(n+1)}{2}\qquad\forall n\in\N.$$ Si dimostra per induzione (vedi <em>Teoremi</em>). Idea alternativa (Gauss): sommando la lista in avanti e all'indietro si ottengono $n+1$ coppie di somma $n$, da cui $2S=n(n+1)$.` },

{ id: '1.8', sez: 1, mark: '*', teo: 'T02', t: r`Scrivere e dimostrare la disuguaglianza di Bernoulli.`,
  a: r`<strong>Enunciato.</strong> Per ogni $h\in\R$ con $h>-1$ e ogni $n\in\N$: $$(1+h)^n\ge 1+nh.$$ Dimostrazione per induzione; il punto chiave è che $h>-1$ garantisce $1+h>0$, quindi moltiplicare per $(1+h)$ conserva il verso della disuguaglianza. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.9', sez: 1, mark: '**', teo: 'T-geo', t: r`Cosa si intende per progressione geometrica? Scrivere qual è la sua somma e darne la dimostrazione.`,
  a: r`Una <strong>progressione geometrica</strong> di ragione $q$ è una successione in cui ogni termine si ottiene dal precedente moltiplicando per $q$: $a_0,\,a_0q,\,a_0q^2,\dots$<br><br>Per $q\ne1$: $$\sum_{k=0}^{n}q^k=\frac{1-q^{\,n+1}}{1-q};\qquad\text{se }q=1,\ \sum_{k=0}^n 1=n+1.$$ Dimostrazione per induzione, oppure moltiplicando $S_n$ per $(1-q)$ e osservando che la somma è telescopica (vedi <em>Teoremi</em>).` },

{ id: '1.10', sez: 1, t: r`Sia $E\subseteq\R$. Dare le definizioni di massimo, minimo, maggiorante, minorante di $E$.`,
  a: r`Sia $E\subseteq\R$ non vuoto.
<ul>
<li>$M\in\R$ è <strong>maggiorante</strong> di $E$ se $x\le M$ per ogni $x\in E$.</li>
<li>$m\in\R$ è <strong>minorante</strong> di $E$ se $x\ge m$ per ogni $x\in E$.</li>
<li>$M$ è <strong>massimo</strong> di $E$ (scritto $\max E$) se è un maggiorante <em>e</em> $M\in E$.</li>
<li>$m$ è <strong>minimo</strong> di $E$ (scritto $\min E$) se è un minorante <em>e</em> $m\in E$.</li>
</ul>
<strong>Differenza cruciale:</strong> il maggiorante può stare fuori da $E$, il massimo deve appartenervi. Massimo e minimo, se esistono, sono unici.<br><br>
<strong>Esempio.</strong> $E=(0,2]$: i maggioranti sono $[2,+\infty)$, i minoranti $(-\infty,0]$; $\max E=2$, mentre $\min E$ <em>non esiste</em> perché $0\notin E$.` },

{ id: '1.11', sez: 1, t: r`Dare la definizione di sottoinsieme di $\R$ limitato/illimitato superiormente o inferiormente. Fornirne esempi.`,
  a: r`Sia $E\subseteq\R$ non vuoto.
<ul><li>$E$ è <strong>limitato superiormente</strong> se ammette almeno un maggiorante: $\exists M\in\R:\ x\le M\ \forall x\in E$.</li>
<li>$E$ è <strong>limitato inferiormente</strong> se ammette almeno un minorante.</li>
<li>$E$ è <strong>limitato</strong> se lo è sia superiormente sia inferiormente (equivalentemente: $\exists K>0$ con $|x|\le K$ per ogni $x\in E$).</li></ul>
Negazioni: $E$ è <strong>illimitato superiormente</strong> se $\forall M\in\R\ \exists x\in E:\ x>M$; in tal caso si scrive $\sup E=+\infty$. Analogamente $\inf E=-\infty$.<br><br>
<strong>Esempi.</strong> $[0,1]$ limitato. $[1,+\infty)$ limitato inferiormente ($1$ è minorante), illimitato superiormente. $\N$ limitato inferiormente, illimitato superiormente. $\Z$ illimitato da entrambe le parti. $\left\{\frac1n:n\ge1\right\}$ limitato, con massimo $1$ e senza minimo.` },

{ id: '1.12', sez: 1, t: r`Dare la definizione di estremo superiore e di estremo inferiore. Scrivere una loro caratterizzazione.`,
  a: r`Sia $E\subseteq\R$ non vuoto e limitato superiormente. L'<strong>estremo superiore</strong> $\sup E$ è il <em>minimo dei maggioranti</em> di $E$. Analogamente, se $E$ è limitato inferiormente, l'<strong>estremo inferiore</strong> $\inf E$ è il <em>massimo dei minoranti</em>.<br><br>
<strong>Caratterizzazione di $L=\sup E$</strong> — due proprietà simultanee:
<ol><li>$x\le L$ per ogni $x\in E$ &nbsp;($L$ è un maggiorante);</li>
<li>$\forall\eps>0\ \exists x_\eps\in E:\ x_\eps>L-\eps$ &nbsp;(nessun numero più piccolo di $L$ è maggiorante).</li></ol>
<strong>Caratterizzazione di $\ell=\inf E$:</strong>
<ol><li>$x\ge \ell$ per ogni $x\in E$;</li>
<li>$\forall\eps>0\ \exists x_\eps\in E:\ x_\eps<\ell+\eps$.</li></ol>
<strong>Osservazione.</strong> Se $\max E$ esiste allora $\sup E=\max E$; il viceversa è falso: $E=(0,2)$ ha $\sup E=2$ ma nessun massimo. La proprietà (2) è quella che si usa nelle dimostrazioni (per esempio in quella sulla regolarità delle successioni monotòne).` },

{ id: '1.13', sez: 1, t: r`Enunciare la proprietà di completezza (o di continuità) di $\R$.`,
  a: r`<strong>Proprietà di completezza.</strong> Ogni sottoinsieme $E\subseteq\R$ non vuoto e limitato superiormente ammette estremo superiore <em>in $\R$</em>. Simmetricamente, ogni $E\ne\emptyset$ limitato inferiormente ammette estremo inferiore in $\R$.<br><br>
<strong>Corollario.</strong> Se $E\ne\emptyset$ è limitato, esistono in $\R$ sia $\sup E$ sia $\inf E$.<br><br>
<strong>La proprietà non vale in $\Q$.</strong> Controesempio: $$A=\{x\in\Q\;:\;x>0,\ x^2<2\}.$$ $A$ è non vuoto e limitato superiormente in $\Q$ (per esempio da $2$), ma non ha estremo superiore in $\Q$, perché il candidato naturale sarebbe $\sqrt2\notin\Q$.<br><br>
È la proprietà che distingue $\R$ da $\Q$ ed è alla base dell'esistenza di radici, logaritmi, del limite delle successioni monotòne e del numero $e$.` },

{ id: '1.14', sez: 1, t: r`Descrivere come in $\R$ si definiscono radici, potenze ad esponente razionale e reale, logaritmi. Quale proprietà di $\R$ è fondamentale?`,
  a: r`<strong>Radici.</strong> Per $y\ge0$ e $n\in\N$, $n\ge1$, esiste ed è unico $x\ge0$ con $x^n=y$; si scrive $x=\sqrt[n]y=y^{1/n}$. Se $n$ è dispari la radice si definisce anche per $y<0$.<br><br>
<strong>Potenze razionali.</strong> Per $a>0$ e $q=\frac mn\in\Q$ ($n\ge1$): $$a^{m/n}:=\sqrt[n]{a^{m}}.$$
<strong>Potenze reali.</strong> Per $a>0$ e $x\in\R$ si pone $$a^{x}:=\sup\{a^{q}\;:\;q\in\Q,\ q\le x\}\quad (a>1),$$ e analogamente con l'inf per $0\lt a<1$.<br><br>
<strong>Logaritmi.</strong> Per $a>0$, $a\ne1$, e $y>0$ esiste unico $x\in\R$ con $a^{x}=y$; si pone $x=\log_a y$. La base usuale è $a=e$ (logaritmo naturale, $\ln$).<br><br>
<strong>Proprietà fondamentale:</strong> la <strong>completezza</strong> di $\R$. Tutte queste definizioni sono estremi superiori di opportuni insiemi, e senza completezza tali estremi potrebbero non esistere — in $\Q$ infatti $\sqrt2$ non esiste.` },

{ id: '1.15', sez: 1, t: r`Introdurre le grandezze goniometriche e descriverne le principali proprietà.`,
  a: r`Sulla circonferenza unitaria, un angolo $\theta$ (in radianti: lunghezza dell'arco) individua il punto $P=(\cos\theta,\sin\theta)$. Si definiscono poi $\tan\theta=\frac{\sin\theta}{\cos\theta}$ ($\theta\ne\frac\pi2+k\pi$) e $\cot\theta=\frac{\cos\theta}{\sin\theta}$.<br><br>
<strong>Proprietà principali</strong>
<ul><li><em>Identità fondamentale:</em> $\sin^2\theta+\cos^2\theta=1$; in particolare $|\sin\theta|\le1$, $|\cos\theta|\le1$.</li>
<li><em>Periodicità:</em> $\sin,\cos$ hanno periodo $2\pi$; $\tan$ ha periodo $\pi$.</li>
<li><em>Parità:</em> $\cos(-\theta)=\cos\theta$ (pari), $\sin(-\theta)=-\sin\theta$ (dispari), $\tan$ dispari.</li>
<li><em>Formule di addizione:</em> $$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,$$ $$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta.$$</li>
<li><em>Duplicazione:</em> $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=\cos^2\theta-\sin^2\theta=1-2\sin^2\theta$.</li>
<li><em>Inverse:</em> $\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]$, $\arccos:[-1,1]\to[0,\pi]$, $\arctan:\R\to(-\frac\pi2,\frac\pi2)$.</li></ul>
Le formule di addizione sono esattamente ciò che serve per dimostrare le formule di de Moivre.` },

{ id: '1.16', sez: 1, t: r`Dare la definizione di valore assoluto di un numero reale e spiegarne le principali proprietà.`,
  a: r`$$|x|:=\begin{cases}x & \text{se }x\ge0\\ -x & \text{se }x<0\end{cases}\qquad\text{equivalentemente}\qquad |x|=\max\{x,-x\}=\sqrt{x^2}.$$
<strong>Proprietà.</strong>
<ul><li>$|x|\ge0$, e $|x|=0\iff x=0$;</li>
<li>$|-x|=|x|$ e $-|x|\le x\le |x|$;</li>
<li>$|xy|=|x||y|$, $\left|\frac xy\right|=\frac{|x|}{|y|}$ ($y\ne0$);</li>
<li>per $c>0$: $|x|\le c\iff -c\le x\le c$, e $|x|\ge c\iff x\le -c$ oppure $x\ge c$;</li>
<li><em>disuguaglianza triangolare:</em> $|x+y|\le|x|+|y|$, e la forma inversa $\bigl||x|-|y|\bigr|\le|x-y|$.</li></ul>
<strong>Significato geometrico:</strong> $|x|$ è la distanza di $x$ dall'origine sulla retta reale, e $|x-y|$ è la distanza fra $x$ e $y$. È questa lettura che rende naturale la definizione di limite: $|a_n-L|<\eps$ significa «$a_n$ dista da $L$ meno di $\eps$».` },

{ id: '1.17', sez: 1, mark: '**', teo: 'T-tri', t: r`Scrivere e dimostrare la disuguaglianza triangolare.`,
  a: r`$$|a+b|\le|a|+|b|\qquad\forall a,b\in\R.$$ Dimostrazione: si sommano $-|a|\le a\le|a|$ e $-|b|\le b\le|b|$, ottenendo $-(|a|+|b|)\le a+b\le|a|+|b|$, cioè la tesi. Vedi <em>Teoremi</em> per i dettagli e per la forma inversa.` },

{ id: '1.18', sez: 1, t: r`Introdurre l'insieme $\C$ dei numeri complessi. Come si eseguono le operazioni algebriche in forma algebrica?`,
  a: r`Si introduce l'<strong>unità immaginaria</strong> $i$ con $i^2=-1$ e si pone $$\C:=\{z=a+ib\;:\;a,b\in\R\}.$$ $a=\Real z$ è la <em>parte reale</em>, $b=\Imag z$ la <em>parte immaginaria</em> (entrambe numeri <em>reali</em>). Due complessi sono uguali sse hanno uguali parte reale e parte immaginaria.<br><br>
<strong>Operazioni</strong> (con $z=a+ib$, $w=c+id$):
$$z+w=(a+c)+i(b+d),$$ $$zw=(ac-bd)+i(ad+bc)\quad\text{(si svolge il prodotto e si usa }i^2=-1).$$
<strong>Coniugato:</strong> $\bar z=a-ib$; <strong>modulo:</strong> $|z|=\sqrt{a^2+b^2}$. Vale $z\bar z=|z|^2$.<br><br>
<strong>Divisione:</strong> si moltiplica numeratore e denominatore per il coniugato del denominatore: $$\frac zw=\frac{z\bar w}{|w|^2}=\frac{(a+ib)(c-id)}{c^2+d^2}.$$
$\C$ è un campo, ma <strong>non è ordinato</strong>: non esiste un ordinamento compatibile con le operazioni (se esistesse, $i^2=-1$ dovrebbe essere $\ge0$).` },

{ id: '1.19', sez: 1, t: r`Illustrare la forma trigonometrica di un numero complesso, la formula di Eulero e la forma esponenziale.`,
  a: r`Sia $z=a+ib\ne0$. Posti $$\rho=|z|=\sqrt{a^2+b^2}\ (>0),\qquad \theta=\arg z\ \text{tale che}\ \cos\theta=\frac a\rho,\ \sin\theta=\frac b\rho,$$ si ha la <strong>forma trigonometrica</strong> $$z=\rho(\cos\theta+i\sin\theta).$$ L'argomento $\theta$ è determinato a meno di multipli di $2\pi$; nel corso l'<em>argomento principale</em> si sceglie in $\left[-\frac\pi2,\frac32\pi\right)$, cioè $\theta=\arctan\frac ba$ se $a>0$ e $\theta=\arctan\frac ba+\pi$ se $a<0$ (e $\pm\frac\pi2$ se $a=0$, secondo il segno di $b$).<br><br>
<strong>Formula di Eulero:</strong> $$e^{i\theta}:=\cos\theta+i\sin\theta.$$ Da cui la <strong>forma esponenziale</strong> $z=\rho\,e^{i\theta}$.<br><br>
Conseguenze immediate: $|e^{i\theta}|=1$; $e^{i\theta_1}e^{i\theta_2}=e^{i(\theta_1+\theta_2)}$ (è de Moivre); $\overline{e^{i\theta}}=e^{-i\theta}$; l'identità di Eulero $e^{i\pi}+1=0$. Le formule $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ e $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ seguono direttamente.` },

{ id: '1.20', sez: 1, mark: '*', teo: 'T03', t: r`Scrivere e dimostrare le formule di de Moivre per il prodotto e le potenze di numeri complessi.`,
  a: r`$$z_1z_2=\rho_1\rho_2\bigl[\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\bigr],\qquad z^n=\rho^n\bigl[\cos(n\theta)+i\sin(n\theta)\bigr].$$ Il prodotto si dimostra svolgendo il conto e riconoscendo le formule di addizione; la potenza per induzione. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.21', sez: 1, t: r`Descrivere il significato geometrico di prodotto e somma in $\C$.`,
  a: r`Identifichiamo $z=a+ib$ con il punto $(a,b)$ del piano di <strong>Argand-Gauss</strong>.<br><br>
<strong>Somma:</strong> è la somma vettoriale — regola del parallelogramma. In particolare $|z_1+z_2|\le|z_1|+|z_2|$ (disuguaglianza triangolare in $\C$), e $|z_1-z_2|$ è la distanza fra i due punti.<br><br>
<strong>Prodotto:</strong> per de Moivre, moltiplicare per $w=\rho e^{i\varphi}$ equivale a comporre
<ul><li>una <strong>omotetia</strong> di fattore $\rho=|w|$ (dilatazione/contrazione), e</li>
<li>una <strong>rotazione</strong> di angolo $\varphi=\arg w$ attorno all'origine.</li></ul>
Casi notevoli: moltiplicare per $i$ ruota di $\frac\pi2$; moltiplicare per $-1$ ruota di $\pi$; il coniugio $z\mapsto\bar z$ è la riflessione rispetto all'asse reale.` },

{ id: '1.22', sez: 1, mark: '*', teo: 'T04', t: r`Scrivere e dimostrare la formula sulle radici $n$-esime di un numero complesso. Come sono disposte le radici $n$-esime dell'unità?`,
  a: r`Per $w=\rho(\cos\theta+i\sin\theta)\ne0$, l'equazione $z^n=w$ ha esattamente $n$ soluzioni $$z_k=\sqrt[n]\rho\left[\cos\frac{\theta+2k\pi}{n}+i\sin\frac{\theta+2k\pi}{n}\right],\quad k=0,\dots,n-1.$$ Sono i vertici di un poligono regolare di $n$ lati inscritto nella circonferenza di raggio $\sqrt[n]\rho$.<br><br>
<strong>Radici $n$-esime dell'unità</strong> ($w=1$): $z_k=e^{2k\pi i/n}$, $k=0,\dots,n-1$. Stanno sulla circonferenza unitaria, equispaziate di $\frac{2\pi}{n}$, con $z_0=1$. La loro somma è $0$ per $n\ge2$ (somma di una progressione geometrica di ragione $e^{2\pi i/n}\ne1$). Dimostrazione completa nella pagina <em>Teoremi</em>.` },

/* ---------- Sezione 2: funzioni ---------- */
{ id: '1.23', sez: 2, t: r`Dare le definizioni di: funzione tra insiemi, dominio, codominio, insieme immagine, grafico, controimmagine.`,
  a: r`Una <strong>funzione</strong> $f:A\to B$ è una legge che a <em>ogni</em> elemento $x\in A$ associa <em>uno e un solo</em> elemento $f(x)\in B$.
<ul><li><strong>Dominio:</strong> $A$ (dove la funzione è definita).</li>
<li><strong>Codominio:</strong> $B$ (l'insieme di arrivo).</li>
<li><strong>Immagine:</strong> $f(A)=\{f(x):x\in A\}\subseteq B$ — i valori effettivamente assunti. In generale $f(A)\subsetneq B$.</li>
<li><strong>Grafico:</strong> $G_f=\{(x,f(x)):x\in A\}\subseteq A\times B$.</li>
<li><strong>Controimmagine</strong> di $E\subseteq B$: $f^{-1}(E)=\{x\in A: f(x)\in E\}$.</li></ul>
<strong>Attenzione:</strong> la scrittura $f^{-1}(E)$ ha senso <em>sempre</em>, anche se $f$ non è invertibile: è un insieme, non il valore di una funzione inversa.<br><br>
<strong>Esempio.</strong> $f:\R\to\R$, $f(x)=x^2$: dominio $\R$, codominio $\R$, immagine $[0,+\infty)$, $f^{-1}(\{4\})=\{-2,2\}$, $f^{-1}(\{-1\})=\emptyset$.` },

{ id: '1.24', sez: 2, t: r`Illustrare la nozione di funzione composta. La composizione di funzioni è commutativa?`,
  a: r`Date $f:A\to B$ e $g:C\to D$ con $f(A)\subseteq C$, la <strong>composta</strong> $g\circ f:A\to D$ è definita da $$(g\circ f)(x)=g\bigl(f(x)\bigr).$$ Si applica <em>prima</em> $f$, poi $g$.<br><br>
<strong>No, non è commutativa.</strong> In generale $g\circ f\ne f\circ g$, e spesso una sola delle due è definita. Controesempio: $f(x)=x^2$, $g(x)=x+1$; allora $$(g\circ f)(x)=x^2+1,\qquad (f\circ g)(x)=(x+1)^2=x^2+2x+1,$$ che differiscono per ogni $x\ne0$.<br><br>
La composizione è però <strong>associativa</strong>: $h\circ(g\circ f)=(h\circ g)\circ f$.` },

{ id: '1.25', sez: 2, t: r`Dare le definizioni di funzioni iniettive, suriettive, biunivoche. Come si definisce la funzione inversa?`,
  a: r`Sia $f:A\to B$.
<ul><li><strong>Iniettiva</strong> se $x_1\ne x_2\Rightarrow f(x_1)\ne f(x_2)$; equivalentemente $f(x_1)=f(x_2)\Rightarrow x_1=x_2$. Graficamente: ogni retta orizzontale incontra il grafico al più una volta.</li>
<li><strong>Suriettiva</strong> se $f(A)=B$, cioè $\forall y\in B\ \exists x\in A: f(x)=y$.</li>
<li><strong>Biunivoca</strong> (o bigettiva) se è iniettiva e suriettiva.</li></ul>
Se $f$ è biunivoca, la <strong>funzione inversa</strong> $f^{-1}:B\to A$ è definita da $$f^{-1}(y)=x\iff f(x)=y,$$ e verifica $f^{-1}\circ f=\mathrm{id}_A$, $f\circ f^{-1}=\mathrm{id}_B$.<br><br>
<strong>Osservazioni.</strong> Ogni funzione iniettiva diventa biunivoca restringendo il codominio all'immagine. I grafici di $f$ e $f^{-1}$ sono simmetrici rispetto alla bisettrice $y=x$. Esempio: $f(x)=x^2$ non è iniettiva su $\R$, ma lo è su $[0,+\infty)$, dove ha inversa $\sqrt{\cdot}$.` },

{ id: '1.26', sez: 2, t: r`Cosa si intende per funzione reale di variabile reale? E per insieme di definizione? Come si rappresenta il grafico?`,
  a: r`Una <strong>funzione reale di variabile reale</strong> è una funzione $f:A\to\R$ con $A\subseteq\R$.<br><br>
Quando $f$ è assegnata tramite un'espressione analitica senza specificare $A$, per <strong>insieme (o campo) di definizione</strong> si intende il più grande sottoinsieme di $\R$ su cui l'espressione ha senso: denominatori non nulli, argomenti di radici di indice pari $\ge0$, argomenti di logaritmi $>0$, argomenti di $\arcsin$ e $\arccos$ in $[-1,1]$.<br><br>
<strong>Esempio.</strong> $f(x)=\dfrac{\ln(x-1)}{\sqrt{4-x^2}}$: serve $x-1>0$ e $4-x^2>0$, dunque $A=(1,2)$.<br><br>
<strong>Grafico:</strong> l'insieme $G_f=\{(x,f(x)):x\in A\}$ del piano cartesiano. Un sottoinsieme del piano è grafico di una funzione se e solo se ogni retta verticale lo incontra al più in un punto.` },

{ id: '1.27', sez: 2, mark: '**', teo: 'T-mon', t: r`Dare la definizione di funzione crescente, decrescente, monotòna. Fornire esempi. Enunciare e dimostrare il collegamento tra monotonia e rapporto incrementale.`,
  a: r`Sia $f:A\to\R$, $A\subseteq\R$. Per ogni $x_1,x_2\in A$ con $x_1\lt x_2$:
<ul><li><strong>crescente</strong> se $f(x_1)\le f(x_2)$; <strong>strettamente crescente</strong> se $f(x_1)\lt f(x_2)$;</li>
<li><strong>decrescente</strong> se $f(x_1)\ge f(x_2)$; <strong>strettamente decrescente</strong> se $f(x_1)>f(x_2)$;</li>
<li><strong>monotòna</strong> se è crescente oppure decrescente.</li></ul>
<strong>Esempi.</strong> $x^3$ e $e^x$ strettamente crescenti su $\R$; $\ln x$ str. crescente su $(0,+\infty)$; $e^{-x}$ str. decrescente; una funzione costante è sia crescente sia decrescente (non strettamente); $x^2$ non è monotòna su $\R$ ma lo è su $[0,+\infty)$.<br><br>
<strong>Collegamento con il rapporto incrementale.</strong> Definito, per $x_1\ne x_2$ in $A$, $$R(x_1,x_2)=\frac{f(x_2)-f(x_1)}{x_2-x_1},$$ si ha: <em>$f$ è crescente su $A$ $\iff$ $R(x_1,x_2)\ge0$ per ogni $x_1\ne x_2$</em> (str. crescente $\iff R>0$; decrescente $\iff R\le0$).<br><br>
<strong>Dimostrazione.</strong> ($\Rightarrow$) Siano $x_1\ne x_2$; a meno di scambiarli supponiamo $x_1\lt x_2$, cosicché $x_2-x_1>0$. Se $f$ è crescente, $f(x_2)-f(x_1)\ge0$, e il rapporto di un numero $\ge0$ per uno $>0$ è $\ge0$: $R\ge0$. ($\Leftarrow$) Se $R(x_1,x_2)\ge0$ e $x_1\lt x_2$, allora $x_2-x_1>0$, quindi $f(x_2)-f(x_1)=R\cdot(x_2-x_1)\ge0$, cioè $f(x_1)\le f(x_2)$: $f$ è crescente. $\blacksquare$<br><br>
Il vantaggio è che $R$ non dipende dall'ordine di $x_1,x_2$: la monotonia diventa una condizione di <em>segno</em>, che nel calcolo differenziale diventerà il segno di $f'$.` },

{ id: '1.28', sez: 2, t: r`Dare le definizioni di funzioni pari e dispari. Fornirne esempi.`,
  a: r`Sia $A\subseteq\R$ <strong>simmetrico</strong> rispetto all'origine ($x\in A\Rightarrow -x\in A$) e $f:A\to\R$.
<ul><li>$f$ è <strong>pari</strong> se $f(-x)=f(x)$ per ogni $x\in A$ — grafico simmetrico rispetto all'<em>asse $y$</em>;</li>
<li>$f$ è <strong>dispari</strong> se $f(-x)=-f(x)$ per ogni $x\in A$ — grafico simmetrico rispetto all'<em>origine</em>.</li></ul>
<strong>Esempi.</strong> Pari: $x^2$, $x^{2k}$, $\cos x$, $|x|$, $\cosh x$. Dispari: $x^3$, $x^{2k+1}$, $\sin x$, $\tan x$, $\arctan x$, $\sgn x$.<br><br>
<strong>Osservazioni.</strong> Se $f$ è dispari ed è definita in $0$, allora $f(0)=0$. La maggior parte delle funzioni non è né pari né dispari (es. $e^x$). Ogni $f$ su dominio simmetrico si scrive in modo unico come somma di una parte pari e una dispari: $f(x)=\frac{f(x)+f(-x)}2+\frac{f(x)-f(-x)}2$. Sapere che una funzione è pari o dispari dimezza il lavoro nello studio di grafico.` },

{ id: '1.29', sez: 2, t: r`Dare la definizione di funzione periodica. Fornirne esempi.`,
  a: r`$f:A\to\R$ è <strong>periodica di periodo $T>0$</strong> se per ogni $x\in A$ si ha $x+T\in A$ e $$f(x+T)=f(x).$$ Se esiste il più piccolo $T>0$ con questa proprietà, esso si dice <strong>periodo minimo</strong> (o fondamentale).<br><br>
<strong>Esempi.</strong> $\sin x$ e $\cos x$ hanno periodo minimo $2\pi$; $\tan x$ e $\cot x$ hanno periodo minimo $\pi$; $\sin(\omega x)$ ha periodo $\frac{2\pi}{|\omega|}$; la funzione «parte frazionaria» $x-\lfloor x\rfloor$ ha periodo $1$.<br><br>
<strong>Osservazioni.</strong> Se $T$ è periodo, lo è anche $kT$ per ogni $k\in\N$, $k\ge1$. Una funzione costante è periodica ma non ha periodo minimo. Per studiare una funzione periodica basta studiarla su un intervallo di ampiezza $T$.` },

{ id: '1.30', sez: 2, t: r`Dare le definizioni di funzioni limitate superiormente o inferiormente, di massimo e minimo di funzioni, di estremo superiore e inferiore di funzioni.`,
  a: r`Sia $f:A\to\R$. Tutte le nozioni si ottengono applicando quelle per gli insiemi all'<strong>insieme immagine</strong> $f(A)$.
<ul><li>$f$ è <strong>limitata superiormente</strong> se $f(A)$ lo è: $\exists M\in\R: f(x)\le M\ \forall x\in A$. Analogamente inferiormente; <strong>limitata</strong> se $\exists K>0: |f(x)|\le K\ \forall x\in A$.</li>
<li><strong>Estremo superiore:</strong> $\displaystyle\sup_{A}f:=\sup f(A)$; <strong>estremo inferiore:</strong> $\displaystyle\inf_A f:=\inf f(A)$. Esistono sempre in $\R\cup\{\pm\infty\}$.</li>
<li><strong>Massimo:</strong> $\max_A f:=\max f(A)$, se esiste; in tal caso ogni $x_0\in A$ con $f(x_0)=\max_A f$ si dice <strong>punto di massimo (assoluto)</strong>. Analogamente per il minimo.</li></ul>
<strong>Caratterizzazione di $L=\sup_A f$:</strong> (i) $f(x)\le L\ \forall x\in A$; (ii) $\forall\eps>0\ \exists x_\eps\in A: f(x_\eps)>L-\eps$.<br><br>
<strong>Esempi.</strong> $f(x)=\arctan x$ su $\R$: $\sup=\frac\pi2$, $\inf=-\frac\pi2$, nessun massimo né minimo. $f(x)=\sin x$ su $\R$: $\max=1$, $\min=-1$, assunti in infiniti punti. Distinguere sempre il <em>valore</em> (massimo) dal <em>punto</em> in cui è assunto.` },

{ id: '1.31', sez: 2, t: r`Introdurre le funzioni elementari e disegnarne il grafico.`,
  a: r`<strong>Potenze</strong> $x^\alpha$: per $\alpha=n$ intero positivo pari ($x^2$) grafico a parabola, funzione pari, non iniettiva; per $n$ dispari ($x^3$) dispari, str. crescente su $\R$; per $\alpha<0$ ($\frac1x$) iperbole con asintoti; per $\alpha=\frac12$ ($\sqrt x$) definita su $[0,+\infty)$, crescente e concava. Nel corso, $x^{p/q}$ ($p,q$ coprimi) è definita su $[0,+\infty)$ se $q$ è pari e su tutto $\R$ se $q$ è dispari; $x^{-p/q}=\frac1{x^{p/q}}$ su $(0,+\infty)$ o su $\R\setminus\{0\}$.<br><br>
<strong>Esponenziale</strong> $a^x$ ($a>0$, $a\ne1$): dominio $\R$, immagine $(0,+\infty)$, sempre positiva, passa per $(0,1)$; str. crescente se $a>1$, str. decrescente se $0\lt a<1$; asintoto orizzontale $y=0$.<br><br>
<strong>Logaritmo</strong> $\log_a x$: inverso dell'esponenziale, dominio $(0,+\infty)$, immagine $\R$, passa per $(1,0)$, asintoto verticale $x=0$; grafico simmetrico a quello di $a^x$ rispetto a $y=x$.<br><br>
<strong>Trigonometriche</strong> $\sin x$, $\cos x$ (periodo $2\pi$, immagine $[-1,1]$), $\tan x$ e $\cot x$ (periodo $\pi$, immagine $\R$, asintoti verticali in $\frac\pi2+k\pi$ e in $k\pi$). <strong>Inverse:</strong> $\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right]$, $\arccos:[-1,1]\to[0,\pi]$, $\arctan:\R\to\left(-\frac\pi2,\frac\pi2\right)$, $\operatorname{arccot}:\R\to(0,\pi)$, ottenute restringendo la funzione diretta a un intervallo dove è iniettiva.<br><br>
<strong>Altre:</strong> $|x|$ (pari, $\min=0$), $\sgn x$ (valori $-1,0,1$), parte intera $[x]$, il più grande intero $\le x$ (a gradini; $[-0{,}5]=-1$).<br><br>
<strong>Iperboliche:</strong> $\sinh x=\frac{e^x-e^{-x}}2$ (dispari, crescente), $\cosh x=\frac{e^x+e^{-x}}2$ (pari, $\min=1$), $\tanh x=\frac{\sinh x}{\cosh x}$ (immagine $(-1,1)$), con $\cosh^2x-\sinh^2x=1$.<br><br>
Sulla pagina della Sezione 2 c'è la scheda completa (dominio, immagine, proprietà) e una galleria interattiva con tutti questi grafici e le trasformazioni $af(bx+c)+d$.` },

{ id: '1.32', sez: 2, t: r`Dare la definizione di successione numerica. Fornirne esempi.`,
  a: r`Una <strong>successione numerica</strong> è una funzione $a:\N\to\R$. Si scrive $a_n$ invece di $a(n)$, e la successione si indica con $(a_n)_{n\in\N}$ o $\{a_n\}$. Il dominio può anche essere $\{n\in\N: n\ge n_0\}$ (per esempio $\frac1n$ richiede $n\ge1$).<br><br>
<strong>Modi per assegnarla:</strong> per <em>formula esplicita</em> ($a_n=\frac{1}{n+1}$) oppure per <em>ricorrenza</em> ($a_0=1$, $a_{n+1}=\frac12(a_n+\frac2{a_n})$).<br><br>
<strong>Esempi.</strong> $a_n=n$ (divergente a $+\infty$); $a_n=\frac1n$ (infinitesima); $a_n=(-1)^n$ (limitata, irregolare); $a_n=\left(1+\frac1n\right)^n\to e$; $a_n=n!$; la successione di Fibonacci.<br><br>
Il grafico è un insieme di punti isolati $(n,a_n)$ del piano: non una curva.` },

{ id: '1.33', sez: 2, t: r`Dare la definizione di successione crescente, decrescente, monotòna. Fornirne esempi.`,
  a: r`$(a_n)$ è
<ul><li><strong>crescente</strong> se $a_n\le a_{n+1}$ per ogni $n$; <strong>strettamente crescente</strong> se $a_n\lt a_{n+1}$;</li>
<li><strong>decrescente</strong> se $a_n\ge a_{n+1}$; <strong>strettamente decrescente</strong> se $a_n>a_{n+1}$;</li>
<li><strong>monotòna</strong> se crescente oppure decrescente.</li></ul>
Basta confrontare termini <em>consecutivi</em>: per transitività segue $a_n\le a_m$ per ogni $n\le m$.<br><br>
<strong>Come si verifica in pratica:</strong> studiando il segno di $a_{n+1}-a_n$, oppure (se $a_n>0$) confrontando il rapporto $\frac{a_{n+1}}{a_n}$ con $1$.<br><br>
<strong>Esempi.</strong> $a_n=n^2$ str. crescente; $a_n=\frac1n$ str. decrescente; $a_n=(-1)^n$ non monotòna; $a_n=\left(1+\frac1n\right)^n$ str. crescente (ed è il fatto che rende ben posta la definizione di $e$).<br><br>
Le successioni monotòne sono importantissime perché sono sempre <strong>regolari</strong>.` },

{ id: '1.34', sez: 2, t: r`Dare le definizioni di successione limitata superiormente o inferiormente, di massimo e minimo di successioni, di estremo superiore e inferiore. Fornirne esempi.`,
  a: r`Si applicano le nozioni insiemistiche all'immagine $E=\{a_n:n\in\N\}$.
<ul><li><strong>Limitata superiormente:</strong> $\exists M\in\R:\ a_n\le M\ \forall n$. Analogamente inferiormente. <strong>Limitata:</strong> $\exists K>0: |a_n|\le K\ \forall n$.</li>
<li>$\sup_n a_n:=\sup E$, $\inf_n a_n:=\inf E$ (esistono sempre in $\R\cup\{\pm\infty\}$).</li>
<li>$\max_n a_n$ e $\min_n a_n$ esistono solo se il sup (risp. l'inf) è <em>assunto</em> da qualche termine.</li></ul>
<strong>Esempi.</strong> $a_n=\frac1n$ ($n\ge1$): limitata, $\max=1$ (per $n=1$), $\inf=0$ non assunto, quindi nessun minimo. $a_n=(-1)^n$: limitata, $\max=1$, $\min=-1$. $a_n=n$: limitata inferiormente con $\min=0$, illimitata superiormente ($\sup=+\infty$). $a_n=-n^2$: illimitata inferiormente, $\max=0$.<br><br>
<strong>Legame importante:</strong> ogni successione convergente è limitata (ma non viceversa: $(-1)^n$).` },

{ id: '1.35', sez: 2, t: r`Cosa si intende per proprietà vera definitivamente?`,
  a: r`Una proprietà $P(n)$ si dice vera <strong>definitivamente</strong> se esiste $N\in\N$ tale che $P(n)$ è vera per ogni $n>N$. In simboli: $$\exists N\in\N:\ \forall n>N,\ P(n)\ \text{è vera}.$$ Equivalentemente: $P(n)$ è falsa al più per un numero <em>finito</em> di indici.<br><br>
<strong>Perché è la nozione giusta.</strong> Il limite di una successione dipende solo dalla sua <em>coda</em>: modificare (o eliminare) un numero finito di termini non altera né l'esistenza né il valore del limite. Per questo quasi tutti i teoremi sui limiti richiedono ipotesi solo «definitivamente».<br><br>
<strong>Esempi.</strong> $a_n=n-100$ è definitivamente positiva (da $n=101$). La successione $a_n=\frac{(-1)^n}{n}$ non è definitivamente positiva. «$\frac1n<\eps$» è vera definitivamente per ogni $\eps>0$ fissato.` },

{ id: '1.36', sez: 2, t: r`Scrivere le definizioni di limite (finito e infinito) di una successione. Spiegarne il significato, servendosi anche di disegni.`,
  a: r`<strong>Limite finito.</strong> $\displaystyle\lim_{n\to\infty}a_n=L\in\R$ se $$\forall\eps>0\ \ \exists N\in\N\ :\ \forall n>N,\quad |a_n-L|<\eps,$$ cioè $L-\eps\lt a_n\lt L+\eps$: <em>comunque si fissi una striscia orizzontale attorno a $L$, tutti i termini da un certo indice in poi vi cadono dentro.</em> Fuori dalla striscia restano al più finiti termini. Nota che $N$ dipende da $\eps$: più stretta è la striscia, più in là bisogna andare.<br><br>
<strong>Limite $+\infty$.</strong> $\displaystyle\lim_n a_n=+\infty$ se $$\forall M\in\R\ \ \exists N\in\N\ :\ \forall n>N,\quad a_n>M.$$
<strong>Limite $-\infty$.</strong> $$\forall M\in\R\ \ \exists N\in\N\ :\ \forall n>N,\quad a_n\lt M.$$
In tutti i casi la struttura è la stessa: <em>per ogni intorno del candidato limite, la successione vi appartiene definitivamente.</em> Questo permette di unificare le tre definizioni in un'unica formulazione con gli intorni (anche di $\pm\infty$).<br><br>
Nella pagina della Sezione 2 c'è un visualizzatore interattivo della striscia $\eps$–$N$.` },

{ id: '1.37', sez: 2, t: r`Dare le definizioni di successione convergente, divergente, regolare, irregolare.`,
  a: r`<ul><li><strong>Convergente:</strong> esiste finito $\lim_n a_n=L\in\R$.</li>
<li><strong>Divergente:</strong> $\lim_n a_n=+\infty$ oppure $-\infty$.</li>
<li><strong>Regolare:</strong> ammette limite, finito o infinito (cioè è convergente oppure divergente).</li>
<li><strong>Irregolare</strong> (o indeterminata, o oscillante): non ammette limite, né finito né infinito.</li></ul>
<strong>Esempi.</strong> $\frac1n\to0$ convergente; $n^2\to+\infty$ divergente (dunque regolare); $-\ln n\to-\infty$ divergente; $(-1)^n$ irregolare; $(-1)^n n$ irregolare e illimitata.<br><br>
<strong>Come si prova l'irregolarità:</strong> esibendo due sottosuccessioni con limiti diversi. Per $(-1)^n$: $a_{2k}=1\to1$ e $a_{2k+1}=-1\to-1$; se il limite esistesse, per unicità ogni sottosuccessione dovrebbe tendere allo stesso valore.` },

{ id: '1.38', sez: 2, mark: '*', teo: 'T05', t: r`Enunciare e dimostrare il teorema di unicità del limite.`,
  a: r`<strong>Enunciato.</strong> Se una successione ammette limite, questo è unico: $a_n\to\ell_1$ e $a_n\to\ell_2$ implicano $\ell_1=\ell_2$.<br><br>Dimostrazione per assurdo, come a lezione: per $n>\nu_\eps=\max\{\nu_{1,\eps},\nu_{2,\eps}\}$, con la disuguaglianza triangolare, $|\ell_1-\ell_2|\le|a_n-\ell_1|+|a_n-\ell_2|\lt 2\eps$; scegliendo $\eps=\frac{|\ell_1-\ell_2|}{2}$ si ottiene $|\ell_1-\ell_2|\lt|\ell_1-\ell_2|$, assurdo. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.39', sez: 2, mark: '*', teo: 'T06', t: r`Dimostrare che una successione convergente è limitata.`,
  a: r`<strong>Enunciato.</strong> $a_n\to L\in\R\ \Rightarrow\ \exists M>0: |a_n|\le M\ \forall n$.<br><br>Si applica la definizione con $\eps=1$ per stimare la coda ($|a_n|<1+|L|$) e si prende il massimo con i finitamente molti termini iniziali. Il viceversa è falso: $(-1)^n$. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.40', sez: 2, mark: '**', teo: 'T-alg', t: r`Enunciare e dimostrare il teorema sull'algebra dei limiti.`,
  a: r`<strong>Enunciato.</strong> Se $a_n\to L\in\R$ e $b_n\to M\in\R$, allora:
$$a_n\pm b_n\to L\pm M,\qquad a_nb_n\to LM,\qquad \frac{a_n}{b_n}\to\frac LM\ (M\ne0),\qquad |a_n|\to|L|.$$
Somma: disuguaglianza triangolare e $\eps/2$. Prodotto: «aggiungi e togli» $a_nM$, usando che $(a_n)$ è limitata perché convergente. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.41', sez: 2, t: r`Descrivere l'algebra di limiti con l'infinito. Cosa si intende per forme indeterminate?`,
  a: r`Nell'<strong>aritmetica estesa</strong> di $\overline\R=\R\cup\{\pm\infty\}$ si pone, per $L\in\R$:
$$L+(+\infty)=+\infty,\quad (+\infty)+(+\infty)=+\infty,\quad L\cdot(+\infty)=\begin{cases}+\infty & L>0\\ -\infty & L<0\end{cases},$$
$$\frac{L}{\pm\infty}=0,\qquad \frac{L}{0^+}=\begin{cases}+\infty & L>0\\ -\infty & L<0\end{cases},\qquad (+\infty)\cdot(+\infty)=+\infty.$$
Le <strong>forme indeterminate</strong> (o di indecisione) sono le combinazioni per cui il limite <em>non è determinato</em> dai soli limiti dei fattori: servono altre informazioni. Sono sette:
$$+\infty-\infty,\qquad 0\cdot\infty,\qquad \frac{\infty}{\infty},\qquad \frac00,\qquad 1^{\infty},\qquad \infty^{0},\qquad 0^{0}.$$
<strong>Esempio che spiega perché.</strong> Con $a_n=n^2$, $b_n=n$ (entrambe $\to+\infty$): $a_n-b_n\to+\infty$, $b_n-a_n\to-\infty$, ma $(n+1)-n\to1$. La stessa forma $\infty-\infty$ dà risultati diversi.<br><br>
Le forme indeterminate si risolvono con: raccoglimento del termine dominante, gerarchia degli infiniti, limiti notevoli, equivalenze asintotiche e o-piccoli.` },

{ id: '1.42', sez: 2, mark: '*', teo: 'T07', t: r`Enunciare e dimostrare il teorema sulla permanenza del segno (per successioni).`,
  a: r`<strong>Enunciato.</strong> Se $a_n\to L>0$ allora $a_n>\frac L2>0$ definitivamente (simmetricamente per $L<0$).<br><br>Dimostrazione: si applica la definizione con $\eps=\frac L2$. <strong>Corollario 1</strong> (la permanenza letta al contrario): se $a_n\ge0$ definitivamente e $a_n\to a$, allora $a\ge0$ — <em>non</em> $a>0$ (controesempio $\frac1n$). Si dimostra per assurdo: se fosse $a\lt 0$, per la permanenza del segno sarebbe $a_n\lt 0$ definitivamente. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.43', sez: 2, mark: '**', teo: 'T-conf', t: r`Enunciare e dimostrare la proprietà del confronto (per successioni).`,
  a: r`<strong>Enunciato.</strong> Se $a_n\to a$, $b_n\to b$ (finiti) e $a_n\ge b_n$ definitivamente, allora $a\ge b$.<br><br><strong>Dimostrazione</strong> (come a lezione, corollario 2 della permanenza del segno): $c_n=a_n-b_n\ge0$ definitivamente e, per l'algebra dei limiti, $c_n\to a-b$; per il corollario 1, $a-b\ge0$. Anche qui la disuguaglianza stretta non si conserva: da $a_n>b_n$ segue solo $a\ge b$. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.44', sez: 2, mark: '*', teo: 'T08', t: r`Enunciare e dimostrare il teorema del confronto (o dei due carabinieri).`,
  a: r`<strong>Enunciato.</strong> Se $a_n\le b_n\le c_n$ definitivamente e $a_n\to L$, $c_n\to L$ con $L\in\R$, allora $b_n\to L$.<br><br>Dimostrazione: per $\eps>0$ fissato si prende $N=\max\{N_1,N_2,N_3\}$ e si incastra $b_n$ nella catena $L-\eps\lt a_n\le b_n\le c_n\lt L+\eps$. Notare che l'esistenza del limite di $(b_n)$ non è un'ipotesi, è la tesi. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.45', sez: 2, t: r`Che proprietà hanno le successioni infinitesime e il loro modulo?`,
  a: r`$(a_n)$ si dice <strong>infinitesima</strong> se $a_n\to0$.<br><br>
<strong>Proprietà fondamentale:</strong> $$a_n\to0\iff |a_n|\to0.$$
<em>Dimostrazione.</em> Basta osservare che $\bigl||a_n|-0\bigr|=|a_n|=|a_n-0|$: le due definizioni di limite sono letteralmente la stessa condizione $|a_n|<\eps$. $\blacksquare$<br><br>
<strong>Attenzione:</strong> questa equivalenza vale <em>solo</em> per il limite $0$. In generale $|a_n|\to|L|$ non implica $a_n\to L$: per $a_n=(-1)^n$ si ha $|a_n|=1\to1$, ma $(a_n)$ è irregolare.<br><br>
Altre proprietà: somma e differenza di infinitesime è infinitesima; il prodotto di un'infinitesima per una limitata è infinitesimo (quesito successivo); se $a_n\to L$ allora $a_n-L$ è infinitesima — è il modo standard di ricondurre un limite qualunque a un limite nullo.` },

{ id: '1.46', sez: 2, mark: '**', teo: 'T-infl', t: r`Di quale proprietà gode una successione data dal prodotto di una successione infinitesima per una limitata?`,
  a: r`<strong>Teorema.</strong> Se $\{a_n\}$ è limitata e $\{b_n\}$ è infinitesima, allora $a_nb_n\to0$.<br><br>
<em>Dimostrazione (come a lezione).</em> Per ipotesi $\exists M>0$ con $|a_n|\le M$ per ogni $n$, e per il lemma $|b_n|\to0$. Allora $$0\le|a_nb_n|=|a_n|\,|b_n|\le M|b_n|\longrightarrow0,$$ e per i due carabinieri $|a_nb_n|\to0$; per il lemma ($x_n\to0\iff|x_n|\to0$) anche $a_nb_n\to0$. $\blacksquare$<br><br>
<em>La limitatezza è necessaria:</em> $n\cdot\frac1n=1\not\to0$.<br><br>
<strong>Perché è utile:</strong> risolve forme $0\cdot(\text{oscillante})$ dove l'algebra dei limiti non si applica, perché $(b_n)$ non deve avere limite — basta che sia limitata.<br><br>
<strong>Esempi.</strong> $\dfrac{\sin n}{n}=\frac1n\cdot\sin n\to0$; $\dfrac{(-1)^n}{n}\to0$; $\dfrac{\cos(n!)}{\sqrt n}\to0$.` },

{ id: '1.47', sez: 2, mark: '*', teo: 'T09', t: r`Enunciare e dimostrare il teorema sulla regolarità delle successioni monotòne.`,
  a: r`<strong>Enunciato.</strong> Ogni successione monotòna è regolare. Se $(a_n)$ è crescente, $\lim_n a_n=\sup_n a_n$ (finito se limitata superiormente, $+\infty$ altrimenti); se decrescente, $\lim_n a_n=\inf_n a_n$.<br><br>Dimostrazione: il candidato limite è $L=\sup_n a_n$, che esiste per <em>completezza</em>; la caratterizzazione del sup fornisce $a_N>L-\eps$ e la monotonia propaga la stima a tutta la coda. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.48', sez: 2, t: r`Dare la definizione di numero di Nepero. Perché è ben posta?`,
  a: r`$$e:=\lim_{n\to\infty}\left(1+\frac1n\right)^{n}.$$
<strong>Perché la definizione è ben posta.</strong> Bisogna sapere che il limite <em>esiste</em>. Posto $a_n=\left(1+\frac1n\right)^n$ si dimostra che
<ol><li>$(a_n)$ è <strong>strettamente crescente</strong>;</li>
<li>$(a_n)$ è <strong>limitata superiormente</strong> (per esempio da $3$).</li></ol>
Per il teorema sulla <em>regolarità delle successioni monotòne</em>, $(a_n)$ converge, e il suo limite — che si dimostra essere irrazionale e anzi trascendente — si chiama $e$. Numericamente $e\simeq2{,}718281\dots$, e vale $2\lt e<3$.<br><br>
Si noti che si tratta di una forma indeterminata $1^{\infty}$: la base tende a $1$ e l'esponente a $+\infty$, e i due effetti si bilanciano. Non si può concludere né $1$ né $+\infty$.<br><br>
<strong>Generalizzazione utile:</strong> $\left(1+\frac{c}{n}\right)^n\to e^{c}$, e più in generale se $x_n\to0$ con $x_n\ne0$, $(1+x_n)^{1/x_n}\to e$.` },

{ id: '1.49', sez: 2, mark: '**', teo: 'T-not', t: r`Elencare i principali limiti notevoli di successioni e dimostrarli.`,
  a: r`Per $x_n\to0$, $x_n\ne0$ definitivamente:
$$\frac{\sin x_n}{x_n}\to1,\quad \frac{1-\cos x_n}{x_n^{2}}\to\frac12,\quad \frac{\tan x_n}{x_n}\to1,\quad \frac{\arctan x_n}{x_n}\to1,$$
$$\frac{e^{x_n}-1}{x_n}\to1,\quad \frac{\ln(1+x_n)}{x_n}\to1,\quad \frac{(1+x_n)^{\alpha}-1}{x_n}\to\alpha.$$
Inoltre $\left(1+\frac1n\right)^n\to e$ e $\sqrt[n]{n}\to1$.<br><br>
<strong>L'elenco della Lezione 8</strong>, con le dimostrazioni nella Sezione 2: (a) $a^n$ ($+\infty$, $1$, $0$ o non esiste, secondo $a$), con Bernoulli; (b) $\sqrt[n]a\to1$ per $a>0$, con Bernoulli e i carabinieri, e $\sqrt[n]{n^b}\to1$; (c) $\left(1+\frac{\alpha}{a_n}\right)^{a_n}\to e^\alpha$ se $a_n\to\pm\infty$; la disuguaglianza $\cos x\lt\frac{\sin x}{x}\lt1$ con le aree; (d) $\sin a_n\to0$, $\cos a_n\to1$, $\frac{\sin a_n}{a_n}\to1$, $\frac{1-\cos a_n}{a_n^2}\to\frac12$; (e) $(1+a_n)^{1/a_n}\to e$, $\frac{\log(1+a_n)}{a_n}\to1$, $\frac{e^{a_n}-1}{a_n}\to1$, $\frac{(1+a_n)^\alpha-1}{a_n}\to\alpha$; (f) rapporto tra polinomi; (g)–(h) gerarchia degli infiniti.<br><br>
Equivalentemente, con gli o-piccoli per $x\to0$: $\sin x=x+o(x)$, $\cos x=1-\frac{x^2}2+o(x^2)$, $e^x=1+x+o(x)$, $\ln(1+x)=x+o(x)$, $(1+x)^\alpha=1+\alpha x+o(x)$. Vedi <em>Teoremi</em> per il dettaglio.` },

{ id: '1.50', sez: 2, t: r`Enunciare il criterio del rapporto per successioni.`,
  a: r`<strong>Criterio.</strong> Sia $a_n>0$ definitivamente ed esista $$\ell=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}.$$
<ul><li>Se $\ell<1$, allora $a_n\to0$.</li>
<li>Se $\ell>1$ (anche $\ell=+\infty$), allora $a_n\to+\infty$.</li>
<li>Se $\ell=1$, il criterio <strong>non decide</strong>.</li></ul>
<strong>Controesempi per $\ell=1$:</strong> $a_n=n\to+\infty$ e $a_n=\frac1n\to0$ hanno entrambe $\frac{a_{n+1}}{a_n}\to1$.<br><br>
<strong>Quando usarlo:</strong> quando compaiono fattoriali, esponenziali o prodotti, dove il rapporto si semplifica bene. È lo strumento standard per dimostrare la gerarchia degli infiniti: per esempio $a_n=\frac{2^n}{n!}$ ha $\frac{a_{n+1}}{a_n}=\frac{2}{n+1}\to0<1$, quindi $a_n\to0$.<br><br>
Da non confondere con l'omonimo criterio per le <em>serie</em>: qui la conclusione riguarda il comportamento di $a_n$, non della somma.` },

{ id: '1.51', sez: 2, mark: '**', teo: 'T-inf', t: r`Discutere il confronto tra gli infiniti (fornendo le dimostrazioni).`,
  a: r`Per $n\to+\infty$, con $\alpha,\beta>0$ e $a>1$: $$(\ln n)^{\beta}\ll n^{\alpha}\ll a^{\,n}\ll n!\ll n^{\,n},$$ dove $x_n\ll y_n$ significa $\frac{x_n}{y_n}\to0$ (cioè $y_n$ è un infinito di ordine superiore).<br><br>
Ogni anello si dimostra con il criterio del rapporto per successioni; vedi <em>Teoremi</em> per i conti. In pratica: in un quoziente di infiniti, comanda il termine più a destra nella gerarchia.` },

{ id: '1.52', sez: 2, t: r`Dare le definizioni riguardanti i confronti asintotici per successioni infinite e infinitesime.`,
  a: r`Siano $(a_n)$, $(b_n)$ entrambe infinite (o entrambe infinitesime), con $b_n\ne0$ definitivamente, e sia $$\ell=\lim_{n\to\infty}\frac{a_n}{b_n}.$$
<ul><li>Se $\ell=0$: $a_n$ è un infinito di <strong>ordine inferiore</strong> a $b_n$ (risp. un infinitesimo di <strong>ordine superiore</strong>). Si scrive $a_n=o(b_n)$.</li>
<li>Se $\ell=\pm\infty$: $a_n$ è un infinito di <strong>ordine superiore</strong> (risp. un infinitesimo di ordine inferiore).</li>
<li>Se $\ell\in\R\setminus\{0\}$: $a_n$ e $b_n$ sono dello <strong>stesso ordine</strong>. Se in particolare $\ell=1$ si dicono <strong>asintoticamente equivalenti</strong>, $a_n\sim b_n$.</li>
<li>Se $\ell$ non esiste: le due successioni <strong>non sono confrontabili</strong>.</li></ul>
<strong>Ordine rispetto a un campione.</strong> Per gli infinitesimi si usa il campione $\frac1n$: si dice che $a_n$ è infinitesimo di ordine $\alpha>0$ se $\lim_n n^{\alpha}a_n=\ell\in\R\setminus\{0\}$. Per gli infiniti si usa $n$: $a_n$ è infinito di ordine $\alpha$ se $\lim_n\frac{a_n}{n^{\alpha}}=\ell\ne0$.<br><br>
<strong>Esempio di non confrontabilità:</strong> $a_n=n(2+(-1)^n)$ e $b_n=n$: il rapporto oscilla fra $1$ e $3$.` },

{ id: '1.53', sez: 2, t: r`Dare la definizione di successioni asintoticamente equivalenti. Scrivere e dimostrare le proprietà dell'equivalenza asintotica.`,
  a: r`<strong>Definizione.</strong> $a_n\sim b_n$ (per $n\to\infty$) se $b_n\ne0$ definitivamente e $$\lim_{n\to\infty}\frac{a_n}{b_n}=1.$$
<strong>Proprietà (è una relazione di equivalenza).</strong>
<ul><li><em>Riflessiva:</em> $a_n\sim a_n$ (se $a_n\ne0$ def.), perché $\frac{a_n}{a_n}=1$.</li>
<li><em>Simmetrica:</em> se $a_n\sim b_n$ allora $\frac{b_n}{a_n}=\left(\frac{a_n}{b_n}\right)^{-1}\to1$ per l'algebra dei limiti (lecito perché il limite $1\ne0$), quindi $b_n\sim a_n$.</li>
<li><em>Transitiva:</em> se $a_n\sim b_n$ e $b_n\sim c_n$, allora $\frac{a_n}{c_n}=\frac{a_n}{b_n}\cdot\frac{b_n}{c_n}\to1\cdot1=1$.</li></ul>
<strong>Proprietà operative.</strong> Se $a_n\sim \tilde a_n$ e $b_n\sim\tilde b_n$:
<ul><li>$a_nb_n\sim\tilde a_n\tilde b_n$ e $\dfrac{a_n}{b_n}\sim\dfrac{\tilde a_n}{\tilde b_n}$ &nbsp;(<em>si può sostituire in prodotti e quozienti</em>);</li>
<li>$a_n^{\alpha}\sim\tilde a_n^{\alpha}$;</li>
<li>se $a_n\sim b_n$, allora $\lim_n a_n=\lim_n b_n$ (se uno dei due esiste).</li></ul>
<strong>Attenzione — errore classico.</strong> Non si può sostituire dentro una <strong>somma</strong>: da $a_n\sim\tilde a_n$ e $b_n\sim\tilde b_n$ <em>non</em> segue $a_n+b_n\sim\tilde a_n+\tilde b_n$. Controesempio: $a_n=n+1\sim n$, $b_n=-n$; allora $a_n+b_n=1$, ma $n+(-n)=0$. Né si può sostituire dentro un esponente o un logaritmo.` },

{ id: '1.54', sez: 2, t: r`Introdurre il concetto di o-piccolo di Landau. Fare degli esempi.`,
  a: r`<strong>Definizione.</strong> Date $(a_n)$ e $(b_n)$ con $b_n\ne0$ definitivamente, si scrive $$a_n=o(b_n)\qquad (n\to\infty)$$ se $$\lim_{n\to\infty}\frac{a_n}{b_n}=0.$$ Si legge «$a_n$ è o-piccolo di $b_n$» e significa che $a_n$ è <em>trascurabile</em> rispetto a $b_n$.<br><br>
<strong>Esempi.</strong> $n=o(n^2)$; $n^2=o(2^n)$; $\ln n=o(n)$; $\frac1{n^2}=o\!\left(\frac1n\right)$; $\sin\frac1n-\frac1n=o\!\left(\frac1n\right)$; $a_n\to0\iff a_n=o(1)$.<br><br>
<strong>Attenzione alla notazione.</strong> $o(b_n)$ non è un oggetto preciso ma una <em>classe</em> di successioni: il segno $=$ va letto come «appartiene a». Per questo $o(n)+o(n)=o(n)$ è corretto, ma non si può semplificare: da $a_n=o(n)$ e $c_n=o(n)$ non segue $a_n=c_n$.<br><br>
<strong>Legame con $\sim$:</strong> $a_n\sim b_n\iff a_n=b_n+o(b_n)$.` },

{ id: '1.55', sez: 2, t: r`Descrivere l'algebra degli o-piccoli.`,
  a: r`Per $n\to\infty$ (le stesse regole valgono per $x\to0$ nel calcolo dei limiti di funzioni):
<ul><li>$o(b_n)\pm o(b_n)=o(b_n)$ &nbsp;(somma di trascurabili è trascurabile);</li>
<li>$c\cdot o(b_n)=o(b_n)$ per ogni costante $c\ne0$;</li>
<li>$a_n\cdot o(b_n)=o(a_nb_n)$; in particolare $b_n\cdot o(b_n)=o(b_n^2)$;</li>
<li>$o(a_n)\cdot o(b_n)=o(a_nb_n)$;</li>
<li>$o\bigl(o(b_n)\bigr)=o(b_n)$;</li>
<li><strong>principio di assorbimento:</strong> se $a_n=o(b_n)$, allora $a_n+b_n\sim b_n$, e $o(b_n)+o(a_n)=o(b_n)$ — sopravvive il termine di ordine <em>inferiore</em> di trascurabilità, cioè il più grande.</li>
<li>per potenze con $\alpha>\beta>0$ e $x\to0$: $o(x^{\alpha})+o(x^{\beta})=o(x^{\beta})$ (vince l'esponente più piccolo); per $n\to\infty$ con potenze di $n$ vince l'esponente più grande.</li></ul>
<strong>Esempio d'uso.</strong> $$\frac{\sin\frac1n-\frac1n}{\frac1{n^3}}:\quad \sin x=x-\frac{x^3}{6}+o(x^3)\Rightarrow \sin\frac1n-\frac1n=-\frac{1}{6n^3}+o\!\left(\frac1{n^3}\right)\Rightarrow \text{il limite è }-\frac16.$$
<strong>Regola d'oro:</strong> quando si usano gli sviluppi, tutti i termini vanno spinti <em>allo stesso ordine</em>, altrimenti si perdono informazioni o si producono cancellazioni illecite.` },

/* ---------- Sezione 3: serie ---------- */
{ id: '1.56', sez: 3, t: r`Dare le definizioni di somma parziale e di serie numerica. Cosa si intende per carattere di una serie?`,
  a: r`Data una successione $(a_n)_{n\ge0}$, si dice <strong>somma parziale $n$-esima</strong> $$s_n:=\sum_{k=0}^{n}a_k=a_0+a_1+\dots+a_n.$$ La <strong>serie</strong> $\displaystyle\sum_{n=0}^{\infty}a_n$ è, per definizione, la successione $(s_n)$ delle somme parziali; $a_n$ si chiama <em>termine generale</em>.<br><br>
Il <strong>carattere</strong> della serie è il comportamento di $(s_n)$:
<ul><li><strong>convergente</strong> se $s_n\to S\in\R$; in tal caso $S$ si dice <em>somma</em> della serie e si scrive $\sum_{n\ge0}a_n=S$;</li>
<li><strong>divergente</strong> (a $+\infty$ o $-\infty$) se $s_n\to\pm\infty$;</li>
<li><strong>indeterminata</strong> (o irregolare) se $(s_n)$ non ammette limite.</li></ul>
<strong>Esempi.</strong> $\sum 2^{-n}$ converge (somma $2$); $\sum\frac1n$ diverge; $\sum(-1)^n$ è indeterminata ($s_n$ vale $1,0,1,0,\dots$).<br><br>
<strong>Osservazione.</strong> Il carattere non cambia se si modifica un numero finito di termini (cambia semmai la somma). Per questo l'indice iniziale è irrilevante per stabilire il carattere.` },

{ id: '1.57', sez: 3, mark: '*', teo: 'T10', t: r`Enunciare e dimostrare la condizione necessaria per la convergenza di una serie. È anche sufficiente?`,
  a: r`<strong>Enunciato.</strong> Se $\sum_n a_n$ converge, allora $a_n\to0$.<br><br>
Dimostrazione: $a_n=s_n-s_{n-1}\to S-S=0$.<br><br>
<strong>Non è sufficiente:</strong> la serie armonica $\sum_{n\ge1}\frac1n$ ha $\frac1n\to0$ ma diverge. Si usa quindi come test di <em>non</em> convergenza: se $a_n\not\to0$, la serie non converge. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.58', sez: 3, mark: '**', teo: 'T-pos', t: r`Qual è il carattere delle serie a termini non negativi? Perché?`,
  a: r`Una serie a termini non negativi ($a_n\ge0$) è sempre <strong>regolare</strong>: o converge, o diverge a $+\infty$. Non può essere indeterminata.<br><br>
Motivo: $s_{n+1}-s_n=a_{n+1}\ge0$, quindi $(s_n)$ è crescente, e ogni successione monotòna è regolare. In particolare $$\sum_n a_n\ \text{converge}\iff (s_n)\ \text{è limitata superiormente},$$ e in tal caso la somma è $\sup_n s_n$. È il fatto che rende possibili tutti i criteri di convergenza.` },

{ id: '1.59', sez: 3, mark: '**', teo: 'T-serie-geo', t: r`Introdurre la serie geometrica. Discuterne la convergenza e scriverne la somma (dandone la dimostrazione).`,
  a: r`<strong>Serie geometrica</strong> di ragione $q\in\R$: $\displaystyle\sum_{n=0}^{\infty}q^{n}$.
$$\sum_{n=0}^{\infty}q^{n}=\begin{cases}\dfrac{1}{1-q} & \text{se }|q|<1\quad(\text{converge})\\[6pt] +\infty & \text{se }q\ge1\quad(\text{diverge})\\[4pt] \text{non esiste} & \text{se }q\le-1\quad(\text{indeterminata}).\end{cases}$$
Dimostrazione: si parte dalla somma parziale $s_n=\frac{1-q^{n+1}}{1-q}$ e si passa al limite. Vedi <em>Teoremi</em>.<br><br>
<strong>Forma utile negli esercizi:</strong> se la serie parte da $n=n_0$, $$\sum_{n=n_0}^{\infty}q^{n}=\frac{q^{\,n_0}}{1-q}\qquad(|q|<1):$$ <em>primo termine diviso $1-q$</em>.` },

{ id: '1.60', sez: 3, t: r`Introdurre la serie armonica e la serie armonica generalizzata, mettendo in luce, per quest'ultima, quando converge o diverge.`,
  a: r`<strong>Serie armonica:</strong> $\displaystyle\sum_{n=1}^{\infty}\frac1n$. Il termine generale è infinitesimo, ma la serie <strong>diverge</strong> a $+\infty$.<br><br>
<em>Dimostrazione classica (Oresme), per raggruppamento:</em> $$1+\frac12+\underbrace{\left(\frac13+\frac14\right)}_{>\,2\cdot\frac14=\frac12}+\underbrace{\left(\frac15+\dots+\frac18\right)}_{>\,4\cdot\frac18=\frac12}+\dots$$ Ogni blocco di $2^{k}$ termini ha somma $>\frac12$, quindi $s_{2^m}>1+\frac m2\to+\infty$.<br><br>
<strong>Serie armonica generalizzata:</strong> $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^{\alpha}}$, con $\alpha\in\R$: $$\boxed{\ \text{converge}\iff\alpha>1;\qquad \text{diverge}\iff\alpha\le1.\ }$$ (Per $\alpha\le0$ il termine generale non tende a $0$, quindi la serie diverge già per la condizione necessaria.)<br><br>
È la <strong>famiglia campione</strong> di riferimento: nel criterio del confronto asintotico si confronta quasi sempre con $\frac1{n^{\alpha}}$.<br><br>
<strong>Variante da ricordare:</strong> $\displaystyle\sum_{n\ge2}\frac{1}{n(\ln n)^{\beta}}$ converge $\iff\beta>1$.` },

{ id: '1.61', sez: 3, mark: '*', teo: 'T11', t: r`Enunciare e dimostrare il criterio del confronto (per le serie).`,
  a: r`<strong>Enunciato.</strong> Se $0\le a_n\le b_n$ definitivamente: $\sum b_n$ converge $\Rightarrow\sum a_n$ converge; $\sum a_n$ diverge $\Rightarrow\sum b_n$ diverge.<br><br>
Dimostrazione: le somme parziali sono crescenti e $A_n\le B_n\le B$, dunque $(A_n)$ è crescente e limitata, quindi convergente. La seconda implicazione è la contronominale. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.62', sez: 3, mark: '*', teo: 'T12', t: r`Enunciare e dimostrare il criterio del confronto asintotico (per le serie). Esplicitarlo nel caso in cui si utilizza la serie armonica.`,
  a: r`<strong>Enunciato.</strong> Siano $a_n\ge0$, $b_n>0$ definitivamente e $\ell=\lim_n\frac{a_n}{b_n}$. Se $\ell\in(0,+\infty)$ le due serie hanno lo stesso carattere; se $\ell=0$ e $\sum b_n$ converge allora $\sum a_n$ converge; se $\ell=+\infty$ e $\sum b_n$ diverge allora $\sum a_n$ diverge.<br><br>
Dimostrazione: da $\frac\ell2<\frac{a_n}{b_n}<\frac{3\ell}2$ si ricava $\frac\ell2 b_n\lt a_n<\frac{3\ell}2 b_n$ e si applica il criterio del confronto.<br><br>
<strong>Forma con la serie armonica generalizzata (quella che si usa davvero).</strong> Se $a_n\ge0$ e $$a_n\sim\frac{c}{n^{\alpha}}\quad\text{con }c>0,$$ allora $\sum a_n$ converge $\iff\alpha>1$.<br><br>
<em>Esempio.</em> $a_n=\dfrac{3n+2}{n^3-n+1}\sim\dfrac{3n}{n^3}=\dfrac{3}{n^2}$, e poiché $\alpha=2>1$ la serie converge. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.63', sez: 3, mark: '*', teo: 'T13', t: r`Enunciare e dimostrare il criterio del rapporto (per le serie).`,
  a: r`<strong>Enunciato.</strong> Sia $a_n>0$ definitivamente ed esista $L=\lim_n\frac{a_{n+1}}{a_n}$. Se $L<1$ la serie converge; se $L>1$ diverge; se $L=1$ il criterio non decide.<br><br>
Dimostrazione: per $L<1$ si sceglie $q\in(L,1)$, si ottiene $a_{N+k}\lt q^k a_N$ e si confronta con la serie geometrica. Per $L>1$ il termine generale non tende a $0$. Controesempi per $L=1$: $\sum\frac1n$ e $\sum\frac1{n^2}$. Traccia completa nella pagina <em>Teoremi</em>.` },

{ id: '1.64', sez: 3, t: r`Enunciare il criterio della radice (per le serie).`,
  a: r`<strong>Criterio della radice.</strong> Sia $a_n\ge0$ definitivamente ed esista $$L=\lim_{n\to\infty}\sqrt[n]{a_n}.$$
<ul><li>Se $L<1$: la serie $\sum a_n$ <strong>converge</strong>.</li>
<li>Se $L>1$ (anche $L=+\infty$): la serie <strong>diverge</strong>.</li>
<li>Se $L=1$: il criterio <strong>non decide</strong>.</li></ul>
<strong>Idea della dimostrazione.</strong> Se $L<1$, scelto $q\in(L,1)$, definitivamente $\sqrt[n]{a_n}\lt q$, cioè $a_n\lt q^{n}$: confronto con la serie geometrica convergente. Se $L>1$, definitivamente $a_n>1$, quindi $a_n\not\to0$.<br><br>
<strong>Quando usarlo:</strong> quando il termine generale contiene <strong>potenze $n$-esime</strong>, per esempio $a_n=\left(\frac{n}{2n+1}\right)^{n}$, dove $\sqrt[n]{a_n}=\frac{n}{2n+1}\to\frac12<1$: converge.<br><br>
<strong>Relazione col criterio del rapporto:</strong> se esiste il limite del rapporto, esiste anche quello della radice e coincide. La radice è quindi (leggermente) più potente; ma i casi $L=1$ restano indecisi per entrambi.` },

{ id: '1.65', sez: 3, t: r`Cosa si intende per serie alternate? Enunciare il criterio di Leibniz.`,
  a: r`Una <strong>serie alternata</strong> ha termini di segno alternato: $$\sum_{n}(-1)^{n}b_n\qquad\text{con }b_n\ge0.$$
<strong>Criterio di Leibniz.</strong> Se
<ol><li>$b_n\ge0$ per ogni $n$;</li>
<li>$(b_n)$ è <strong>decrescente</strong> (almeno definitivamente);</li>
<li>$b_n\to0$,</li></ol>
allora la serie $\sum_n(-1)^n b_n$ <strong>converge</strong>. Inoltre, detta $S$ la somma e $s_n$ la somma parziale, vale la <strong>stima dell'errore</strong> $$|S-s_n|\le b_{n+1},$$ e $S$ è compresa fra due somme parziali consecutive.<br><br>
<strong>Le tre ipotesi servono tutte.</strong> Senza la monotonia il criterio può fallire anche con $b_n\to0$. Esempio classico: $\sum_{n\ge1}\frac{(-1)^n}{n}$ converge (a $-\ln2$) ma non converge assolutamente: è <em>semplicemente convergente</em>.<br><br>
<strong>Strategia operativa per le serie a segno variabile:</strong> prima si prova la convergenza assoluta (studiando $\sum|a_n|$ con i criteri per serie positive); se $\sum|a_n|$ diverge e la serie è alternata, si prova Leibniz.` },

{ id: '1.66', sez: 3, mark: '*', teo: 'T14', t: r`Cosa si intende per convergenza assoluta di una serie? Qual è la relazione tra convergenza semplice e assoluta?`,
  a: r`<strong>Definizione.</strong> La serie $\sum_n a_n$ converge <strong>assolutamente</strong> se converge la serie dei moduli $\sum_n|a_n|$.<br><br>
<strong>Teorema.</strong> La convergenza assoluta implica la convergenza semplice: $$\sum_n|a_n|\ \text{converge}\ \Longrightarrow\ \sum_n a_n\ \text{converge},\qquad\text{e}\qquad \left|\sum_n a_n\right|\le\sum_n|a_n|.$$
<em>Dimostrazione:</em> si pone $b_n=a_n+|a_n|\in[0,2|a_n|]$, si applica il criterio del confronto a $\sum b_n$ e si scrive $\sum a_n=\sum b_n-\sum|a_n|$.<br><br>
<strong>Il viceversa è falso.</strong> $\sum_{n\ge1}\frac{(-1)^{n}}{n}$ converge per Leibniz ma $\sum\frac1n$ diverge: si dice <strong>semplicemente convergente</strong> (o condizionatamente convergente).<br><br>
<strong>Perché la distinzione conta.</strong> In una serie assolutamente convergente si possono riordinare i termini senza cambiare la somma; in una serie semplicemente convergente no — per il teorema di Riemann sul riordinamento, riordinandola si può ottenere qualunque somma. Traccia completa nella pagina <em>Teoremi</em>.` },

/* ---------- Sezione 4: limiti di funzioni e continuità (seconda parte) ---------- */
{ id: '2.1', sez: 4, t: r`Dare le definizioni di intorno circolare di un punto, di intorno circolare destro e sinistro. Dare le definizioni di punto di accumulazione di un sottoinsieme di $\R$, di punto di accumulazione destro e sinistro.`,
  a: r`Siano $x_0\in\R$ e $r>0$.<ul><li><strong>Intorno</strong> di centro $x_0$ e raggio $r$: $I_r(x_0)=\{x\in\R:\ |x-x_0|\lt r\}=(x_0-r,x_0+r)$.</li><li><strong>Intorno destro</strong>: $I^+_r(x_0)=\{x:\ x_0\lt x\lt x_0+r\}$; <strong>sinistro</strong>: $I^-_r(x_0)=\{x:\ x_0-r\lt x\lt x_0\}$.</li></ul>
Sia $E\subseteq\R$. $x_0\in\R$ è <strong>punto di accumulazione</strong> per $E$ se $$\forall r>0\qquad\bigl[I_r(x_0)\cap E\bigr]\setminus\{x_0\}\ne\emptyset,$$ cioè ogni intorno di $x_0$ contiene punti di $E$ diversi da $x_0$. È <strong>di accumulazione da destra</strong> (da sinistra) se vale lo stesso con $I^+_r(x_0)$ ($I^-_r(x_0)$).<br><br>
<strong>Esempi (Lezione 12).</strong> Per $E=(a,x_0)\cup(x_0,b)$, $x_0$ è di accumulazione anche se $x_0\notin E$; per $E=[x_0,b)$ lo è (da destra); per $E=[a,b)\cup\{x_0\}$ con $x_0>b$ non lo è: $x_0$ è un <strong>punto isolato</strong>. Il punto non deve stare in $E$, e se ci sta non basta.<br><br>
<strong>A che cosa serve:</strong> il limite per $x\to x_0$ ha senso solo se $x_0$ è di accumulazione per il dominio, perché bisogna poter avvicinare $x_0$ con punti del dominio diversi da $x_0$.` },

{ id: '2.2', sez: 4, t: r`Dare le definizioni di limite di una funzione finito al finito, infinito al finito, infinito all'infinito, finito all'infinito. Inoltre, spiegare le definizioni servendosi di disegni.`,
  a: r`Sia $f:A\subseteq\R\to\R$.<br><strong>Finito al finito</strong> ($x_0$ di accumulazione per $A$): $\lim_{x\to x_0}f(x)=\ell\in\R$ se $\forall\eps>0\ \exists\delta>0$ t.c. $|f(x)-\ell|\lt\eps$ per ogni $x\in A$ con $0\lt|x-x_0|\lt\delta$. <em>Disegno:</em> la striscia orizzontale $(\ell-\eps,\ell+\eps)$ e quella verticale $(x_0-\delta,x_0+\delta)$; sopra la seconda, escluso $x_0$, il grafico sta nella prima.<br><br>
<strong>Infinito al finito:</strong> $\lim_{x\to x_0}f(x)=+\infty$ se $\forall M>0\ \exists\delta>0$ t.c. $f(x)>M$ per $x\in A$, $0\lt|x-x_0|\lt\delta$ (per $-\infty$: $f(x)\lt-M$). <em>Disegno:</em> sopra la striscia verticale il grafico sta sopra la retta $y=M$, per quanto alta. Esempio: $\frac1{x^2}$ in $0$.<br><br>
<strong>Finito all'infinito</strong> ($A\supseteq(a,+\infty)$): $\lim_{x\to+\infty}f(x)=\ell$ se $\forall\eps>0\ \exists\nu_\eps>0$ t.c. $|f(x)-\ell|\lt\eps$ per ogni $x>\nu_\eps$. Per $x\to-\infty$: $\exists\nu_\eps\lt0$ e $x\lt\nu_\eps$. <em>Disegno:</em> da $\nu_\eps$ in poi il grafico sta nella striscia: è un asintoto orizzontale. Esempio: $\frac1x\to0$, con $\nu_\eps=\frac1\eps$.<br><br>
<strong>Infinito all'infinito:</strong> $\lim_{x\to+\infty}f(x)=+\infty$ se $\forall M>0\ \exists\nu_M>0$ t.c. $f(x)>M$ per $x>\nu_M$ (e le varianti con $-\infty$). Esempio: $\sqrt x$, con $\nu_M=M^2$.<br><br>
In tutto il prof numera <strong>quindici</strong> definizioni: sei per $x\to\pm\infty$, tre per $x\to x_0$, tre da destra e tre da sinistra.` },

{ id: '2.3', sez: 4, t: r`Dare le definizioni di limite destro e sinistro. Qual è il legame tra limite e limite destro o sinistro?`,
  a: r`Se $x_0$ è di accumulazione da destra per $A$: $\lim_{x\to x_0^+}f(x)=\ell$ se $\forall\eps>0\ \exists\delta>0$ t.c. $|f(x)-\ell|\lt\eps$ per ogni $x\in I^+_\delta(x_0)\cap A$. Il limite sinistro è lo stesso con $I^-_\delta(x_0)$ e $x_0$ di accumulazione da sinistra. Analoghe le versioni con $\pm\infty$.<br><br>
<strong>Legame (Lezione 12).</strong><ul><li>(i) Se i limiti destro e sinistro esistono e sono <strong>diversi</strong>, il limite non esiste. Esempi: $\operatorname{sgn}x$ in $0$ ($-1$ e $1$), $\frac1x$ in $0$ ($-\infty$ e $+\infty$).</li><li>(ii) Se sono <strong>uguali</strong> a $\ell$, il limite esiste e vale $\ell$ (con $\delta=\min\{\delta_-,\delta_+\}$).</li><li>(iii) Se $x_0$ è di accumulazione da destra e da sinistra ed esiste il limite $\ell$, esistono anche i limiti laterali e valgono $\ell$.</li></ul>
<strong>Attenzione all'ipotesi di (iii):</strong> per $\sqrt x$ si ha $\lim_{x\to0}\sqrt x=\lim_{x\to0^+}\sqrt x=0$, mentre il limite sinistro non esiste, perché $0$ non è di accumulazione da sinistra per $[0,+\infty)$.` },

{ id: '2.4', sez: 4, t: r`Enunciare i teoremi su: unicità del limite, permanenza del segno, confronto (o dei due carabinieri), prodotto di funzione infinitesima per funzione limitata.`,
  a: r`Sia $x_0$ di accumulazione per il dominio $A$ (oppure $x_0=\pm\infty$).<ul>
<li><strong>Unicità.</strong> Se esiste $\lim_{x\to x_0}f(x)=\ell$, il limite è unico.</li>
<li><strong>Permanenza del segno.</strong> Se $\lim_{x\to x_0}f(x)=M>0$, esiste $\delta>0$ t.c. $f(x)>\frac M2$ (in particolare $f(x)>0$) per ogni $x\in I_\delta(x_0)\cap A$, $x\ne x_0$.</li>
<li><strong>Due carabinieri.</strong> Se $g(x)\le f(x)\le h(x)$ per $x\in[I_\delta(x_0)\setminus\{x_0\}]\cap A$ e $\lim g=\lim h=\ell$, allora esiste $\lim_{x\to x_0}f(x)=\ell$.</li>
<li><strong>Infinitesima per limitata.</strong> Se $f(x)\to0$ e $g$ è limitata in un intorno di $x_0$, allora $f(x)g(x)\to0$. Si basa sul lemma $f\to0\iff|f|\to0$.</li></ul>
Le dimostrazioni sono quelle delle successioni con $\delta$ al posto di $\nu_\eps$ (nel programma non hanno la stellina). Esempio: $\lim_{x\to0}x\sin\frac1x=0$; $\lim_{x\to\pm\infty}\frac{\sin x}x=0$.` },

{ id: '2.5', sez: 4, t: r`Descrivere l'algebra dei limiti anche con l'infinito e le forme indeterminate.`,
  a: r`Se $f\to\ell_1$ e $g\to\ell_2$ (finiti): $f\pm g\to\ell_1\pm\ell_2$, $fg\to\ell_1\ell_2$, $\frac fg\to\frac{\ell_1}{\ell_2}$ se $\ell_2\ne0$. Con l'infinito (per il prof «l'algebra dei limiti resta invariata» rispetto alle successioni):
<ul><li>$\ell+(\pm\infty)=\pm\infty$; $\ +\infty+\infty=+\infty$;</li>
<li>$\ell\cdot(\pm\infty)=\pm\infty$ se $\ell>0$ (segno opposto se $\ell\lt0$); $\ (+\infty)(+\infty)=+\infty$;</li>
<li>$\frac\ell{\pm\infty}=0$; $\ \frac\ell{0^\pm}=\pm\infty$ se $\ell>0$.</li></ul>
<strong>Forme indeterminate:</strong> $$+\infty-\infty,\quad0\cdot\infty,\quad\frac\infty\infty,\quad\frac00,\quad1^\infty,\quad0^0,\quad\infty^0.$$ «Indeterminata» vuol dire che il risultato dipende dalle funzioni: per esempio $\frac{x}{x}\to1$, $\frac{x^2}x\to+\infty$, $\frac x{x^2}\to0$ per $x\to+\infty$. Le ultime tre si trattano con $f^g=e^{g\log f}$ (Lezione 14: $x^x\to1$ per $x\to0^+$).` },

{ id: '2.6', sez: 4, t: r`Enunciare il teorema ponte e spiegare la sua applicazione alla non esistenza di limiti di funzioni.`,
  a: r`<strong>Teorema ponte.</strong> Sia $f:A\subseteq\R\to\R$ e $x_0$ di accumulazione per $A$. Allora $$\lim_{x\to x_0}f(x)=\ell\iff\Bigl[\forall\{x_m\}\subseteq A\setminus\{x_0\},\ x_m\to x_0\ \Rightarrow\ \lim_{m\to\infty}f(x_m)=\ell\Bigr].$$ A destra c'è un limite di <em>successione</em>. Vale anche con $\ell=\pm\infty$ e $x_0=\pm\infty$.<br><br>
<strong>Applicazione.</strong> Se esistono due successioni $\{x_m\},\{y_m\}\subseteq A\setminus\{x_0\}$, entrambe tendenti a $x_0$, con $\lim f(x_m)=\ell_1\ne\ell_2=\lim f(y_m)$, allora $\nexists\lim_{x\to x_0}f(x)$.<br><br>
<strong>Esempio (Lezione 12).</strong> $\cos\frac1x$ in $0$: $x_m=\frac1{2m\pi}$ dà $\cos(2m\pi)=1$, $y_m=\frac1{(2m+1)\pi}$ dà $\cos((2m+1)\pi)=-1$: il limite non esiste. Analogamente $\sin x$ per $x\to+\infty$ ($m\pi$ e $\frac\pi2+2m\pi$).<br><br>
<strong>Attenzione:</strong> una o due successioni non bastano a dimostrare che il limite <em>esiste</em>: servono tutte. Il teorema serve anche a trasportare alle funzioni i risultati sulle successioni (per esempio $\lim_{x\to0}x^2=0$ perché $x_m^2\to0$ per ogni $x_m\to0$).` },

{ id: '2.7', sez: 4, t: r`Dare le definizioni di funzioni infinite, infinitesime. Scrivere i vari casi di confronto tra funzioni infinite (o infinitesime).`,
  a: r`$f$ è <strong>infinitesima</strong> per $x\to x_0$ (anche $\pm\infty$) se $\lim f(x)=0$, <strong>infinita</strong> se $\lim f(x)=\pm\infty$.<br><br>
<strong>Confronto</strong> tramite $L=\lim_{x\to x_0}\frac{f(x)}{g(x)}$ (Lezione 14):
<ul><li>$f,g$ <strong>infinitesime</strong>: $L=0$ ⇒ $f$ di ordine <strong>superiore</strong> a $g$; $L=\pm\infty$ ⇒ di ordine <strong>inferiore</strong>; $L\in\R\setminus\{0\}$ ⇒ stesso ordine; $L$ non esiste ⇒ non paragonabili.</li>
<li>$f,g$ <strong>infinite</strong>: $L=0$ ⇒ $f$ di ordine <strong>inferiore</strong>; $L=\pm\infty$ ⇒ <strong>superiore</strong>; $L\in\R\setminus\{0\}$ ⇒ stesso ordine; $L$ non esiste ⇒ non paragonabili.</li></ul>
Se $L=1$, $f$ e $g$ sono <strong>asintoticamente equivalenti</strong>: $f\sim g$. Se $L=0$ si scrive $f=o(g)$ per $x\to x_0$.<br><br>
<strong>Esempi:</strong> $x^3=o(x^2)$ per $x\to0$ ($x^3$ infinitesimo di ordine superiore), ma $x^2=o(x^3)$ per $x\to+\infty$ ($x^2$ infinito di ordine inferiore). Gerarchia: $\log_ax=o(x^\alpha)$ e $x^\alpha=o(a^x)$ per $x\to+\infty$ ($a>1$, $\alpha>0$). Non paragonabili: $x\left(2+\sin\frac1x\right)$ e $x$ per $x\to0$, il cui rapporto oscilla fra $1$ e $3$.` },

{ id: '2.8', sez: 4, t: r`Enunciare il teorema sul limite di funzioni monotòne.`,
  a: r`Sia $f:(a,b)\to\R$ e $x_0\in(a,b)$.<ul><li>Se $f$ è <strong>crescente</strong>: $\lim_{x\to x_0^-}f(x)=\sup_{a\lt x\lt x_0}f(x)$ e $\lim_{x\to x_0^+}f(x)=\inf_{x_0\lt x\lt b}f(x)$.</li><li>Se $f$ è <strong>decrescente</strong>: $\lim_{x\to x_0^-}f(x)=\inf_{a\lt x\lt x_0}f(x)$ e $\lim_{x\to x_0^+}f(x)=\sup_{x_0\lt x\lt b}f(x)$.</li></ul>
All'infinito: $f$ crescente in $(a,+\infty)$ ⇒ $\lim_{x\to+\infty}f=\sup_{x>a}f$ (che può essere $+\infty$); decrescente ⇒ $\inf$. In $(-\infty,a)$: crescente ⇒ $\lim_{x\to-\infty}f=\inf_{x\lt a}f$, decrescente ⇒ $\sup$.<br><br>
<strong>Conseguenza:</strong> nei punti interni i limiti laterali di una funzione monotòna esistono sempre finiti (per una crescente, $\sup_{x\lt x_0}f\le f(x_0)\le\inf_{x>x_0}f$), quindi le sue discontinuità sono solo di salto. È l'analogo del teorema sulla regolarità delle successioni monotòne, e si dimostra allo stesso modo, con la caratterizzazione del $\sup$.` },

{ id: '2.9', sez: 4, mark: '**', teo: 'T-asi', t: r`Introdurre gli asintoti verticali, orizzontali ed obliqui.`,
  a: r`<strong>Verticale.</strong> Se $\lim_{x\to x_0}f(x)=\pm\infty$ (oppure i limiti laterali sono infiniti di segno opposto), $x=x_0$ è asintoto verticale; se lo è solo da un lato, asintoto verticale destro o sinistro. Esempi: $\frac1x$ in $0$; $\frac1{\sqrt x}$ in $0$ (destro).<br><br>
<strong>Orizzontale.</strong> Se $\lim_{x\to\pm\infty}f(x)=b\in\R$, $y=b$ è asintoto orizzontale per $x\to\pm\infty$. Esempi: $\operatorname{arctg}x$ ha $y=\frac\pi2$ a $+\infty$ e $y=-\frac\pi2$ a $-\infty$; $\frac{\sin x}x$ ha $y=0$, e il grafico lo attraversa infinite volte.<br><br>
<strong>Obliquo.</strong> $y=mx+q$ è asintoto per $x\to+\infty$ se $\lim_{x\to+\infty}[f(x)-mx-q]=0$ (obliquo se $m\ne0$, orizzontale se $m=0$).<br>
<strong>Teorema</strong> (dimostrazione da orale): $f$ ha asintoto $y=mx+q$ per $x\to+\infty$ $\iff$ esistono finiti $m=\lim\frac{f(x)}x$ e $q=\lim[f(x)-mx]$.<br>
<em>Idea:</em> «⇒» dividendo $f(x)-mx-q\to0$ per $x$ si ottiene $\frac{f(x)}x\to m$; $q$ si legge dalla definizione. «⇐» il secondo limite è la definizione.<br><br>
<strong>Controesempio (Lezione 14):</strong> $f(x)=2x+\sin x$ ha $m=2$, ma $f(x)-2x=\sin x$ non ha limite: niente asintoto.` },

{ id: '2.10', sez: 4, t: r`Dare la definizione di funzione continua in un punto, di funzione continua in un insieme.`,
  a: r`Sia $f:A\subseteq\R\to\R$ e $x_0\in A$ punto di accumulazione per $A$. $f$ è <strong>continua in $x_0$</strong> se $$\lim_{x\to x_0}f(x)=f(x_0),$$ cioè $\forall\eps>0\ \exists\delta>0$ t.c. $|f(x)-f(x_0)|\lt\eps$ per ogni $x\in A\cap I_\delta(x_0)$ (qui non serve escludere $x=x_0$). $f$ è <strong>continua in $A$</strong> se è continua in ogni punto di $A$.<br><br>
Contiene tre richieste: $f(x_0)$ esiste, il limite esiste finito, e i due coincidono. Esempio di funzione non continua con limite: $f(x)=1$ per $x\ne0$, $f(0)=5$.<br><br>
<strong>Caratterizzazione con le successioni:</strong> $f$ è continua in $x_0$ $\iff$ per ogni $\{x_n\}\subseteq A$ con $x_n\to x_0$ si ha $f(x_n)\to f(x_0)$.<br><br>
<strong>Uso pratico:</strong> dove $f$ è continua, il limite si calcola sostituendo.` },

{ id: '2.11', sez: 4, mark: '**', teo: 'T-cont', t: r`Dedurre la continuità delle funzioni elementari.`,
  a: r`Schema della Lezione 14 (dimostrazione da orale):<ol>
<li><strong>$a^x$ è continua in $0$</strong>: per $a>1$ e $0\lt\eps\lt1$, $|a^x-1|\lt\eps\iff\frac{\log(1-\eps)}{\log a}\lt x\lt\frac{\log(1+\eps)}{\log a}$, e si prende $\delta$ uguale al minimo dei due estremi in modulo; per $0\lt a\lt1$ si scrive $a^x=\left(\frac1a\right)^{-x}$.</li>
<li><strong>$a^x$ è continua in $\R$</strong>: $a^x-a^{x_0}=a^{x_0}(a^{x-x_0}-1)\to0$.</li>
<li><strong>Polinomi e razionali</strong>: $x\to x_0$ e l'algebra dei limiti danno $P(x)\to P(x_0)$, $\frac PQ\to\frac{P(x_0)}{Q(x_0)}$ se $Q(x_0)\ne0$.</li>
<li><strong>$\sin$ e $\cos$</strong>: con le prostaferesi, $|\sin x-\sin x_0|=2\left|\cos\frac{x+x_0}2\right|\left|\sin\frac{x-x_0}2\right|\le|x-x_0|$, e si conclude con i carabinieri; uguale per il coseno.</li>
<li><strong>$\operatorname{tg}$, $\operatorname{ctg}$</strong>: quozienti di funzioni continue, dove il denominatore non si annulla.</li>
<li><strong>Inverse</strong>: per il teorema sulla continuità della funzione inversa sono continue $\log_ax$, $\arcsin$, $\arccos$, $\operatorname{arctg}$.</li></ol>
Poi la continuità della composta estende il risultato a tutte le funzioni costruite componendo queste.` },

{ id: '2.12', sez: 4, t: r`Enunciare il teorema sul limite della funzione composta. Dedurne il teorema sulla continuità della funzione composta.`,
  a: r`<strong>Limite della composta (Lezione 14).</strong> Se $\lim_{x\to x_0}f(x)=y_0$ e $g$ è continua in $y_0$, allora $$\lim_{x\to x_0}g(f(x))=g\Bigl(\lim_{x\to x_0}f(x)\Bigr)=g(y_0).$$
<strong>Corollario: continuità della composta.</strong> Se $f$ è continua in $x_0$ e $g$ è continua in $y_0=f(x_0)$, allora $g\circ f$ è continua in $x_0$.<br>
<em>Dimostrazione:</em> per la continuità di $f$, $\lim_{x\to x_0}f(x)=f(x_0)=y_0$; poiché $g$ è continua in $y_0$, il teorema dà $\lim_{x\to x_0}g(f(x))=g(f(x_0))$, che è la definizione di continuità di $g\circ f$ in $x_0$.<br><br>
<strong>Esempi:</strong> $\lim_{x\to0}\sin(x^2)=\sin0=0$; $\lim_{x\to0}e^{\operatorname{tg}x+1}=e$.<br>
<small>Negli appunti la composta è indicata con $f\circ g$, ma la formula è $g[f(x)]$, cioè $g\circ f$ nella notazione della Lezione 4.</small>` },

{ id: '2.13', sez: 4, t: r`Cosa si intende per punto di discontinuità? Illustrarne vari casi.`,
  a: r`Sia $f:D\to\R$ e $x_0\in D$ di accumulazione per $D$. $x_0$ è un <strong>punto di discontinuità</strong> se $f$ non è continua in $x_0$.<br><br>
<strong>Caso 1 · prima specie (salto):</strong> i limiti destro e sinistro esistono finiti ma diversi; il <strong>salto</strong> è $s(x_0)=\left|\lim_{x\to x_0^+}f-\lim_{x\to x_0^-}f\right|$. Esempio: $[x]$ in $x_0=1$, con limiti $0$ e $1$ e salto $1$.<br><br>
<strong>Caso 2 · seconda specie:</strong> esistono i limiti destro e sinistro ma almeno uno è $\pm\infty$. Esempio: $f(x)=e^{1/x}$ per $x\ne0$, $f(0)=0$: da sinistra $0$, da destra $+\infty$.<br><br>
<strong>Caso 3 · terza specie (Lezione 15):</strong> almeno uno dei limiti laterali non esiste. Esempio: $f(x)=\sin\frac1x$ per $x\ne0$, $f(0)=1$: $\lim_{x\to0^+}\sin\frac1x$ non esiste (teorema ponte).<br><br>
<strong>Caso 4 · eliminabile:</strong> i limiti laterali esistono finiti e uguali a $\ell$, ma $f(x_0)\ne\ell$. Ridefinendo $f(x_0)=\ell$ si ottiene una funzione continua in $x_0$. Esempio: $[\operatorname{sgn}x]^2$ in $0$ (limiti $1$, valore $0$).<br><br>
<strong>Estensione continua.</strong> Se $x_0\notin D$ è di accumulazione e $\lim_{x\to x_0^\pm}f=\ell$ finito, ponendo $\tilde f(x_0)=\ell$ si ottiene il prolungamento continuo di $f$ in $x_0$: per esempio $\frac{\sin x}x$ con $\tilde f(0)=1$.<br><br>
<small>Con i nomi della prof la terza specie è quella con un limite che non esiste, e l'eliminabile è un caso a parte; molti libri chiamano invece «terza specie» l'eliminabile.</small>` },

{ id: '2.14', sez: 4, t: r`Enunciare il teorema della permanenza del segno per funzioni continue.`,
  a: r`<strong>Teorema (Lezione 15).</strong> Sia $f:A\subseteq\R\to\R$ continua e $x_0\in A$. Se $f(x_0)>c$ per qualche $c\in\R$, allora esiste $\delta>0$ tale che $$f(x)>c\qquad\forall x\in I_\delta(x_0)\cap A.$$ Analogamente con $\lt$.<br><br>
<strong>Perché vale:</strong> è la permanenza del segno per i limiti applicata a $g(x)=f(x)-c$, che è continua e quindi ha limite $g(x_0)=f(x_0)-c>0$ in $x_0$. Qui anche $x=x_0$ è compreso, perché lì la disuguaglianza è l'ipotesi.<br><br>
<strong>La continuità serve:</strong> $f(x)=\frac12+\operatorname{sgn}x$ ha $f(0)=\frac12>0$, ma in ogni intorno di $0$ ci sono punti con $f(x)=-\frac12\lt0$.` },

{ id: '2.15', sez: 4, mark: '*', teo: 'T15', t: r`Enunciare e dimostrare il teorema di esistenza degli zeri. Discutere il ruolo delle ipotesi.`,
  a: r`<strong>Teorema.</strong> Sia $f$ continua su $[a,b]$ con $f(a)\lt0\lt f(b)$. Allora $\exists x_0\in(a,b)$ con $f(x_0)=0$.<br><br>
<strong>Dimostrazione (bisezione, Lezione 15).</strong> Sia $c=\frac{a+b}2$: se $f(c)=0$ si ha finito, altrimenti si tiene la metà in cui $f$ cambia segno. Iterando si ottengono $a_n$ crescente e $b_n$ decrescente con $f(a_n)\lt0\lt f(b_n)$, $a\le a_n\le b_n\le b$ e $b_n-a_n=\frac{b-a}{2^n}$. Per la regolarità delle monotone $a_n\to\xi$, e $b_n=a_n+\frac{b-a}{2^n}\to\xi$. Per la continuità di $f$ in $\xi$: $f(a_n)\to f(\xi)\le0$ e $f(b_n)\to f(\xi)\ge0$, quindi $f(\xi)=0$, e $\xi\in(a,b)$ perché $f(a),f(b)\ne0$.<br><br>
<strong>Ruolo delle ipotesi.</strong><ul><li><em>Intervallo:</em> su $[-1,0]\cup[1,2]$ la funzione che vale $-1$ e poi $2$ è continua, cambia segno, e non si annulla.</li><li><em>Continuità:</em> $\frac12+\operatorname{sgn}x$ su $[-1,1]$ va da $-\frac12$ a $\frac32$ senza annullarsi.</li><li>Se $f$ è strettamente monotòna lo zero è unico; su $[a,+\infty)$ basta $f(a)\lt0$ e $\lim_{x\to+\infty}f>0$.</li></ul>` },

{ id: '2.16', sez: 4, mark: '*', teo: 'T16', t: r`Enunciare e dimostrare il teorema dei valori intermedi. Discutere il ruolo delle ipotesi.`,
  a: r`<strong>Teorema.</strong> Se $f$ è continua in un intervallo $I$, per ogni $y_0\in\left(\inf_If,\sup_If\right)$ esiste $x_0\in I$ con $f(x_0)=y_0$. In particolare $f(I)$ è un intervallo.<br><br>
<strong>Dimostrazione (Lezione 15).</strong> $y_0>\inf f$ non è un minorante, quindi $\exists a\in I$ con $f(a)\lt y_0$; $y_0\lt\sup f$ non è un maggiorante, quindi $\exists b\in I$ con $f(b)>y_0$. La funzione $g=f-y_0$ è continua, $g(a)\lt0\lt g(b)$, e il segmento fra $a$ e $b$ sta in $I$ perché $I$ è un intervallo: per il teorema degli zeri $\exists x_0$ con $g(x_0)=0$, cioè $f(x_0)=y_0$.<br><br>
<strong>Ruolo delle ipotesi.</strong> Sono quelle del teorema degli zeri, con gli stessi controesempi: su $[-1,0]\cup[1,2]$ la funzione che vale $-1$ e $2$ non prende il valore $0$; $\frac12+\operatorname{sgn}x$ su $[-1,1]$ salta il valore $0$.` },

{ id: '2.17', sez: 4, t: r`Dare le definizioni di massimo e di minimo assoluto, di punto di massimo e di minimo assoluto di una funzione.`,
  a: r`Sia $f:A\subseteq\R\to\R$ e $x_0\in A$ (Lezione 16). $x_0$ è <strong>punto di massimo assoluto</strong> per $f$ in $A$ se $f(x)\le f(x_0)$ per ogni $x\in A$; è <strong>punto di minimo assoluto</strong> se $f(x)\ge f(x_0)$ per ogni $x\in A$. Il numero $f(x_0)$ è il <strong>massimo</strong> (il <strong>minimo</strong>) assoluto di $f$ in $A$: $\max_Af$, $\min_Af$.<br><br>
<strong>Da non confondere:</strong> il punto di massimo è un elemento del dominio, il massimo è un valore. Il massimo, se esiste, è unico; i punti di massimo no: $\cos x$ ha massimo $1$, assunto in tutti i punti $2k\pi$. Il massimo può non esistere anche se esiste il $\sup$: $f(x)=x$ in $(-1,1)$ ha $\sup=1$ ma nessun massimo.` },

{ id: '2.18', sez: 4, mark: '*', teo: 'T17', t: r`Enunciare e dimostrare il teorema di Weierstrass. Discutere il ruolo delle ipotesi.`,
  a: r`<strong>Teorema.</strong> Se $f:[a,b]\to\R$ è continua, ammette massimo e minimo assoluti in $[a,b]$.<br><br>
<strong>Dimostrazione (Lezione 16), in tre passi.</strong><ol><li><em>$f$ è limitata superiormente.</em> Per assurdo no: bisecando si trovano intervalli $[a_m,b_m]$ incapsulati, lunghi $\frac{b-a}{2^m}$, su cui $f$ è illimitata superiormente. Gli estremi convergono a uno stesso $x_0\in[a,b]$ (qui serve il chiuso). Per la continuità in $x_0$ con $\eps=1$, $f\lt f(x_0)+1$ in un intorno $(x_0-\delta,x_0+\delta)$, che definitivamente contiene $[a_m,b_m]$: assurdo.</li>
<li><em>$f$ ha massimo.</em> Per assurdo $M=\sup f$ non è assunto: $f\lt M$, e $g=\frac1{M-f}$ è continua, quindi limitata da un $K>0$ per il passo 1. Allora $f\le M-\frac1K$: un maggiorante minore del $\sup$, assurdo.</li>
<li><em>$f$ ha minimo:</em> è il punto di massimo di $-f$.</li></ol>
<strong>Ruolo delle ipotesi.</strong> $f(x)=x$ in $(-1,1)$: niente massimo né minimo (non chiuso). $f(x)=x$ in $\R$: $\sup=+\infty$ (illimitato). $f(x)=\frac1x$, $f(0)=1$, su $[0,1]$: $\sup=+\infty$ (non continua). Il dominio può anche non essere un intervallo, purché chiuso e limitato, come $[a_1,b_1]\cup[a_2,b_2]$.` },

{ id: '2.19', sez: 4, t: r`Enunciare il teorema sulla continuità della funzione inversa. Discutere il ruolo delle ipotesi.`,
  a: r`<strong>Teorema (Lezione 14).</strong> Sia $I\subseteq\R$ un <strong>intervallo</strong> e $f:I\to\R$ continua e invertibile. Allora $f(I)$ è un intervallo e $f^{-1}:f(I)\to I$ è continua.<br><br>
<strong>L'ipotesi «intervallo» è necessaria.</strong> $f(x)=x$ su $[0,1)$, $f(x)=x-1$ su $[2,3]$: il dominio $D=[0,1)\cup[2,3]$ non è un intervallo, $f$ è continua e invertibile, $f(D)=[0,2]$, ma $$f^{-1}(y)=\begin{cases}y&0\le y\lt1\\y+1&1\le y\le2\end{cases}$$ non è continua in $y=1$: $\lim_{y\to1^-}f^{-1}(y)=1\ne2=f^{-1}(1)$.<br><br>
<strong>Conseguenze:</strong> $\log_ax$ (inversa di $a^x$) e le inverse delle funzioni circolari ($\arcsin$, $\arccos$, $\operatorname{arctg}$) sono continue nei loro insiemi di definizione.` },

/* ---------- Sezione 5: calcolo differenziale ---------- */
{ id: '2.20', sez: 5, t: r`Dare la definizione di derivata ed illustrarne il significato geometrico.`,
  a: r`<strong>Definizione (Lezione 16).</strong> Sia $f:(a,b)\to\R$ e $x_0\in(a,b)$. $f$ è <strong>derivabile</strong> in $x_0$ se esiste <strong>finito</strong> il limite del rapporto incrementale $$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}.$$ Si scrive anche $Df(x_0)$ o $\frac{df}{dx}(x_0)$ (notazione di Leibniz).<br><br>
<strong>Significato geometrico.</strong> Il rapporto incrementale $\frac{f(x_1)-f(x_0)}{x_1-x_0}$ è il coefficiente angolare della retta <em>secante</em> il grafico nei punti $(x_0,f(x_0))$ e $(x_1,f(x_1))$. Quando $x_1\to x_0$ la secante tende alla <strong>retta tangente</strong>: $f'(x_0)$ è il coefficiente angolare della tangente al grafico in $x_0$, che ha equazione $$y=f(x_0)+f'(x_0)(x-x_0).$$
<strong>Esempio:</strong> $f(x)=x^2$, $f'(1)=2$: la tangente in $(1,1)$ è $y=1+2(x-1)=2x-1$.` },

{ id: '2.21', sez: 5, mark: '*', teo: 'T19', t: r`Dare la definizione di differenziabilità. Dimostrarne l'equivalenza con la derivabilità.`,
  a: r`<strong>Definizione (Lezione 16).</strong> $f:(a,b)\to\R$ è <strong>differenziabile</strong> in $x_0\in(a,b)$ se esiste $\lambda\in\R$ tale che $$f(x)=f(x_0)+\lambda(x-x_0)+o(x-x_0)\qquad\text{per }x\to x_0.$$
<strong>Teorema.</strong> Se $x_0$ è interno all'intervallo $I$: $f$ differenziabile in $x_0$ $\iff$ $f$ derivabile in $x_0$, e $\lambda=f'(x_0)$.<br><br>
<strong>Dimostrazione.</strong> «⇐»: $\frac{f(x)-f(x_0)}{x-x_0}\to f'(x_0)\in\R$ equivale a $\frac{f(x)-f(x_0)-f'(x_0)(x-x_0)}{x-x_0}\to0$, cioè $f(x)-f(x_0)-f'(x_0)(x-x_0)=o(x-x_0)$: è la differenziabilità con $\lambda=f'(x_0)$. «⇒»: dividendo per $x-x_0$, $\frac{f(x)-f(x_0)}{x-x_0}=\lambda+\frac{o(x-x_0)}{x-x_0}\to\lambda\in\R$, quindi $f$ è derivabile e $f'(x_0)=\lambda$.<br><br>
<strong>Significato:</strong> vicino a $x_0$ la funzione si confonde con la retta tangente, e l'errore è infinitesimo di ordine superiore a $x-x_0$.` },

{ id: '2.22', sez: 5, mark: '**', teo: 'T-der', t: r`Calcolare la derivata delle funzioni elementari.`,
  a: r`Con il rapporto incrementale (Lezione 16):<ul>
<li>$Dc=0$; $\ Dx=1$; $\ Dx^2=2x$, da $\frac{(x+h)^2-x^2}h=2x+h$;</li>
<li>$D\sin x=\cos x$: $\frac{\sin(x+h)-\sin x}h=\sin x\frac{\cos h-1}h+\cos x\frac{\sin h}h\to\cos x$; analogamente $D\cos x=-\sin x$;</li>
<li>$D\log_ax=\frac1x\log_ae$: $\frac{\log_a(1+h/x)}{h/x}\cdot\frac1x\to\log_ae\cdot\frac1x$; per $a=e$, $D\log x=\frac1x$.</li></ul>
Con la derivata dell'inversa e della composta:<ul>
<li>$Da^x=\frac{a^x}{\log_ae}=a^x\log a$ ($a^x$ è l'inversa di $\log_ay$); $De^x=e^x$;</li>
<li>$Dx^\alpha=\alpha x^{\alpha-1}$ per $x>0$, da $x^\alpha=e^{\alpha\log x}$;</li>
<li>$D\arcsin x=\frac1{\cos y}\big|_{y=\arcsin x}=\frac1{\sqrt{1-x^2}}$ per $|x|\lt1$ (si prende $\cos y>0$ perché $y\in(-\frac\pi2,\frac\pi2)$);</li>
<li>$D\operatorname{tg}x=\frac1{\cos^2x}$, con la regola del quoziente.</li></ul>
Allo stesso modo (Esercitazione 9): $D\arccos x=-\frac1{\sqrt{1-x^2}}$, $D\operatorname{arctg}x=\frac1{1+x^2}$.` },

{ id: '2.23', sez: 5, mark: '*', teo: 'T18', t: r`Dimostrare che una funzione derivabile in un punto è ivi continua. E' vero anche il viceversa?`,
  a: r`<strong>Teorema.</strong> Se $x_0$ è interno al dominio e $f$ è derivabile in $x_0$, allora $f$ è continua in $x_0$.<br><br>
<strong>Dimostrazione (Lezione 16).</strong> Per $x\ne x_0$: $$f(x)-f(x_0)=\frac{f(x)-f(x_0)}{x-x_0}\cdot(x-x_0)\xrightarrow{x\to x_0}f'(x_0)\cdot0=0,$$ perché il rapporto incrementale tende al numero $f'(x_0)$. Quindi $\lim_{x\to x_0}f(x)=f(x_0)$.<br><br>
<strong>Il viceversa è falso.</strong> $f(x)=|x|$ è continua in $0$, ma $\frac{|h|}h$ vale $1$ per $h>0$ e $-1$ per $h\lt0$: il rapporto incrementale non ha limite e $|x|$ non è derivabile in $0$ (il grafico ha un angolo). Continuità è necessaria ma non sufficiente per la derivabilità.` },

{ id: '2.24', sez: 5, mark: '**', teo: 'T-algder', t: r`Enunciare e dimostrare il teorema sull'algebra delle derivate.`,
  a: r`<strong>Teorema (Lezione 16).</strong> Se $f$ e $g$ sono derivabili in $x$, allora: (i) $D[f\pm g]=Df\pm Dg$; (ii) $D[fg]=g\,Df+f\,Dg$; (iii) se $g(x)\ne0$, $D\left[\frac fg\right]=\frac{g\,Df-f\,Dg}{g^2}$.<br><br>
<strong>Dimostrazione.</strong> (i) Il rapporto incrementale di $f+g$ è la somma dei due rapporti incrementali. (ii) Aggiungendo e togliendo $f(x)g(x+h)$: $$\frac{f(x+h)g(x+h)-f(x)g(x)}h=g(x+h)\frac{f(x+h)-f(x)}h+f(x)\frac{g(x+h)-g(x)}h\to g(x)Df(x)+f(x)Dg(x),$$ dove $g(x+h)\to g(x)$ perché $g$, derivabile, è continua. (iii) La prof la omette: si deriva $\frac1g$ (il rapporto incrementale è $-\frac{g(x+h)-g(x)}h\cdot\frac1{g(x+h)g(x)}\to-\frac{Dg}{g^2}$) e si usa (ii).<br><br>
<strong>Esempio:</strong> $D\operatorname{tg}x=D\frac{\sin x}{\cos x}=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac1{\cos^2x}$.` },

{ id: '2.25', sez: 5, t: r`Enunciare i teoremi sulla derivata della funzione composta e della funzione inversa.`,
  a: r`<strong>Funzione composta (Lezione 16).</strong> Se $f$ e $g$ sono derivabili nel loro insieme di definizione, $f\circ g$ è derivabile e $$D[(f\circ g)(x)]=f'(g(x))\cdot g'(x).$$ Esempio: con $f(x)=x^2$, $g(x)=\sin x$: $D(\sin x)^2=2\sin x\cos x$, mentre $D\sin(x^2)=\cos(x^2)\cdot2x$. L'ordine conta.<br><br>
<strong>Funzione inversa.</strong> Sia $f$ invertibile e continua, con $f^{-1}$ continua; se $f$ è derivabile in $x$ con $f'(x)\ne0$, allora $f^{-1}$ è derivabile in $y=f(x)$ e $$D[f^{-1}(y)]=\frac1{D[f(x)]\big|_{x=f^{-1}(y)}}.$$ Geometricamente il grafico di $f^{-1}$ è il simmetrico di quello di $f$ rispetto a $y=x$, e le pendenze delle tangenti diventano reciproche. Se $f'(x)=0$ la tangente al grafico di $f^{-1}$ è verticale e $f^{-1}$ non è derivabile: $\sqrt[3]y$ in $0$, inversa di $x^3$.<br>
Esempi: $Da^x=\frac{a^x}{\log_ae}$, $D\arcsin x=\frac1{\sqrt{1-x^2}}$.` },

{ id: '2.26', sez: 5, t: r`Dare le definizioni di massimo e minimo relativo, punti di massimo e di minimo relativo di una funzione, punti critici o stazionari.`,
  a: r`Sia $f:A\subseteq\R\to\R$ (Lezione 17). $x_0\in A$ è un <strong>punto di massimo relativo</strong> se esiste $\delta>0$ tale che $f(x)\le f(x_0)$ per ogni $x\in I_\delta(x_0)\cap A$; di <strong>minimo relativo</strong> se $f(x)\ge f(x_0)$. Il valore $f(x_0)$ è un massimo (minimo) relativo; $x_0$ è un punto di <strong>estremo relativo</strong> se è di massimo o di minimo relativo.<br><br>
Se $f:(a,b)\to\R$ e $x_0\in(a,b)$ è <strong>interno</strong>, $x_0$ è un <strong>punto critico</strong> (o <strong>stazionario</strong>) se $f'(x_0)=0$: lì la tangente è orizzontale, $y=f(x_0)$.<br><br>
<strong>Legami.</strong> Un punto di massimo assoluto è anche di massimo relativo, non viceversa. Un estremo relativo interno in cui $f$ è derivabile è un punto critico (Fermat), ma un punto critico può non essere un estremo ($x^3$ in $0$). Gli estremi dell'intervallo possono essere estremi relativi senza essere punti critici. Esempio: $f(x)=2-x^2$ ha l'unico punto critico in $0$, che è il punto di massimo assoluto.` },

{ id: '2.27', sez: 5, mark: '*', teo: 'T20', t: r`Enunciare e dimostrare il teorema di Fermat. Illustrare il ruolo delle ipotesi. Il teorema fornisce una condizione necessaria o sufficiente per la ricerca di punti estremanti?`,
  a: r`<strong>Teorema.</strong> Sia $f:(a,b)\to\R$, $x_0\in(a,b)$ punto di estremo relativo e $f$ derivabile in $x_0$. Allora $f'(x_0)=0$.<br><br>
<strong>Dimostrazione (Lezione 17)</strong>, per un massimo. Poiché $x_0$ è interno, esiste $r>0$ con $I_r(x_0)\subset(a,b)$ e $f(x)\le f(x_0)$ in $I_r(x_0)$. Per $|h|\lt r$: $f(x_0+h)-f(x_0)\le0$, quindi il rapporto incrementale è $\le0$ per $h>0$ e $\ge0$ per $h\lt0$. Al limite $f'_+(x_0)\le0\le f'_-(x_0)$, e poiché $f$ è derivabile le due coincidono con $f'(x_0)$: $f'(x_0)=0$.<br><br>
<strong>Ruolo delle ipotesi.</strong> (i) Derivabilità: $|x|$ ha un minimo in $0$ ma lì non è derivabile. (ii) $x_0$ interno: agli estremi di un intervallo una funzione monotòna ha estremi relativi con $f'\ne0$. (iii) Il viceversa è falso: $x^3$ ha $f'(0)=0$ ma $0$ non è un estremo.<br><br>
<strong>Condizione necessaria, non sufficiente:</strong> i punti critici sono solo i <em>candidati</em> a essere estremi interni; per decidere serve altro (il segno di $f'$, quesito 2.32).` },

{ id: '2.28', sez: 5, t: r`Illustrare il metodo per il calcolo di massimi e minimi assoluti.`,
  a: r`<strong>Problema (Lezione 18).</strong> $f:[a,b]\to\R$ continua: per Weierstrass ha massimo e minimo assoluti. Un punto di massimo o di minimo può stare (1) in un estremo $a$ o $b$; (2) in un punto interno in cui $f$ non è derivabile; (3) in un punto interno in cui $f$ è derivabile, e allora per Fermat $f'=0$.<br><br>
<strong>Metodo.</strong> Si elencano i candidati: estremi dell'intervallo, punti di non derivabilità, punti critici. Si calcola $f$ in ciascuno e si confrontano i valori: il più grande è il massimo assoluto, il più piccolo il minimo assoluto.<br><br>
<strong>Esempio (Lezione 18).</strong> $f(x)=e^{1-x^2}$ su $[-3,3]$: $f(\pm3)=e^{-8}$; nessun punto di non derivabilità; $f'(x)=-2xe^{1-x^2}=0\iff x=0$, $f(0)=e$. Massimo $e$ in $0$, minimo $e^{-8}$ in $\pm3$.<br><br>
<strong>Attenzione:</strong> se l'intervallo non è chiuso e limitato o $f$ non è continua, massimo e minimo possono non esistere, e i candidati vanno confrontati anche con i limiti agli estremi.` },

{ id: '2.29', sez: 5, mark: '*', teo: 'T21', t: r`Enunciare e dimostrare il teorema di Rolle.`,
  a: r`<strong>Teorema.</strong> Sia $f:[a,b]\to\R$ continua in $[a,b]$, derivabile in $(a,b)$, con $f(a)=f(b)$. Allora $\exists\xi\in(a,b)$ con $f'(\xi)=0$.<br><br>
<strong>Dimostrazione (Lezione 18).</strong> Per Weierstrass $f$ ha massimo $M=f(x_M)$ e minimo $m=f(x_m)$ su $[a,b]$. Se $x_m$ e $x_M$ sono entrambi agli estremi, poiché $f(a)=f(b)$ si ha $m=M$: $f$ è costante e $f'\equiv0$ in $(a,b)$. Altrimenti uno dei due è interno: è un estremo relativo in cui $f$ è derivabile, e per Fermat $f'$ vi si annulla.<br><br>
<strong>Ruolo delle ipotesi.</strong> Su $[a,b]\cup[c,d]$ una funzione può avere $f(a)=f(d)$ e $f'\ne0$ ovunque; $|x|$ su $[-1,1]$ ha $f(-1)=f(1)$ ma non è derivabile in $0$ e $f'=\pm1$ altrove.<br>
<strong>Geometricamente:</strong> se gli estremi del grafico sono alla stessa altezza, da qualche parte la tangente è orizzontale.` },

{ id: '2.30', sez: 5, mark: '*', teo: 'T22', t: r`Enunciare e dimostrare il teorema di Lagrange.`,
  a: r`<strong>Teorema.</strong> Sia $f:[a,b]\to\R$ continua in $[a,b]$ e derivabile in $(a,b)$. Allora $\exists\xi\in(a,b)$ con $f(b)-f(a)=f'(\xi)(b-a)$.<br><br>
<strong>Dimostrazione (Lezione 18).</strong> Sia $g(x)=f(x)-\left[f(a)+\frac{f(b)-f(a)}{b-a}(x-a)\right]$. $g$ è continua in $[a,b]$, derivabile in $(a,b)$, e $g(a)=g(b)=0$. Per Rolle esiste $\xi\in(a,b)$ con $0=g'(\xi)=f'(\xi)-\frac{f(b)-f(a)}{b-a}$.<br><br>
<strong>Significato geometrico:</strong> in $(\xi,f(\xi))$ la tangente è parallela alla retta per $(a,f(a))$ e $(b,f(b))$. Rolle è il caso particolare $f(a)=f(b)$.<br>
<strong>Applicazione (Esercitazione 9):</strong> $|\sin b-\sin a|=|\cos c|\,|b-a|\le|b-a|$.` },

{ id: '2.31', sez: 5, mark: '*', teo: 'T23', t: r`Enunciare e dimostrare il test di monotonìa. Enunciare e dimostrare la caratterizzazione delle funzioni costanti in un intervallo.`,
  a: r`<strong>Funzioni costanti (Lezione 18).</strong> Se $I$ è un intervallo e $f'(x)=0$ per ogni $x\in I$, allora $f$ è costante in $I$.<br>
<em>Dim.</em> Per $x_1\lt x_2$ in $I$, $[x_1,x_2]\subset I$ perché $I$ è un intervallo; per Lagrange $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)=0$.<br><br>
<strong>Test di monotonia.</strong> Se $f$ è derivabile nell'intervallo $I$: $f$ crescente in $I$ $\iff$ $f'\ge0$ in $I$ (e decrescente $\iff$ $f'\le0$).<br>
<em>Dim.</em> «⇒»: per $f$ crescente $\frac{f(x)-f(x_0)}{x-x_0}\ge0$, e al limite $f'(x_0)\ge0$ (permanenza del segno). «⇐»: per $x_1\lt x_2$, Lagrange dà $f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)\ge0$.<br><br>
<strong>L'intervallo serve.</strong> $f=1$ su $[0,1]$, $f=2$ su $[2,3]$: $f'=0$ ma non costante. $\operatorname{arctg}x+\operatorname{arctg}\frac1x$ su $\R\setminus\{0\}$: $f'=0$ ma vale $\frac\pi2$ per $x>0$ e $-\frac\pi2$ per $x\lt0$. $f=x$ su $(0,1)$, $f=x-3$ su $(2,3)$: $f'=1$ ma $f\left(\frac12\right)>f\left(\frac52\right)$.<br>
<strong>Stretta monotonia:</strong> $f'>0$ in $I$ $\Rightarrow$ $f$ strettamente crescente; il viceversa è falso ($x^3$, $f'(0)=0$).` },

{ id: '2.32', sez: 5, mark: '**', teo: 'T-staz', t: r`Come si applica il test di monotonìa per classificare i punti critici?`,
  a: r`Sia $f$ derivabile in un intervallo e $x_0$ un punto critico ($f'(x_0)=0$). Si studia il <strong>segno di $f'$</strong> a sinistra e a destra di $x_0$ e, con il test di monotonia, la monotonia di $f$ sui due lati (Lezione 18):<ul>
<li>$f'\lt0$ prima, $f'>0$ dopo: $f$ scende e poi sale, $x_0$ è di <strong>minimo relativo</strong>;</li>
<li>$f'>0$ prima, $f'\lt0$ dopo: $x_0$ è di <strong>massimo relativo</strong>;</li>
<li>stesso segno dalle due parti: $f$ è monotòna vicino a $x_0$, che non è un estremo ma un <strong>punto di flesso</strong> (a tangente orizzontale).</li></ul>
<strong>Esempio (Lezione 18).</strong> $f(x)=2x^3-6x$, $f'(x)=6(x+1)(x-1)$: positiva per $x\lt-1$, negativa in $(-1,1)$, positiva per $x>1$. Quindi $-1$ è di massimo relativo, $1$ di minimo relativo; $f$ cresce in $(-\infty,-1)$ e $(1,+\infty)$ e decresce in $(-1,1)$.` },

{ id: '2.33', sez: 5, t: r`Dare le definizioni di derivata destra e sinistra.`,
  a: r`Sia $f:(a,b)\to\R$ e $x_0\in(a,b)$ (Lezione 17): $$f'_+(x_0)=\lim_{h\to0^+}\frac{f(x_0+h)-f(x_0)}h,\qquad f'_-(x_0)=\lim_{h\to0^-}\frac{f(x_0+h)-f(x_0)}h,$$ sono la <strong>derivata destra</strong> e la <strong>derivata sinistra</strong> di $f$ in $x_0$ (quando i limiti esistono).<br><br>
<strong>Legame con la derivata:</strong> per i limiti laterali della Sezione 4, $f$ è derivabile in $x_0$ $\iff$ $f'_+(x_0)$ e $f'_-(x_0)$ esistono finite e uguali, e allora $f'(x_0)$ è il loro valore comune.<br>
<strong>Esempio:</strong> $|x|$ in $0$ ha $f'_+(0)=1$ e $f'_-(0)=-1$: non è derivabile.<br>
<strong>Come si calcolano in pratica:</strong> con il rapporto incrementale, oppure, se $f$ è continua in $x_0$, come limiti di $f'(x)$ per $x\to x_0^\pm$ (teorema sul limite della derivata, Lezione 18).` },

{ id: '2.34', sez: 5, t: r`Cosa si intende per punto di non derivabilità? Fornirne esempi significativi.`,
  a: r`$x_0\in(a,b)$ è un <strong>punto di non derivabilità</strong> di $f$ se il limite del rapporto incrementale in $x_0$ non esiste oppure è infinito (Lezione 17). Ogni punto di discontinuità è un punto di non derivabilità. Se $f$ è continua in $x_0$:<ul>
<li><strong>punto angoloso:</strong> $f'_+(x_0)$, $f'_-(x_0)$ finite e diverse. Esempio $|x|$ in $0$ ($1$ e $-1$).</li>
<li><strong>flesso a tangente verticale:</strong> il rapporto incrementale tende a $+\infty$ (o a $-\infty$). Esempio $\sqrt[3]x$ in $0$: $\frac{\sqrt[3]h}h=\frac1{h^{2/3}}\to+\infty$.</li>
<li><strong>cuspide:</strong> $f'_+(x_0)=\pm\infty$ e $f'_-(x_0)=\mp\infty$. Esempio $\sqrt[3]{|x|}$ in $0$.</li></ul>
<strong>Altri casi (Lezione 17):</strong> $\sqrt[3]x$ per $x\ge0$ e $-x$ per $x\lt0$ ha derivate laterali $+\infty$ e $-1$; $x\sin\frac1x$ ha rapporto incrementale $\sin\frac1h$, senza limite.<br>
<strong>Da non confondere:</strong> $x^2\sin\frac1x$ è derivabile in $0$ ($f'(0)=0$), anche se $f'(x)$ non ha limite per $x\to0$.` },

{ id: '2.35', sez: 5, t: r`Come si definiscono le derivate successive? Come si può utilizzare la derivata seconda per determinare la natura di punti critici?`,
  a: r`Sia $f:(a,b)\to\R$ derivabile in $(a,b)$ (Lezione 19). Se la funzione derivata $f'$ è a sua volta derivabile, la sua derivata è la <strong>derivata seconda</strong> $f''(x)=D^2f(x)=\frac{d^2f}{dx^2}(x)$. Iterando si definisce la <strong>derivata $m$-esima</strong> $f^{(m)}(x)=D^mf(x)=\frac{d^mf}{dx^m}(x)$; $m$ è l'ordine di derivazione.<br><br>
<strong>Teorema.</strong> Sia $f$ derivabile due volte in $(a,b)$ e $x_0\in(a,b)$ con $f'(x_0)=0$. Se $f''(x_0)>0$, $x_0$ è punto di <strong>minimo relativo</strong>; se $f''(x_0)\lt0$, di <strong>massimo relativo</strong>.<br>
<strong>Perché:</strong> $\frac{f'(x)}{x-x_0}\to f''(x_0)>0$, quindi per la permanenza del segno $f'\lt0$ a sinistra e $f'>0$ a destra di $x_0$.<br>
<strong>Attenzione:</strong> se $f''(x_0)=0$ non si conclude nulla: $x^4$, $-x^4$, $x^3$ in $0$ danno minimo, massimo e nessuno dei due.` },

{ id: '2.36', sez: 5, t: r`Dare le definizioni di funzioni convesse e concave.`,
  a: r`Sia $f:(a,b)\to\R$ continua (Lezione 19). $f$ è <strong>convessa</strong> in $(a,b)$ se per ogni $x_1,x_2\in(a,b)$ il grafico di $f$ fra $P_1=(x_1,f(x_1))$ e $P_2=(x_2,f(x_2))$ sta al di sotto del segmento $\overline{P_1P_2}$: $$f(x)\le f(x_1)+\frac{f(x_2)-f(x_1)}{x_2-x_1}(x-x_1)\qquad\forall x_1,x_2\in(a,b),\ \forall x\in(x_1,x_2).$$ Equivalentemente $f(\lambda x_1+(1-\lambda)x_2)\le\lambda f(x_1)+(1-\lambda)f(x_2)$ per ogni $\lambda\in[0,1]$.<br><br>
$f$ è <strong>concava</strong> se vale la disuguaglianza opposta ($\ge$): il grafico sta sopra il segmento. $f$ è concava se e solo se $-f$ è convessa.<br>
<strong>Esempi:</strong> $x^2$ e $|x|$ sono convesse su $\R$; $\log x$ è concava su $(0,+\infty)$.` },

{ id: '2.37', sez: 5, t: r`Enunciare il test del primo ordine per la convessità e la concavità.`,
  a: r`<strong>Teorema (Lezione 19).</strong> Sia $f:(a,b)\to\R$ derivabile in $(a,b)$. Allora $$f\text{ convessa in }(a,b)\iff f(x_2)\ge f(x_1)+f'(x_1)(x_2-x_1)\quad\forall x_1,x_2\in(a,b),$$ e $f$ è concava se e solo se vale la disuguaglianza con $\le$.<br><br>
<strong>Significato:</strong> a destra c'è la retta tangente al grafico in $x_1$ calcolata in $x_2$. Una funzione derivabile è convessa se e solo se il grafico sta sopra tutte le sue tangenti.<br>
<strong>Uso tipico (Esercitazione 10):</strong> $\log(1+x)$ è concava, quindi sta sotto la tangente in $0$: $\log(1+x)\le x$ per $x>-1$.` },

{ id: '2.38', sez: 5, t: r`Enunciare il test del secondo ordine per la convessità e la concavità.`,
  a: r`<strong>Teorema (Lezione 19).</strong> Sia $f:(a,b)\to\R$ derivabile due volte in $(a,b)$. Allora $$f\text{ convessa in }(a,b)\iff f''(x)\ge0\quad\forall x\in(a,b),$$ e $f$ è concava se e solo se $f''(x)\le0$ per ogni $x\in(a,b)$.<br><br>
<strong>Perché:</strong> $f''\ge0$ vuol dire, per il test di monotonia applicato a $f'$, che $f'$ è crescente: le pendenze delle tangenti aumentano.<br>
<strong>Limiti del test:</strong> serve la derivabilità. $|x|$ è convessa su $\R$, ma non è derivabile in $0$, e nessuno dei due test si applica.<br>
<strong>Esempio:</strong> $x^2e^x$ ha $f''(x)=e^x(x^2+4x+2)$: convessa fuori da $[-2-\sqrt2,-2+\sqrt2]$, concava dentro.` },

{ id: '2.39', sez: 5, t: r`Cosa si intende per punto di flesso?`,
  a: r`Un <strong>punto di flesso</strong> è un punto in cui $f$ <strong>cambia concavità</strong> (Lezione 19): in un intorno di $x_0$, $f$ è convessa da una parte e concava dall'altra.<br><br>
<strong>Come si trovano:</strong> se $f$ è derivabile due volte, si studia il segno di $f''$; i flessi sono dove $f''$ cambia segno. Esempio: $x^2e^x$ ha flessi in $x=-2\pm\sqrt2$.<br>
<strong>Tipi:</strong> a tangente orizzontale ($x^3$ in $0$, oppure $(2x-1)e^{2/x}$ in $1$, dove $f'=0$ con lo stesso segno dalle due parti); a tangente verticale ($\sqrt[3]x$ in $0$); a tangente obliqua ($x^2e^x$).<br>
<strong>Attenzione:</strong> $f''(x_0)=0$ non basta: $x^4$ ha $f''(0)=0$ ed è convessa su tutto $\R$.` },

{ id: '2.40', sez: 5, t: r`Illustrare il procedimento generale per lo studio del grafico di una funzione.`,
  a: r`Lo schema della prof (Lezioni 19–20):<ol>
<li><strong>insieme di definizione</strong> e <strong>limiti</strong> agli estremi del dominio; continuità;</li>
<li><strong>segno</strong> di $f$ e zeri;</li>
<li><strong>asintoti</strong>: verticali (limiti infiniti in un punto), orizzontali, obliqui ($m=\lim\frac{f(x)}x$, $q=\lim[f(x)-mx]$);</li>
<li><strong>monotonia</strong> e massimi e minimi relativi: segno di $f'$;</li>
<li><strong>convessità, concavità e flessi</strong>: segno di $f''$;</li>
<li><strong>grafico</strong> qualitativo, coerente con i punti precedenti.</li></ol>
Si aggiungono le simmetrie (se $f$ è pari o dispari basta studiarla per $x\ge0$) e i punti di non derivabilità.<br>
<strong>Esempio (Lezione 19):</strong> $f(x)=(2x-1)e^{2/x}$: $D=\R\setminus\{0\}$, $x=0$ asintoto verticale destro, $y=2x+3$ asintoto obliquo a $\pm\infty$, $f'=\frac{2e^{2/x}}{x^2}(x-1)^2\ge0$, $f''=\frac{4e^{2/x}}{x^4}(x-1)$, flesso a tangente orizzontale in $(1,e^2)$.` },

{ id: '2.41', sez: 5, t: r`Enunciare il teorema di de l'Hôpital.`,
  a: r`<strong>Teorema (Lezione 20).</strong> Siano $f$ e $g$ derivabili in $(a,b)\setminus\{x_0\}$ con $\lim_{x\to x_0}f(x)=\lim_{x\to x_0}g(x)=0$. Se $g'(x)\ne0$ per ogni $x\in(a,b)\setminus\{x_0\}$ e se esiste $\lim_{x\to x_0}\frac{f'(x)}{g'(x)}$, allora esiste anche $\lim_{x\to x_0}\frac{f(x)}{g(x)}$ e i due limiti coincidono.<br><br>
<strong>Vale anche</strong> se $f,g\to\pm\infty$ (forma $\frac\infty\infty$), per i limiti destro e sinistro, e per $x\to\pm\infty$.<br>
<strong>Esempio:</strong> $\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim\frac{1-\cos x}{3x^2}=\lim\frac{\sin x}{6x}=\lim\frac{\cos x}6=\frac16$; le uguaglianze valgono perché l'ultimo limite esiste.<br>
<strong>È solo sufficiente:</strong> $\frac{x+\sin(x^2)}{1+x^2}\to0$ per $x\to+\infty$, ma $\frac{f'}{g'}=\frac1{2x}+\cos(x^2)$ non ha limite.` },

{ id: '2.42', sez: 5, t: r`Dare le definizioni di polinomio di Taylor e di resto.`,
  a: r`Siano $f:(a,b)\to\R$, $x_0\in(a,b)$ e $f$ derivabile $m$ volte in $x_0$ (Lezione 20). Il <strong>polinomio di Taylor di ordine $m$ e centro $x_0$</strong> è $$P_m(x;x_0)=\sum_{k=0}^m\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k=f(x_0)+f'(x_0)(x-x_0)+\dots+\frac{f^{(m)}(x_0)}{m!}(x-x_0)^m.$$ Il <strong>resto $m$-esimo</strong> è l'errore $R_m(x;x_0)=f(x)-P_m(x;x_0)$.<br><br>
<strong>Proprietà:</strong> $P_m$ è il polinomio di grado $\le m$ con le stesse derivate di $f$ in $x_0$ fino all'ordine $m$. $P_1$ è la retta tangente, l'unica retta con $f(x)-r(x)=o(x-x_0)$. Con $x_0=0$ si parla di polinomio di Mac-Laurin.` },

{ id: '2.43', sez: 5, mark: '*', teo: 'T24', t: r`Scrivere e dimostrare la formula di Taylor con resto di Peano.`,
  a: r`<strong>Teorema (Lezione 20).</strong> Se $f$ è derivabile $m$ volte in $x_0$, allora $f(x)=P_m(x;x_0)+o\big((x-x_0)^m\big)$ per $x\to x_0$.<br><br>
<strong>Dimostrazione ($m=3$).</strong> La tesi è $\lim_{x\to x_0}\frac{f(x)-P_3(x)}{(x-x_0)^3}=0$, forma $\frac00$. Con de l'Hôpital due volte si arriva a $$\lim_{x\to x_0}\frac{f''(x)-f''(x_0)-f'''(x_0)(x-x_0)}{6(x-x_0)}=\frac16\left\{\lim_{x\to x_0}\frac{f''(x)-f''(x_0)}{x-x_0}-f'''(x_0)\right\}=0,$$ per la definizione di $f'''(x_0)$. Un terzo de l'Hôpital non si può usare: di $f'''$ vicino a $x_0$ non si sa nulla. L'ultimo limite esiste, quindi le uguaglianze valgono a ritroso. Per $m$ generico: $m-1$ volte de l'Hôpital, poi la definizione di $f^{(m)}(x_0)$.` },

{ id: '2.44', sez: 5, t: r`Scrivere la formula di Taylor con resto di Lagrange.`,
  a: r`Sia $f:(a,b)\to\R$ derivabile $m+1$ volte in $(a,b)$ e $x_0\in(a,b)$ (Lezione 20). Per ogni $x\in(a,b)$ $$f(x)=P_m(x;x_0)+\frac{f^{(m+1)}(\xi)}{(m+1)!}(x-x_0)^{m+1},\qquad\xi\text{ compreso fra }x\text{ e }x_0.$$
<strong>Caso $m=0$:</strong> $f(x)=f(x_0)+f'(\xi)(x-x_0)$, il teorema di Lagrange.<br>
<strong>Differenza con Peano:</strong> chiede più ipotesi ($f^{(m+1)}$ in tutto l'intervallo) ma dà una formula per l'errore in un punto fissato, utile per stimarlo. Esempio: $|\sin x-x|\le\frac{|x|^3}6$ per ogni $x$.` },

{ id: '2.45', sez: 5, t: r`Scrivere le formule di Mac-Laurin delle principali funzioni elementari.`,
  a: r`Per $x\to0$ (formulario del corso, Lezione 20):<br>
$e^x=1+x+\frac{x^2}{2!}+\dots+\frac{x^n}{n!}+o(x^n)$<br>
$\log(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots+(-1)^{n+1}\frac{x^n}n+o(x^n)$<br>
$\frac1{1-x}=1+x+x^2+\dots+x^n+o(x^n)$<br>
$\sin x=x-\frac{x^3}{3!}+\dots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+2})$<br>
$\cos x=1-\frac{x^2}{2!}+\dots+(-1)^n\frac{x^{2n}}{(2n)!}+o(x^{2n+1})$<br>
$\operatorname{arctg}x=x-\frac{x^3}3+\dots+(-1)^n\frac{x^{2n+1}}{2n+1}+o(x^{2n+2})$<br>
$\sinh x=x+\frac{x^3}{3!}+\dots+\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+2})$, $\cosh x=1+\frac{x^2}{2!}+\dots+\frac{x^{2n}}{(2n)!}+o(x^{2n+1})$<br>
$\operatorname{tg}x=x+\frac{x^3}3+\frac2{15}x^5+o(x^6)$, $(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+o(x^2)$<br><br>
<strong>Da dove vengono:</strong> $D^me^x=e^x$ vale $1$ in $0$; le derivate di $\sin x$ in $0$ sono $0,1,0,-1,\dots$, quindi restano solo le potenze dispari. Il resto di $\sin x$ è $o(x^{2n+2})$ perché il termine di grado $2n+2$ è nullo.` },

{ id: '2.46', sez: 6, t: r`Dare le definizioni di primitiva e di integrale indefinito.`,
  a: r`Sia $f$ definita in $(a,b)$ (Lezione 21). Una funzione $F$ derivabile in $(a,b)$ è una <strong>primitiva</strong> (o antiderivata) di $f$ se $F'(x)=f(x)$ per ogni $x\in(a,b)$.<br><br>
L'<strong>integrale indefinito</strong> $\int f(x)\,dx$ è l'insieme di tutte le primitive di $f$. Se $F$ è una primitiva, $\int f(x)\,dx=F(x)+c$, $c\in\R$ (struttura dell'integrale indefinito).<br>
<strong>Esempio:</strong> $\int x^2\,dx=\frac{x^3}3+c$; il controllo è sempre derivare: $D\frac{x^3}3=x^2$.` },

{ id: '2.47', sez: 6, t: r`Illustrare le proprietà dell'integrale indefinito.`,
  a: r`<strong>Linearità (Lezione 21):</strong> poiché $D[\alpha F+\beta G]=\alpha F'+\beta G'$, $$\int[\alpha f(x)+\beta g(x)]\,dx=\alpha\int f(x)\,dx+\beta\int g(x)\,dx.$$ Esempio: $\int(5x^3+2x-1)\,dx=\frac54x^4+x^2-x+c$.<br><br>
<strong>Struttura:</strong> su un intervallo, due primitive differiscono per una costante, quindi $\int f\,dx=F+c$.<br>
<strong>Legame con la derivata:</strong> $\frac{d}{dx}\int f(x)\,dx=f(x)$ e $\int F'(x)\,dx=F(x)+c$.<br>
<strong>Regole di calcolo:</strong> dalla derivata della composta viene l'integrazione per sostituzione, da quella del prodotto l'integrazione per parti. Non c'è una regola per il prodotto: $\int fg\ne\int f\cdot\int g$.` },

{ id: '2.48', sez: 6, mark: '*', teo: 'T25', t: r`Enunciare il teorema sulla struttura dell'integrale indefinito.`,
  a: r`<strong>Teorema (Lezione 21).</strong> Sia $F$ una primitiva di $f$ nell'intervallo $(a,b)$. Allora $\int f(x)\,dx=F(x)+c$ al variare di $c\in\R$: tutte le primitive di $f$ differiscono al più per una costante.<br><br>
<strong>Dimostrazione.</strong> $F+c$ è una primitiva perché $(F+c)'=F'=f$. Se $G$ è un'altra primitiva, $(G-F)'=f-f=0$ in $(a,b)$; per il corollario del teorema di Lagrange $G-F$ è costante: $G=F+c$.<br>
<strong>L'intervallo serve:</strong> su $\R\setminus\{0\}$ la funzione uguale a $\log|x|+1$ per $x>0$ e a $\log|x|+5$ per $x\lt0$ è una primitiva di $\frac1x$, ma non differisce da $\log|x|$ per una costante.` },

{ id: '2.49', sez: 6, mark: '**', teo: 'T-parti', t: r`Scrivere e dimostrare la formula di integrazione per parti (per integrali indefiniti).`,
  a: r`$$\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx.$$
<strong>Dimostrazione (Lezione 22).</strong> $D[f(x)g(x)]=f'(x)g(x)+f(x)g'(x)$, quindi $fg$ è una primitiva di $f'g+fg'$ e, per la linearità, $f(x)g(x)=\int f'(x)g(x)\,dx+\int f(x)g'(x)\,dx$. Si isola l'integrale di $fg'$.<br><br>
<strong>Esempi:</strong> $\int(x+1)e^x\,dx=(x+1)e^x-\int e^x\,dx=xe^x+c$; $\int\log x\,dx=x\log x-\int1\,dx=x(\log x-1)+c$; $\int\sin^2x\,dx=-\frac12\sin x\cos x+\frac x2+c$ (l'integrale ricompare e si risolve un'equazione).` },

{ id: '2.50', sez: 6, mark: '**', teo: 'T-sost', t: r`Scrivere e dimostrare la formula di integrazione per sostituzione (per integrali indefiniti).`,
  a: r`$$\int f[g(x)]\,g'(x)\,dx=\int f(u)\,du\quad\text{con }u=g(x):$$ se $F$ è una primitiva di $f$, $\int f[g(x)]g'(x)\,dx=F[g(x)]+c$.<br>
<strong>Dimostrazione (Lezione 21).</strong> Per la derivata della composta $D\big[F[g(x)]\big]=F'[g(x)]\,g'(x)=f[g(x)]\,g'(x)$. Formalmente $du=g'(x)\,dx$.<br><br>
<strong>Forma inversa:</strong> con $x=g(u)$, $g$ invertibile, $\int f(x)\,dx=\int f[g(u)]g'(u)\,du$, e alla fine $u=g^{-1}(x)$.<br>
<strong>Esempi:</strong> $\int\frac{e^x}{1+e^{2x}}dx=\operatorname{arctg}(e^x)+c$ ($u=e^x$); $\int\frac{dx}{1+\sqrt{1+x}}=2\sqrt{1+x}-2\log(\sqrt{1+x}+1)+c$ ($1+x=u^2$).` },

{ id: '2.51', sez: 6, t: r`Dare le definizioni di partizione di un intervallo, di somme integrali inferiori e superiori.`,
  a: r`Sia $f:[a,b]\to\R$ limitata (Lezione 22). Una <strong>partizione</strong> $\mathcal P$ di $[a,b]$ è un insieme ordinato di punti $a=x_0\lt x_1\lt\dots\lt x_m=b$. Posto $M_k=\sup_{[x_{k-1},x_k]}f$ e $m_k=\inf_{[x_{k-1},x_k]}f$ per $k=1,\dots,m$:<br>
<strong>somma integrale superiore</strong> $S(\mathcal P)=\sum_{k=1}^mM_k(x_k-x_{k-1})$;<br>
<strong>somma integrale inferiore</strong> $s(\mathcal P)=\sum_{k=1}^mm_k(x_k-x_{k-1})$.<br><br>
Poiché $M_k\ge m_k$, $S(\mathcal P)\ge s(\mathcal P)$. Geometricamente $S(\mathcal P)$ è l'area di rettangoli che ricoprono la regione sotto il grafico, $s(\mathcal P)$ quella di rettangoli contenuti nella regione.` },

{ id: '2.52', sez: 6, t: r`Dare la definizione di funzione integrabile secondo Riemann e di integrale di Riemann.`,
  a: r`Sia $f:[a,b]\to\R$ limitata (Lezione 22). Si pongono $S(f)=\inf\{S(\mathcal P)\}$ e $s(f)=\sup\{s(\mathcal P)\}$, al variare delle partizioni $\mathcal P$ di $[a,b]$; in generale $s(f)\le S(f)$.<br><br>
$f$ è <strong>integrabile secondo Riemann</strong> in $[a,b]$ se $s(f)=S(f)$, e allora l'<strong>integrale definito</strong> è $$\int_a^bf(x)\,dx=s(f)=S(f).$$
<strong>Significato:</strong> le aree dei rettangoli esterni e interni si avvicinano quanto si vuole raffinando la partizione, e il loro valore comune è l'area con segno sotto il grafico.` },

{ id: '2.53', sez: 6, t: r`Illustrare le proprietà dell'integrale definito.`,
  a: r`Per $f,g$ integrabili in $[a,b]$ (Lezione 22):<ul>
<li><strong>linearità:</strong> $\int_a^b(f+g)=\int_a^bf+\int_a^bg$ e $\int_a^b\alpha f=\alpha\int_a^bf$;</li>
<li><strong>monotonia:</strong> se $f\le g$, $\int_a^bf\le\int_a^bg$;</li>
<li><strong>additività:</strong> se $f$ è integrabile in $[a,b]$ e in $[b,c]$, lo è in $[a,c]$ e $\int_a^cf=\int_a^bf+\int_b^cf$;</li>
<li><strong>verso:</strong> $\int_a^bf=-\int_b^af$;</li>
<li><strong>valore assoluto:</strong> $\left|\int_a^bf\right|\le\int_a^b|f|$.</li></ul>
<strong>Dimostrazione dell'ultima:</strong> da $-|f|\le f\le|f|$ e dalla monotonia, $-\int_a^b|f|\le\int_a^bf\le\int_a^b|f|$, cioè la tesi.<br>
<strong>Conseguenza:</strong> la media integrale, $m(b-a)\le\int_a^bf\le M(b-a)$.` },

{ id: '2.54', sez: 6, t: r`Esibire delle classi di funzioni che sono integrabili secondo Riemann. Esibire una funzione che non è integrabile secondo Riemann.`,
  a: r`<strong>Classi di funzioni integrabili (Lezione 22):</strong><ul>
<li>le funzioni <strong>continue</strong> in un intervallo chiuso e limitato $[a,b]$;</li>
<li>le funzioni <strong>monotòne</strong> (e limitate) in $[a,b]$, anche se discontinue: per esempio una funzione a gradino.</li></ul>
<strong>Idea per le monotòne:</strong> con $m$ parti uguali e $f$ crescente, $S(\mathcal P)-s(\mathcal P)=\frac{b-a}m[f(b)-f(a)]\to0$.<br><br>
<strong>Una funzione non integrabile:</strong> la funzione di Dirichlet su $[0,1]$, $f(x)=1$ se $x\in\Q$, $f(x)=0$ altrimenti. Ogni intervallino contiene razionali e irrazionali, quindi $S(\mathcal P)=1$ e $s(\mathcal P)=0$ per ogni partizione: $S(f)=1\ne0=s(f)$. (Esempio standard, non ancora negli appunti.)` },

{ id: '2.55', sez: 6, mark: '*', teo: 'T26', t: r`Enunciare e dimostrare il teorema della media integrale.`,
  a: r`<strong>Teorema (Lezione 22).</strong> Sia $f$ integrabile in $[a,b]$, $m=\inf_{[a,b]}f$, $M=\sup_{[a,b]}f$. Allora $m(b-a)\le\int_a^bf(x)\,dx\le M(b-a)$. Se $f$ è continua in $[a,b]$, esiste $\xi\in[a,b]$ con $\int_a^bf(x)\,dx=f(\xi)(b-a)$.<br><br>
<strong>Dimostrazione.</strong> Da $m\le f(x)\le M$ e dalla monotonia dell'integrale: $\int_a^bm\,dx\le\int_a^bf\le\int_a^bM\,dx$, cioè la prima parte. Dividendo per $b-a$, $\eta=\frac1{b-a}\int_a^bf\in[m,M]$. Se $f$ è continua, per Weierstrass e per il teorema dei valori intermedi esiste $\xi\in[a,b]$ con $f(\xi)=\eta$.<br>
<strong>Significato:</strong> il rettangolo di base $b-a$ e altezza $f(\xi)$ ha la stessa area della regione sotto il grafico.` },

{ id: '2.56', sez: 6, mark: '*', teo: 'T27', t: r`Dare la definizione di funzione integrale. Enunciare e dimostrare il teorema e la formula fondamentale del calcolo integrale.`,
  a: r`<strong>Definizione (Lezione 22).</strong> Sia $f$ integrabile in $[a,b]$. La <strong>funzione integrale</strong> di $f$ è $F(x)=\int_a^xf(t)\,dt$ per ogni $x\in[a,b]$.<br><br>
<strong>Teorema fondamentale.</strong> Se $f$ è continua in $[a,b]$, $F$ è derivabile e $F'(x)=f(x)$ per ogni $x\in[a,b]$: $F$ è una primitiva di $f$.<br>
<strong>Formula fondamentale.</strong> Se $G$ è una primitiva di $f$ in $[a,b]$, $F(x)=G(x)-G(a)$; in particolare $\int_a^bf(x)\,dx=G(b)-G(a)$.<br><br>
<strong>Perché conta:</strong> l'integrale indefinito sa calcolare le primitive ma non garantisce che esistano; quello definito garantisce l'area ma non la calcola. Il teorema unisce le due forze. Esempio: $\int_0^2x^2\,dx=\left[\frac{x^3}3\right]_0^2=\frac83$.<br>
<strong>Dimostrazione (Lezione 23), prima parte.</strong> Sia $x\in(a,b)$. Per $h>0$, con l'additività, $\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f(t)\,dt$, e per la media integrale ($f$ continua) esiste $\xi_h\in(x,x+h)$ con $\int_x^{x+h}f=h\,f(\xi_h)$: il rapporto vale $f(\xi_h)$. Per $h\lt0$ si spezza $\int_a^x=\int_a^{x+h}+\int_{x+h}^x$ e si ottiene $-\frac1h\int_{x+h}^xf=f(\xi_h)$ con $\xi_h\in(x+h,x)$. Per $h\to0$, $|\xi_h-x|\lt|h|$ dà $\xi_h\to x$, e per la continuità $f(\xi_h)\to f(x)$: $F'(x)=f(x)$. In $a$ e in $b$ si usano solo $h>0$ e $h\lt0$.<br>
<strong>Seconda parte.</strong> $(G-F)'=f-f=0$ in $[a,b]$, quindi per il corollario del teorema di Lagrange $G-F$ è costante; in $x=a$, dove $F(a)=0$, vale $G(a)$. Quindi $F(x)=G(x)-G(a)$, e con $x=b$ si ha la formula.` },

{ id: '2.57', sez: 6, mark: '**', teo: 'T-partidef', t: r`Scrivere e dimostrare la formula di integrazione per parti per l'integrale definito.`,
  a: r`<strong>Formula (Lezione 23).</strong> Se $f$ e $g$ hanno derivata continua in $[a,b]$: $$\int_a^bf(x)\,g'(x)\,dx=f(x)\,g(x)\Big|_a^b-\int_a^bf'(x)\,g(x)\,dx,\qquad f(x)\,g(x)\Big|_a^b=f(b)g(b)-f(a)g(a).$$
<strong>Dimostrazione.</strong> $(fg)'=f'g+fg'$, quindi $fg$ è una primitiva della funzione continua $f'g+fg'$. Per la formula fondamentale $\int_a^b(f'g+fg')\,dx=f(b)g(b)-f(a)g(a)$; per la linearità si porta $\int_a^bf'g$ a destra.<br><br>
<strong>Esempio:</strong> $\int_0^{\pi/2}x\cos x\,dx=\bigl[x\sin x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,dx=\frac\pi2-1$.<br>
<span class="small muted">Negli appunti la formula è scritta senza dimostrazione; questa è quella standard.</span>` },

{ id: '2.58', sez: 6, mark: '**', teo: 'T-sostdef', t: r`Scrivere e dimostrare la formula di integrazione per sostituzione per l'integrale definito.`,
  a: r`<strong>Formula (Lezione 23).</strong> Sia $f$ continua in $[a,b]$ e $x=g(u)$ con $g$ invertibile e con derivata continua. Allora $$\int_a^bf(x)\,dx=\int_{g^{-1}(a)}^{g^{-1}(b)}f\bigl(g(u)\bigr)\,g'(u)\,du.$$ Se $g$ è decrescente, scambiando gli estremi: $\int_a^bf(x)\,dx=\int_{g^{-1}(b)}^{g^{-1}(a)}f\bigl(g(u)\bigr)\,|g'(u)|\,du$.<br>
<strong>Dimostrazione.</strong> Sia $G$ una primitiva di $f$. Per la derivata della composta, $G\circ g$ è una primitiva di $f(g(u))\,g'(u)$, quindi il secondo membro vale $G\bigl(g(g^{-1}(b))\bigr)-G\bigl(g(g^{-1}(a))\bigr)=G(b)-G(a)=\int_a^bf$.<br><br>
<strong>Esempio della prof:</strong> $\int_0^1\frac{dx}{1+\sqrt{1+x}}$ con $u=\sqrt{1+x}$, $dx=2u\,du$, estremi $1$ e $\sqrt2$: $\bigl[2u-2\log(1+u)\bigr]_1^{\sqrt2}=2\sqrt2-2\log(1+\sqrt2)-2+2\log2$.<br>
<span class="small muted">Negli appunti del 9 dicembre, nel caso decrescente, gli estremi sono scambiati e la formula finale risulta $\int_{g^{-1}(a)}^{g^{-1}(b)}f[g(u)]\,|g'(u)|\,du$, che ha il segno sbagliato (con $f=1$, $g(u)=1-u$ su $[0,1]$ dà $-1$). La dimostrazione non è negli appunti: questa è quella standard.</span>` },

{ id: '2.59', sez: 6, t: r`Descrivere come si determina l'area di alcune regioni piane.`,
  a: r`<strong>Lezione 23.</strong> Siano $f,g$ integrabili in $[a,b]$ con $f\ge g$, e $\mathcal H=\{(x,y):a\le x\le b,\ g(x)\le y\le f(x)\}$. Allora $$\operatorname{area}\mathcal H=\int_a^b\bigl[f(x)-g(x)\bigr]dx.$$
Con $g=0$ e $f\ge0$ è l'area sotto il grafico; se $f$ cambia segno, l'area fra il grafico e l'asse $x$ è $\int_a^b|f(x)|\,dx$. In pratica: si trovano i punti in cui i grafici si incontrano e quale sta sopra, e si spezza l'integrale dove cambia.<br><br>
<strong>Esempio:</strong> fra $y=x$ e $y=x^2$ (che si incontrano in $0$ e $1$) l'area è $\int_0^1(x-x^2)\,dx=\frac16$.` },

{ id: '2.60', sez: 6, t: r`Dare la definizione di integrale improprio su un intervallo illimitato.`,
  a: r`<strong>Definizione (Lezione 23).</strong> Sia $f:[a,+\infty)\to\R$ continua; per ogni $\alpha>a$ è integrabile in $[a,\alpha]$. $f$ è <strong>integrabile in senso improprio</strong> in $[a,+\infty)$ se esiste finito $$\int_a^{+\infty}f(x)\,dx=\lim_{\alpha\to+\infty}\int_a^\alpha f(x)\,dx,$$ e l'integrale converge. Se il limite non esiste o è infinito non converge (diverge se è $\pm\infty$). Analogamente $\int_{-\infty}^af=\lim_{\alpha\to-\infty}\int_\alpha^af$.<br><br>
<strong>Esempio notevole:</strong> $\int_1^{+\infty}\frac{dx}{x^\beta}=\frac1{\beta-1}$ per $\beta>1$, $=+\infty$ per $\beta\le1$ (per $\beta=1$: $\log\alpha\to+\infty$).` },

{ id: '2.61', sez: 6, t: r`Dare la definizione di integrale improprio per una funzione non limitata.`,
  a: r`<strong>Definizione (Lezione 23).</strong> Sia $f:(a,b]\to\R$ continua e non limitata (per esempio $\lim_{x\to a^+}f(x)=\pm\infty$); per ogni $\alpha\in(a,b)$ è integrabile in $[\alpha,b]$. $f$ è <strong>integrabile in senso improprio</strong> (o generalizzato) in $[a,b]$ se esiste finito $$\int_a^bf(x)\,dx=\lim_{\alpha\to a^+}\int_\alpha^bf(x)\,dx.$$ Se il limite non esiste o è infinito, $f$ non è integrabile in senso improprio (diverge se è $\pm\infty$). Per $f$ illimitata vicino a $b$: $\int_a^bf=\lim_{\alpha\to b^-}\int_a^\alpha f$.<br><br>
<strong>Esempio notevole:</strong> $\int_0^1\frac{dx}{x^\beta}=\frac1{1-\beta}$ per $0\lt\beta\lt1$, $=+\infty$ per $\beta\ge1$ (per $\beta=1$: $-\log\alpha\to+\infty$).` },

{ id: '2.62', sez: 6, mark: '*', teo: 'T28', t: r`Enunciare e dimostrare il teorema del confronto per gli integrali impropri.`,
  a: r`<strong>Teorema (Lezione 23).</strong> Sia $f:[a,+\infty)\to\R$ continua, $f\ge0$. Se $g$ è integrabile in senso improprio in $[a,+\infty)$ e $f\le g$, allora $f$ è integrabile in senso improprio e $\int_a^{+\infty}f\le\int_a^{+\infty}g$.<br><br>
<strong>Dimostrazione.</strong> Per la monotonia dell'integrale $F(t)=\int_a^tf\le\int_a^tg=G(t)$ per ogni $t>a$. Siccome $f\ge0$ e $g\ge f\ge0$, $F$ e $G$ sono crescenti: per il teorema di regolarità delle funzioni monotòne hanno limite per $t\to+\infty$, e quello di $G$ è finito per ipotesi. Passando al limite, $0\le\lim F\le\lim G\in\R$: $f$ è integrabile in senso improprio e vale la disuguaglianza.<br><br>
<strong>Per la divergenza:</strong> se $f\ge g\ge0$ e $\int_a^{+\infty}g=+\infty$, allora $\int_a^{+\infty}f=+\infty$. Gli stessi teoremi valgono su $(-\infty,a]$ e per le funzioni illimitate in $(a,b]$ o $[a,b)$.` }
  ];

  const AM = (window.AM = window.AM || {});
  AM.QUESITI = Q;
})();
