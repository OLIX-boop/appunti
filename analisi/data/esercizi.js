/* ============================================================
   esercizi.js — palestra della PRIMA PARTE
   d: difficoltà 1 (base) · 2 (standard d'esame) · 3 (impegnativo)
   hints: suggerimenti progressivi; sol: svolgimento completo
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const E = [

/* ======================= SEZIONE 1 ======================= */
{ id: 'E1.1', sez: 1, tema: 'Induzione', d: 1,
  t: r`Dimostrare per induzione che $\displaystyle\sum_{k=1}^{n}k^{2}=\frac{n(n+1)(2n+1)}{6}$ per ogni $n\ge1$.`,
  hints: [ r`Verifica la base in $n=1$: primo membro $1$, secondo membro $\frac{1\cdot2\cdot3}{6}=1$.`,
           r`Nel passo induttivo aggiungi $(n+1)^2$ all'ipotesi induttiva e <strong>raccogli $(n+1)$</strong>.`,
           r`Dopo il raccoglimento resta $\frac{n(2n+1)+6(n+1)}{6}=\frac{2n^2+7n+6}{6}$: fattorizza il trinomio.` ],
  sol: r`<strong>Base.</strong> $n=1$: $\sum_{k=1}^{1}k^2=1$ e $\frac{1\cdot 2\cdot 3}{6}=1$. Vera.<br><br>
<strong>Passo induttivo.</strong> Supponiamo $\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}$. Allora
$$\sum_{k=1}^{n+1}k^{2}=\frac{n(n+1)(2n+1)}{6}+(n+1)^{2}=(n+1)\cdot\frac{n(2n+1)+6(n+1)}{6}=(n+1)\cdot\frac{2n^{2}+7n+6}{6}.$$
Poiché $2n^{2}+7n+6=(n+2)(2n+3)$, si ottiene
$$\sum_{k=1}^{n+1}k^{2}=\frac{(n+1)(n+2)(2n+3)}{6}=\frac{(n+1)\bigl[(n+1)+1\bigr]\bigl[2(n+1)+1\bigr]}{6},$$
che è esattamente $P(n+1)$. Per il principio di induzione la formula vale per ogni $n\ge1$. $\blacksquare$` },

{ id: 'E1.2', sez: 1, tema: 'Induzione', d: 2,
  t: r`Dimostrare che $2^{n}>n^{2}$ per ogni $n\ge5$.`,
  hints: [ r`La base non è $n=0$: qui parte da $n_0=5$. Verifica $2^5=32>25$.`,
           r`Nel passo: $2^{n+1}=2\cdot2^{n}>2n^{2}$. Ti basta mostrare che $2n^{2}\ge(n+1)^{2}$.`,
           r`$2n^{2}-(n+1)^{2}=n^{2}-2n-1=(n-1)^{2}-2>0$ non appena $n\ge3$.` ],
  sol: r`<strong>Base ($n_0=5$).</strong> $2^{5}=32>25=5^{2}$. Vera.<br><br>
<strong>Passo induttivo.</strong> Sia $n\ge5$ e supponiamo $2^{n}>n^{2}$. Allora
$$2^{\,n+1}=2\cdot 2^{n}>2n^{2}.$$
Basta dunque provare che $2n^{2}\ge(n+1)^{2}$ per $n\ge5$. Infatti
$$2n^{2}-(n+1)^{2}=n^{2}-2n-1=(n-1)^{2}-2\ \ge\ (5-1)^{2}-2=14>0.$$
Quindi $2^{\,n+1}>2n^{2}\ge(n+1)^{2}$, cioè $P(n+1)$. Per induzione la disuguaglianza vale per ogni $n\ge5$. $\blacksquare$<br><br>
<em>Nota.</em> Per $n=2,3,4$ la disuguaglianza è falsa o non stretta ($4=4$, $8<9$, $16=16$): la scelta $n_0=5$ è necessaria.` },

{ id: 'E1.3', sez: 1, tema: 'Estremo superiore', d: 1,
  t: r`Determinare $\sup$, $\inf$ e, se esistono, $\max$ e $\min$ dell'insieme $$E=\left\{\frac{n}{n+1}\;:\;n\in\N\right\}.$$`,
  hints: [ r`Calcola i primi elementi: $0,\ \frac12,\ \frac23,\ \frac34,\dots$ Cosa fa la successione?`,
           r`Scrivi $\frac{n}{n+1}=1-\frac{1}{n+1}$: è strettamente crescente e $<1$.`,
           r`Per il sup usa la caratterizzazione: dato $\eps>0$, trova $n$ con $1-\frac1{n+1}>1-\eps$.` ],
  sol: r`Scriviamo $a_n=\dfrac{n}{n+1}=1-\dfrac{1}{n+1}$.<br><br>
<strong>Minimo.</strong> $(a_n)$ è strettamente crescente (perché $\frac1{n+1}$ decresce), quindi il valore più piccolo è $a_0=0$, che appartiene a $E$: $$\min E=\inf E=0.$$
<strong>Estremo superiore.</strong> Per ogni $n$ si ha $a_n=1-\frac1{n+1}<1$, dunque $1$ è un maggiorante. Inoltre, fissato $\eps>0$, scegliendo $n>\frac1\eps-1$ si ottiene $$a_n=1-\frac{1}{n+1}>1-\eps.$$ Nessun numero minore di $1$ è quindi maggiorante: per la caratterizzazione, $$\sup E=1.$$
<strong>Massimo.</strong> Non esiste: $1\notin E$, perché $\frac{n}{n+1}=1$ richiederebbe $n=n+1$. $\blacksquare$` },

{ id: 'E1.4', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Determinare $\sup,\inf,\max,\min$ dell'insieme $$E=\left\{(-1)^{n}+\frac1n\;:\;n\ge1\right\}.$$`,
  hints: [ r`Separa i casi $n$ pari e $n$ dispari: ottieni due sottoinsiemi.`,
           r`Per $n=2k$: $1+\frac{1}{2k}$, decrescente verso $1$. Per $n=2k+1$: $-1+\frac1{2k+1}$, crescente verso $-1$.`,
           r`Il massimo del primo blocco si ha per $n=2$; il minimo del secondo per $n=1$.` ],
  sol: r`Distinguiamo la parità di $n$.<br><br>
<strong>$n$ pari</strong>, $n=2k$ con $k\ge1$: gli elementi sono $1+\frac{1}{2k}$, cioè $\frac32,\ \frac54,\ \frac76,\dots$ — successione <em>decrescente</em> con estremo superiore assunto in $k=1$: il valore massimo di questo blocco è $\frac32$ (per $n=2$), e l'estremo inferiore del blocco è $1$, non assunto.<br><br>
<strong>$n$ dispari</strong>, $n=2k+1$ con $k\ge0$: gli elementi sono $-1+\frac{1}{2k+1}$, cioè $0,\ -\frac23,\ -\frac45,\dots$ — successione <em>decrescente</em>, con valore massimo $0$ (per $n=1$) ed estremo inferiore $-1$, non assunto.<br><br>
<strong>Conclusione.</strong> $$\max E=\sup E=\frac32\quad(\text{assunto per }n=2),\qquad \inf E=-1,\qquad \min E\ \text{non esiste}.$$
Infatti $-1$ è un minorante (tutti gli elementi dispari sono $>-1$, tutti i pari sono $>1$) e per ogni $\eps>0$ esiste $n$ dispari con $-1+\frac1n<-1+\eps$; ma $-1\notin E$. $\blacksquare$` },

{ id: 'E1.5', sez: 1, tema: 'Valore assoluto', d: 2,
  t: r`Risolvere la disequazione $$|x-1|+|x+2|\le 5.$$`,
  hints: [ r`I punti che annullano i valori assoluti sono $x=1$ e $x=-2$: dividi $\R$ in tre intervalli.`,
           r`Su $(-\infty,-2)$ entrambe le espressioni sono negative: $|x-1|=1-x$, $|x+2|=-x-2$.`,
           r`Interpretazione geometrica: cerchi i punti la cui somma delle distanze da $1$ e da $-2$ è $\le5$.` ],
  sol: r`I punti critici sono $x=-2$ e $x=1$.<br><br>
<strong>Caso $x<-2$.</strong> $|x-1|=1-x$, $|x+2|=-x-2$. La disequazione diventa $$1-x-x-2\le5\iff -2x\le6\iff x\ge-3.$$ Intersecando con $x<-2$: $\;-3\le x<-2$.<br><br>
<strong>Caso $-2\le x<1$.</strong> $|x-1|=1-x$, $|x+2|=x+2$: $$1-x+x+2=3\le5,$$ sempre vera. Tutto l'intervallo $[-2,1)$ è soluzione.<br><br>
<strong>Caso $x\ge1$.</strong> $|x-1|=x-1$, $|x+2|=x+2$: $$x-1+x+2\le5\iff 2x\le4\iff x\le2.$$ Intersecando: $1\le x\le2$.<br><br>
<strong>Unione:</strong> $$\boxed{\,S=[-3,2]\,}$$
<em>Lettura geometrica:</em> $|x-1|+|x+2|$ è la somma delle distanze di $x$ da $1$ e da $-2$. Fra i due punti tale somma vale costantemente $3$; fuori cresce di $2$ per ogni unità, e raggiunge $5$ a distanza $1$ dagli estremi, cioè in $-3$ e $2$. $\blacksquare$` },

{ id: 'E1.6', sez: 1, tema: 'Valore assoluto', d: 2,
  t: r`Risolvere la disequazione $$|2x-3|<|x+1|.$$`,
  hints: [ r`Entrambi i membri sono $\ge0$: puoi elevare al quadrato conservando l'equivalenza.`,
           r`$|a|<|b|\iff a^2\lt b^2\iff a^2-b^2<0$: fattorizza come differenza di quadrati.`,
           r`$(2x-3)^2-(x+1)^2=\bigl[(2x-3)-(x+1)\bigr]\bigl[(2x-3)+(x+1)\bigr]$.` ],
  sol: r`Poiché entrambi i membri sono non negativi, la disequazione equivale a $(2x-3)^{2}<(x+1)^{2}$, cioè $(2x-3)^{2}-(x+1)^{2}<0$. Fattorizzando la differenza di quadrati:
$$\bigl[(2x-3)-(x+1)\bigr]\cdot\bigl[(2x-3)+(x+1)\bigr]<0\iff (x-4)(3x-2)<0.$$
Le radici sono $x=\frac23$ e $x=4$; la parabola ha concavità verso l'alto, quindi il prodotto è negativo fra le radici:
$$\boxed{\,S=\left(\tfrac23,\,4\right).}$$
<em>Verifica rapida:</em> $x=0$ dà $3<1$ falso (fuori); $x=1$ dà $1<2$ vero (dentro); $x=5$ dà $7<6$ falso (fuori). $\blacksquare$` },

{ id: 'E1.7', sez: 1, tema: 'Numeri complessi', d: 1,
  t: r`Scrivere $z=-1+i\sqrt3$ in forma trigonometrica ed esponenziale, e calcolare $z^{6}$.`,
  hints: [ r`Calcola prima il modulo $\rho=\sqrt{a^2+b^2}$.`,
           r`Per l'argomento fai attenzione al <strong>quadrante</strong>: qui $a<0$ e $b>0$, quindi $z$ è nel secondo quadrante.`,
           r`Per la potenza usa de Moivre: modulo elevato alla sesta, argomento moltiplicato per $6$.` ],
  sol: r`<strong>Modulo.</strong> $\rho=|z|=\sqrt{(-1)^{2}+(\sqrt3)^{2}}=\sqrt{1+3}=2$.<br><br>
<strong>Argomento.</strong> Deve valere $\cos\theta=-\frac12$ e $\sin\theta=\frac{\sqrt3}{2}$: il punto sta nel <em>secondo quadrante</em>, quindi $$\theta=\frac{2\pi}{3}.$$
(Attenzione: $\arctan\frac{\sqrt3}{-1}=-\frac\pi3$ darebbe l'angolo sbagliato — va corretto di $\pi$.)<br><br>
<strong>Forme.</strong> $$z=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)=2e^{\,i\frac{2\pi}{3}}.$$
<strong>Potenza (de Moivre).</strong>
$$z^{6}=2^{6}\left(\cos\frac{12\pi}{3}+i\sin\frac{12\pi}{3}\right)=64\bigl(\cos4\pi+i\sin4\pi\bigr)=64.$$
Dunque $z^{6}=64$, numero reale positivo. $\blacksquare$<br><br>
<em>Controllo:</em> $z$ è $2$ volte una radice sesta dell'unità-per-$64$; infatti $\frac{2\pi}{3}\cdot6=4\pi\equiv0 \pmod{2\pi}$.` },

{ id: 'E1.8', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Risolvere in $\C$ l'equazione $z^{4}=-16$ e rappresentare le soluzioni nel piano di Argand-Gauss.`,
  hints: [ r`Scrivi il secondo membro in forma trigonometrica: $-16=16(\cos\pi+i\sin\pi)$.`,
           r`Applica la formula delle radici $n$-esime con $\rho=16$, $\theta=\pi$, $n=4$.`,
           r`$\sqrt[4]{16}=2$ e gli argomenti sono $\frac{\pi+2k\pi}{4}$ per $k=0,1,2,3$.` ],
  sol: r`Scriviamo $w=-16$ in forma trigonometrica: $\rho=16$, $\theta=\pi$, cioè $w=16(\cos\pi+i\sin\pi)$.<br><br>
Le radici quarte sono
$$z_k=\sqrt[4]{16}\left[\cos\frac{\pi+2k\pi}{4}+i\sin\frac{\pi+2k\pi}{4}\right]=2\left[\cos\frac{(2k+1)\pi}{4}+i\sin\frac{(2k+1)\pi}{4}\right],\quad k=0,1,2,3.$$
Esplicitamente:
$$z_0=2\left(\cos\frac\pi4+i\sin\frac\pi4\right)=\sqrt2+i\sqrt2,\qquad z_1=2\left(\cos\frac{3\pi}4+i\sin\frac{3\pi}4\right)=-\sqrt2+i\sqrt2,$$
$$z_2=-\sqrt2-i\sqrt2,\qquad z_3=\sqrt2-i\sqrt2.$$
<strong>Geometria.</strong> Tutte hanno modulo $2$: stanno sulla circonferenza di raggio $2$, agli angoli $\frac\pi4,\frac{3\pi}4,\frac{5\pi}4,\frac{7\pi}4$ — i vertici di un <em>quadrato</em> inscritto, ruotato di $45°$. Le soluzioni sono a due a due coniugate, com'era da attendersi perché i coefficienti dell'equazione $z^4+16=0$ sono reali. $\blacksquare$` },

{ id: 'E1.9', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Calcolare $\displaystyle\frac{(1+i)^{10}}{(1-i)^{8}}$.`,
  hints: [ r`Porta $1+i$ e $1-i$ in forma esponenziale: entrambi hanno modulo $\sqrt2$.`,
           r`$1+i=\sqrt2\,e^{i\pi/4}$ e $1-i=\sqrt2\,e^{-i\pi/4}$.`,
           r`Poi è solo algebra di esponenziali: i moduli si dividono, gli argomenti si sottraggono.` ],
  sol: r`In forma esponenziale: $1+i=\sqrt2\,e^{i\pi/4}$ e $1-i=\sqrt2\,e^{-i\pi/4}$ (moduli $\sqrt2$, argomenti $\pm\frac\pi4$).<br><br>
$$(1+i)^{10}=(\sqrt2)^{10}e^{\,i\,10\pi/4}=32\,e^{\,i\,5\pi/2},\qquad (1-i)^{8}=(\sqrt2)^{8}e^{-i\,8\pi/4}=16\,e^{-i\,2\pi}=16.$$
Quindi
$$\frac{(1+i)^{10}}{(1-i)^{8}}=\frac{32}{16}\,e^{\,i\,5\pi/2}=2\,e^{\,i\pi/2}=2i,$$
avendo usato $e^{i5\pi/2}=e^{i(\pi/2+2\pi)}=e^{i\pi/2}=i$.<br><br>
$$\boxed{\,\frac{(1+i)^{10}}{(1-i)^{8}}=2i\,}$$
<em>Scorciatoia utile:</em> $(1+i)^{2}=2i$ e $(1-i)^{2}=-2i$, da cui $(1+i)^{10}=(2i)^{5}=32i^{5}=32i$ e $(1-i)^{8}=(-2i)^{4}=16i^{4}=16$. $\blacksquare$` },

{ id: 'E1.10', sez: 1, tema: 'Numeri complessi', d: 3,
  t: r`Determinare il luogo dei punti $z\in\C$ tali che $|z-1|=|z+i|$, e descriverlo geometricamente.`,
  hints: [ r`$|z-w|$ è la <strong>distanza</strong> fra i punti $z$ e $w$ del piano. Che luogo è «equidistante da due punti»?`,
           r`In alternativa poni $z=x+iy$ e svolgi i moduli al quadrato.`,
           r`$|z-1|^2=(x-1)^2+y^2$ e $|z+i|^2=x^2+(y+1)^2$.` ],
  sol: r`<strong>Via algebrica.</strong> Posto $z=x+iy$ con $x,y\in\R$:
$$|z-1|^{2}=(x-1)^{2}+y^{2},\qquad |z+i|^{2}=x^{2}+(y+1)^{2}.$$
Uguagliando (lecito: i moduli sono $\ge0$):
$$x^{2}-2x+1+y^{2}=x^{2}+y^{2}+2y+1\iff -2x=2y\iff y=-x.$$
<strong>Via geometrica.</strong> $|z-1|$ è la distanza di $z$ dal punto $A=(1,0)$ e $|z+i|=|z-(-i)|$ è la distanza dal punto $B=(0,-1)$. Il luogo dei punti equidistanti da $A$ e $B$ è l'<strong>asse del segmento</strong> $AB$: passa per il punto medio $\left(\frac12,-\frac12\right)$ ed è perpendicolare ad $AB$, che ha direzione $(-1,-1)$. Si ottiene di nuovo la retta $y=-x$.<br><br>
$$\boxed{\,\{z\in\C\,:\,|z-1|=|z+i|\}=\{x+iy\,:\,y=-x\}\,}$$ $\blacksquare$` },

{ id: 'E1.11', sez: 1, tema: 'Numeri complessi', d: 1,
  t: r`Calcolare le radici quadrate di $w=-1+\sqrt3\,i$. <span class="small muted">(Lezione 4)</span>`,
  hints: [ r`Scrivi $w=Re^{i\varphi}$: modulo e argomento. Attenzione al quadrante.`,
           r`Le radici quadrate hanno modulo $\sqrt R$ e argomenti $\theta_h=\frac{\varphi+2h\pi}{2}=\frac\varphi2+h\pi$, con $h=0,1$.` ],
  sol: r`<strong>Modulo.</strong> $R=\sqrt{(-1)^2+(\sqrt3)^2}=2$.<br>
<strong>Argomento.</strong> $\tan\varphi=\frac{\sqrt3}{-1}=-\sqrt3$ con $x<0$: $\varphi=\arctan(-\sqrt3)+\pi=-\frac\pi3+\pi=\frac23\pi$ (secondo quadrante). Quindi $w=2e^{i\frac23\pi}$.<br><br>
<strong>Radici.</strong> $r=\sqrt2$, $\theta_h=\frac\varphi2+h\pi$:
$$h=0:\ \theta_0=\frac\pi3,\qquad h=1:\ \theta_1=\frac\pi3+\pi=\frac43\pi.$$
$$z_0=\sqrt2\,e^{i\frac\pi3}=\sqrt2\left(\frac12+\frac{\sqrt3}{2}i\right),\qquad z_1=\sqrt2\,e^{i\frac43\pi}=\sqrt2\left(-\frac12-\frac{\sqrt3}{2}i\right).$$
<strong>Controllo:</strong> $z_1=-z_0$, come deve essere per due radici quadrate; e $z_0^2=2e^{i\frac23\pi}=w$ ✓ $\blacksquare$` },

{ id: 'E1.12', sez: 1, tema: 'Numeri complessi', d: 3,
  t: r`Determinare le soluzioni in $\C$ dell'equazione $$\bigl[z^3-(1+\sqrt3\,i)^9\bigr]\,\bigl(z+\bar z+1\bigr)=0$$ e rappresentarle nel piano complesso. Detto $A$ l'insieme delle soluzioni, rappresentare $B=\{w\in\C\ :\ w=iz,\ z\in A\}$. <span class="small muted">(Lezione 4: è il tipo di esercizio d'esame)</span>`,
  hints: [ r`Un prodotto è nullo se e solo se è nullo almeno un fattore: le soluzioni sono l'<strong>unione</strong> di quelle dei due fattori.`,
           r`Per il primo fattore: $1+\sqrt3\,i=2e^{i\frac\pi3}$, quindi $(1+\sqrt3\,i)^9=2^9e^{i3\pi}=2^9e^{i\pi}$. Poi radici cubiche.`,
           r`Per il secondo: con $z=a+ib$, $z+\bar z=2a$.`,
           r`Moltiplicare per $i=e^{i\frac\pi2}$ lascia il modulo invariato e aggiunge $\frac\pi2$ all'argomento: è una rotazione.` ],
  sol: r`<strong>Primo fattore.</strong> $1+\sqrt3\,i$ ha modulo $2$ e argomento $\frac\pi3$, quindi
$$z^3=(2e^{i\frac\pi3})^9=2^9e^{i3\pi}=2^9e^{i\pi}=:w,\qquad R=2^9,\ \varphi=\pi.$$
Radici cubiche: $r=\sqrt[3]{2^9}=8$, $\theta_h=\frac{\pi+2h\pi}{3}$, $h=0,1,2$:
$$z_0=8e^{i\frac\pi3}=4+4\sqrt3\,i,\qquad z_1=8e^{i\pi}=-8,\qquad z_2=8e^{i\frac53\pi}=4-4\sqrt3\,i.$$
Sono i vertici di un triangolo equilatero sulla circonferenza di raggio $8$.<br><br>
<strong>Secondo fattore.</strong> Con $z=a+ib$: $a+ib+a-ib+1=0\iff 2a+1=0\iff a=-\frac12$. Sono tutti i $z=-\frac12+ib$, $b\in\R$: la <strong>retta verticale</strong> $\Real z=-\frac12$.<br><br>
$$A=\left\{z\in\C:\ \Real z=-\tfrac12\right\}\cup\{z_0,z_1,z_2\}.$$
<strong>L'insieme $B$.</strong> $i=\cos\frac\pi2+i\sin\frac\pi2$: moltiplicare per $i$ lascia il modulo invariato e somma $\frac\pi2$ all'argomento, cioè <strong>ruota di $\frac\pi2$</strong> in senso antiorario.
<ul><li>i tre punti: $iz_0=-4\sqrt3+4i$, &nbsp; $iz_1=-8i$, &nbsp; $iz_2=4\sqrt3+4i$ (stessa circonferenza di raggio $8$, triangolo ruotato);</li>
<li>la retta: $i\left(-\frac12+ib\right)=-b-\frac12\,i$, che al variare di $b\in\R$ descrive la <strong>retta orizzontale</strong> $\Imag w=-\frac12$.</li></ul>
$$B=\left\{w\in\C:\ \Imag w=-\tfrac12\right\}\cup\{-4\sqrt3+4i,\ -8i,\ 4\sqrt3+4i\}.\quad\blacksquare$$` },

{ id: 'E1.13', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Sia $A=\{x\in\R\ :\ x>\sqrt{6-x}\}$. Determinare $\sup A$, $\inf A$ ed eventualmente $\max A$ e $\min A$. <span class="small muted">(Lezione 4)</span>`,
  hints: [ r`La radice deve essere definita: $6-x\ge0$.`,
           r`Il secondo membro è $\ge0$, quindi serve $x\ge0$: solo allora si può elevare al quadrato conservando il verso.`,
           r`Poi $x^2>6-x\iff x^2+x-6>0\iff(x+3)(x-2)>0$.` ],
  sol: r`$$x>\sqrt{6-x}\iff\begin{cases}6-x\ge0\\ x\ge0\\ x^2>6-x\end{cases}\iff\begin{cases}x\le6\\ x\ge0\\ x<-3\ \vee\ x>2\end{cases}$$
La seconda condizione serve perché $\sqrt{6-x}\ge0$: se $x<0$ la disuguaglianza è falsa, e solo con entrambi i membri non negativi elevare al quadrato è un'equivalenza.<br><br>
Intersecando: $A=(2,6]$.
<ul><li>$\inf A=2$, ma $2\notin A$ (in $x=2$: $2>\sqrt4=2$ è falso): <strong>il minimo non esiste</strong>;</li>
<li>$\sup A=6$ e $6\in A$ ($6>\sqrt0=0$): $\max A=6$.</li></ul> $\blacksquare$` },

{ id: 'E1.14', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Sia $A=\{x\in\R\ :\ \sqrt{x+3}>x+1\}$. Determinare $\sup A$, $\inf A$ ed eventualmente $\max A$ e $\min A$.`,
  hints: [ r`Rispetto all'esercizio precedente qui la radice sta a sinistra: il segno di $x+1$ non è fissato.`,
           r`Se $x+1<0$ la disuguaglianza è vera appena la radice è definita. Se $x+1\ge0$ si può elevare al quadrato.`,
           r`L'insieme delle soluzioni è l'<strong>unione</strong> dei due casi.` ],
  sol: r`Condizione di esistenza: $x\ge-3$. Si distinguono due casi.<br><br>
<strong>Caso $x+1<0$</strong>, cioè $-3\le x<-1$: il primo membro è $\ge0$ e il secondo $<0$, quindi la disuguaglianza è <strong>sempre vera</strong>. Contributo: $[-3,-1)$.<br><br>
<strong>Caso $x+1\ge0$</strong>, cioè $x\ge-1$: entrambi i membri sono $\ge0$ e si può elevare al quadrato:
$$x+3>(x+1)^2\iff x^2+x-2<0\iff(x+2)(x-1)<0\iff-2\lt x<1.$$
Con $x\ge-1$: contributo $[-1,1)$.<br><br>
<strong>Unione:</strong> $A=[-3,-1)\cup[-1,1)=[-3,1)$.
<ul><li>$\min A=\inf A=-3$ ($-3\in A$: $\sqrt0=0>-2$ ✓);</li>
<li>$\sup A=1$, ma $1\notin A$ ($\sqrt4=2>2$ è falso): <strong>il massimo non esiste</strong>.</li></ul>
<em>La differenza con E1.13:</em> lì la radice stava a destra, quindi $x\ge0$ era una condizione necessaria; qui sta a sinistra e il caso «secondo membro negativo» dà soluzioni gratis. Dimenticarlo è l'errore più comune. $\blacksquare$` },

/* ====== SEZIONE 1: dalle Esercitazioni 1-3 (soluzioni del tutor) ====== */
{ id: 'E1.15', sez: 1, tema: 'Disequazioni', d: 2,
  t: r`Risolvere $x+1>\sqrt{-x^2-2x}$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Prima il dominio della radice: $-x^2-2x\ge0$.`,
           r`Se $x+1\lt 0$ la disuguaglianza è falsa, perché il secondo membro è $\ge0$. Dove $x+1\ge0$ si può elevare al quadrato.`,
           r`Al quadrato: $2x^2+4x+1>0$; tieni solo le soluzioni in $(-1,0]$.` ],
  sol: r`<strong>Dominio.</strong> $-x^2-2x\ge0\iff x(x+2)\le0\iff-2\le x\le0$.<br><br>
<strong>Dove il primo membro è negativo.</strong> Per $x\in[-2,-1)$ si ha $x+1\lt 0\le\sqrt{\cdots}$: falsa. In $x=-1$ diventa $0>1$: falsa.<br><br>
<strong>Per $x\in(-1,0]$</strong> entrambi i membri sono $\ge0$ e si può elevare al quadrato:
$$(x+1)^2>-x^2-2x\iff2x^2+4x+1>0\iff x\lt -1-\tfrac{\sqrt2}2\ \vee\ x>-1+\tfrac{\sqrt2}2.$$
La prima è fuori da $(-1,0]$; resta
$$\boxed{-1+\frac{\sqrt2}{2}\lt x\le0.}$$
<em>Controllo:</em> in $x=0$: $1>0$ ✓; in $x=-0{,}5$ (fuori, perché $-1+\frac{\sqrt2}2\approx-0{,}29$): $0{,}5>\sqrt{0{,}75}\approx0{,}87$ è falso ✓. $\blacksquare$` },

{ id: 'E1.16', sez: 1, tema: 'Disequazioni', d: 2,
  t: r`Risolvere $\dfrac{\log_{1/2}(x^2-1)}{2^x-\frac{1}{2\sqrt2}}>0$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Esistenza del logaritmo: $x^2-1>0$.`,
           r`$\log_{1/2}$ è decrescente: $\log_{1/2}(y)>0\iff0\lt y\lt 1$. Il verso <strong>cambia</strong>.`,
           r`Denominatore: $\frac1{2\sqrt2}=2^{-3/2}$. Poi tabella dei segni.` ],
  sol: r`<strong>Esistenza:</strong> $x^2-1>0\iff x\lt -1\vee x>1$.<br><br>
<strong>Numeratore $>0$.</strong> La base $\frac12$ è minore di $1$, quindi il verso cambia: $x^2-1\lt 1\iff-\sqrt2\lt x\lt\sqrt2$.<br>
<strong>Denominatore $>0$.</strong> $2^x>2^{-3/2}\iff x>-\frac32$ (base $2>1$, il verso resta).<br><br>
<strong>Tabella dei segni</strong> sul dominio $(-\infty,-1)\cup(1,+\infty)$, con i punti $-\frac32\lt-\sqrt2\lt-1$ e $1\lt\sqrt2$:
<ul><li>$x\lt -\frac32$: num $-$, den $-$ ⇒ $+$;</li><li>$-\frac32\lt x\lt -\sqrt2$: num $-$, den $+$ ⇒ $-$;</li><li>$-\sqrt2\lt x\lt -1$: $+$, $+$ ⇒ $+$;</li><li>$1\lt x\lt\sqrt2$: $+$, $+$ ⇒ $+$;</li><li>$x>\sqrt2$: $-$, $+$ ⇒ $-$.</li></ul>
$$\boxed{x\lt -\frac32\ \ \vee\ \ -\sqrt2\lt x\lt -1\ \ \vee\ \ 1\lt x\lt\sqrt2.}$$
<em>Attenzione:</em> l'errore tipico è non cambiare verso con la base $\frac12$. $\blacksquare$` },

{ id: 'E1.17', sez: 1, tema: 'Disequazioni', d: 2,
  t: r`Risolvere $2^{\,2\cos^2x+5\sin x-3}-4^{\sin x}>0$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Scrivi $4^{\sin x}=2^{2\sin x}$: con la stessa base $2>1$ si confrontano gli esponenti.`,
           r`$\cos^2x=1-\sin^2x$, poi poni $t=\sin x$.`,
           r`Viene $\frac12\lt\sin x\lt1$: disegna la circonferenza goniometrica.` ],
  sol: r`Con base $2>1$ il verso si conserva:
$$2\cos^2x+5\sin x-3>2\sin x\iff2-2\sin^2x+3\sin x-3>0.$$
Con $t=\sin x$: $-2t^2+3t-1>0\iff2t^2-3t+1\lt 0\iff\frac12\lt t\lt 1$.<br><br>
Torniamo a $x$: $\sin x=\frac12$ per $x=\frac\pi6+2k\pi$ o $x=\frac56\pi+2k\pi$, e $\sin x=1$ per $x=\frac\pi2+2k\pi$. Quindi
$$\boxed{\frac\pi6+2k\pi\lt x\lt\frac56\pi+2k\pi,\quad x\ne\frac\pi2+2k\pi,\quad k\in\Z.}$$
<em>Controllo:</em> $x=\frac\pi2$ va escluso perché lì $t=1$ e $2t^2-3t+1=0$, non $\lt 0$. $\blacksquare$` },

{ id: 'E1.18', sez: 1, tema: 'Disequazioni', d: 3,
  t: r`Risolvere $\sqrt{\log^2x-3\log x+2}>2(\log x-1)$, dove $\log$ è il logaritmo naturale. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Esistenza: $x>0$. Poni $t=\log x$: $\sqrt{t^2-3t+2}>2(t-1)$.`,
           r`La radice esiste per $t\le1$ o $t\ge2$. Per $t\le1$ il secondo membro è $\le0$: basta capire quando la radice è $>0$.`,
           r`Per $t\ge2$ entrambi i membri sono $\ge0$: eleva al quadrato.` ],
  sol: r`Esistenza del logaritmo: $x>0$. Con $t=\log x$: $\sqrt{t^2-3t+2}>2(t-1)$.<br><br>
<strong>Esistenza della radice:</strong> $(t-1)(t-2)\ge0\iff t\le1\vee t\ge2$, cioè $0\lt x\le e$ oppure $x\ge e^2$.<br><br>
<strong>Caso $t\le1$.</strong> Il secondo membro è $\le0$ e la radice è $\ge0$, nulla solo per $t=1$: la disuguaglianza è vera per $t\lt 1$ ($0\lt x\lt e$) e falsa per $t=1$ ($x=e$, dove diventa $0>0$).<br><br>
<strong>Caso $t\ge2$.</strong> Entrambi i membri sono $\ge0$: $t^2-3t+2>4(t-1)^2\iff3t^2-5t+2\lt 0\iff\frac23\lt t\lt 1$, incompatibile con $t\ge2$.<br><br>
$$\boxed{0\lt x\lt e.}$$
<em>Controllo:</em> $x=e^3$, $t=3$: $\sqrt2\approx1{,}41>4$ è falso ✓. $\blacksquare$` },

{ id: 'E1.19', sez: 1, tema: 'Disequazioni', d: 2,
  t: r`Risolvere $\log_2(\arctan x+4)\ge\cos^2x$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Non si risolve con i conti: si stimano i due membri.`,
           r`$\arctan x>-\frac\pi2$ per ogni $x$. Quanto vale almeno $\arctan x+4$?`,
           r`$\log_2$ è crescente e $\cos^2x\le1$.` ],
  sol: r`<strong>Dominio.</strong> Serve $\arctan x+4>0$, e poiché $\arctan x>-\frac\pi2$: $\arctan x+4>4-\frac\pi2=\frac12(8-\pi)>0$. Il dominio è tutto $\R$.<br><br>
<strong>Stima.</strong> $\log_2$ è strettamente crescente, e $4-\frac\pi2>4-2=2$, quindi per ogni $x$
$$\log_2(\arctan x+4)>\log_2\!\left(4-\frac\pi2\right)>\log_2 2=1\ge\cos^2x.$$
$$\boxed{\text{vera per ogni }x\in\R.}$$
<em>Morale:</em> quando compaiono funzioni diverse (logaritmo, arcotangente, coseno) che non si possono «mescolare», si cerca una costante che separi i due membri. $\blacksquare$` },

{ id: 'E1.20', sez: 1, tema: 'Insieme di definizione', d: 3,
  t: r`Determinare l'insieme di definizione di $f(x)=\dfrac{\left[\log\left(\sqrt x+\sqrt{|1-x|}\right)\right]^{3/4}}{e^{\sin(x^2)}}$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Elenca le condizioni: radice di $x$, argomento del logaritmo, base della potenza $\frac34$, denominatore.`,
           r`$(\dots)^{3/4}=\sqrt[4]{(\dots)^3}$ richiede base $\ge0$ ($q=4$ pari): $\log(\dots)\ge0\iff\sqrt x+\sqrt{|1-x|}\ge1$.`,
           r`Scrivi $\sqrt{|1-x|}\ge1-\sqrt x$ e distingui $x>1$, $x=1$, $0\le x\lt 1$.` ],
  sol: r`<strong>Condizioni:</strong> $x\ge0$; $\sqrt x+\sqrt{|1-x|}>0$; $\log\left(\sqrt x+\sqrt{|1-x|}\right)\ge0$ (potenza $\frac34$, cioè radice quarta); $e^{\sin(x^2)}\ne0$.<br>
L'ultima è sempre vera; la seconda vale per ogni $x\ge0$, perché i due addendi sono $\ge0$ e non si annullano insieme. Resta $\sqrt x+\sqrt{|1-x|}\ge1$, cioè $\sqrt{|1-x|}\ge1-\sqrt x$.
<ul><li>$x>1$: il secondo membro è $\lt 0$, vera.</li><li>$x=1$: $0\ge0$, vera.</li>
<li>$0\le x\lt 1$: entrambi i membri sono $\ge0$, si eleva al quadrato: $1-x\ge1-2\sqrt x+x\iff2\sqrt x(\sqrt x-1)\le0$, vera perché $\sqrt x\ge0$ e $\sqrt x-1\lt 0$.</li></ul>
$$\boxed{\text{dom}\,f=[0,+\infty).}$$ $\blacksquare$` },

{ id: 'E1.21', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\{\log(1+3x):\ x\in\R,\ |x-2|\le\sqrt x\}$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Prima risolvi $|x-2|\le\sqrt x$ (con $x\ge0$): entrambi i membri sono $\ge0$.`,
           r`Viene un intervallo chiuso. Su di esso $x\mapsto\log(1+3x)$ è composizione di funzioni crescenti.` ],
  sol: r`$|x-2|\le\sqrt x$, con $x\ge0$: elevando al quadrato, $x^2-5x+4\le0\iff(x-1)(x-4)\le0\iff1\le x\le4$. Lì $1+3x>0$, quindi il logaritmo è definito.<br><br>
$g(x)=1+3x$ è strettamente crescente e $\log$ pure: la composta $\log(1+3x)$ è strettamente crescente su $[1,4]$. Quindi
$$\min S=\inf S=\log4,\qquad \max S=\sup S=\log13.$$ $\blacksquare$` },

{ id: 'E1.22', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\left\{x\in\R:\ x>0,\ \cos\frac1x=0\right\}$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`$\cos t=0\iff t=\frac\pi2+k\pi$. Ricava $x$.`,
           r`Con $x>0$ restano $x=\frac{2}{\pi(1+2k)}$ con $k\in\N$: una successione decrescente.`,
           r`Per l'$\inf$: dato $\eps>0$, trova $k$ con $\frac2{\pi(1+2k)}\lt\eps$.` ],
  sol: r`$\cos\frac1x=0\iff\frac1x=\frac\pi2+k\pi\iff x=\frac{2}{\pi(1+2k)}$, $k\in\Z$; con $x>0$ servono $k\in\N$. Quindi $S=\{a_k\}_{k\in\N}$ con $a_k=\frac2{\pi(1+2k)}$, strettamente decrescente.<br><br>
<strong>Massimo:</strong> $\max S=\sup S=a_0=\frac2\pi$.<br>
<strong>Estremo inferiore: $0$.</strong> (1) $0\lt x$ per ogni $x\in S$. (2) Dato $\eps>0$: $\frac2{\pi(1+2m)}\lt\eps\iff m>\frac12\left(\frac2{\pi\eps}-1\right)$, e un tale $m\in\N$ esiste. Quindi nessun $\eps>0$ è un minorante.<br>
<strong>Minimo:</strong> non esiste, perché $0\notin S$. $\blacksquare$` },

{ id: 'E1.23', sez: 1, tema: 'Estremo superiore', d: 1,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\left\{x\in\R:\ \log x\ge\sqrt[3]{\sin x}\right\}\cap[e,+\infty)$. <span class="small muted">(Esercitazione 1)</span>`,
  hints: [ r`Non serve risolvere la disuguaglianza: su $[e,+\infty)$ quanto vale almeno $\log x$?`,
           r`E quanto vale al più $\sqrt[3]{\sin x}$?` ],
  sol: r`Per $x\ge e$: $\log x\ge1$. Per ogni $x$: $\sin x\le1$, quindi $\sqrt[3]{\sin x}\le1$. Allora $\log x\ge1\ge\sqrt[3]{\sin x}$ su tutto $[e,+\infty)$, e $S=[e,+\infty)$.
$$\min S=\inf S=e,\qquad\sup S=+\infty,\ \text{nessun massimo}.$$ $\blacksquare$` },

{ id: 'E1.24', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\{a\in\R:\ \log(x^2-2ax+a)\ \text{è definita per ogni }x\in\R\}$. <span class="small muted">(Esercitazione 1, svolto nell'Esercitazione 2)</span>`,
  hints: [ r`Serve $x^2-2ax+a>0$ per ogni $x$: una parabola rivolta verso l'alto sempre positiva.`,
           r`Quando succede? Guarda il discriminante.` ],
  sol: r`Serve $x^2-2ax+a>0$ per ogni $x\in\R$: la parabola è rivolta verso l'alto, quindi ciò accade se e solo se $\Delta=4a^2-4a=4a(a-1)\lt 0\iff0\lt a\lt 1$.
$$S=(0,1):\quad\sup S=1,\quad\inf S=0,\quad\text{né massimo né minimo}.$$
<em>Controllo:</em> per $a=0$ si ha $x^2$, che si annulla in $0$; per $a=1$ si ha $(x-1)^2$, nulla in $1$: gli estremi sono davvero esclusi. $\blacksquare$` },

{ id: 'E1.25', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\left\{x\in\R\setminus\{\pm2\}:\ \dfrac{2x+1}{x-2}-\dfrac{5}{2(x+2)}\lt\dfrac12\right\}$. <span class="small muted">(Esercitazione 1, svolto nell'Esercitazione 2)</span>`,
  hints: [ r`Porta tutto a sinistra e fai il denominatore comune $2(x-2)(x+2)$.`,
           r`Il numeratore viene $3x^2+5x+18$: che segno ha?` ],
  sol: r`Portando tutto a primo membro, con denominatore comune $2(x-2)(x+2)$, il numeratore è
$$2(2x+1)(x+2)-5(x-2)-(x-2)(x+2)=3x^2+5x+18.$$
Il suo discriminante è $25-216\lt 0$: è sempre positivo. La disuguaglianza equivale quindi a $(x-2)(x+2)\lt 0\iff-2\lt x\lt 2$.
$$S=(-2,2):\quad\sup S=2,\quad\inf S=-2,\quad\text{né massimo né minimo}.$$ $\blacksquare$` },

{ id: 'E1.26', sez: 1, tema: 'Estremo superiore', d: 3,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\{x\in\Q:\ x\ge-1,\ x^2-2\le(2-x)(x+\sqrt2)\}$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Prima in $\R$: $(x+\sqrt2)(x-\sqrt2)\le(2-x)(x+\sqrt2)$. Raccogli $x+\sqrt2$.`,
           r`In $\R$ viene $[-\sqrt2,\,1+\frac{\sqrt2}2]$. Poi interseca con $[-1,+\infty)$ e con $\Q$.`,
           r`Il $\sup$ è un elemento di $S$? Per rispondere: $1+\frac{\sqrt2}2$ è razionale?` ],
  sol: r`In $\R$: $(x+\sqrt2)(x-\sqrt2)-(2-x)(x+\sqrt2)\le0\iff(x+\sqrt2)(2x-2-\sqrt2)\le0\iff-\sqrt2\le x\le1+\frac{\sqrt2}2$.<br>
Intersecando: $S=\left[-1,\,1+\frac{\sqrt2}2\right]\cap\Q$.<br><br>
<ul><li>$\inf S=-1$, e $-1\in\Q$: $\min S=-1$.</li>
<li>$\sup S=1+\frac{\sqrt2}2$ (i razionali sono densi, quindi se ne trovano vicini quanto si vuole). Ma $1+\frac{\sqrt2}2\notin\Q$: altrimenti $2\left(1+\frac{\sqrt2}2\right)-2=\sqrt2$ sarebbe razionale, assurdo. Quindi <strong>il massimo non esiste</strong>.</li></ul>
<em>Morale:</em> in $\Q$ un insieme limitato può non avere massimo anche se in $\R$ ce l'avrebbe: è l'incompletezza di $\Q$. $\blacksquare$` },

{ id: 'E1.27', sez: 1, tema: 'Estremo superiore', d: 2,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\{x\in\R:\ x\lt 0,\ |3x+1|\ge|2-2x|\}$. <span class="small muted">(Esercitazione 2, soluzione degli esercizi assegnati)</span>`,
  hints: [ r`Con due valori assoluti, i due membri sono $\ge0$: si può elevare al quadrato.`,
           r`Viene $5x^2+14x-3\ge0$. Poi interseca con $x\lt 0$.` ],
  sol: r`Entrambi i membri sono $\ge0$: $(3x+1)^2\ge(2-2x)^2\iff5x^2+14x-3\ge0\iff x\le-3\ \vee\ x\ge\frac15$.<br>
<span class="small muted">Il tutor arriva allo stesso risultato dividendo per $|2-2x|$ e studiando $\left|\frac{3x+1}{2-2x}\right|\ge1$; il quadrato è più rapido.</span><br><br>
Con $x\lt 0$: $S=(-\infty,-3]$.
$$\max S=\sup S=-3,\qquad\inf S=-\infty,\ \text{nessun minimo}.$$
<em>Controllo:</em> $x=-3$: $|-8|=8\ge|8|=8$ ✓; $x=-1$: $2\ge4$ è falso ✓. $\blacksquare$` },

{ id: 'E1.28', sez: 1, tema: 'Estremo superiore', d: 3,
  t: r`Trovare $\sup$, $\inf$, ed eventualmente $\max$ e $\min$, di $S=\{a\in\R:\ a-a|x|\le|x-1|\ \ \forall x\in\R\}$. <span class="small muted">(Esercitazione 2, soluzione degli esercizi assegnati)</span>`,
  hints: [ r`Scrivi la condizione come $a(1-|x|)\le|x-1|$ e prova valori particolari di $x$: $x=0$ e $|x|$ grande.`,
           r`Da $x=0$ viene $a\le1$; facendo crescere $|x|$ viene $a\ge-1$.`,
           r`Poi verifica che ogni $a\in[-1,1]$ va bene, separando $|x|\le1$ e $|x|>1$.` ],
  sol: r`La condizione è $a(1-|x|)\le|x-1|$ per ogni $x$.<br><br>
<strong>Condizioni necessarie.</strong> Con $x=0$: $a\le1$. Con $x>1$: $-a(x-1)\le x-1$, cioè $a\ge-1$.<br><br>
<strong>Sono sufficienti.</strong> Sia $a\in[-1,1]$.
<ul><li>Se $|x|\le1$: $1-|x|\ge0$, quindi $a(1-|x|)\le1-|x|\le|1-x|$ (disuguaglianza triangolare: $1\le|1-x|+|x|$).</li>
<li>Se $|x|>1$: $a(1-|x|)=-a(|x|-1)\le|x|-1\le|x-1|$.</li></ul>
$$S=[-1,1]:\quad\max S=\sup S=1,\quad\min S=\inf S=-1.$$
<span class="small muted">Il tutor lo risolve confrontando i grafici di $|x-1|$ e di $a(1-|x|)$ al variare di $a$: stesso risultato.</span> $\blacksquare$` },

{ id: 'E1.29', sez: 1, tema: 'Numeri complessi', d: 1,
  t: r`Scrivere in forma algebrica $(2+3i)^2$, $\dfrac{3-i}{3+i}$ e $\dfrac{(1+i)^2}{1-i}$; calcolare $i^{22}$ e $i^{1361}$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Per il quoziente si moltiplica sopra e sotto per il coniugato del denominatore.`,
           r`Le potenze di $i$ si ripetono ogni $4$: scrivi l'esponente come $4k+r$.` ],
  sol: r`$(2+3i)^2=4+12i+9i^2=-5+12i$.<br>
$\dfrac{3-i}{3+i}=\dfrac{(3-i)^2}{9+1}=\dfrac{8-6i}{10}=\dfrac45-\dfrac35i$.<br>
$\dfrac{(1+i)^2}{1-i}=\dfrac{2i}{1-i}=\dfrac{2i(1+i)}{2}=i+i^2=-1+i$.<br><br>
<strong>Potenze di $i$:</strong> $i^0=1$, $i^1=i$, $i^2=-1$, $i^3=-i$, poi si ripete. Con $m=4k+r$, $r\in\{0,1,2,3\}$: $i^m=(i^4)^k\,i^r=i^r$.<br>
$22=5\cdot4+2\Rightarrow i^{22}=i^2=-1$; $\ 1361=340\cdot4+1\Rightarrow i^{1361}=i$.<br>
<em>Potenze negative:</em> $i^{-1}=\frac1i=\frac{\bar i}{|i|^2}=-i$. $\blacksquare$` },

{ id: 'E1.30', sez: 1, tema: 'Numeri complessi', d: 1,
  t: r`Calcolare il modulo di $z=-2i(3+i)(2+4i)(1+i)$ e di $w=\dfrac{(3+4i)(-1+2i)}{(-1-i)(3-i)}$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Non moltiplicare: il modulo di un prodotto è il prodotto dei moduli.`,
           r`E il modulo di un quoziente è il quoziente dei moduli.` ],
  sol: r`$|z|=|-2i|\cdot|3+i|\cdot|2+4i|\cdot|1+i|=2\cdot\sqrt{10}\cdot\sqrt{20}\cdot\sqrt2=2\cdot\sqrt2\sqrt5\cdot2\sqrt5\cdot\sqrt2=\boxed{40}$.<br><br>
$|w|=\dfrac{|3+4i|\,|-1+2i|}{|-1-i|\,|3-i|}=\dfrac{5\sqrt5}{\sqrt2\sqrt{10}}=\dfrac{5\sqrt5}{2\sqrt5}=\boxed{\dfrac52}$. $\blacksquare$` },

{ id: 'E1.31', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Risolvere in $\C$, in forma algebrica, $z\bar z-z+\dfrac i4=0$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Con $z=a+ib$: $z\bar z=a^2+b^2$.`,
           r`Un numero complesso è nullo se e solo se parte reale e parte immaginaria sono nulle: viene un sistema reale.` ],
  sol: r`Con $z=a+ib$: $a^2+b^2-a-ib+\frac i4=0\iff(a^2+b^2-a)+i\left(\frac14-b\right)=0$, cioè
$$\begin{cases}a^2+b^2-a=0\\ \frac14-b=0\end{cases}\Longrightarrow b=\frac14,\quad a^2-a+\frac1{16}=0\Longrightarrow a=\frac12\pm\frac{\sqrt3}4.$$
$$\boxed{z_{1,2}=\left(\frac12\pm\frac{\sqrt3}4\right)+\frac14\,i.}$$ $\blacksquare$` },

{ id: 'E1.32', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Scrivere in forma trigonometrica ed esponenziale $z=i$ e $z=\dfrac{1}{-3+3i}$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Per il secondo conviene passare dal reciproco: $w=-3+3i$, e $\frac1w=\frac{\bar w}{|w|^2}$.`,
           r`Il coniugato ha lo stesso modulo e argomento opposto.` ],
  sol: r`$i=1\cdot\left[\cos\frac\pi2+i\sin\frac\pi2\right]=e^{i\pi/2}$.<br><br>
$w=-3+3i$: $|w|=3\sqrt2$ e $\arg w=\frac34\pi$ (II quadrante). Allora
$$\frac1w=\frac{\bar w}{|w|^2}=\frac{3\sqrt2\,e^{-i\frac34\pi}}{18}=\frac{1}{3\sqrt2}\left[\cos\left(-\tfrac34\pi\right)+i\sin\left(-\tfrac34\pi\right)\right]=\frac{1}{3\sqrt2}\,e^{-i\frac34\pi}.$$
<span class="small muted">Con la convenzione del corso, l'argomento <em>principale</em> sta in $\left[-\frac\pi2,\frac32\pi\right)$: è $\frac54\pi$, che individua lo stesso numero. Come forma trigonometrica va bene qualunque argomento.</span><br>
<em>Controllo:</em> $\frac1{-3+3i}=\frac{-3-3i}{18}=-\frac16-\frac16i$, e $\frac{1}{3\sqrt2}\cos\left(-\frac34\pi\right)=-\frac16$ ✓. $\blacksquare$` },

{ id: 'E1.33', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Dato $z=\dfrac{\sqrt3}2-\dfrac i2$, calcolare $z^6$ e $z^{22}$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Scrivi $z$ in forma trigonometrica: $|z|=1$, e un argomento è $-\frac\pi6$.`,
           r`De Moivre per $z^6$. Per $z^{22}$ usa $22=3\cdot6+4$.` ],
  sol: r`$|z|=1$ e $z=\cos\left(-\frac\pi6\right)+i\sin\left(-\frac\pi6\right)$. Per de Moivre
$$z^6=\cos(-\pi)+i\sin(-\pi)=-1.$$
$$z^{22}=(z^6)^3\,z^4=(-1)^3z^4=-\left[\cos\left(-\tfrac23\pi\right)+i\sin\left(-\tfrac23\pi\right)\right]=-\left[-\tfrac12-\tfrac{\sqrt3}2i\right]=\boxed{\tfrac12+\tfrac{\sqrt3}2\,i=e^{i\pi/3}}.$$
<em>Controllo diretto:</em> $22\cdot\left(-\frac\pi6\right)=-\frac{11}3\pi\equiv\frac\pi3$ a meno di $4\pi$ ✓. $\blacksquare$` },

{ id: 'E1.34', sez: 1, tema: 'Numeri complessi', d: 3,
  t: r`Risolvere in $\C$: $\dfrac{i}{z^2}=(1+i)\,\bar z\,|z|$. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Serve $z\ne0$. Forma esponenziale: $z=\rho e^{i\theta}$, $i=e^{i\pi/2}$, $1+i=\sqrt2e^{i\pi/4}$.`,
           r`Uguaglia i moduli e gli argomenti (questi a meno di $2k\pi$).` ],
  sol: r`Con $z=\rho e^{i\theta}$, $\rho>0$:
$$\frac{e^{i\pi/2}}{\rho^2e^{2i\theta}}=\sqrt2e^{i\pi/4}\cdot\rho e^{-i\theta}\cdot\rho\iff e^{i(\frac\pi2-2\theta)}=\sqrt2\rho^4e^{i(\frac\pi4-\theta)}.$$
<strong>Moduli:</strong> $\sqrt2\rho^4=1\Rightarrow\rho=2^{-1/8}$. <strong>Argomenti:</strong> $\frac\pi2-2\theta=\frac\pi4-\theta+2k\pi\Rightarrow\theta=\frac\pi4-2k\pi$: un solo numero complesso.
$$\boxed{z=\frac{e^{i\pi/4}}{\sqrt[8]2}=\frac{1+i}{\sqrt[8]{2^5}}.}$$ $\blacksquare$` },

{ id: 'E1.35', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`(Prima prova in itinere 2018.) Risolvere in $\C$ $(z+\bar z)(z^6+11i)=0$ e rappresentare le soluzioni. <span class="small muted">(Esercitazione 2)</span>`,
  hints: [ r`Un prodotto è nullo se e solo se lo è uno dei fattori: unisci le soluzioni dei due.`,
           r`$z+\bar z=2\,\Real z$. E $z^6=-11i$: radici seste di $11e^{i\frac32\pi}$.` ],
  sol: r`<strong>$z+\bar z=0$</strong> $\iff\Real z=0$: tutto l'<strong>asse immaginario</strong>.<br><br>
<strong>$z^6=-11i$.</strong> $|-11i|=11$, $\arg(-11i)=\frac32\pi$. Per la formula delle radici:
$$z_k=\sqrt[6]{11}\left[\cos\left(\frac\pi4+k\frac\pi3\right)+i\sin\left(\frac\pi4+k\frac\pi3\right)\right],\quad k=0,\dots,5,$$
cioè gli argomenti $\frac\pi4,\frac7{12}\pi,\frac{11}{12}\pi,\frac54\pi,\frac{19}{12}\pi,\frac{23}{12}\pi$: i vertici di un <strong>esagono regolare</strong> sulla circonferenza di raggio $\sqrt[6]{11}$.<br><br>
Le soluzioni sono l'asse immaginario unito ai sei vertici. $\blacksquare$` },

{ id: 'E1.36', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Risolvere in $\C$: $(z-2)^3=-i$. <span class="small muted">(Esercitazione 2, svolto nell'Esercitazione 3)</span>`,
  hints: [ r`Poni $w=z-2$: le soluzioni di $w^3=-i$ sono le radici terze di $-i=e^{-i\pi/2}$.`,
           r`Poi torna a $z=w+2$: è una traslazione di $2$ verso destra.` ],
  sol: r`$w^3=-i=e^{-i\pi/2}$: $w_k=\cos\left(-\frac\pi6+\frac{2\pi}3k\right)+i\sin\left(-\frac\pi6+\frac{2\pi}3k\right)$, $k=0,1,2$:
$$w_0=\frac{\sqrt3}2-\frac12i,\qquad w_1=i,\qquad w_2=-\frac{\sqrt3}2-\frac12i.$$
Con $z=w+2$:
$$\boxed{z_0=\frac{4+\sqrt3-i}{2},\qquad z_1=2+i,\qquad z_2=\frac{4-\sqrt3-i}{2}.}$$
Sono i vertici di un triangolo equilatero sulla circonferenza di centro $2$ e raggio $1$.<br>
<em>Controllo:</em> $(z_1-2)^3=i^3=-i$ ✓. $\blacksquare$` },

{ id: 'E1.37', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Risolvere in $\C$: $z^2=\bar z^{\,3}$. <span class="small muted">(Esercitazione 2, svolto nell'Esercitazione 3)</span>`,
  hints: [ r`Forma esponenziale: $z=\rho e^{i\theta}$ e $\bar z=\rho e^{-i\theta}$.`,
           r`Moduli: $\rho^2=\rho^3$, quindi $\rho=0$ o $\rho=1$. Argomenti: $2\theta=-3\theta+2k\pi$.` ],
  sol: r`$\rho^2e^{2i\theta}=\rho^3e^{-3i\theta}$: $\rho^2=\rho^3\Rightarrow\rho=0$ (cioè $z=0$) o $\rho=1$; e $5\theta=2k\pi\Rightarrow\theta=\frac{2k\pi}5$.
$$\boxed{z=0\quad\text{e}\quad z_k=e^{\frac{2k\pi}5i},\ k=0,1,2,3,4:}$$
l'origine e le cinque radici quinte dell'unità, vertici di un pentagono regolare. $\blacksquare$` },

{ id: 'E1.38', sez: 1, tema: 'Numeri complessi', d: 3,
  t: r`Risolvere in $\C$: $(z+\bar z)\left(\dfrac1{z^2}+2z^2-i\sqrt3\,\dfrac{\bar z}{z}\right)=0$. <span class="small muted">(Esercitazione 2, svolto nell'Esercitazione 3)</span>`,
  hints: [ r`Serve $z\ne0$. Primo fattore: $z+\bar z=0$.`,
           r`Secondo: moltiplica per $z^2$ e usa $z\bar z=|z|^2$: $2z^4=-1+\sqrt3|z|^2i$.`,
           r`In forma esponenziale uguaglia i moduli: $2\rho^4=\sqrt{1+3\rho^4}$. Con $t=\rho^4$ è un'equazione di secondo grado.` ],
  sol: r`Serve $z\ne0$.<br>
<strong>Primo fattore:</strong> $z+\bar z=2\,\Real z=0$: l'asse immaginario <strong>senza l'origine</strong>.<br><br>
<strong>Secondo fattore.</strong> Moltiplicando per $z^2$: $1+2z^4-i\sqrt3|z|^2=0$, cioè $2z^4=-1+\sqrt3\rho^2i$. Moduli: $2\rho^4=\sqrt{1+3\rho^4}\Rightarrow4\rho^8=1+3\rho^4$; con $t=\rho^4$: $4t^2-3t-1=0\Rightarrow t=1$ (l'altra, $-\frac14$, è negativa). Quindi $\rho=1$ e $2e^{4i\theta}=-1+\sqrt3i=2e^{i\frac23\pi}$ (II quadrante: $\arctan(-\sqrt3)+\pi=\frac23\pi$).<br>
$4\theta=\frac23\pi+2k\pi\Rightarrow\theta=\frac\pi6+k\frac\pi2$, $k=0,1,2,3$:
$$z_0=\tfrac{\sqrt3}2+\tfrac12i,\quad z_1=-\tfrac12+\tfrac{\sqrt3}2i,\quad z_2=-z_0,\quad z_3=-z_1.$$
Soluzioni: l'asse immaginario privato dell'origine, più i quattro vertici del quadrato. $\blacksquare$` },

{ id: 'E1.39', sez: 1, tema: 'Numeri complessi', d: 3,
  t: r`Risolvere in $\C$: $z^2+\dfrac i{z^2}=-\dfrac{\bar z^{\,2}}{2}$. <span class="small muted">(Esercitazione 2, svolto nell'Esercitazione 3)</span>`,
  hints: [ r`Moltiplica per $z^2$ ($z\ne0$) e usa $z^2\bar z^2=|z|^4$: $z^4=-\frac{|z|^4}2-i$.`,
           r`Uguaglia i moduli: $\rho^4=\sqrt{\frac{\rho^8}4+1}$.`,
           r`Trovato $\rho$, il secondo membro è un numero preciso: scrivilo in forma esponenziale e prendi le radici quarte.` ],
  sol: r`Moltiplicando per $z^2$: $z^4+i=-\frac{|z|^4}2$, cioè $z^4=w:=-\frac{\rho^4}2-i$.<br>
<strong>Moduli:</strong> $\rho^4=\sqrt{\frac{\rho^8}4+1}\Rightarrow\frac34\rho^8=1\Rightarrow\rho=\left(\frac43\right)^{1/8}$.<br>
Allora $w=-\frac1{\sqrt3}-i$, con $|w|=\frac2{\sqrt3}$ e argomento $\arctan\sqrt3+\pi=\frac43\pi$ (III quadrante).<br>
<strong>Argomenti:</strong> $4\theta=\frac43\pi+2k\pi\Rightarrow\theta=\frac\pi3+k\frac\pi2$.
$$\boxed{z_k=\left(\tfrac43\right)^{1/8}e^{i\left(\frac\pi3+k\frac\pi2\right)},\quad k=0,1,2,3,}$$
con $z_2=-z_0$ e $z_3=-z_1$. $\blacksquare$` },

{ id: 'E1.40', sez: 1, tema: 'Numeri complessi', d: 2,
  t: r`Rappresentare nel piano complesso:
<ol><li>$A=\left\{2\le|z|\le3,\ \frac\pi6\le\arg z\le\frac\pi3\right\}$ e $B=\left\{\frac{-1+i}{\sqrt2}\,z:\ z\in A\right\}$;</li>
<li>$A=\{0\le\Real z\le1,\ 0\le\Imag z\le1\}$ e $B=\{iz+1+i:\ z\in A\}$;</li>
<li>$A=\{(\Real z-2)^2+(\Imag z+1)^2=1\}$, $B=\{3z:\ z\in A\}$, $C=\left\{\frac1i\,w+2:\ w\in B\right\}$.</li></ol>
<span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`Moltiplicare per $e^{i\varphi}$ ruota di $\varphi$; per un reale $r>0$ dilata; sommare una costante trasla.`,
           r`$\frac{-1+i}{\sqrt2}=e^{i\frac34\pi}$, $\ i=e^{i\pi/2}$, $\ \frac1i=-i=e^{-i\pi/2}$.` ],
  sol: r`<strong>1.</strong> $A$ è uno spicchio di corona circolare fra i raggi $2$ e $3$ e gli angoli $\frac\pi6$, $\frac\pi3$. Poiché $\frac{-1+i}{\sqrt2}=e^{i\frac34\pi}$ ha modulo $1$, $B$ è $A$ <strong>ruotato di $\frac34\pi$</strong>: stessi raggi, angoli fra $\frac{11}{12}\pi$ e $\frac{13}{12}\pi$.<br><br>
<strong>2.</strong> $A$ è il quadrato $[0,1]\times[0,1]$. Moltiplicare per $i$ ruota di $\frac\pi2$ in senso antiorario: $[-1,0]\times[0,1]$; $+1$ trasla a destra: $[0,1]\times[0,1]$; $+i$ trasla in alto: $B=[0,1]\times[1,2]$.<br><br>
<strong>3.</strong> $A$ è la circonferenza di centro $P=2-i$ e raggio $1$. $B$: moltiplicare per $3$ dilata, quindi centro $3P=6-3i$ e raggio $3$. $C$: $\frac1i=-i$ ruota di $\frac\pi2$ in senso <strong>orario</strong> e poi $+2$ trasla: centro $-i(6-3i)+2=-1-6i$, raggio $3$.<br>
<em>Controllo:</em> il centro si trasforma come un punto qualsiasi: $-i\cdot6+(-i)(-3i)+2=-6i-3+2$ ✓. $\blacksquare$` },

/* ======================= SEZIONE 2 ======================= */
{ id: 'E2.1', sez: 2, tema: 'Limiti di successioni', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}\frac{3n^{2}+2n-1}{n^{2}-5n+4}$.`,
  hints: [ r`È una forma $\frac{\infty}{\infty}$: raccogli il termine dominante sopra e sotto.`,
           r`Il termine dominante è $n^2$ in entrambi.` ],
  sol: r`Forma indeterminata $\frac\infty\infty$. Raccogliamo $n^{2}$:
$$\frac{3n^{2}+2n-1}{n^{2}-5n+4}=\frac{n^{2}\left(3+\frac2n-\frac1{n^{2}}\right)}{n^{2}\left(1-\frac5n+\frac4{n^{2}}\right)}=\frac{3+\frac2n-\frac1{n^{2}}}{1-\frac5n+\frac4{n^{2}}}\longrightarrow\frac{3+0-0}{1-0+0}=3.$$
$$\boxed{\,\lim=3\,}$$
<em>Regola generale:</em> per un quoziente di polinomi di gradi $p$ e $q$, il limite è $0$ se $p\lt q$, $\pm\infty$ se $p>q$, e il rapporto dei coefficienti direttivi se $p=q$. $\blacksquare$` },

{ id: 'E2.2', sez: 2, tema: 'Limiti di successioni', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^{2}+n}-n\right)$.`,
  hints: [ r`È una forma $\infty-\infty$: non si può concludere direttamente.`,
           r`Razionalizza moltiplicando e dividendo per $\sqrt{n^2+n}+n$.`,
           r`Dopo la razionalizzazione resta $\frac{n}{\sqrt{n^2+n}+n}$: raccogli $n$.` ],
  sol: r`Forma indeterminata $\infty-\infty$. Razionalizziamo:
$$\sqrt{n^{2}+n}-n=\frac{\left(\sqrt{n^{2}+n}-n\right)\left(\sqrt{n^{2}+n}+n\right)}{\sqrt{n^{2}+n}+n}=\frac{(n^{2}+n)-n^{2}}{\sqrt{n^{2}+n}+n}=\frac{n}{\sqrt{n^{2}+n}+n}.$$
Raccogliamo ora $n$ al denominatore (per $n>0$, $\sqrt{n^2+n}=n\sqrt{1+\frac1n}$):
$$\frac{n}{n\left(\sqrt{1+\frac1n}+1\right)}=\frac{1}{\sqrt{1+\frac1n}+1}\longrightarrow\frac{1}{\sqrt1+1}=\frac12.$$
$$\boxed{\,\lim=\tfrac12\,}$$
<em>Metodo alternativo (o-piccoli):</em> $\sqrt{n^2+n}=n\sqrt{1+\frac1n}=n\left(1+\frac{1}{2n}+o\!\left(\frac1n\right)\right)=n+\frac12+o(1)$, da cui la differenza tende a $\frac12$. $\blacksquare$` },

{ id: 'E2.3', sez: 2, tema: 'Gerarchia degli infiniti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n^{3}+2^{n}}{3^{n}-n^{2}}$.`,
  hints: [ r`Usa la gerarchia: $n^\alpha\ll a^n$. Qual è il termine dominante sopra? E sotto?`,
           r`Sopra domina $2^n$, sotto domina $3^n$. Raccoglili.`,
           r`Resta essenzialmente $\left(\frac23\right)^n\to0$.` ],
  sol: r`Per la gerarchia degli infiniti $n^{3}\ll2^{n}$ e $n^{2}\ll3^{n}$. Raccogliamo i termini dominanti:
$$\frac{n^{3}+2^{n}}{3^{n}-n^{2}}=\frac{2^{n}\left(\frac{n^{3}}{2^{n}}+1\right)}{3^{n}\left(1-\frac{n^{2}}{3^{n}}\right)}=\left(\frac23\right)^{n}\cdot\frac{\frac{n^{3}}{2^{n}}+1}{1-\frac{n^{2}}{3^{n}}}.$$
Poiché $\frac{n^{3}}{2^{n}}\to0$ e $\frac{n^{2}}{3^{n}}\to0$, il secondo fattore tende a $\frac{0+1}{1-0}=1$; inoltre $\left(\frac23\right)^{n}\to0$ perché $\left|\frac23\right|<1$. Per l'algebra dei limiti:
$$\boxed{\,\lim=0\,}$$ $\blacksquare$` },

{ id: 'E2.4', sez: 2, tema: 'Numero e', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}\left(1+\frac{2}{n}\right)^{3n}$ e $\displaystyle\lim_{n\to\infty}\left(\frac{n+1}{n+3}\right)^{n}$.`,
  hints: [ r`Forma $1^{\infty}$: riconduci alla forma $\left(1+\frac1{m}\right)^{m}$.`,
           r`Per il primo: $\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac2n\right)^{n/2}\right]^{6}$.`,
           r`Per il secondo scrivi $\frac{n+1}{n+3}=1+\frac{-2}{n+3}$.` ],
  sol: r`<strong>Primo limite.</strong> Poniamo $m=\frac n2$ (cioè $\frac2n=\frac1m$):
$$\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac{2}{n}\right)^{\frac n2}\right]^{6}\longrightarrow e^{6},$$
perché $\left(1+\frac2n\right)^{n/2}\to e$ e la funzione $t\mapsto t^{6}$ è continua.<br><br>
<strong>Secondo limite.</strong>
$$\frac{n+1}{n+3}=\frac{(n+3)-2}{n+3}=1+\frac{-2}{n+3}.$$
Quindi
$$\left(1+\frac{-2}{n+3}\right)^{n}=\left[\left(1+\frac{-2}{n+3}\right)^{\frac{n+3}{-2}}\right]^{\frac{-2n}{n+3}}\longrightarrow e^{-2},$$
poiché la base tende a $e$ e l'esponente $\frac{-2n}{n+3}\to-2$.<br><br>
$$\boxed{\,e^{6}\quad\text{e}\quad e^{-2}\,}$$
<em>Regola pratica:</em> $\left(1+\frac{c}{n}\right)^{\alpha n}\to e^{\,\alpha c}$. $\blacksquare$` },

{ id: 'E2.5', sez: 2, tema: 'Due carabinieri', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{n^{2}+k}$.`,
  hints: [ r`Non puoi calcolare la somma esplicitamente: stima ogni addendo dall'alto e dal basso.`,
           r`Per $1\le k\le n$: $n^2+1\le n^2+k\le n^2+n$.`,
           r`La somma ha $n$ addendi, quindi è compresa fra $\frac{n}{n^2+n}$ e $\frac{n}{n^2+1}$.` ],
  sol: r`Per ogni $k$ con $1\le k\le n$ vale $n^{2}+1\le n^{2}+k\le n^{2}+n$, dunque, invertendo (tutti i termini sono positivi),
$$\frac{1}{n^{2}+n}\le\frac{1}{n^{2}+k}\le\frac{1}{n^{2}+1}.$$
Sommando su $k=1,\dots,n$ (sono $n$ addendi):
$$\underbrace{\frac{n}{n^{2}+n}}_{=:a_n}\;\le\;\sum_{k=1}^{n}\frac{1}{n^{2}+k}\;\le\;\underbrace{\frac{n}{n^{2}+1}}_{=:c_n}.$$
Ora
$$a_n=\frac{n}{n^{2}+n}=\frac{1}{n+1}\to0,\qquad c_n=\frac{n}{n^{2}+1}=\frac{\frac1n}{1+\frac1{n^{2}}}\to0.$$
Per il <strong>teorema dei due carabinieri</strong>,
$$\boxed{\,\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{n^{2}+k}=0\,}$$ $\blacksquare$` },

{ id: 'E2.6', sez: 2, tema: 'Successioni ricorsive', d: 3,
  t: r`Sia $a_0=0$ e $a_{n+1}=\sqrt{2+a_n}$ per $n\ge0$. Provare che $(a_n)$ converge e calcolarne il limite.`,
  hints: [ r`Strategia standard: dimostra per induzione che è <strong>limitata</strong> (per esempio $0\le a_n<2$), poi che è <strong>crescente</strong>.`,
           r`Una volta stabilita la convergenza a un certo $L$, passa al limite nella relazione ricorsiva.`,
           r`Al limite: $L=\sqrt{2+L}$, cioè $L^2-L-2=0$. Scarta la radice negativa.` ],
  sol: r`<strong>Passo 1: limitatezza.</strong> Proviamo per induzione che $0\le a_n<2$ per ogni $n$.<br>
Base: $a_0=0\in[0,2)$. Passo: se $0\le a_n<2$, allora $2\le 2+a_n<4$, quindi $$\sqrt2\le a_{n+1}=\sqrt{2+a_n}<2,$$ e in particolare $0\le a_{n+1}<2$. ✓<br><br>
<strong>Passo 2: monotonia.</strong> Proviamo che $a_{n+1}\ge a_n$. Poiché $a_n\ge0$,
$$a_{n+1}\ge a_n\iff \sqrt{2+a_n}\ge a_n\iff 2+a_n\ge a_n^{2}\iff a_n^{2}-a_n-2\le0\iff (a_n-2)(a_n+1)\le0,$$
che è vera perché $0\le a_n<2$ implica $a_n-2<0$ e $a_n+1>0$. Dunque $(a_n)$ è crescente. ✓<br><br>
<strong>Passo 3: convergenza.</strong> $(a_n)$ è crescente e limitata superiormente: per il teorema sulla <em>regolarità delle successioni monotòne</em> converge a un limite finito $L=\sup_n a_n\in[0,2]$.<br><br>
<strong>Passo 4: calcolo del limite.</strong> Passando al limite in $a_{n+1}=\sqrt{2+a_n}$ (lecito: $(a_{n+1})$ è una traslazione di $(a_n)$, quindi ha lo stesso limite, e $t\mapsto\sqrt{2+t}$ è continua):
$$L=\sqrt{2+L}\ \Longrightarrow\ L^{2}=2+L\ \Longrightarrow\ L^{2}-L-2=0\ \Longrightarrow\ L\in\{2,-1\}.$$
Poiché $a_n\ge0$ per ogni $n$, per la permanenza del segno $L\ge0$: si scarta $-1$.
$$\boxed{\,\lim_{n\to\infty}a_n=2\,}$$ $\blacksquare$<br><br>
<em>Nota metodologica:</em> i passi 1–3 servono a garantire che il limite <strong>esista</strong>. Passare al limite nella ricorsione senza averlo provato è l'errore più grave in questo tipo di esercizio: la sola equazione $L=\sqrt{2+L}$ non dimostra nulla.` },

{ id: 'E2.7', sez: 2, tema: 'o-piccoli', d: 3,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}n^{2}\left(e^{1/n}-1-\frac1n\right)$.`,
  hints: [ r`Poni $x=\frac1n\to0$: il limite diventa $\lim_{x\to0}\frac{e^{x}-1-x}{x^{2}}$.`,
           r`Serve lo sviluppo di $e^x$ al <strong>secondo</strong> ordine, non al primo.`,
           r`$e^{x}=1+x+\frac{x^{2}}{2}+o(x^{2})$.` ],
  sol: r`Posto $x=\frac1n$ (con $x\to0^+$), il limite si riscrive come
$$\lim_{x\to0}\frac{e^{x}-1-x}{x^{2}}.$$
Usiamo lo sviluppo di Mac-Laurin al secondo ordine:
$$e^{x}=1+x+\frac{x^{2}}{2}+o(x^{2}).$$
Allora
$$e^{x}-1-x=\frac{x^{2}}{2}+o(x^{2}),$$
e dunque
$$\frac{e^{x}-1-x}{x^{2}}=\frac{\frac{x^{2}}{2}+o(x^{2})}{x^{2}}=\frac12+\frac{o(x^{2})}{x^{2}}\longrightarrow\frac12+0=\frac12.$$
$$\boxed{\,\lim=\tfrac12\,}$$
<em>Attenzione:</em> fermarsi a $e^{x}=1+x+o(x)$ darebbe $\frac{o(x)}{x^2}$, forma non determinata — lo sviluppo va spinto fino all'ordine in cui compare il primo termine non nullo. $\blacksquare$` },

{ id: 'E2.8', sez: 2, tema: 'Definizione di limite', d: 2,
  t: r`Verificare, usando la definizione, che $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$. Determinare esplicitamente $N(\eps)$ per $\eps=10^{-2}$.`,
  hints: [ r`Devi maggiorare $\left|\frac{2n+1}{n+3}-2\right|$ e renderlo $<\eps$.`,
           r`Fai la differenza mettendo a denominatore comune.`,
           r`Ottieni $\frac{5}{n+3}<\eps$, cioè $n>\frac5\eps-3$.` ],
  sol: r`<strong>Stima della distanza dal candidato limite.</strong>
$$\left|\frac{2n+1}{n+3}-2\right|=\left|\frac{2n+1-2(n+3)}{n+3}\right|=\left|\frac{-5}{n+3}\right|=\frac{5}{n+3},$$
dove l'ultimo passaggio usa $n+3>0$.<br><br>
<strong>Imporre la condizione.</strong> Sia $\eps>0$. Allora
$$\frac{5}{n+3}<\eps\iff n+3>\frac5\eps\iff n>\frac5\eps-3.$$
Basta dunque scegliere $$N(\eps)=\left\lceil\frac5\eps-3\right\rceil$$ (o qualunque intero maggiore): per ogni $n>N(\eps)$ si ha $\left|\frac{2n+1}{n+3}-2\right|<\eps$. Essendo $\eps>0$ arbitrario, il limite è $2$. $\blacksquare$<br><br>
<strong>Caso $\eps=10^{-2}$.</strong> $\frac{5}{10^{-2}}-3=500-3=497$, quindi $N=497$: per ogni $n\ge498$ la distanza da $2$ è minore di $0{,}01$.<br><br>
<em>Verifica:</em> per $n=498$, $\frac{5}{501}\approx0{,}00998<0{,}01$. ✓` },

{ id: 'E2.9', sez: 2, tema: 'Limiti notevoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to\infty}n\left(1-\cos\frac{1}{\sqrt n}\right)$ e $\displaystyle\lim_{n\to\infty}\frac{n^{2}\sin\frac1n-n}{\ln\left(1+\frac1n\right)}$.`,
  hints: [ r`Primo: usa $1-\cos x\sim\frac{x^{2}}{2}$ con $x=\frac{1}{\sqrt n}$.`,
           r`Secondo: sviluppa $\sin x=x-\frac{x^{3}}{6}+o(x^{3})$ con $x=\frac1n$ — il termine $n^{2}\cdot\frac1n=n$ si cancella con $-n$.`,
           r`A denominatore $\ln\left(1+\frac1n\right)\sim\frac1n$.` ],
  sol: r`<strong>Primo limite.</strong> Posto $x=\frac{1}{\sqrt n}\to0$, si ha $n=\frac{1}{x^{2}}$ e, dal limite notevole $1-\cos x\sim\frac{x^{2}}{2}$:
$$n\left(1-\cos\frac{1}{\sqrt n}\right)=\frac{1-\cos x}{x^{2}}\longrightarrow\frac12.$$
<strong>Secondo limite.</strong> Con $x=\frac1n\to0$ usiamo $\sin x=x-\frac{x^{3}}{6}+o(x^{3})$:
$$n^{2}\sin\frac1n-n=n^{2}\left(\frac1n-\frac{1}{6n^{3}}+o\!\left(\frac{1}{n^{3}}\right)\right)-n=n-\frac{1}{6n}+o\!\left(\frac1n\right)-n=-\frac{1}{6n}+o\!\left(\frac1n\right).$$
Al denominatore $\ln\left(1+\frac1n\right)=\frac1n+o\!\left(\frac1n\right)\sim\frac1n$. Quindi
$$\frac{-\frac{1}{6n}+o\!\left(\frac1n\right)}{\frac1n+o\!\left(\frac1n\right)}\longrightarrow-\frac16.$$
$$\boxed{\,\tfrac12\quad\text{e}\quad-\tfrac16\,}$$ $\blacksquare$` },

{ id: 'E2.10', sez: 2, tema: 'Funzioni elementari', d: 1,
  t: r`Determinare l'insieme di definizione di
<ol><li>$f(x)=\dfrac{\sqrt{1-x^2}}{x^{1/3}}$</li><li>$g(x)=\arcsin(2x-1)+\ln x$</li><li>$h(x)=x^{-1/2}+[x]$</li></ol>
<span class="small muted">(Usa le convenzioni del corso, Lezione 5.)</span>`,
  hints: [ r`Radice quadrata: argomento $\ge0$. Denominatore: diverso da zero. E $x^{1/3}$, con $q=3$ dispari, nel corso è definita su tutto $\R$.`,
           r`$\arcsin$ è definita solo su $[-1,1]$; $\ln$ solo su $(0,+\infty)$.`,
           r`$x^{-1/2}=\frac1{\sqrt x}$ ha $q=2$ pari: serve $x>0$. La parte intera è definita ovunque.` ],
  sol: r`<strong>1.</strong> Serve $1-x^2\ge0\iff-1\le x\le1$, e $x^{1/3}\ne0\iff x\ne0$. Il denominatore $x^{1/3}$, con $q=3$ dispari, è definito anche per $x\lt 0$ (convenzione del corso). Quindi $$D_f=[-1,0)\cup(0,1].$$
<em>Attenzione:</em> con la convenzione dei libri, che definiscono $x^{1/3}$ solo per $x\ge0$, verrebbe $(0,1]$. All'esame segui il corso.<br><br>
<strong>2.</strong> $-1\le2x-1\le1\iff0\le x\le1$, e $x>0$. Intersecando: $$D_g=(0,1].$$
<strong>3.</strong> $x^{-1/2}=\frac1{\sqrt x}$ richiede $x>0$; $[x]$ è definita su tutto $\R$. Quindi $$D_h=(0,+\infty).\quad\blacksquare$$` },

{ id: 'E2.11', sez: 2, tema: 'Estremi di successioni', d: 2,
  t: r`Sia $a_n=\dfrac{n-1}{n+1}$, $n\in\N$. Stabilire se è monotòna e determinarne $\sup$, $\inf$ ed eventualmente $\max$ e $\min$, verificando il $\sup$ con la caratterizzazione.`,
  hints: [ r`Riscrivi $a_n=1-\frac{2}{n+1}$.`,
           r`Il primo termine è $a_0=-1$. Che cosa fa $\frac2{n+1}$ al crescere di $n$?`,
           r`Per il $\sup=\Lambda$: (i) $a_n\le\Lambda$ per ogni $n$; (ii) $\forall\eps>0\ \exists n_\eps:\ a_{n_\eps}>\Lambda-\eps$.` ],
  sol: r`$a_n=\dfrac{(n+1)-2}{n+1}=1-\dfrac{2}{n+1}$.<br><br>
<strong>Monotonia.</strong> $\frac2{n+1}$ è strettamente decrescente, quindi $a_n$ è <strong>strettamente crescente</strong>. In modo diretto: $a_n\lt a_{n+1}\iff\frac2{n+2}\lt\frac2{n+1}\iff n+1\lt n+2$, sempre vero.<br><br>
<strong>Minimo.</strong> Essendo crescente, il più piccolo è il primo termine: $\min\{a_n\}=\inf\{a_n\}=a_0=-1$.<br><br>
<strong>Estremo superiore: $\Lambda=1$.</strong>
<ul><li>(i) $a_n=1-\frac2{n+1}\lt 1$ per ogni $n$: $1$ è un maggiorante.</li>
<li>(ii) Fissato $\eps>0$: $a_n>1-\eps\iff\frac2{n+1}\lt\eps\iff n>\frac2\eps-1$. Basta prendere $n_\eps=\left[\frac2\eps\right]$, che è $>\frac2\eps-1$.</li></ul>
<strong>Massimo.</strong> Non esiste: $a_n=1$ richiederebbe $\frac2{n+1}=0$, impossibile.<br><br>
<em>In sintesi:</em> $a_n$ è limitata, $\min=\inf=-1$, $\sup=1$, nessun massimo. $\blacksquare$` },

{ id: 'E2.12', sez: 2, tema: 'Definizione di limite', d: 2,
  t: r`Verificare con la definizione che
<ol><li>$\displaystyle\lim_{n\to+\infty}\sqrt n=+\infty$;</li><li>$\displaystyle\lim_{n\to+\infty}(3-n)=-\infty$.</li></ol>
<span class="small muted">Usa la forma degli appunti: $\forall M>0\ \exists\nu_M$ …</span>`,
  hints: [ r`Per $+\infty$: fissato $M>0$, risolvi $\sqrt n>M$ rispetto a $n$.`,
           r`Per $-\infty$ la condizione è $a_n\lt -M$: risolvi $3-n\lt -M$.`,
           r`$\nu$ va scelto naturale: usa la parte intera.` ],
  sol: r`<strong>1.</strong> Fissato $M>0$: $\sqrt n>M\iff n>M^2$, perché entrambi i membri sono $\ge0$. Con $\nu_M:=\left[M^2\right]$, per ogni $n>\nu_M$ si ha $n\ge[M^2]+1>M^2$, quindi $\sqrt n>M$. Questa è la definizione di $\sqrt n\to+\infty$.<br><br>
<strong>2.</strong> Fissato $M>0$: $3-n\lt -M\iff n>M+3$. Con $\nu_M:=[M]+3$, per ogni $n>\nu_M$ si ha $n\ge[M]+4>M+3$, quindi $a_n\lt -M$. Questa è la definizione di $a_n\to-\infty$. $\blacksquare$` },

{ id: 'E2.13', sez: 2, tema: 'Non esistenza del limite', d: 2,
  t: r`Stabilire se ammettono limite:
<ol><li>$a_n=(-1)^n\dfrac{n}{n+1}$;</li><li>$b_n=(-1)^n\,n$.</li></ol>`,
  hints: [ r`Separa gli indici pari ($n=2k$) da quelli dispari ($n=2k+1$).`,
           r`Se due sottosuccessioni hanno limiti diversi, il limite non esiste (per l'unicità).` ],
  sol: r`<strong>1.</strong> $a_{2k}=\dfrac{2k}{2k+1}\to1$ e $a_{2k+1}=-\dfrac{2k+1}{2k+2}\to-1$. Due sottosuccessioni con limiti diversi: <strong>il limite non esiste</strong>. La successione però è limitata, perché $|a_n|\lt 1$: limitata non vuol dire convergente.<br><br>
<strong>2.</strong> $b_{2k}=2k\to+\infty$ e $b_{2k+1}=-(2k+1)\to-\infty$. <strong>Il limite non esiste</strong>, nemmeno infinito. È illimitata sia superiormente sia inferiormente, eppure non è divergente: divergere vuol dire tendere a $+\infty$ <em>oppure</em> a $-\infty$, non «diventare grande in modulo». $\blacksquare$` },

{ id: 'E2.14', sez: 2, tema: 'Permanenza del segno e confronto', d: 1,
  t: r`Sia $(a_n)$ una successione convergente ad $a$.
<ol><li>Se $2\le a_n\le5$ per ogni $n$, dimostrare che $2\le a\le5$.</li>
<li>Se $a_n\lt 5$ per ogni $n$, è vero che $a\lt 5$?</li>
<li>Se $a_n\to a$ e $a_n^2\le a_n$ per ogni $n$, dimostrare che $0\le a\le1$.</li></ol>`,
  hints: [ r`Una costante è una successione: $b_n=2$ tende a $2$. Usa la proprietà del confronto due volte.`,
           r`Al limite «$\lt$» diventa «$\le$»: cerca una successione che si avvicina a $5$ da sotto.`,
           r`Per l'algebra dei limiti $a_n^2\to a^2$. Applica il confronto ad $a_n^2\le a_n$ e risolvi la disuguaglianza in $a$.` ],
  sol: r`<strong>1.</strong> Le successioni costanti $b_n=2$ e $c_n=5$ tendono a $2$ e a $5$. Da $a_n\ge b_n$ e dalla proprietà del confronto segue $a\ge2$; da $c_n\ge a_n$ segue $5\ge a$. Quindi $2\le a\le5$.<br><br>
<strong>2.</strong> <strong>No.</strong> Controesempio: $a_n=5-\frac1n\lt 5$ per ogni $n\ge1$, ma $a_n\to5$. Si può concludere solo $a\le5$: passando al limite la disuguaglianza stretta diventa larga.<br><br>
<strong>3.</strong> Per l'algebra dei limiti $a_n^2\to a^2$. Da $a_n^2\le a_n$ e dalla proprietà del confronto: $a^2\le a$, cioè $a(a-1)\le0$, cioè $0\le a\le1$.<br>
<em>Controllo:</em> con $a_n=\frac12+\frac1{4n}$ si ha $a_n\in\left(\frac12,1\right)$, quindi $a_n^2\le a_n$, e il limite $\frac12$ sta in $[0,1]$ ✓.<br><br>
<em>Morale:</em> il confronto si applica anche alle costanti, e trasforma una disuguaglianza fra successioni in una disuguaglianza fra limiti, sempre larga. $\blacksquare$` },

/* ====== SEZIONE 2: dall'Esercitazione 3 (soluzioni del tutor) ====== */
{ id: 'E2.15', sez: 2, tema: 'Insieme di definizione', d: 2,
  t: r`Trovare il dominio di $f(x)=\dfrac{\log\big(\tan(\arcsin x)\big)}{(1-2x)^{2/3}}$. <span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`Dall'interno verso l'esterno: $\arcsin$ vuole $x\in[-1,1]$; $\tan$ vuole un argomento diverso da $\pm\frac\pi2$.`,
           r`Il logaritmo vuole $\tan(\arcsin x)>0$, cioè $\arcsin x\in\left(0,\frac\pi2\right)$.`,
           r`$(1-2x)^{2/3}=\sqrt[3]{(1-2x)^2}$ è definita ovunque ($q=3$ dispari), ma sta al denominatore.` ],
  sol: r`<ul><li>$\arcsin x$: $x\in[-1,1]$;</li>
<li>$\tan(\arcsin x)$: $\arcsin x\ne\pm\frac\pi2\iff x\in(-1,1)$;</li>
<li>$\log(\dots)$: $\tan(\arcsin x)>0\iff\arcsin x>0\iff x\in(0,1)$;</li>
<li>denominatore: $(1-2x)^{2/3}\ne0\iff x\ne\frac12$.</li></ul>
$$\boxed{\text{dom}\,f=(0,1)\setminus\left\{\tfrac12\right\}.}$$ $\blacksquare$` },

{ id: 'E2.16', sez: 2, tema: 'Insieme di definizione', d: 1,
  t: r`Trovare il dominio di $g(x)=\dfrac{\log|1-\sin(2x)|}{\sqrt{\cos x+2}}$. <span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`Quanto vale al minimo $\cos x+2$?`,
           r`$|1-\sin2x|\ge0$ sempre: il logaritmo chiede solo che non sia $0$.` ],
  sol: r`$-1\le\cos x\le1\Rightarrow1\le\cos x+2\le3$: radice e frazione non danno problemi.<br>
Il logaritmo chiede $|1-\sin2x|>0\iff\sin2x\ne1\iff2x\ne\frac\pi2+2k\pi\iff x\ne\frac\pi4+k\pi$.
$$\boxed{\text{dom}\,g=\R\setminus\left\{\tfrac\pi4+k\pi:\ k\in\Z\right\}.}$$ $\blacksquare$` },

{ id: 'E2.17', sez: 2, tema: 'Insieme di definizione', d: 3,
  t: r`Trovare il dominio di $f(x)=\arcsin(\arccos x)\cdot\log\big(x|x|-2x+3\big)$. <span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`$\arcsin$ vuole l'argomento in $[-1,1]$: serve $-1\le\arccos x\le1$, con $x\in[-1,1]$.`,
           r`$\arccos x\ge0$ sempre; $\arccos x\le1\iff x\ge\cos1$, perché $\arccos$ è decrescente.`,
           r`Su $[\cos1,1]$ si ha $x>0$, quindi $|x|=x$: l'argomento del logaritmo è $x^2-2x+3$.` ],
  sol: r`<strong>$\arcsin(\arccos x)$.</strong> Serve $x\in[-1,1]$ e $-1\le\arccos x\le1$. La prima disuguaglianza è sempre vera ($\arccos x\in[0,\pi]$); la seconda, poiché $\arccos$ è strettamente decrescente e $\arccos(\cos1)=1$, dà $x\ge\cos1$. Quindi $x\in[\cos1,1]$, e $\cos1>0$ perché $1\lt\frac\pi2$.<br><br>
<strong>Logaritmo.</strong> Per $x>0$: $x|x|-2x+3=x^2-2x+3$, con $\Delta=4-12\lt 0$: sempre positivo.
$$\boxed{\text{dom}\,f=[\cos1,\,1].}$$ $\blacksquare$` },

{ id: 'E2.18', sez: 2, tema: 'Funzione inversa', d: 3,
  t: r`Sia $f(x)=\arctan\left(\log\dfrac{x-1}{x+1}\right)$.
<ol><li>Determinarne il dominio.</li><li>Verificare che è iniettiva.</li><li>Scrivere esplicitamente l'inversa e l'immagine.</li></ol>
<span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`$\arctan$ e $\log$ sono iniettive: basta che lo sia $g(x)=\frac{x-1}{x+1}$.`,
           r`Per l'inversa risolvi $f(x)=y$ in $x$: serve $y\in\left(-\frac\pi2,\frac\pi2\right)$, poi $\log g(x)=\tan y$.`,
           r`Arrivi a $x=\frac{1+e^{\tan y}}{1-e^{\tan y}}$: per quali $y$ esiste?` ],
  sol: r`<strong>1.</strong> Solo il logaritmo pone condizioni: $\frac{x-1}{x+1}>0\iff x\lt -1\vee x>1$. Dominio: $(-\infty,-1)\cup(1,+\infty)$.<br><br>
<strong>2.</strong> Composizione di iniettive è iniettiva; basta $g(x)=\frac{x-1}{x+1}$: $g(x)=g(y)\iff(x-1)(y+1)=(x+1)(y-1)\iff2x=2y$.<br><br>
<strong>3.</strong> $f(x)=y$ richiede $y\in\left(-\frac\pi2,\frac\pi2\right)$ e poi
$$\log\frac{x-1}{x+1}=\tan y\iff x-1=e^{\tan y}(x+1)\iff x=\frac{1+e^{\tan y}}{1-e^{\tan y}},$$
che esiste per $e^{\tan y}\ne1$, cioè $y\ne0$. Quindi
$$\text{Im}\,f=\left(-\tfrac\pi2,\tfrac\pi2\right)\setminus\{0\},\qquad f^{-1}(y)=\frac{1+e^{\tan y}}{1-e^{\tan y}}.$$
<em>Controllo:</em> $f(3)=\arctan\log\frac12$; con $y=\arctan\log\frac12$ si ha $e^{\tan y}=\frac12$ e $f^{-1}(y)=\frac{3/2}{1/2}=3$ ✓. $\blacksquare$` },

{ id: 'E2.19', sez: 2, tema: 'Iniettività', d: 2,
  t: r`Sia $f(x)=e^{\sqrt{|x^2-2x-3|}}$.
<ol><li>Determinarne dominio e immagine.</li><li>Verificare che non è iniettiva.</li><li>Trovare sottoinsiemi del dominio su cui è iniettiva, la cui unione dia tutto il dominio.</li></ol>
<span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`$|x^2-2x-3|\ge0$ sempre: il dominio è $\R$.`,
           r`$x^2-2x-3=(x+1)(x-3)$: dove si annulla $f$ vale $e^0=1$.`,
           r`$|x^2-2x-3|$ è monotòna su $(-\infty,-1]$, $[-1,1]$, $[1,3]$, $[3,+\infty)$.` ],
  sol: r`<strong>1.</strong> Dominio $\R$. L'immagine di $|x^2-2x-3|$ è $[0,+\infty)$, quella di $\sqrt{\ }$ su $[0,+\infty)$ è $[0,+\infty)$, e $e^t$ per $t\ge0$ ha immagine $[1,+\infty)$. Quindi $\text{Im}\,f=[1,+\infty)$.<br><br>
<strong>2.</strong> $f(-1)=e^0=1=f(3)$: non è iniettiva.<br><br>
<strong>3.</strong> $|x^2-2x-3|$ è iniettiva separatamente su $I_1=(-\infty,-1]$, $I_2=[-1,1]$, $I_3=[1,3]$, $I_4=[3,+\infty)$, e $e^x$, $\sqrt x$ sono iniettive: $f$ lo è su ciascun $I_j$, e $I_1\cup I_2\cup I_3\cup I_4=\R$. $\blacksquare$` },

{ id: 'E2.20', sez: 2, tema: 'Monotonia e parità', d: 1,
  t: r`<ol><li>Quali fra $f(x)=\log(2-x^5)$, $g(x)=\sqrt{\arcsin(x^3+x)}$, $h(x)=x\sin x$ sono monotòne nel proprio dominio?</li>
<li>Quali fra $\log|x|+x^4$, $1+x^6$, $\arctan(x^3)$, $1+x^5$ sono pari o dispari?</li></ol>
<span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`Composizione di due strettamente crescenti è crescente; di una crescente e una decrescente è decrescente.`,
           r`Per $h$ basta un controesempio con tre punti. Per la parità calcola $f(-x)$, dopo aver controllato che il dominio sia simmetrico.` ],
  sol: r`<strong>1.</strong> $f$: dominio $x\lt\sqrt[5]2$; $2-x^5$ è strettamente decrescente e $\log$ crescente, quindi $f$ è <strong>strettamente decrescente</strong>.<br>
$g$: $x^3+x$, $\arcsin$ e $\sqrt{\ }$ sono strettamente crescenti, quindi $g$ è <strong>strettamente crescente</strong> sul suo dominio.<br>
$h$: <strong>non monotòna</strong>: $0\lt\frac\pi2\lt\pi$ ma $h(0)=h(\pi)=0$ e $h\left(\frac\pi2\right)=\frac\pi2$.<br><br>
<strong>2.</strong> $\log|x|+x^4$ (dominio $\R\setminus\{0\}$): <strong>pari</strong>. $1+x^6$: <strong>pari</strong>. $\arctan(x^3)$: <strong>dispari</strong>, composizione di due dispari. $1+x^5$: <strong>né pari né dispari</strong>, perché $1-x^5$ non è né $1+x^5$ né $-(1+x^5)$. $\blacksquare$` },

{ id: 'E2.21', sez: 2, tema: 'Estremi di successioni', d: 2,
  t: r`Stabilire se $a_n=\log\dfrac{n+3}{n+1}$ e $b_n=\dfrac1{n^2+1}+(-1)^nn+n$ ($n\in\N$) sono limitate superiormente o inferiormente; calcolarne $\sup$ e $\inf$. <span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`$\frac{n+3}{n+1}=1+\frac2{n+1}$: che monotonia ha $a_n$?`,
           r`Per l'$\inf$ di $a_n$ verifica $a_n\to0$ con la definizione.`,
           r`$b_n$: separa $n$ pari ($\frac1{n^2+1}+2n$) da $n$ dispari ($\frac1{n^2+1}$).` ],
  sol: r`<strong>$a_n$.</strong> $a_n=\log\left(1+\frac2{n+1}\right)$: composizione di $\log$ crescente e di $1+\frac2{n+1}$ strettamente decrescente, quindi <strong>strettamente decrescente</strong>. $\max=\sup=a_0=\log3$. Inoltre $a_n>\log1=0$.<br>
$a_n\to0$: dato $\eps>0$, $\log\left(1+\frac2{n+1}\right)\lt\eps\iff n>\frac{2}{e^\eps-1}-1$, quindi basta $\nu_\eps=\left[\frac2{e^\eps-1}-1\right]+1$. Allora $\inf a_n=0$, e non è minimo.<br><br>
<strong>$b_n$.</strong> Per $n$ pari $b_n=\frac1{n^2+1}+2n$, per $n$ dispari $b_n=\frac1{n^2+1}$. Sempre $b_n>0$: limitata inferiormente. Sui pari $b_n\to+\infty$: $\sup b_n=+\infty$. Sui dispari $b_n\to0$: $\inf b_n=0$, non raggiunto. Le due sottosuccessioni hanno limiti diversi: $\lim b_n$ <strong>non esiste</strong>. $\blacksquare$` },

{ id: 'E2.22', sez: 2, tema: 'Definizione di limite', d: 2,
  t: r`Verificare con la definizione che $\displaystyle\lim_{n\to\infty}\frac{n}{n^2+2}=0$, mentre $\displaystyle\lim_{n\to\infty}\log n\cdot\left|\sin\left(\frac\pi2n\right)\right|$ non esiste. <span class="small muted">(Esercitazione 3)</span>`,
  hints: [ r`$0\lt\frac{n}{n^2+2}\lt\frac n{n^2}=\frac1n$: basta $\frac1n\lt\eps$.`,
           r`Per la seconda guarda gli $n$ pari e quelli dispari: quanto vale $\left|\sin\frac{\pi n}2\right|$?`,
           r`Escludi sia un limite finito sia $+\infty$ (non può essere $-\infty$, perché i termini sono $\ge0$).` ],
  sol: r`<strong>1.</strong> $0\lt\frac{n}{n^2+2}\lt\frac1n\lt\eps$ per $n>\frac1\eps$: basta $\nu_\eps=\left[\frac1\eps\right]+1$.<br><br>
<strong>2.</strong> Sia $b_n=\log n\cdot\left|\sin\frac{\pi n}2\right|$. Per $n$ dispari $\left|\sin\frac{\pi n}2\right|=1$ e $b_n=\log n\to+\infty$; per $n$ pari $b_n=0$.
<ul><li>Un limite finito $\ell$ non c'è: sui dispari $|b_n-\ell|\lt\eps$ non può valere definitivamente, perché $\log n\to+\infty$.</li>
<li>Nemmeno $+\infty$: dovrebbe essere $b_n>M$ definitivamente, ma $b_n=0$ per ogni $n$ pari.</li></ul>
Il limite non esiste. <span class="small muted">Più rapido: due sottosuccessioni con limiti diversi, $0$ e $+\infty$.</span> $\blacksquare$` },

/* ---------- Esercitazione 4 (9 ottobre): limiti di successioni, parte I ---------- */
{ id: 'E2.23', sez: 2, tema: 'Limiti notevoli', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\log\left(1+\frac3{n^2}\right)}{\sin\frac2{n^2}}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Forma $\frac00$: sia $\frac3{n^2}$ sia $\frac2{n^2}$ sono infinitesime.`,
           r`Moltiplica e dividi per $\frac3{n^2}$ e per $\frac2{n^2}$, così compaiono i due limiti notevoli.` ],
  sol: r`$$\frac{\log\left(1+\frac3{n^2}\right)}{\sin\frac2{n^2}}=\underbrace{\frac{\log\left(1+\frac3{n^2}\right)}{\frac3{n^2}}}_{\to1}\cdot\underbrace{\frac{\frac2{n^2}}{\sin\frac2{n^2}}}_{\to1}\cdot\frac{3/n^2}{2/n^2}\longrightarrow\boxed{\tfrac32}.$$ <strong>Controllo</strong> con gli asintotici: $\frac{3/n^2}{2/n^2}=\frac32$. $\blacksquare$` },

{ id: 'E2.24', sez: 2, tema: 'Limiti di successioni', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\log\frac1{n^5}+\log\sqrt n}{2\log(n^6+n^2)}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Usa le proprietà dei logaritmi: $\log n^a=a\log n$.`,
           r`Al denominatore raccogli $n^6$: $\log(n^6+n^2)=6\log n+\log\left(1+\frac1{n^4}\right)$.` ],
  sol: r`Numeratore: $-5\log n+\frac12\log n=-\frac92\log n$. Denominatore: $2\left[6\log n+\log\left(1+\frac1{n^4}\right)\right]=12\log n\left[1+\frac{2\log(1+1/n^4)}{12\log n}\right]$, e la frazione dentro la parentesi tende a $\frac0{+\infty}=0$. Quindi $$\frac{-\frac92\log n}{12\log n\,[1+o(1)]}\longrightarrow\boxed{-\tfrac38}.$$ $\blacksquare$` },

{ id: 'E2.25', sez: 2, tema: 'Limiti di successioni', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac1{\sqrt[n^2]{2^{2^n}}}\cdot\left[n\log\left(\left(\frac{n+3}n\right)^2\right)\right]$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Studia i due fattori separatamente.`,
           r`$n\log\left(\frac{n+3}n\right)^2=2n\log\left(1+\frac3n\right)$: limite notevole.`,
           r`$\sqrt[n^2]{2^{2^n}}=2^{2^n/n^2}$, e $\frac{2^n}{n^2}\to+\infty$ per la gerarchia degli infiniti.` ],
  sol: r`Secondo fattore: $2n\log\left(1+\frac3n\right)=2n\cdot\frac{\log(1+3/n)}{3/n}\cdot\frac3n\to6$, quindi è limitato. Primo fattore: $\sqrt[n^2]{2^{2^n}}=2^{2^n/n^2}\to2^{+\infty}=+\infty$, quindi il suo reciproco tende a $0$. Infinitesima per limitata: il limite vale $\boxed{0}$. $\blacksquare$` },

{ id: 'E2.26', sez: 2, tema: 'Limiti notevoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\sqrt{1+\sin^2\left(\frac1{n^4+1}\right)}-1}{\frac1{4n^8+5n^2}}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Con $a_n=\sin^2\frac1{n^4+1}\to0$ usa $(1+a_n)^{1/2}-1\sim\frac12a_n$.`,
           r`Poi $\sin\frac1{n^4+1}\sim\frac1{n^4+1}$, e resta un rapporto di polinomi.` ],
  sol: r`Si spezza: $$\frac{(1+a_n)^{1/2}-1}{a_n}\cdot\frac{a_n}{\frac1{4n^8+5n^2}},\qquad a_n=\sin^2\tfrac1{n^4+1}.$$ Il primo fattore tende a $\frac12$. Il secondo: $$\left(\frac{\sin\frac1{n^4+1}}{\frac1{n^4+1}}\right)^2\cdot\frac{4n^8+5n^2}{(n^4+1)^2}\to1\cdot4=4.$$ Il limite vale $\frac12\cdot4=\boxed{2}$. $\blacksquare$` },

{ id: 'E2.27', sez: 2, tema: 'Gerarchia degli infiniti', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{n^2+\sin n-e^n}{\log^2n+n^n}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Raccogli il termine dominante sopra ($e^n$) e sotto ($n^n$).`,
           r`$\frac{\sin n}{e^n}\to0$ per i carabinieri; $\frac{\log^2n}{n^n}\to0$ perché definitivamente $\log^2n\le n^2$.` ],
  sol: r`$$\frac{e^n\left[\frac{n^2}{e^n}+\frac{\sin n}{e^n}-1\right]}{n^n\left[\frac{\log^2n}{n^n}+1\right]},$$ con le due parentesi che tendono a $-1$ e $1$. Resta $\frac{e^n}{n^n}\to0$ (gerarchia), quindi il limite vale $\boxed{0}$. $\blacksquare$` },

{ id: 'E2.28', sez: 2, tema: 'Numero e', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\left[1+\sin\frac1{n^3}\right]^{n^3}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`È una forma $1^\infty$: fai comparire $(1+a_n)^{1/a_n}\to e$ con $a_n=\sin\frac1{n^3}$.`,
           r`Che cosa resta all'esponente? $\sin\frac1{n^3}\cdot n^3$.` ],
  sol: r`$$\left[1+\sin\tfrac1{n^3}\right]^{n^3}=\left[\left(1+\sin\tfrac1{n^3}\right)^{1/\sin(1/n^3)}\right]^{n^3\sin(1/n^3)},$$ con la base che tende a $e$ e l'esponente $\frac{\sin(1/n^3)}{1/n^3}\to1$. Il limite vale $\boxed{e}$. $\blacksquare$` },

{ id: 'E2.29', sez: 2, tema: 'Limiti di successioni', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\sqrt{n^3-n^2-1}-\sqrt{n^3-n^2+n}}{n-\sqrt{n^2-n}}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Razionalizza il denominatore: $n^2-(n^2-n)=n$.`,
           r`Poi razionalizza anche la differenza di radici al numeratore.` ],
  sol: r`Moltiplicando e dividendo per $n+\sqrt{n^2-n}$: $$\left(\sqrt{n^3-n^2-1}-\sqrt{n^3-n^2+n}\right)\cdot\frac{n+\sqrt{n^2-n}}{n},$$ e $\frac{n+\sqrt{n^2-n}}n=1+\sqrt{1-\frac1n}\to2$. La differenza di radici: $$\frac{-1-n}{\sqrt{n^3-n^2-1}+\sqrt{n^3-n^2+n}}=-\frac{1+\frac1n}{n^{1/2}\left[\sqrt{1-\frac1n-\frac1{n^3}}+\sqrt{1-\frac1n+\frac1{n^2}}\right]}\to0.$$ Il limite vale $0\cdot2=\boxed{0}$. $\blacksquare$` },

{ id: 'E2.30', sez: 2, tema: 'Gerarchia degli infiniti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\left(e^n-n^{\sqrt n}\right)$ e confrontarlo con $\lim\left(e^n-n^n\right)$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Scrivi $n^{\sqrt n}=e^{\sqrt n\log n}$ e raccogli $e^n$.`,
           r`$\sqrt n\log n-n=\sqrt n\left(\log n-\sqrt n\right)$, e $\log n-\sqrt n=\sqrt n\left(\frac{\log n}{\sqrt n}-1\right)\to-\infty$.` ],
  sol: r`$$e^n-n^{\sqrt n}=e^n\left[1-e^{\sqrt n\log n-n}\right].$$ L'esponente $\sqrt n\log n-n=\sqrt n(\log n-\sqrt n)\to(+\infty)(-\infty)=-\infty$, perché $\frac{\log n}{\sqrt n}\to0$. Quindi $e^{\sqrt n\log n-n}\to0$ e il limite è $e^{+\infty}\cdot1=\boxed{+\infty}$.<br>Invece $e^n-n^n=n^n\left(\frac{e^n}{n^n}-1\right)\to-\infty$. <strong>Morale:</strong> $e^n$ è un infinito di ordine superiore a $n^{\sqrt n}$ ma inferiore a $n^n$. $\blacksquare$` },

{ id: 'E2.31', sez: 2, tema: 'Limiti notevoli', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{n!\,\sqrt n\,\sin\frac1n}{(n+1)!-n!}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`$(n+1)!-n!=n!\,(n+1-1)=n\cdot n!$.`,
           r`Dopo aver semplificato $n!$, usa $\frac{\sin(1/n)}{1/n}\to1$.` ],
  sol: r`$$\frac{n!\sqrt n\sin\frac1n}{n\cdot n!}=\frac{\sqrt n}{n}\cdot\frac1n\cdot\frac{\sin\frac1n}{\frac1n}=\frac1{n^{3/2}}\cdot\frac{\sin\frac1n}{\frac1n}\to0\cdot1=\boxed{0}.$$ $\blacksquare$` },

{ id: 'E2.32', sez: 2, tema: 'Numero e', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\frac{n^2+3n}{n^2+n+1}\right)^{3n}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Forma $1^\infty$: scrivi la base come $1+a_n$ con $a_n=\frac{2n-1}{n^2+n+1}\to0$.`,
           r`$(1+a_n)^{3n}=\left[(1+a_n)^{1/a_n}\right]^{3n\,a_n}$: quanto vale $\lim 3n\,a_n$?` ],
  sol: r`$\frac{n^2+3n}{n^2+n+1}=1+\frac{2n-1}{n^2+n+1}=1+a_n$, con $a_n\to0$. Allora $$\left[(1+a_n)^{1/a_n}\right]^{3na_n},\qquad 3na_n=\frac{6n^2-3n}{n^2+n+1}\to6,$$ e la base tende a $e$: il limite vale $\boxed{e^6}$. <strong>Controllo numerico:</strong> per $n=10^5$ si ottiene circa $403{,}37$, contro $e^6\approx403{,}43$. $\blacksquare$` },

{ id: 'E2.33', sez: 2, tema: 'Due carabinieri', d: 3,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\sqrt[n]{3^n+\left(1+\frac{2\log2}{n}\right)^{n^2}}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Quale dei due addendi sotto radice domina? Ricorda che $\left(1+\frac{2\log2}n\right)^n\to e^{2\log2}=4$.`,
           r`Raccogli $\left(1+\frac{2\log2}n\right)^{n^2}$ dentro la radice.`,
           r`Il termine $\left(\frac3{(1+2\log2/n)^n}\right)^n$ sta definitivamente sotto $c^n$ con $0\lt c\lt1$.` ],
  sol: r`$$\left[3^n+\left(1+\tfrac{2\log2}n\right)^{n^2}\right]^{1/n}=\left(1+\tfrac{2\log2}n\right)^n\cdot\left[\left(\frac3{\left(1+\frac{2\log2}n\right)^n}\right)^n+1\right]^{1/n}.$$ Il primo fattore tende a $e^{\log4}=4$; quindi definitivamente $\left(1+\frac{2\log2}n\right)^n>3$, ed esiste $c\in(0,1)$ con $\frac3{(1+2\log2/n)^n}\lt c$. Allora $0\lt(\dots)^n\lt c^n\to0$: per i carabinieri tende a $0$. Il limite vale $4\cdot1=\boxed{4}$. $\blacksquare$` },

{ id: 'E2.34', sez: 2, tema: 'Permanenza del segno e confronto', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\left(1+\frac2n\right)^{n\log_3(n^3)}}{n^2}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Usa la disuguaglianza di Bernoulli: $\left(1+\frac2n\right)^n\ge1+n\cdot\frac2n=3$.`,
           r`$3^{\log_3(n^3)}=n^3$.` ],
  sol: r`Per Bernoulli $\left(1+\frac2n\right)^n\ge3$ per ogni $n\ge1$, quindi $$\frac{\left[\left(1+\frac2n\right)^n\right]^{\log_3(n^3)}}{n^2}\ge\frac{3^{\log_3(n^3)}}{n^2}=\frac{n^3}{n^2}=n\to+\infty.$$ Per il confronto il limite vale $\boxed{+\infty}$. $\blacksquare$` },

{ id: 'E2.35', sez: 2, tema: 'Limiti notevoli', d: 2,
  t: r`Studiare al variare di $\alpha\in\R$: $\displaystyle\lim_{n\to+\infty}\frac{\sin\frac2{\sqrt n}\cdot\log\left(1+\frac1n\right)}{\sqrt n\left[1-\cos\frac4n\right]^\alpha}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Sostituisci con gli asintotici: $\sin\frac2{\sqrt n}\sim\frac2{\sqrt n}$, $\log(1+\frac1n)\sim\frac1n$, $1-\cos\frac4n\sim\frac12\cdot\frac{16}{n^2}=\frac8{n^2}$.`,
           r`Resta una potenza di $n$: quale esponente?` ],
  sol: r`Il termine è asintotico a $$\frac{\frac2{\sqrt n}\cdot\frac1n}{\sqrt n\left(\frac8{n^2}\right)^\alpha}=\frac2{8^\alpha}\,n^{2\alpha-2}.$$ Quindi il limite vale $\boxed{\tfrac14}$ se $\alpha=1$, $\boxed{+\infty}$ se $\alpha>1$, $\boxed{0}$ se $\alpha\lt1$. <span class="small muted">Il tutor scrive il fattore come $\frac2{16^\alpha}n^{2(\alpha-1)}$ moltiplicato per $\left(\frac{(4/n)^2}{1-\cos(4/n)}\right)^\alpha\to2^\alpha$: è la stessa cosa.</span> $\blacksquare$` },

{ id: 'E2.36', sez: 2, tema: 'Non esistenza del limite', d: 3,
  t: r`Studiare al variare di $\alpha\in\R$: $\displaystyle\lim_{n\to+\infty}\frac{\left(e^{2n}-1\right)\cos^3n}{n\,e^{\alpha n}}$. <span class="small muted">(Esercitazione 4)</span>`,
  hints: [ r`Raccogli $e^{2n}$: il termine diventa $e^{n(2-\alpha)}\cdot(1-e^{-2n})\cdot\frac{\cos^3n}{n}$.`,
           r`$\frac{\cos^3n}n\to0$ per i carabinieri. Che cosa succede se $\alpha\lt2$, quando $e^{n(2-\alpha)}\to+\infty$?` ],
  sol: r`$$\frac{(e^{2n}-1)\cos^3n}{n\,e^{\alpha n}}=e^{n(2-\alpha)}\cdot\left(1-e^{-2n}\right)\cdot\frac{\cos^3n}n.$$ <ul><li>$\alpha\ge2$: $e^{n(2-\alpha)}$ vale $1$ o tende a $0$, e $\frac{\cos^3n}{n}\to0$: il limite è $\boxed{0}$.</li><li>$\alpha\lt2$: forma $+\infty\cdot0$. Scrivendo $\frac{(e^{2-\alpha})^n}{n}\cdot\cos^3n$, il primo fattore tende a $+\infty$ (gerarchia, $e^{2-\alpha}>1$) e $\cos^3n$ oscilla in segno: il limite <strong>non esiste</strong>.</li></ul> $\blacksquare$` },

/* ---------- Esercitazione 5 (16 ottobre): asintotici e o-piccoli ---------- */
{ id: 'E2.37', sez: 2, tema: 'o-piccoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}n^2\left[\log^2\left(1+\frac2n\right)-\frac1{n^2}\right]$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`$\log\left(1+\frac2n\right)=\frac2n+o\left(\frac1n\right)$.`,
           r`Eleva al quadrato con le regole degli o-piccoli: $\left(\frac2n+o\left(\frac1n\right)\right)^2=\frac4{n^2}+o\left(\frac1{n^2}\right)$.` ],
  sol: r`$$n^2\left[\frac4{n^2}+o\left(\frac1{n^2}\right)-\frac1{n^2}\right]=n^2\left[\frac3{n^2}+o\left(\frac1{n^2}\right)\right]=3+o(1)\to\boxed{3}.$$ <strong>Attenzione:</strong> qui c'è una differenza, quindi non si può sostituire $\log^2(1+\frac2n)$ con $\frac4{n^2}$ «e basta»: si scrive l'o-piccolo e si verifica che non dia fastidio. $\blacksquare$` },

{ id: 'E2.38', sez: 2, tema: 'Equivalenza asintotica', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\log\left(n^5+n^4+\arctan n\right)}{\log\left(n^4+2\right)}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`$n^5+n^4+\arctan n\sim n^5$ e $n^4+2\sim n^4$.`,
           r`Si può passare agli asintotici dentro il logaritmo? Sì, se il limite dell'argomento è diverso da $1$ (Proposizione 2 dell'Esercitazione 5).` ],
  sol: r`$\frac{n^5+n^4+\arctan n}{n^5}=1+\frac1n+\frac{\arctan n}{n^5}\to1$, quindi l'argomento è $\sim n^5\to+\infty\ne1$ e $\log(n^5+n^4+\arctan n)\sim\log n^5=5\log n$. Allo stesso modo $\log(n^4+2)\sim4\log n$. Il limite vale $\boxed{\tfrac54}$. $\blacksquare$` },

{ id: 'E2.39', sez: 2, tema: 'Equivalenza asintotica', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\left[1-\cos\frac1n\right]^{\tan\frac1n}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`Scrivi la potenza come $e^{\tan(1/n)\cdot\log(1-\cos(1/n))}$.`,
           r`$\tan\frac1n\sim\frac1n$; $1-\cos\frac1n\sim\frac1{2n^2}\to0\ne1$, quindi $\log\left(1-\cos\frac1n\right)\sim\log\frac1{2n^2}$.` ],
  sol: r`L'esponente è $$\tan\tfrac1n\cdot\log\left(1-\cos\tfrac1n\right)\sim\frac1n\cdot\left(-2\log(\sqrt2\,n)\right)\to0$$ per la gerarchia degli infiniti. Il limite vale $e^0=\boxed{1}$. Osservazione: $\cos\frac1n\to1^-$, quindi $\log\left(1-\cos\frac1n\right)$ è definito. $\blacksquare$` },

{ id: 'E2.40', sez: 2, tema: 'Equivalenza asintotica', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\arctan\left(\frac1n+\frac1{n^2}\right)\cdot\left(\sqrt{n^4-\frac{n^3}3}-n^2\right)$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`$\arctan a_n\sim a_n$ se $a_n\to0$, e $\frac1n+\frac1{n^2}\sim\frac1n$.`,
           r`Nella differenza di radici raccogli $n^2$: $n^2\left[\left(1-\frac1{3n}\right)^{1/2}-1\right]$.` ],
  sol: r`$\arctan\left(\frac1n+\frac1{n^2}\right)\sim\frac1n$; $\ n^2\left[\left(1-\frac1{3n}\right)^{1/2}-1\right]\sim n^2\cdot\frac12\cdot\left(-\frac1{3n}\right)=-\frac n6$. Prodotto: $\frac1n\cdot\left(-\frac n6\right)\to\boxed{-\tfrac16}$. $\blacksquare$` },

{ id: 'E2.41', sez: 2, tema: 'Equivalenza asintotica', d: 2,
  t: r`Studiare al variare di $\alpha\in\R$: $\displaystyle\lim_{n\to+\infty}\frac{\arctan(n^\alpha)}{\sqrt{n+2}-\sqrt{n-2}}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`Distingui $\alpha>0$ ($n^\alpha\to+\infty$), $\alpha=0$, $\alpha\lt0$ ($n^\alpha\to0$).`,
           r`$\frac1{\sqrt{n+2}-\sqrt{n-2}}=\frac{\sqrt{n+2}+\sqrt{n-2}}4\sim\frac{\sqrt n}2$.` ],
  sol: r`$\arctan(n^\alpha)$ vale $\frac\pi4$ se $\alpha=0$, è $\sim\frac\pi2$ se $\alpha>0$, è $\sim n^\alpha$ se $\alpha\lt0$. Quindi il termine è asintotico a $\frac\pi8\sqrt n$, $\frac\pi4\sqrt n$, oppure $\frac{n^{\alpha+1/2}}2$. Il limite vale $$\boxed{+\infty}\ \text{se }\alpha>-\tfrac12,\qquad\boxed{\tfrac12}\ \text{se }\alpha=-\tfrac12,\qquad\boxed{0}\ \text{se }\alpha\lt-\tfrac12.$$ $\blacksquare$` },

{ id: 'E2.42', sez: 2, tema: 'Equivalenza asintotica', d: 2,
  t: r`Studiare al variare di $\alpha\in\R$: $\displaystyle\lim_{n\to+\infty}\frac{\sin\frac1{n^3}}{\sqrt[3]{1+\frac1{n^\alpha}}-1}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`Il denominatore: vale $\sqrt[3]2-1$ se $\alpha=0$, tende a $+\infty$ se $\alpha\lt0$, è $\sim\frac1{3n^\alpha}$ se $\alpha>0$.`,
           r`Per $\alpha>0$: $\frac{1/n^3}{1/(3n^\alpha)}=3n^{\alpha-3}$.` ],
  sol: r`Per $\alpha\le0$ il denominatore non tende a $0$ mentre il numeratore sì: il limite è $0$. Per $\alpha>0$ il termine è $\sim3n^{\alpha-3}$. Complessivamente: $$\boxed{+\infty}\ \text{se }\alpha>3,\qquad\boxed{3}\ \text{se }\alpha=3,\qquad\boxed{0}\ \text{se }\alpha\lt3.$$ $\blacksquare$` },

{ id: 'E2.43', sez: 2, tema: 'o-piccoli', d: 3,
  t: r`Studiare al variare di $\alpha\in\R$: $\displaystyle\lim_{n\to+\infty}\frac{\sin\frac1{n^{\alpha^2+1}}-\log\left(1+\frac2n\right)}{n^{2-\alpha}}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`$\alpha^2+1>0$ sempre, quindi $\sin\frac1{n^{\alpha^2+1}}=\frac1{n^{\alpha^2+1}}+o\left(\frac1{n^{\alpha^2+1}}\right)$.`,
           r`Raccogli $\frac1n$ al numeratore: resta $\frac1{n^{\alpha^2}}-2+o(1)$. Il caso $\alpha=0$ è diverso dagli altri!` ],
  sol: r`Numeratore $=\frac1n\left[\frac1{n^{\alpha^2}}+o\left(\frac1{n^{\alpha^2}}\right)-2+o(1)\right]$, quindi il termine è $\dfrac{\frac1{n^{\alpha^2}}-2+o(1)}{n^{3-\alpha}}$.<ul><li>$\alpha=0$: $\frac{-1+o(1)}{n^3}\to0$.</li><li>$\alpha\ne0$: $\frac1{n^{\alpha^2}}\to0$ e resta $\frac{-2+o(1)}{n^{3-\alpha}}$: tende a $-2$ se $\alpha=3$, a $0$ se $\alpha\lt3$, a $-\infty$ se $\alpha>3$.</li></ul> Il limite vale $\boxed{-\infty}$ se $\alpha>3$, $\boxed{-2}$ se $\alpha=3$, $\boxed{0}$ se $\alpha\lt3$. $\blacksquare$` },

{ id: 'E2.44', sez: 2, tema: 'Numero e', d: 1,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\frac{n!+5}{n!}\right)^{n!}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`$\frac{n!+5}{n!}=1+\frac5{n!}$.`,
           r`Se $a_n\to\pm\infty$, allora $\left(1+\frac\alpha{a_n}\right)^{a_n}\to e^\alpha$.` ],
  sol: r`$\left(1+\frac5{n!}\right)^{n!}\to\boxed{e^5}$, applicando il limite notevole con $a_n=n!\to+\infty$ e $\alpha=5$. $\blacksquare$` },

{ id: 'E2.45', sez: 2, tema: 'Gerarchia degli infiniti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{e^n-2^{n\log n}}{n^n}$. <span class="small muted">(Esercitazioni 4 e 5)</span>`,
  hints: [ r`Spezza: $\frac{e^n}{n^n}-\frac{2^{n\log n}}{n^n}$.`,
           r`Scrivi tutto in base $e$: $2^{n\log n}=e^{n\log n\log2}$ e $n^n=e^{n\log n}$.` ],
  sol: r`$\frac{e^n}{n^n}\to0$ per la gerarchia. Poi $$\frac{2^{n\log n}}{n^n}=e^{n\log n\,(\log2-1)}\to e^{-\infty}=0,$$ perché $\log2-1\lt0$ (infatti $2\lt e$). Il limite vale $\boxed{0}$. $\blacksquare$` },

/* ======================= SEZIONE 3 ======================= */
{ id: 'E3.1', sez: 3, tema: 'Serie telescopiche', d: 1,
  t: r`Studiare il carattere e, se possibile, calcolare la somma di $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$.`,
  hints: [ r`Decomponi in fratti semplici: $\frac{1}{n(n+1)}=\frac An+\frac B{n+1}$.`,
           r`Trovi $A=1$, $B=-1$. Scrivi la somma parziale e osserva le cancellazioni.`,
           r`$s_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1n-\frac1{n+1}\right)$.` ],
  sol: r`<strong>Decomposizione.</strong> $$\frac{1}{n(n+1)}=\frac{1}{n}-\frac{1}{n+1}.$$
<strong>Somma parziale (telescopica).</strong>
$$s_n=\sum_{k=1}^{n}\left(\frac1k-\frac1{k+1}\right)=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1n-\frac1{n+1}\right)=1-\frac{1}{n+1}.$$
Tutti i termini intermedi si cancellano a due a due.<br><br>
<strong>Limite.</strong> $$\lim_{n\to\infty}s_n=\lim_{n\to\infty}\left(1-\frac1{n+1}\right)=1.$$
La serie <strong>converge</strong> e $$\boxed{\,\sum_{n=1}^{\infty}\frac{1}{n(n+1)}=1\,}$$ $\blacksquare$<br><br>
<em>Nota.</em> Le serie telescopiche sono fra le pochissime di cui si sa calcolare la somma esatta. Riconoscerle vale punti: cerca sempre se $a_n=b_n-b_{n+1}$.` },

{ id: 'E3.2', sez: 3, tema: 'Confronto asintotico', d: 1,
  t: r`Studiare il carattere della serie $\displaystyle\sum_{n=1}^{\infty}\frac{3n+2}{n^{3}-n+1}$.`,
  hints: [ r`I termini sono positivi definitivamente: puoi usare il confronto asintotico.`,
           r`Tieni solo i termini dominanti a numeratore e denominatore.`,
           r`Ottieni $a_n\sim\frac{3}{n^{2}}$: confronta con la serie armonica generalizzata.` ],
  sol: r`I termini sono positivi per $n\ge1$. Per $n\to\infty$ dominano $3n$ a numeratore e $n^{3}$ a denominatore:
$$a_n=\frac{3n+2}{n^{3}-n+1}=\frac{3n\left(1+\frac{2}{3n}\right)}{n^{3}\left(1-\frac1{n^{2}}+\frac1{n^{3}}\right)}\sim\frac{3n}{n^{3}}=\frac{3}{n^{2}}.$$
Applichiamo il <strong>criterio del confronto asintotico</strong> con $b_n=\frac1{n^{2}}$:
$$\lim_{n\to\infty}\frac{a_n}{b_n}=3\in(0,+\infty),$$
quindi le due serie hanno lo stesso carattere. Poiché $\sum\frac1{n^{2}}$ è la serie armonica generalizzata con $\alpha=2>1$, essa converge.
$$\boxed{\,\text{la serie converge}\,}$$ $\blacksquare$` },

{ id: 'E3.3', sez: 3, tema: 'Criterio del rapporto', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac{n!}{n^{n}}$ e di $\displaystyle\sum_{n=1}^{\infty}\frac{(n!)^{2}}{(2n)!}$.`,
  hints: [ r`Ci sono fattoriali: il criterio del rapporto è la scelta naturale.`,
           r`Per la prima: $\frac{a_{n+1}}{a_n}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^{n}}{n!}$. Semplifica $(n+1)!=(n+1)\,n!$.`,
           r`Ottieni $\left(\frac{n}{n+1}\right)^{n}=\frac{1}{\left(1+\frac1n\right)^{n}}\to\frac1e$.` ],
  sol: r`<strong>Prima serie.</strong> $a_n=\frac{n!}{n^{n}}>0$. Calcoliamo il rapporto:
$$\frac{a_{n+1}}{a_n}=\frac{(n+1)!}{(n+1)^{\,n+1}}\cdot\frac{n^{n}}{n!}=\frac{(n+1)\,n!}{(n+1)^{\,n+1}}\cdot\frac{n^{n}}{n!}=\frac{n^{n}}{(n+1)^{n}}=\left(\frac{n}{n+1}\right)^{n}=\frac{1}{\left(1+\frac1n\right)^{n}}.$$
Poiché $\left(1+\frac1n\right)^{n}\to e$, si ha $\frac{a_{n+1}}{a_n}\to\frac1e\approx0{,}368<1$: per il <strong>criterio del rapporto</strong> la serie <strong>converge</strong>.<br><br>
<strong>Seconda serie.</strong> $a_n=\frac{(n!)^{2}}{(2n)!}>0$:
$$\frac{a_{n+1}}{a_n}=\frac{\bigl((n+1)!\bigr)^{2}}{(2n+2)!}\cdot\frac{(2n)!}{(n!)^{2}}=\frac{(n+1)^{2}\,(n!)^{2}}{(2n+2)(2n+1)\,(2n)!}\cdot\frac{(2n)!}{(n!)^{2}}=\frac{(n+1)^{2}}{(2n+2)(2n+1)}.$$
Semplificando $2n+2=2(n+1)$:
$$\frac{a_{n+1}}{a_n}=\frac{(n+1)^{2}}{2(n+1)(2n+1)}=\frac{n+1}{2(2n+1)}\longrightarrow\frac14<1.$$
Anche questa serie <strong>converge</strong>. $\blacksquare$<br><br>
<em>Da ricordare:</em> $(n+1)!=(n+1)\,n!$ e $(2n+2)!=(2n+2)(2n+1)(2n)!$ — la semplificazione dei fattoriali è il passaggio dove si sbaglia più spesso.` },

{ id: 'E3.4', sez: 3, tema: 'Criterio della radice', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\left(\frac{3n+1}{4n+5}\right)^{n}$ e di $\displaystyle\sum_{n=1}^{\infty}\left(1-\frac1n\right)^{n^{2}}$.`,
  hints: [ r`Compaiono potenze $n$-esime: prova il criterio della radice.`,
           r`Per la seconda, $\sqrt[n]{a_n}=\left(1-\frac1n\right)^{n}$. Ricordi a cosa tende?`,
           r`$\left(1-\frac1n\right)^{n}\to e^{-1}$.` ],
  sol: r`<strong>Prima serie.</strong> $a_n=\left(\frac{3n+1}{4n+5}\right)^{n}\ge0$ e
$$\sqrt[n]{a_n}=\frac{3n+1}{4n+5}=\frac{3+\frac1n}{4+\frac5n}\longrightarrow\frac34<1.$$
Per il <strong>criterio della radice</strong> la serie <strong>converge</strong>.<br><br>
<strong>Seconda serie.</strong> $a_n=\left(1-\frac1n\right)^{n^{2}}\ge0$ (per $n\ge1$) e
$$\sqrt[n]{a_n}=\left(1-\frac1n\right)^{n}\longrightarrow e^{-1}=\frac1e\approx0{,}368<1.$$
Anche questa serie <strong>converge</strong>. $\blacksquare$<br><br>
<em>Segnale da riconoscere:</em> ogni volta che l'esponente è $n$ (o $n^2$, o $an+b$), la radice $n$-esima semplifica tutto. Con esponenti costanti, invece, la radice non aiuta e serve il confronto asintotico.` },

{ id: 'E3.5', sez: 3, tema: 'Serie geometrica', d: 1,
  t: r`Calcolare la somma di $\displaystyle\sum_{n=2}^{\infty}\frac{3^{n}+(-2)^{n}}{5^{n}}$.`,
  hints: [ r`Spezza in due serie geometriche di ragione $\frac35$ e $-\frac25$.`,
           r`Attenzione: le serie partono da $n=2$, non da $n=0$.`,
           r`Formula: $\sum_{n\ge n_0}q^{n}=\frac{q^{\,n_0}}{1-q}$.` ],
  sol: r`Spezziamo (lecito: entrambe le serie convergono assolutamente):
$$\sum_{n=2}^{\infty}\frac{3^{n}+(-2)^{n}}{5^{n}}=\sum_{n=2}^{\infty}\left(\frac35\right)^{n}+\sum_{n=2}^{\infty}\left(-\frac25\right)^{n}.$$
Entrambe sono geometriche con $|q|<1$, quindi convergono. Usando $\sum_{n\ge n_0}q^{n}=\frac{q^{\,n_0}}{1-q}$:
$$\sum_{n=2}^{\infty}\left(\frac35\right)^{n}=\frac{\left(\frac35\right)^{2}}{1-\frac35}=\frac{\frac{9}{25}}{\frac25}=\frac{9}{25}\cdot\frac52=\frac{9}{10},$$
$$\sum_{n=2}^{\infty}\left(-\frac25\right)^{n}=\frac{\left(-\frac25\right)^{2}}{1-\left(-\frac25\right)}=\frac{\frac{4}{25}}{\frac75}=\frac{4}{25}\cdot\frac57=\frac{4}{35}.$$
Sommando:
$$\frac{9}{10}+\frac{4}{35}=\frac{63}{70}+\frac{8}{70}=\frac{71}{70}.$$
$$\boxed{\,\sum_{n=2}^{\infty}\frac{3^{n}+(-2)^{n}}{5^{n}}=\frac{71}{70}\,}$$ $\blacksquare$` },

{ id: 'E3.6', sez: 3, tema: 'Serie alternate', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{\sqrt n}$ e di $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n^{2}+1}$.`,
  hints: [ r`Parti sempre dalla convergenza assoluta: studia $\sum|a_n|$.`,
           r`Per la prima, $\sum\frac{1}{\sqrt n}=\sum\frac{1}{n^{1/2}}$ ha $\alpha=\frac12\le1$.`,
           r`Se l'assoluta fallisce e la serie è alternata, verifica le tre ipotesi di Leibniz.` ],
  sol: r`<strong>Prima serie.</strong> <em>Assoluta:</em> $\sum\left|\frac{(-1)^{n}}{\sqrt n}\right|=\sum\frac{1}{n^{1/2}}$ è armonica generalizzata con $\alpha=\frac12\le1$, quindi <strong>diverge</strong>: non c'è convergenza assoluta.<br>
<em>Semplice (Leibniz):</em> posto $b_n=\frac{1}{\sqrt n}$, si ha (i) $b_n\ge0$; (ii) $b_n$ è strettamente decrescente; (iii) $b_n\to0$. Tutte e tre le ipotesi sono soddisfatte, quindi la serie <strong>converge semplicemente</strong> ma non assolutamente: è <em>semplicemente convergente</em>.<br><br>
<strong>Seconda serie.</strong> <em>Assoluta:</em> $\sum\frac{1}{n^{2}+1}$ con $\frac{1}{n^{2}+1}\sim\frac{1}{n^{2}}$ e $\alpha=2>1$: per confronto asintotico <strong>converge</strong>.<br>
Dunque la serie converge <strong>assolutamente</strong>, e per il teorema «assoluta $\Rightarrow$ semplice» converge anche semplicemente. $\blacksquare$<br><br>
<em>Metodo da seguire sempre, in quest'ordine:</em> 1) $a_n\to0$? (se no, si è già concluso) 2) converge assolutamente? 3) se no ed è alternata, Leibniz.` },

{ id: 'E3.7', sez: 3, tema: 'Condizione necessaria', d: 1,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,n}{n+1}$ e di $\displaystyle\sum_{n=1}^{\infty}\left(1+\frac1n\right)^{n}$.`,
  hints: [ r`Prima di ogni criterio, controlla sempre se $a_n\to0$.`,
           r`Per la prima: $\frac{n}{n+1}\to1$, quindi $a_n$ oscilla fra valori vicini a $\pm1$.`,
           r`Per la seconda: $a_n\to e\ne0$.` ],
  sol: r`<strong>Prima serie.</strong> $a_n=\frac{(-1)^{n}n}{n+1}$. Si ha $\frac{n}{n+1}\to1$, quindi $|a_n|\to1\ne0$ e la successione $(a_n)$ oscilla fra valori prossimi a $+1$ e $-1$: in particolare $a_n\not\to0$. Per la <strong>condizione necessaria</strong> la serie <strong>non converge</strong>; essendo a segno alternato con termini che non tendono a $0$, le somme parziali oscillano: la serie è <strong>indeterminata</strong>.<br><br>
<em>Osservazione:</em> Leibniz qui non si applica, perché l'ipotesi $b_n\to0$ è violata.<br><br>
<strong>Seconda serie.</strong> $a_n=\left(1+\frac1n\right)^{n}\to e\approx2{,}718\ne0$. Ancora per la condizione necessaria la serie non converge; poiché i termini sono positivi, essa <strong>diverge a $+\infty$</strong>. $\blacksquare$<br><br>
<em>Morale:</em> il controllo $a_n\to0$ costa dieci secondi e talvolta risolve l'esercizio da solo. Farlo sempre per primo.` },

{ id: 'E3.8', sez: 3, tema: 'Confronto asintotico', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\left(1-\cos\frac1n\right)$ e di $\displaystyle\sum_{n=1}^{\infty}\sin\frac{1}{\sqrt n}$.`,
  hints: [ r`Usa i limiti notevoli come equivalenze asintotiche: $1-\cos x\sim\frac{x^{2}}{2}$, $\sin x\sim x$ per $x\to0$.`,
           r`Qui $x=\frac1n\to0$ e $x=\frac{1}{\sqrt n}\to0$.`,
           r`Poi confronta con la serie armonica generalizzata.` ],
  sol: r`<strong>Prima serie.</strong> I termini sono positivi. Con $x=\frac1n\to0$ e il limite notevole $1-\cos x\sim\frac{x^{2}}{2}$:
$$a_n=1-\cos\frac1n\sim\frac{1}{2n^{2}}.$$
Per il criterio del confronto asintotico (con $b_n=\frac1{n^2}$, $\ell=\frac12\in(0,+\infty)$) la serie ha lo stesso carattere di $\sum\frac{1}{n^{2}}$, che converge perché $\alpha=2>1$. Dunque <strong>converge</strong>.<br><br>
<strong>Seconda serie.</strong> I termini sono positivi definitivamente. Con $x=\frac1{\sqrt n}\to0$ e $\sin x\sim x$:
$$a_n=\sin\frac{1}{\sqrt n}\sim\frac{1}{\sqrt n}=\frac{1}{n^{1/2}}.$$
Qui $\alpha=\frac12\le1$, quindi la serie di confronto <strong>diverge</strong> e, per il confronto asintotico, anche $\sum\sin\frac{1}{\sqrt n}$ <strong>diverge a $+\infty$</strong>. $\blacksquare$<br><br>
<em>Errore da evitare:</em> il fatto che $a_n\to0$ non dice nulla sul carattere — in entrambi gli esempi il termine generale è infinitesimo, ma solo la prima serie converge. Conta la <em>velocità</em> con cui tende a zero.` },

{ id: 'E3.9', sez: 3, tema: 'Serie telescopiche', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\left(\sqrt{n+1}-\sqrt n\right)$ e di $\displaystyle\sum_{n=1}^{\infty}\ln\!\left(1+\frac1n\right)$.`,
  hints: [ r`Entrambe sono telescopiche: scrivi la somma parziale.`,
           r`Per la seconda usa $\ln\left(1+\frac1n\right)=\ln\frac{n+1}{n}=\ln(n+1)-\ln n$.`,
           r`Il termine generale tende a $0$ in entrambi i casi — ma questo non basta.` ],
  sol: r`<strong>Prima serie.</strong> La somma parziale è telescopica:
$$s_n=\sum_{k=1}^{n}\left(\sqrt{k+1}-\sqrt k\right)=\sqrt{n+1}-\sqrt1=\sqrt{n+1}-1\longrightarrow+\infty.$$
La serie <strong>diverge a $+\infty$</strong>.<br><br>
<strong>Seconda serie.</strong> Usando $\ln\left(1+\frac1n\right)=\ln(n+1)-\ln n$:
$$s_n=\sum_{k=1}^{n}\bigl[\ln(k+1)-\ln k\bigr]=\ln(n+1)-\ln1=\ln(n+1)\longrightarrow+\infty.$$
Anche questa serie <strong>diverge a $+\infty$</strong>. $\blacksquare$<br><br>
<strong>Osservazione importante.</strong> In entrambi i casi il termine generale è infinitesimo: $\sqrt{n+1}-\sqrt n=\frac{1}{\sqrt{n+1}+\sqrt n}\sim\frac{1}{2\sqrt n}$ e $\ln\left(1+\frac1n\right)\sim\frac1n$. Il confronto asintotico conferma: $\alpha=\frac12\le1$ e $\alpha=1\le1$, entrambe divergenti. Sono controesempi «gemelli» della serie armonica alla non sufficienza della condizione necessaria.` },

{ id: 'E3.10', sez: 3, tema: 'Criterio del rapporto', d: 2,
  t: r`Determinare per quali $x>0$ converge la serie $\displaystyle\sum_{n=1}^{\infty}\frac{x^{n}}{n}$, e studiare a parte i casi limite.`,
  hints: [ r`Applica il criterio del rapporto trattando $x$ come parametro.`,
           r`$\frac{a_{n+1}}{a_n}=x\cdot\frac{n}{n+1}\to x$. Il criterio decide per $x\ne1$.`,
           r`Il caso $x=1$ va studiato a parte: che serie diventa?` ],
  sol: r`I termini sono positivi per $x>0$. Applichiamo il <strong>criterio del rapporto</strong>:
$$\frac{a_{n+1}}{a_n}=\frac{x^{\,n+1}}{n+1}\cdot\frac{n}{x^{n}}=x\cdot\frac{n}{n+1}\longrightarrow x.$$
<ul><li>Se $x<1$: il limite è $<1$, la serie <strong>converge</strong>.</li>
<li>Se $x>1$: il limite è $>1$, la serie <strong>diverge</strong>.</li>
<li>Se $x=1$: il criterio non decide. Ma la serie diventa $\sum\frac1n$, la serie <strong>armonica</strong>, che <strong>diverge</strong>.</li></ul>
$$\boxed{\,\text{converge}\iff 0\lt x<1\,}$$
<em>Completamento (fuori dal parametro richiesto).</em> Per $x=-1$ si ottiene $\sum\frac{(-1)^{n}}{n}$, che converge per Leibniz ma non assolutamente; per $x<-1$ il termine generale non tende a $0$ e la serie è indeterminata. L'insieme di convergenza è dunque $[-1,1)$. $\blacksquare$` },


/* ---------- Esercitazione 5 (16 ottobre): serie a termini non negativi ---------- */
{ id: 'E3.11', sez: 3, tema: 'Criterio del confronto', d: 1,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac2{n^2+2n}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`I termini sono positivi: si può confrontare.`,
           r`$n^2+2n\ge n^2$, quindi $\frac2{n^2+2n}\le\frac2{n^2}$.` ],
  sol: r`Serie a termini positivi con $\frac2{n^2+2n}\le\frac2{n^2}$. Poiché $\sum\frac1{n^p}$ converge per $p>1$, converge $2\sum\frac1{n^2}$, e per il <strong>criterio del confronto</strong> la serie <strong>converge</strong>. <span class="small muted">È anche telescopica: $\frac2{n(n+2)}=\frac1n-\frac1{n+2}$, con somma $\frac32$.</span> $\blacksquare$` },

{ id: 'E3.12', sez: 3, tema: 'Criterio del confronto', d: 1,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=0}^{\infty}\frac{n^2}{3^n}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`Per la gerarchia degli infiniti, definitivamente $n^2\le2^n$.`,
           r`Allora $\frac{n^2}{3^n}\le\left(\frac23\right)^n$: una geometrica.` ],
  sol: r`Termini $\ge0$ e infinitesimi. Definitivamente $n^2\le2^n$, quindi $\frac{n^2}{3^n}\le\left(\frac23\right)^n$, e la geometrica di ragione $\frac23\lt1$ converge: per confronto la serie <strong>converge</strong>. <span class="small muted">In alternativa, con il criterio del rapporto: $\frac{(n+1)^2}{3n^2}\to\frac13\lt1$.</span> $\blacksquare$` },

{ id: 'E3.13', sez: 3, tema: 'Criterio del confronto', d: 1,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac{\log n}{n}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`Il termine tende a $0$: la condizione necessaria non basta a concludere.`,
           r`Definitivamente $\log n\ge1$ (per $n\ge3$): confronta con $\frac1n$.` ],
  sol: r`Per $n\ge3$ si ha $\log n\ge1$, quindi $\frac{\log n}n\ge\frac1n$, e la serie armonica diverge: per confronto la serie <strong>diverge</strong> a $+\infty$. <strong>Morale:</strong> termine generale infinitesimo e serie divergente, come per l'armonica. $\blacksquare$` },

{ id: 'E3.14', sez: 3, tema: 'Serie geometrica', d: 1,
  t: r`Dimostrare che $\displaystyle\sum_{n=1}^{\infty}\frac{3^{n+1}}{4^{n+2}}$ converge e calcolarne la somma. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`$\frac{3^{n+1}}{4^{n+2}}=\frac3{16}\left(\frac34\right)^n$.`,
           r`La serie parte da $n=1$: $\sum_{n=1}^\infty q^n=\frac1{1-q}-1$.` ],
  sol: r`$$\sum_{n=1}^{\infty}\frac{3^{n+1}}{4^{n+2}}=\frac3{16}\sum_{n=1}^{\infty}\left(\frac34\right)^n=\frac3{16}\left[\frac1{1-\frac34}-1\right]=\frac3{16}\cdot3=\boxed{\tfrac9{16}}.$$ Converge perché è una geometrica di ragione $\frac34\lt1$. <strong>Controllo</strong> con «primo termine diviso $1-q$»: il primo termine è $\frac9{64}$, e $\frac{9/64}{1/4}=\frac9{16}$. $\blacksquare$` },

{ id: 'E3.15', sez: 3, tema: 'Confronto asintotico', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac{n^4-3\sin n}{3^n+4n}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`Il termine è definitivamente positivo: $n^4-3\sin n\ge n^4-3$.`,
           r`$3\sin n=o(n^4)$ e $4n=o(3^n)$: a che cosa è asintotico il termine?`,
           r`$\frac{n^4}{3^n}\le\left(\frac23\right)^n$ definitivamente.` ],
  sol: r`$\frac{n^4-3\sin n}{3^n+4n}=\frac{n^4+o(n^4)}{3^n+o(3^n)}\sim\frac{n^4}{3^n}$. Definitivamente $n^4\le2^n$, quindi $\frac{n^4}{3^n}\le\left(\frac23\right)^n$ e $\sum\frac{n^4}{3^n}$ converge per confronto con la geometrica. Per il <strong>confronto asintotico</strong> (corollario: termini asintotici, stesso carattere) la serie <strong>converge</strong>. $\blacksquare$` },

{ id: 'E3.16', sez: 3, tema: 'Criterio del confronto', d: 2,
  t: r`Studiare il carattere di $\displaystyle\sum_{n=1}^{\infty}\frac{(n+1)\,(2+\sin n)}{\sqrt[3]{n^5}}$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`$1\le2+\sin n\le3$: i termini sono positivi.`,
           r`Il termine tende a $0$ (è $\le\frac{3(n+1)}{n^{5/3}}$), ma conviene minorarlo.` ],
  sol: r`Il termine è infinitesimo, perché $\le\frac{3(n+1)}{n^{5/3}}\sim\frac3{n^{2/3}}\to0$; ma $$\frac{(n+1)(2+\sin n)}{n^{5/3}}\ge\frac{n+1}{n^{5/3}}>\frac n{n^{5/3}}=\frac1{n^{2/3}},$$ e $\sum\frac1{n^{2/3}}$ diverge ($\frac23\le1$). Per confronto la serie <strong>diverge</strong> a $+\infty$. $\blacksquare$` },

{ id: 'E3.17', sez: 3, tema: 'Confronto asintotico', d: 3,
  t: r`Stabilire al variare di $\alpha\in\R$ il carattere di $\displaystyle\sum_{n=1}^{\infty}\left(e^{1/n}-1\right)\log n\left[1-\cos\frac1n\right]^\alpha$. <span class="small muted">(Esercitazione 5)</span>`,
  hints: [ r`Termini definitivamente $\ge0$; usa $e^{1/n}-1\sim\frac1n$ e $1-\cos\frac1n\sim\frac1{2n^2}$.`,
           r`Il termine è $\sim\frac{\log n}{2^\alpha n^{2\alpha+1}}$. Per $\alpha\le0$ minoralo togliendo il logaritmo.`,
           r`Per $\alpha>0$ confronta asintoticamente con $\frac1{n^{\alpha+1}}$.` ],
  sol: r`Il termine è $\sim a_n:=\dfrac{\log n}{2^\alpha n^{2\alpha+1}}$.<ul><li>$\alpha\le0$: $a_n\ge\frac1{2^\alpha n^{2\alpha+1}}$ definitivamente (per $n\ge3$), e $\sum\frac1{n^{2\alpha+1}}$ diverge perché $2\alpha+1\le1$: per confronto e confronto asintotico la serie <strong>diverge</strong>.</li><li>$\alpha>0$: con $b_n=\frac1{n^{\alpha+1}}$, $\frac{a_n}{b_n}=\frac{\log n}{2^\alpha n^\alpha}\to0$ e $\sum b_n$ converge ($\alpha+1>1$): la serie <strong>converge</strong>.</li></ul> $\blacksquare$` },

/* ---------- Esercitazione 6 (23 ottobre): convergenza semplice e assoluta ---------- */
{ id: 'E3.18', sez: 3, tema: 'Serie alternate', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{n}{n^2+1}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Con $a_n=\frac n{n^2+1}$: positiva e infinitesima. Per Leibniz manca la monotonia.`,
           r`$a_{n+1}\le a_n\iff(n+1)(n^2+1)\le n\left[(n+1)^2+1\right]$: sviluppa e semplifica.`,
           r`Per l'assoluta: $a_n\sim\frac1n$.` ],
  sol: r`<strong>Semplice.</strong> $a_n:=\frac n{n^2+1}>0$ e $a_n\to0$. La monotonia: $$\frac{n+1}{(n+1)^2+1}\le\frac n{n^2+1}\iff n^3+n^2+n+1\le n^3+2n^2+2n\iff0\le n^2+n-1,$$ vera definitivamente (anzi per ogni $n\ge1$), perché $n^2+n-1\to+\infty$. Per il <strong>criterio di Leibniz</strong> la serie converge semplicemente.<br>
<strong>Assoluta.</strong> $|(-1)^na_n|=\frac n{n^2+1}\sim\frac1n$, e la serie armonica diverge: per confronto asintotico la serie dei moduli diverge. La serie <strong>converge semplicemente ma non assolutamente</strong>. $\blacksquare$<br>
<em>Morale:</em> per la monotonia si scrive la disuguaglianza $a_{n+1}\le a_n$ e la si riduce a qualcosa di ovvio, «almeno definitivamente».` },

{ id: 'E3.19', sez: 3, tema: 'Serie alternate', d: 1,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}\sin\left(\frac\pi2+n\pi\right)\frac1{\sqrt n}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Quanto vale $\sin\left(\frac\pi2+n\pi\right)$? Usa la formula di addizione, o il grafico.`,
           r`È $(-1)^n$: la serie è $\sum\frac{(-1)^n}{\sqrt n}$.` ],
  sol: r`$\sin\left(\frac\pi2+n\pi\right)=\sin\frac\pi2\cos(n\pi)+\sin(n\pi)\cos\frac\pi2=(-1)^n$, quindi la serie è $\sum\frac{(-1)^n}{\sqrt n}$.<br>
$a_n=\frac1{\sqrt n}$ è positiva, infinitesima e strettamente decrescente (perché $\sqrt n$ è strettamente crescente): per <strong>Leibniz</strong> la serie converge semplicemente. Ma $\sum\frac1{n^{1/2}}$ diverge ($\frac12\le1$): <strong>non converge assolutamente</strong>. $\blacksquare$` },

{ id: 'E3.20', sez: 3, tema: 'Convergenza assoluta', d: 1,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=0}^{\infty}(-1)^ne^{-n^2}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Passa ai moduli: $|a_n|=e^{-n^2}$.`,
           r`Criterio della radice: $\sqrt[n]{e^{-n^2}}=e^{-n}$.` ],
  sol: r`$|a_n|=e^{-n^2}$ e $\sqrt[n]{|a_n|}=\left(e^{-n^2}\right)^{1/n}=e^{-n}\to0\lt1$: per il <strong>criterio della radice</strong> la serie dei moduli converge. La serie <strong>converge assolutamente, quindi anche semplicemente</strong>. $\blacksquare$<br><span class="small muted">Negli appunti la radice è scritta su $a_n$; va presa su $|a_n|$, perché la radice $n$-esima di un numero negativo non serve al criterio.</span>` },

{ id: 'E3.21', sez: 3, tema: 'Serie alternate', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\frac{n+1}{2n^2-3n}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`$a_n=\frac{n+1}{2n^2-3n}$ è positiva solo definitivamente: per quali $n$?`,
           r`La monotonia: $(n+2)(2n^2-3n)\le(n+1)(2n^2+n-1)$ si riduce a $2n^2+6n-1\ge0$.`,
           r`Per l'assoluta: $a_n\sim\frac1{2n}$.` ],
  sol: r`$a_n:=\frac{n+1}{2n^2-3n}$: per $n=1$ vale $-2$, ma $2n^2-3n>0$ per $n\ge2$, quindi $a_n>0$ definitivamente, e $a_n\to0$.<br>
<strong>Monotonia</strong> (per $n\ge2$, dove i denominatori sono positivi): $$\frac{n+2}{2n^2+n-1}\le\frac{n+1}{2n^2-3n}\iff(n+2)(2n^2-3n)\le(n+1)(2n^2+n-1)\iff2n^2+6n-1\ge0,$$ vera definitivamente. Per <strong>Leibniz</strong> la serie converge semplicemente.<br>
<strong>Assoluta.</strong> $a_n=\frac{n+o(n)}{2n^2+o(n^2)}\sim\frac1{2n}$ e $\frac12\sum\frac1n$ diverge: <strong>non converge assolutamente</strong>. <strong>Controllo:</strong> $a_2=1{,}5$, $a_3=0{,}44$, $a_4=0{,}25$, e $n\,a_n\to\frac12$. $\blacksquare$` },

{ id: 'E3.22', sez: 3, tema: 'Serie alternate', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n\log n}{n}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Per l'assoluta basta un confronto: $\frac{\log n}n\ge\frac1n$ per $n\ge3$.`,
           r`Per la monotonia di $\frac{\log n}n$ passa a $\log\left((n+1)^n\right)\le\log\left(n^{n+1}\right)$.`,
           r`Si arriva a $\left(1+\frac1n\right)^n\le n$: il primo membro tende a $e$, il secondo a $+\infty$.` ],
  sol: r`<strong>Assoluta.</strong> $\left|\frac{(-1)^n\log n}n\right|=\frac{\log n}n\ge\frac1n$ per $n\ge3$, e $\sum\frac1n$ diverge: per il <strong>criterio del confronto</strong> la serie dei moduli diverge.<br>
<strong>Semplice.</strong> $\frac{\log n}n\ge0$, $\to0$ per la gerarchia degli infiniti, ed è definitivamente non crescente: $$\frac{\log(n+1)}{n+1}\le\frac{\log n}n\iff n\log(n+1)\le(n+1)\log n\iff(n+1)^n\le n^{n+1}\iff\left(1+\frac1n\right)^n\le n,$$ vera definitivamente perché $\left(1+\frac1n\right)^n\to e$ e $n\to+\infty$ (si usa che $\log$ è crescente). Per <strong>Leibniz</strong> converge semplicemente. $\blacksquare$<br>
<strong>Controllo:</strong> $\frac{\log2}2\approx0{,}347\lt\frac{\log3}3\approx0{,}366$: la successione decresce solo da $n=3$, ed è per questo che serve «definitivamente».` },

{ id: 'E3.23', sez: 3, tema: 'Criterio del rapporto', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n(2n)!}{5^n(n!)^2}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Passa ai moduli e usa il rapporto: ci sono fattoriali.`,
           r`$(2n+2)!=(2n+2)(2n+1)(2n)!$ e $[(n+1)!]^2=(n+1)^2(n!)^2$.` ],
  sol: r`Il modulo del termine è $a_n:=\frac{(2n)!}{5^n(n!)^2}$. $$\frac{a_{n+1}}{a_n}=\frac{(2n+2)(2n+1)(2n)!}{5\cdot5^n(n+1)^2(n!)^2}\cdot\frac{5^n(n!)^2}{(2n)!}=\frac{4n^2+6n+2}{5(n^2+2n+1)}\to\frac45\lt1.$$ Per il <strong>criterio del rapporto</strong> la serie dei moduli converge: la serie <strong>converge assolutamente, quindi semplicemente</strong>. <strong>Controllo:</strong> per $n=10^4$ il rapporto vale $\approx0{,}79996$. $\blacksquare$` },

{ id: 'E3.24', sez: 3, tema: 'Serie alternate', d: 1,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\left(e^{1/\sqrt n}-1\right)$. <span class="small muted">(Esercitazione 6, per casa)</span>`,
  hints: [ r`$e^{1/\sqrt n}-1\sim\frac1{\sqrt n}$: che cosa dice sull'assoluta?`,
           r`Per la monotonia: $\frac1{\sqrt{n+1}}\lt\frac1{\sqrt n}$ e l'esponenziale è crescente.` ],
  sol: r`$e^{1/\sqrt n}-1>0$ per $n\ge1$ e $e^{1/\sqrt n}-1\sim\frac1{\sqrt n}$: la serie dei moduli diverge, quindi <strong>non converge assolutamente</strong>. Però il termine tende a $0$ ed è strettamente decrescente, perché $\sqrt{n+1}>\sqrt n\Rightarrow\frac1{\sqrt{n+1}}\lt\frac1{\sqrt n}\Rightarrow e^{1/\sqrt{n+1}}\lt e^{1/\sqrt n}$ ($e^x$ è strettamente crescente). Per <strong>Leibniz</strong> la serie converge semplicemente. $\blacksquare$<br><em>Morale:</em> la monotonia si ricava dalla monotonia delle funzioni che compongono il termine, non dall'asintotico.` },

{ id: 'E3.25', sez: 3, tema: 'Serie alternate', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\sin\frac3n$. <span class="small muted">(Esercitazione 6, per casa)</span>`,
  hints: [ r`Per $n\ge1$ è $0\lt\frac3n\le3\lt\pi$: segno del seno?`,
           r`Il seno è crescente solo su $\left[0,\frac\pi2\right]$: da quale $n$ in poi $\frac3n$ ci sta?` ],
  sol: r`Per $n\ge1$, $0\lt\frac3n\lt\pi$, quindi $\sin\frac3n>0$; inoltre $\sin\frac3n\sim\frac3n\to0$.<br>
<strong>Monotonia:</strong> $\frac3{n+1}\lt\frac3n$ e $\sin$ è strettamente crescente su $\left[0,\frac\pi2\right]$, dove $\frac3n$ sta per $n\ge2$: la successione è definitivamente decrescente. (Fra $n=1$ e $n=2$ no: $\sin3\approx0{,}14\lt\sin1{,}5\approx1$.) Per <strong>Leibniz</strong> converge semplicemente.<br>
<strong>Assoluta:</strong> $\sin\frac3n\sim\frac3n$, e la serie armonica diverge: per confronto asintotico <strong>non converge assolutamente</strong>. $\blacksquare$` },

{ id: 'E3.26', sez: 3, tema: 'Serie alternate', d: 3,
  t: r`Studiare la serie $\displaystyle\sum_{n=1}^{\infty}\left(\frac{(-1)^n}{\sqrt n}+\frac1n\right)$. Che cosa insegna sul criterio di Leibniz e sul confronto asintotico? <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Spezzala: $\sum\frac{(-1)^n}{\sqrt n}$ converge (Leibniz), $\sum\frac1n$ diverge. Si possono sommare? (Linearità, Lezione 10.)`,
           r`Il termine si scrive $(-1)^n\left[\frac1{\sqrt n}+\frac{(-1)^n}n\right]$ con la parentesi positiva, infinitesima e $\sim\frac1{\sqrt n}$. Perché Leibniz non si applica?`,
           r`Il termine è $\sim\frac{(-1)^n}{\sqrt n}$, la cui serie converge. Che cosa vuol dire per il confronto asintotico?` ],
  sol: r`<strong>Carattere.</strong> Per la linearità (Lezione 10): se $\sum a_n$ e $\sum b_n$ sono regolari e la somma non è $+\infty-\infty$, allora $\sum(a_n+b_n)=\sum a_n+\sum b_n$. Qui $\sum\frac{(-1)^n}{\sqrt n}$ converge (Leibniz, esercizio E3.19) e $\sum\frac1n=+\infty$: la serie <strong>diverge a $+\infty$</strong>, quindi non converge né semplicemente né assolutamente.<br><br>
<strong>Lezione 1: la monotonia per Leibniz non si verifica su un asintotico.</strong> Il termine è $(-1)^nc_n$ con $c_n=\frac1{\sqrt n}+\frac{(-1)^n}n$, che è positivo per $n>1$, infinitesimo e $\sim\frac1{\sqrt n}$, una successione decrescente. Ma $c_n$ <strong>non</strong> è decrescente ($c_2\approx1{,}21$, $c_3\approx0{,}24$, $c_4=0{,}75$): se lo fosse, Leibniz darebbe la convergenza, mentre la serie diverge.<br><br>
<strong>Lezione 2: il confronto asintotico vale solo per serie a termini (definitivamente) non negativi.</strong> Il termine è $\sim\frac{(-1)^n}{\sqrt n}$, la cui serie converge, eppure la nostra diverge. $\blacksquare$` },

{ id: 'E3.27', sez: 3, tema: 'Convergenza assoluta', d: 3,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\,\frac{4+(-1)^n3n\sin\frac5{n^2}}{7+\sqrt n}$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Moltiplica dentro: $(-1)^n\cdot(-1)^n=1$. Il termine è $\frac{(-1)^n4}{7+\sqrt n}+\frac{3n\sin(5/n^2)}{7+\sqrt n}$.`,
           r`La prima serie converge per Leibniz, la seconda ha termini positivi e $\sim\frac{15}{n^{3/2}}$.`,
           r`Per l'assoluta: $(-1)^n3n\sin\frac5{n^2}\sim(-1)^n\frac{15}n\to0$, quindi il modulo è $\sim\frac4{\sqrt n}$.` ],
  sol: r`<strong>Semplice.</strong> Il termine è $a_n+b_n$ con $a_n:=\frac{(-1)^n4}{7+\sqrt n}$ e $b_n:=\frac{3n\sin(5/n^2)}{7+\sqrt n}$.<ul>
<li>$\frac4{7+\sqrt n}$ è positiva, infinitesima e strettamente decrescente ($\sqrt n\lt\sqrt{n+1}$): $\sum a_n$ converge per <strong>Leibniz</strong>.</li>
<li>$b_n>0$ per $n\ge2$ (lì $0\lt\frac5{n^2}\lt\pi$) e $b_n\sim\frac{3n\cdot5/n^2}{\sqrt n}=\frac{15}{n^{3/2}}$: $\sum b_n$ converge per <strong>confronto asintotico</strong>.</li></ul>
Somma di due serie convergenti: la serie <strong>converge semplicemente</strong>.<br>
<strong>Assoluta.</strong> $(-1)^n3n\sin\frac5{n^2}\sim(-1)^n\frac{15}n\to0$, quindi definitivamente $4+(-1)^n3n\sin\frac5{n^2}>0$ e il modulo del termine è $$\frac{4+o(1)}{7+\sqrt n}\sim\frac4{n^{1/2}}:$$ per confronto asintotico la serie dei moduli diverge. <strong>Non converge assolutamente.</strong> $\blacksquare$<br>
<em>Morale:</em> quando il termine non è della forma $(-1)^nc_n$ con $c_n$ monotòna, si spezza in una parte alla Leibniz e una parte a termini positivi.` },

{ id: 'E3.28', sez: 3, tema: 'Serie con parametro', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=0}^{\infty}\frac1{\sqrt{n+1}}\,\frac{(\alpha-3)^n}{2^n}$ al variare di $\alpha\in\R$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`Scrivi $a_n=\frac{q^n}{\sqrt{n+1}}$ con $q=\frac{\alpha-3}2$: tutto dipende da $q$ rispetto a $\pm1$.`,
           r`$|q|\lt1$: confronto con la geometrica. $q=\pm1$: armonica generalizzata o Leibniz.`,
           r`$q\lt-1$: il termine non tende a $0$ e cambia segno.` ],
  sol: r`Sia $q:=\frac{\alpha-3}2$, $a_n=\frac{q^n}{\sqrt{n+1}}$.<ul>
<li>$q>1$ ($\alpha>5$): $a_n\to+\infty$ per la gerarchia; termini positivi, <strong>diverge a $+\infty$</strong>.</li>
<li>$q=1$ ($\alpha=5$): $a_n=\frac1{\sqrt{n+1}}\sim\frac1{n^{1/2}}$: <strong>diverge a $+\infty$</strong> (confronto asintotico).</li>
<li>$|q|\lt1$ ($1\lt\alpha\lt5$): $0\le|a_n|\le|q|^n$ e la geometrica di ragione $|q|$ converge: <strong>converge assolutamente</strong> (confronto), quindi semplicemente.</li>
<li>$q=-1$ ($\alpha=1$): $a_n=\frac{(-1)^n}{\sqrt{n+1}}$, con $\frac1{\sqrt{n+1}}$ infinitesima e strettamente decrescente: <strong>converge semplicemente</strong> (Leibniz), non assolutamente.</li>
<li>$q\lt-1$ ($\alpha\lt1$): $a_n=(-1)^n\frac{|q|^n}{\sqrt{n+1}}$ con $\frac{|q|^n}{\sqrt{n+1}}\to+\infty$: $a_n$ non ha limite, la serie è <strong>irregolare</strong> (e la serie dei moduli diverge).</li></ul>
<strong>Riassunto:</strong> diverge a $+\infty$ per $\alpha\ge5$; converge assolutamente per $1\lt\alpha\lt5$; solo semplicemente per $\alpha=1$; irregolare per $\alpha\lt1$. $\blacksquare$` },

{ id: 'E3.29', sez: 3, tema: 'Serie con parametro', d: 3,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}\frac{3^n}n\left(\frac\alpha{\alpha+1}\right)^n$ al variare di $\alpha\in\R$, $\alpha\ne-1$. <span class="small muted">(Esercitazione 6)</span>`,
  hints: [ r`$a_n=\frac{q^n}n$ con $q=\frac{3\alpha}{\alpha+1}$. Risolvi $q>1$, $q=1$, $|q|\lt1$, $q=-1$, $q\lt-1$.`,
           r`$q>1\iff\frac{2\alpha-1}{\alpha+1}>0$; $\ q>-1\iff\frac{4\alpha+1}{\alpha+1}>0$.`,
           r`I valori di confine sono $\alpha=\frac12$ ($q=1$) e $\alpha=-\frac14$ ($q=-1$).` ],
  sol: r`$a_n=\frac{q^n}n$ con $q:=\frac{3\alpha}{\alpha+1}$.<ul>
<li>$q>1\iff\frac{2\alpha-1}{\alpha+1}>0\iff\alpha\lt-1$ o $\alpha>\frac12$: $a_n\to+\infty$, <strong>diverge a $+\infty$</strong>.</li>
<li>$q=1\iff\alpha=\frac12$: serie armonica, <strong>diverge a $+\infty$</strong>.</li>
<li>$|q|\lt1$: serve anche $q>-1\iff\frac{4\alpha+1}{\alpha+1}>0\iff\alpha\lt-1$ o $\alpha>-\frac14$; con $q\lt1$ ($-1\lt\alpha\lt\frac12$) si ottiene $-\frac14\lt\alpha\lt\frac12$. Lì $|a_n|\le|q|^n$: <strong>converge assolutamente</strong> per confronto con la geometrica.</li>
<li>$q=-1\iff\alpha=-\frac14$ (infatti $\frac{-3/4}{3/4}=-1$): $\sum\frac{(-1)^n}n$, <strong>converge semplicemente</strong> (Leibniz), non assolutamente.</li>
<li>$q\lt-1\iff-1\lt\alpha\lt-\frac14$: $|a_n|=\frac{|q|^n}n\to+\infty$ e il segno alterna: <strong>irregolare</strong>.</li></ul>
<strong>Riassunto:</strong> diverge a $+\infty$ per $\alpha\lt-1$ o $\alpha\ge\frac12$; converge assolutamente per $-\frac14\lt\alpha\lt\frac12$; solo semplicemente per $\alpha=-\frac14$; irregolare per $-1\lt\alpha\lt-\frac14$. <strong>Controllo:</strong> $q(0{,}4)\approx0{,}857$, $q(-0{,}3)\approx-1{,}29$, $q(-2)=6$. $\blacksquare$` },

{ id: 'E3.30', sez: 3, tema: 'Criterio della radice', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\frac{n^5}{e^n}\left[\log\left(\left(1+\frac1{e^n}\right)^{e^n}\right)\right]^n$. <span class="small muted">(Esercitazione 6, per casa)</span>`,
  hints: [ r`C'è una potenza $n$-esima: radice sui moduli.`,
           r`$\left(1+\frac1{e^n}\right)^{e^n}\to e$, perché $\left(1+\frac1{x_n}\right)^{x_n}\to e$ per ogni $x_n\to+\infty$.` ],
  sol: r`Il modulo del termine è positivo, e $$\sqrt[n]{|a_n|}=\frac{n^{5/n}}e\cdot\log\left(\left(1+\frac1{e^n}\right)^{e^n}\right)\to\frac1e\cdot\log e=\frac1e\lt1,$$ perché $n^{5/n}=e^{5\log n/n}\to1$ e $\left(1+\frac1{e^n}\right)^{e^n}\to e$. Per il <strong>criterio della radice</strong> la serie <strong>converge assolutamente</strong>, quindi semplicemente. $\blacksquare$` },

{ id: 'E3.31', sez: 3, tema: 'Serie alternate', d: 3,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}(-1)^n\left(\sqrt[n]{n+1}-\cos\frac1{n+1}\right)$. <span class="small muted">(Esercitazione 6, per casa)</span>`,
  hints: [ r`$\sqrt[n]{n+1}=e^{\log(n+1)/n}\to1$ e $\cos\frac1{n+1}\to1$: il termine è infinitesimo. Segno? $\sqrt[n]{n+1}>1\ge\cos(\cdot)$.`,
           r`Monotonia: $\sqrt[n]{n+1}$ decresce (si riduce a $\left(1+\frac1{n+1}\right)^{n+1}\lt n+2$), $\cos\frac1{n+1}$ cresce. La differenza?`,
           r`Assoluta: $e^t-1\sim t$ e $1-\cos t\sim\frac{t^2}2$; quale dei due addendi domina?` ],
  sol: r`Siano $a_n:=\sqrt[n]{n+1}$ e $b_n:=\cos\frac1{n+1}$. $a_n=e^{\log(n+1)/n}\to1$ e $b_n\to1$, quindi $a_n-b_n\to0$; e $a_n-b_n>0$, perché $a_n>1\ge b_n$.<br>
<strong>Monotonia.</strong> $a_{n+1}\lt a_n\iff\frac{\log(n+2)}{n+1}\lt\frac{\log(n+1)}n\iff(n+2)^n\lt(n+1)^{n+1}\iff\left(1+\frac1{n+1}\right)^{n+1}\cdot\frac1{n+2}\lt1$, vero perché il primo fattore è $\lt e\lt3\le n+2$. Invece $b_n$ è strettamente crescente ($\cos$ decresce su $[0,\pi]$ e $\frac1{n+1}$ decresce). Quindi $a_{n+1}-b_{n+1}\lt a_n-b_{n+1}\lt a_n-b_n$: la differenza è decrescente, e per <strong>Leibniz</strong> la serie converge semplicemente.<br>
<strong>Assoluta.</strong> $$a_n-b_n=\underbrace{e^{\frac{\log(n+1)}n}-1}_{\sim\frac{\log n}n}+\underbrace{1-\cos\tfrac1{n+1}}_{\sim\frac1{2n^2}}\sim\frac{\log n}n,$$ perché $\frac{1/(2n^2)}{\log n/n}=\frac1{2n\log n}\to0$. Poiché $\frac{\log n}n\ge\frac1n$ per $n\ge3$, $\sum\frac{\log n}n$ diverge: per confronto asintotico <strong>non converge assolutamente</strong>. <strong>Controllo:</strong> $\frac{n\,(a_n-b_n)}{\log n}\approx1{,}00001$ per $n=10^6$. $\blacksquare$<br>
<em>Morale:</em> differenza fra una successione decrescente e una crescente è decrescente. È il modo pulito di avere la monotonia per Leibniz quando il termine è una differenza.` },

{ id: 'E3.32', sez: 3, tema: 'Serie con parametro', d: 2,
  t: r`Studiare la convergenza semplice e assoluta di $\displaystyle\sum_{n=1}^{\infty}\frac{\alpha^{n+3}}{7^n\arctan(n)\log(n^3+1)}$ al variare di $\alpha\in\R$. <span class="small muted">(Esercitazione 6, per casa)</span>`,
  hints: [ r`Raccogli $\alpha^3$: resta $a_n=\frac{(\alpha/7)^n}{\arctan(n)\log(n^3+1)}$.`,
           r`Per $\alpha=7$: $\arctan n\to\frac\pi2$ e $\log(n^3+1)\sim3\log n$; e $\frac1{\log n}>\frac1n$.`,
           r`Per $\alpha=-7$: Leibniz, perché il denominatore è prodotto di funzioni crescenti.` ],
  sol: r`La serie è $\alpha^3\sum a_n$ con $a_n:=\frac{(\alpha/7)^n}{\arctan(n)\log(n^3+1)}$ (per $\alpha=0$ è la serie nulla).<ul>
<li>$\alpha>7$: $a_n\to+\infty$ (gerarchia): <strong>diverge a $+\infty$</strong>. $\alpha\lt-7$: $a_n$ alterna il segno con modulo $\to+\infty$: <strong>irregolare</strong>.</li>
<li>$\alpha=7$: $a_n=\frac1{\arctan(n)\log(n^3+1)}\sim\frac1{\frac\pi2\cdot3\log n}=\frac2{3\pi\log n}$, e $\sum\frac1{\log n}$ diverge per confronto con l'armonica ($\frac1{\log n}>\frac1n$): <strong>diverge a $+\infty$</strong>.</li>
<li>$\alpha=-7$: $a_n=\frac{(-1)^n}{\arctan(n)\log(n^3+1)}$; la frazione è positiva, infinitesima e strettamente decrescente (il denominatore è prodotto di funzioni crescenti e positive): <strong>converge semplicemente</strong> (Leibniz), non assolutamente (caso $\alpha=7$).</li>
<li>$-7\lt\alpha\lt7$: per $n\ge2$ il denominatore è $>1$ ($\arctan2\cdot\log9\approx2{,}43$), quindi $|a_n|\lt\left|\frac\alpha7\right|^n$: <strong>converge assolutamente</strong> per confronto con la geometrica.</li></ul>
<strong>Riassunto:</strong> diverge a $+\infty$ per $\alpha\ge7$; converge assolutamente per $-7\lt\alpha\lt7$; solo semplicemente per $\alpha=-7$; irregolare per $\alpha\lt-7$. $\blacksquare$<br><span class="small muted">Per $n=1$ il denominatore vale $\frac\pi4\log2\approx0{,}54\lt1$: la stima con la geometrica vale da $n=2$, e basta «definitivamente».</span>` },

/* ======================= SEZIONE 4 ======================= */
{ id: 'E4.1', sez: 4, tema: 'Verifica con la definizione', d: 1,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to-1}(4-2x)=6$.`,
  hints: [ r`Scrivi $|f(x)-\ell|$ e raccogli: deve comparire $|x-(-1)|=|x+1|$.`,
           r`$|4-2x-6|=2|x+1|$. Per quali $x$ è $\lt\eps$?` ],
  sol: r`Fissato $\eps>0$: $|f(x)-6|=|-2x-2|=2|x+1|\lt\eps\iff|x+1|\lt\frac\eps2$. Con $\delta:=\frac\eps2$, per ogni $x$ con $0\lt|x+1|\lt\delta$ vale $|f(x)-6|\lt\eps$: è la definizione 7. <strong>Controllo</strong> con un numero: $\eps=0{,}1$, $\delta=0{,}05$, $x=-0{,}96$ dà $f(x)=5{,}92$, a distanza $0{,}08\lt0{,}1$ da $6$. $\blacksquare$` },

{ id: 'E4.2', sez: 4, tema: 'Verifica con la definizione', d: 1,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to0}x\sin\frac1x=0$.`,
  hints: [ r`Non serve risolvere una disequazione: basta una maggiorazione.`,
           r`$\left|\sin\frac1x\right|\le1$, quindi $\left|x\sin\frac1x\right|\le|x|$.` ],
  sol: r`Per $x\ne0$: $\left|x\sin\frac1x-0\right|=|x|\left|\sin\frac1x\right|\le|x|$. Fissato $\eps>0$, con $\delta:=\eps$ si ha, per $0\lt|x|\lt\delta$, $\left|x\sin\frac1x\right|\le|x|\lt\eps$. $\blacksquare$<br><em>Morale:</em> è la dimostrazione di «infinitesima per limitata» in un caso particolare. Basta <strong>una</strong> maggiorazione $|f(x)-\ell|\le C|x-x_0|$ per avere $\delta=\frac\eps C$.` },

{ id: 'E4.3', sez: 4, tema: 'Verifica con la definizione', d: 2,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to+\infty}\frac{2x+1}{x+3}=2$, rispettando la convenzione $\nu_\eps>0$.`,
  hints: [ r`Calcola $\frac{2x+1}{x+3}-2$ facendo il denominatore comune.`,
           r`Viene $-\frac5{x+3}$; per $x>-3$ il modulo è $\frac5{x+3}$.`,
           r`$\frac5{x+3}\lt\eps\iff x>\frac5\eps-3$, che può essere negativo: come rendi la soglia positiva?` ],
  sol: r`$\dfrac{2x+1}{x+3}-2=\dfrac{2x+1-2x-6}{x+3}=-\dfrac5{x+3}$. Per $x>-3$: $\left|\dfrac{2x+1}{x+3}-2\right|=\dfrac5{x+3}\lt\eps\iff x+3>\dfrac5\eps\iff x>\dfrac5\eps-3$.<br>
Per $\eps\ge\frac53$ la soglia $\frac5\eps-3$ è $\le0$, quindi si prende $\nu_\eps:=\max\left\{\frac5\eps-3,\,1\right\}>0$: se $x>\nu_\eps$ allora $x>-3$ e $x>\frac5\eps-3$, dunque $|f(x)-2|\lt\eps$. $\blacksquare$<br><strong>Controllo:</strong> $\eps=0{,}5$ dà $\nu=7$; per $x=8$, $f(8)=\frac{17}{11}\approx1{,}545$, e $|1{,}545-2|=0{,}455\lt0{,}5$.` },

{ id: 'E4.4', sez: 4, tema: 'Verifica con la definizione', d: 2,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to2}x^2=4$.`,
  hints: [ r`Fattorizza: $|x^2-4|=|x-2|\,|x+2|$.`,
           r`Il fattore $|x+2|$ dipende da $x$: limitalo decidendo che $\delta\le1$.`,
           r`Se $|x-2|\lt1$ allora $1\lt x\lt3$ e $|x+2|\lt5$. Prendi il minimo fra due numeri.` ],
  sol: r`$|x^2-4|=|x-2|\,|x+2|$. Se $|x-2|\lt1$, allora $1\lt x\lt3$, quindi $3\lt x+2\lt5$ e $|x^2-4|\lt5|x-2|$.<br>
Fissato $\eps>0$, sia $\delta:=\min\left\{1,\frac\eps5\right\}$. Per $0\lt|x-2|\lt\delta$ valgono entrambe le condizioni, e $|x^2-4|\lt5\cdot\frac\eps5=\eps$. $\blacksquare$<br>
<strong>Attenzione:</strong> «$\delta=\frac{\eps}{|x+2|}$» è sbagliato: $\delta$ non può dipendere da $x$. Il $\min$ serve proprio a togliere quella dipendenza.` },

{ id: 'E4.5', sez: 4, tema: 'Verifica con la definizione', d: 2,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to4}\sqrt x=2$.`,
  hints: [ r`Razionalizza: $\sqrt x-2=\dfrac{x-4}{\sqrt x+2}$.`,
           r`Il denominatore è sempre $\ge2$ sul dominio $[0,+\infty)$.` ],
  sol: r`Per $x\ge0$: $|\sqrt x-2|=\dfrac{|x-4|}{\sqrt x+2}\le\dfrac{|x-4|}2$, perché $\sqrt x+2\ge2$. Fissato $\eps>0$, con $\delta:=2\eps$, per $x\in[0,+\infty)$ con $0\lt|x-4|\lt\delta$ si ha $|\sqrt x-2|\lt\frac{2\eps}2=\eps$. $\blacksquare$<br>
<strong>Controllo:</strong> $\eps=0{,}1$, $\delta=0{,}2$, $x=4{,}19$: $\sqrt{4{,}19}\approx2{,}047$, distanza $0{,}047\lt0{,}1$.` },

{ id: 'E4.6', sez: 4, tema: 'Verifica con la definizione', d: 2,
  t: r`Verificare con la definizione che $\displaystyle\lim_{x\to1^+}\frac1{x-1}=+\infty$ e che $\displaystyle\lim_{x\to1^-}\frac1{x-1}=-\infty$. Che cosa se ne deduce su $\lim_{x\to1}\frac1{x-1}$ e sugli asintoti?`,
  hints: [ r`Da destra $x-1\in(0,\delta)$: quanto vale almeno $\frac1{x-1}$?`,
           r`Prova $\delta=\frac1M$, sia da destra sia da sinistra.` ],
  sol: r`<strong>Da destra.</strong> Fissato $M>0$, sia $\delta:=\frac1M$. Se $x\in I^+_\delta(1)$, cioè $0\lt x-1\lt\frac1M$, allora $\frac1{x-1}>M$: è la definizione (11).<br>
<strong>Da sinistra.</strong> Se $x\in I^-_\delta(1)$, cioè $-\frac1M\lt x-1\lt0$, allora $\frac1{x-1}\lt-M$: definizione (15).<br>
I limiti laterali sono diversi, quindi $\nexists\lim_{x\to1}\frac1{x-1}$; e $x=1$ è <strong>asintoto verticale</strong> (limiti laterali infiniti di segno opposto, come per $\frac1x$ nella Lezione 14). $\blacksquare$` },

{ id: 'E4.7', sez: 4, tema: 'Teorema ponte', d: 1,
  t: r`Dimostrare che $\displaystyle\lim_{x\to+\infty}\sin x$ non esiste.`,
  hints: [ r`Cerca due successioni che vanno a $+\infty$: una dove il seno vale sempre $0$, una dove vale sempre $1$.`,
           r`$x_m=m\pi$ e $y_m=\frac\pi2+2m\pi$.` ],
  sol: r`$x_m:=m\pi\to+\infty$ e $\sin x_m=0\to0$; $\ y_m:=\frac\pi2+2m\pi\to+\infty$ e $\sin y_m=1\to1$. Due successioni che vanno a $+\infty$ con limiti diversi di $\sin$: per il teorema ponte (nella versione con $x_0=+\infty$) il limite non esiste. $\blacksquare$` },

{ id: 'E4.8', sez: 4, tema: 'Teorema ponte', d: 2,
  t: r`Dimostrare che $\displaystyle\lim_{x\to0}\sin\frac1x$ non esiste.`,
  hints: [ r`Imita l'esempio di $\cos\frac1x$ della Lezione 12: scegli i punti in cui $\frac1x$ è un multiplo di $\pi$ e quelli in cui vale $\frac\pi2+2m\pi$.`,
           r`$x_m=\frac1{m\pi}$, $y_m=\frac1{\frac\pi2+2m\pi}$: tendono a $0$? sono diversi da $0$?` ],
  sol: r`$x_m:=\frac1{m\pi}\to0$, $x_m\ne0$, e $\sin\frac1{x_m}=\sin(m\pi)=0\to0$.<br>
$y_m:=\frac1{\frac\pi2+2m\pi}\to0$, $y_m\ne0$, e $\sin\frac1{y_m}=\sin\left(\frac\pi2+2m\pi\right)=1\to1$.<br>
Limiti diversi lungo due successioni in $\R\setminus\{0\}$ che tendono a $0$: per il teorema ponte $\nexists\lim_{x\to0}\sin\frac1x$. $\blacksquare$` },

{ id: 'E4.9', sez: 4, tema: 'Teorema ponte', d: 2,
  t: r`Dimostrare che $\displaystyle\lim_{x\to+\infty}x\sin x$ non esiste (né finito né infinito).`,
  hints: [ r`Riusa le successioni di $\lim_{x\to+\infty}\sin x$.`,
           r`Su $x_m=m\pi$ la funzione vale $0$; su $y_m=\frac\pi2+2m\pi$ vale $y_m$.` ],
  sol: r`Con $x_m=m\pi\to+\infty$: $f(x_m)=m\pi\sin(m\pi)=0\to0$. Con $y_m=\frac\pi2+2m\pi\to+\infty$: $f(y_m)=y_m\cdot1\to+\infty$. Due limiti diversi ($0$ e $+\infty$): per il teorema ponte il limite non esiste. In particolare non è $+\infty$, anche se la funzione è illimitata. $\blacksquare$<br><em>Morale:</em> «illimitata» non vuol dire «tende a $+\infty$».` },

{ id: 'E4.10', sez: 4, tema: 'Limiti destro e sinistro', d: 2,
  t: r`Studiare $\displaystyle\lim_{x\to0}\frac{x^2+|x|}{x}$.`,
  hints: [ r`Il modulo cambia forma a seconda del segno di $x$: separa $x>0$ e $x\lt0$.`,
           r`Per $x>0$ la funzione vale $x+1$, per $x\lt0$ vale $x-1$.` ],
  sol: r`Per $x>0$: $\frac{x^2+x}x=x+1\to1$. Per $x\lt0$: $\frac{x^2-x}x=x-1\to-1$. Quindi $\lim_{x\to0^+}=1\ne-1=\lim_{x\to0^-}$ e, per l'osservazione (i) della Lezione 12, il limite <strong>non esiste</strong>. $\blacksquare$` },

{ id: 'E4.11', sez: 4, tema: 'Limiti notevoli', d: 1,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{\sin(5x)}{3x}$ e $\displaystyle\lim_{x\to0^+}\sqrt x\,\log x$.`,
  hints: [ r`Nel primo moltiplica e dividi per $5x$.`,
           r`Il secondo è $x^\alpha\log x$ con $\alpha=\frac12$ (Lezione 14).` ],
  sol: r`$\dfrac{\sin(5x)}{3x}=\dfrac{\sin(5x)}{5x}\cdot\dfrac53\to1\cdot\dfrac53=\boxed{\tfrac53}$.<br>
$\sqrt x\log x=x^{1/2}\log x\to\boxed{0}$ per $x\to0^+$, perché $\lim_{x\to0^+}x^\alpha\log_ax=0$ per ogni $\alpha>0$ (sostituzione $y=\frac1x$ e gerarchia degli infiniti). <strong>Controllo numerico:</strong> $x=10^{-6}$: $\frac{\sin(5\cdot10^{-6})}{3\cdot10^{-6}}\approx1{,}6667$; $\ \sqrt{10^{-6}}\log10^{-6}\approx-0{,}0138$. $\blacksquare$` },

{ id: 'E4.12', sez: 4, tema: 'Limiti notevoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{1-\cos(2x)}{x\sin x}$.`,
  hints: [ r`Al numeratore $1-\cos t\sim\frac{t^2}2$ con $t=2x$.`,
           r`Al denominatore $\sin x\sim x$.` ],
  sol: r`$1-\cos(2x)\sim\frac{(2x)^2}2=2x^2$ e $x\sin x\sim x\cdot x=x^2$, quindi il limite vale $\frac{2x^2}{x^2}=\boxed{2}$.<br>
In forma esplicita: $\dfrac{1-\cos2x}{(2x)^2}\cdot\dfrac{4x^2}{x\sin x}=\dfrac{1-\cos2x}{(2x)^2}\cdot4\cdot\dfrac{x}{\sin x}\to\dfrac12\cdot4\cdot1=2$. <strong>Controllo:</strong> $x=0{,}001$ dà $\approx2{,}0000$. $\blacksquare$` },

{ id: 'E4.13', sez: 4, tema: 'Limiti notevoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{\log(1+2x)}$.`,
  hints: [ r`Due limiti notevoli: $e^t-1\sim t$ e $\log(1+t)\sim t$ per $t\to0$.`,
           r`Con $t=3x$ sopra e $t=2x$ sotto.` ],
  sol: r`$\dfrac{e^{3x}-1}{\log(1+2x)}=\dfrac{e^{3x}-1}{3x}\cdot\dfrac{2x}{\log(1+2x)}\cdot\dfrac{3x}{2x}\to1\cdot1\cdot\dfrac32=\boxed{\tfrac32}$. <strong>Controllo:</strong> $x=10^{-4}$ dà $\approx1{,}5004$. $\blacksquare$` },

{ id: 'E4.14', sez: 4, tema: 'Limiti notevoli', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to+\infty}\left(1+\frac2x\right)^x$.`,
  hints: [ r`Scrivi la potenza come esponenziale: $f^g=e^{g\log f}$ (Lezione 14).`,
           r`L'esponente è $x\log\left(1+\frac2x\right)$, e $\log(1+t)\sim t$ con $t=\frac2x$.` ],
  sol: r`$\left(1+\frac2x\right)^x=e^{x\log\left(1+\frac2x\right)}$. Con $t=\frac2x\to0^+$: $x\log\left(1+\frac2x\right)=2\cdot\dfrac{\log(1+t)}t\to2$. Per la continuità dell'esponenziale il limite è $\boxed{e^2}$. <strong>Controllo:</strong> $x=10^6$ dà $\approx7{,}3890$, ed $e^2\approx7{,}3891$. $\blacksquare$<br><strong>Attenzione:</strong> «$1^\infty=1$» è falso: è una forma indeterminata.` },

{ id: 'E4.15', sez: 4, tema: 'Limiti notevoli', d: 3,
  t: r`Calcolare $\displaystyle\lim_{x\to0^+}x^{\sin x}$.`,
  hints: [ r`Come per $x^x$: $x^{\sin x}=e^{\sin x\,\log x}$.`,
           r`$\sin x\log x=\dfrac{\sin x}x\cdot x\log x$.` ],
  sol: r`$x^{\sin x}=e^{\sin x\log x}$ e $\sin x\log x=\dfrac{\sin x}x\cdot(x\log x)\to1\cdot0=0$, perché $x\log x\to0$ per $x\to0^+$ (Lezione 14). Quindi il limite è $e^0=\boxed{1}$. <strong>Controllo:</strong> $x=10^{-4}$: $\sin x\log x\approx-0{,}00092$ e $x^{\sin x}\approx0{,}9991$. $\blacksquare$` },

{ id: 'E4.16', sez: 4, tema: 'Asintoti', d: 2,
  t: r`Trovare gli asintoti di $f(x)=\dfrac{2x^2-3x+1}{x+2}$.`,
  hints: [ r`Verticale: dove si annulla il denominatore ma non il numeratore.`,
           r`Obliquo: $m=\lim\frac{f(x)}x$, poi $q=\lim[f(x)-mx]$.`,
           r`$f(x)-2x=\dfrac{-7x+1}{x+2}$.` ],
  sol: r`<strong>Verticale.</strong> In $x=-2$ il numeratore vale $8+6+1=15\ne0$: $\lim_{x\to-2^+}f=+\infty$, $\lim_{x\to-2^-}f=-\infty$, quindi $x=-2$ è asintoto verticale.<br>
<strong>Obliquo</strong> (per $x\to\pm\infty$): $m=\lim\dfrac{2x^2-3x+1}{x^2+2x}=2$; $\ q=\lim\left[\dfrac{2x^2-3x+1}{x+2}-2x\right]=\lim\dfrac{2x^2-3x+1-2x^2-4x}{x+2}=\lim\dfrac{-7x+1}{x+2}=-7$.<br>
Asintoto obliquo $\boxed{y=2x-7}$, sia a $+\infty$ sia a $-\infty$. <strong>Controllo:</strong> con la divisione fra polinomi $f(x)=2x-7+\dfrac{15}{x+2}$, e $\frac{15}{x+2}\to0$. $\blacksquare$` },

{ id: 'E4.17', sez: 4, tema: 'Asintoti', d: 2,
  t: r`Trovare gli asintoti di $f(x)=x+\operatorname{arctg}x$ per $x\to\pm\infty$.`,
  hints: [ r`$\frac{\operatorname{arctg}x}x\to0$, quindi $m=1$ da entrambe le parti.`,
           r`$q=\lim[f(x)-x]=\lim\operatorname{arctg}x$: quanto vale a $+\infty$ e a $-\infty$?` ],
  sol: r`$m=\lim_{x\to\pm\infty}\left(1+\frac{\operatorname{arctg}x}x\right)=1$ (limitata su infinita). $q=\lim[f(x)-x]=\lim\operatorname{arctg}x$, che vale $\frac\pi2$ a $+\infty$ e $-\frac\pi2$ a $-\infty$.<br>
Asintoti obliqui: $\boxed{y=x+\frac\pi2}$ per $x\to+\infty$ e $\boxed{y=x-\frac\pi2}$ per $x\to-\infty$. Come per $\operatorname{arctg}$ (Lezione 14), a destra e a sinistra l'asintoto può cambiare. $\blacksquare$` },

{ id: 'E4.18', sez: 4, tema: 'Asintoti', d: 3,
  t: r`Trovare gli asintoti di $f(x)=\sqrt{x^2+2x}$ (insieme di definizione $(-\infty,-2]\cup[0,+\infty)$).`,
  hints: [ r`$\sqrt{x^2+2x}=|x|\sqrt{1+\frac2x}$: il modulo cambia segno fra $+\infty$ e $-\infty$.`,
           r`$m=1$ a $+\infty$ e $m=-1$ a $-\infty$.`,
           r`Per $q$ razionalizza: $\sqrt{x^2+2x}-mx=\dfrac{x^2+2x-m^2x^2}{\sqrt{x^2+2x}+mx}$.` ],
  sol: r`<strong>$x\to+\infty$.</strong> $\frac{f(x)}x=\sqrt{1+\frac2x}\to1$. $\ f(x)-x=\dfrac{2x}{\sqrt{x^2+2x}+x}=\dfrac{2}{\sqrt{1+\frac2x}+1}\to1$. Asintoto $y=x+1$.<br>
<strong>$x\to-\infty$.</strong> Qui $|x|=-x$: $\frac{f(x)}x=-\sqrt{1+\frac2x}\to-1$. $\ f(x)+x=\dfrac{2x}{\sqrt{x^2+2x}-x}=\dfrac{2x}{-x\left(\sqrt{1+\frac2x}+1\right)}\to\dfrac{2}{-2}=-1$. Asintoto $y=-x-1$.<br>
Non ci sono asintoti verticali: $f$ è continua e limitata vicino a ogni punto del dominio. <strong>Controllo:</strong> $f(1000)-1001\approx-0{,}0005$ e $f(-1000)-999\approx-0{,}0005$. $\blacksquare$` },

{ id: 'E4.19', sez: 4, tema: 'Asintoti', d: 3,
  t: r`Trovare gli asintoti di $f(x)=x\,e^{1/x}$.`,
  hints: [ r`Per gli obliqui: $\frac{f(x)}x=e^{1/x}$, e poi $f(x)-x=x\left(e^{1/x}-1\right)$: sostituisci $t=\frac1x$.`,
           r`In $0$ studia i due limiti laterali: da sinistra $e^{1/x}\to0$, da destra $\frac{e^t}t$ con $t=\frac1x\to+\infty$.` ],
  sol: r`<strong>Obliqui.</strong> $m=\lim_{x\to\pm\infty}e^{1/x}=e^0=1$. $\ q=\lim_{x\to\pm\infty}x\left(e^{1/x}-1\right)=\lim_{t\to0^\pm}\dfrac{e^t-1}t=1$. Asintoto $\boxed{y=x+1}$ da entrambe le parti.<br>
<strong>In $0$.</strong> $\lim_{x\to0^-}xe^{1/x}=0\cdot0=0$; $\ \lim_{x\to0^+}xe^{1/x}=\lim_{t\to+\infty}\dfrac{e^t}t=+\infty$ (gerarchia degli infiniti). Quindi $x=0$ è asintoto verticale <strong>destro</strong>. <strong>Controllo:</strong> $f(1000)-1001\approx0{,}0005$. $\blacksquare$` },

{ id: 'E4.20', sez: 4, tema: 'Continuità e discontinuità', d: 1,
  t: r`Determinare $a\in\R$ in modo che $f(x)=\begin{cases}ax+1 & x\le1\\ x^2+2 & x>1\end{cases}$ sia continua in $\R$.`,
  hints: [ r`Fuori da $x=1$ è un polinomio, quindi continua: resta solo $x=1$.`,
           r`Serve $\lim_{x\to1^-}f=\lim_{x\to1^+}f=f(1)$.` ],
  sol: r`Per $x\ne1$ $f$ coincide con un polinomio, quindi è continua. In $x=1$: $f(1)=a+1=\lim_{x\to1^-}f(x)$ e $\lim_{x\to1^+}f(x)=1+2=3$. La continuità richiede $a+1=3$, cioè $\boxed{a=2}$. <strong>Controllo:</strong> con $a=2$ entrambi i rami valgono $3$ in $x=1$. $\blacksquare$` },

{ id: 'E4.21', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Determinare $b\in\R$ in modo che $f(x)=\begin{cases}\dfrac{\sin(3x)}x & x\lt0\\[4pt] x^2+b & x\ge0\end{cases}$ sia continua in $0$.`,
  hints: [ r`Il limite da sinistra è un limite notevole.`,
           r`Da destra e in $0$ vale $b$.` ],
  sol: r`$\lim_{x\to0^-}\dfrac{\sin3x}x=\lim 3\cdot\dfrac{\sin3x}{3x}=3$; $\ \lim_{x\to0^+}(x^2+b)=b=f(0)$. Continuità in $0$ $\iff b=3$. $\boxed{b=3}$ $\blacksquare$` },

{ id: 'E4.22', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Classificare il punto $x_0=1$ per $f(x)=\begin{cases}\dfrac{x^2-1}{|x-1|} & x\ne1\\[4pt] 0 & x=1.\end{cases}$`,
  hints: [ r`$x^2-1=(x-1)(x+1)$, e $\frac{x-1}{|x-1|}$ vale $\pm1$.`,
           r`Calcola i due limiti laterali: sono finiti?` ],
  sol: r`$f(x)=\dfrac{(x-1)(x+1)}{|x-1|}$. Per $x>1$: $f(x)=x+1\to2$. Per $x\lt1$: $f(x)=-(x+1)\to-2$. I limiti laterali sono finiti e diversi: <strong>discontinuità di prima specie</strong>, con salto $s(1)=|2-(-2)|=\boxed{4}$. Il valore $f(1)=0$ non cambia la classificazione. $\blacksquare$` },

/* ---------- Esercitazione 7 (6 novembre): limiti, asintoti, continuità ---------- */
{ id: 'E4.23', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{\log(\cos(3x))}{\sin(x-\pi)\,(e^x-1)}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`È una forma $\frac00$: studia numeratore e denominatore separatamente, con gli asintotici.`,
           r`$\log(\cos3x)=\log\bigl(1+(\cos3x-1)\bigr)$, e $\cos3x-1\to0$.`,
           r`$\sin(x-\pi)=-\sin x$ (formula di sottrazione).` ],
  sol: r`<strong>Numeratore.</strong> $\log(\cos3x)=\log\bigl(1+(\cos3x-1)\bigr)\sim\cos3x-1=-(1-\cos3x)\sim-\frac12(3x)^2=-\frac92x^2$.<br>
<strong>Denominatore.</strong> $\sin(x-\pi)=\sin x\cos(-\pi)+\sin(-\pi)\cos x=-\sin x\sim-x$ e $e^x-1\sim x$, quindi $\sin(x-\pi)(e^x-1)\sim-x^2$.<br>
Allora $f(x)\sim\dfrac{-\frac92x^2}{-x^2}$ e il limite vale $\boxed{\tfrac92}$. <strong>Controllo numerico:</strong> $x=10^{-3}$ dà $4{,}4978$. $\blacksquare$` },

{ id: 'E4.24', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to+\infty}\left(\frac{x^2}{x^2+1}\right)^{x(x-1)}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`È una forma $1^\infty$: scrivi la base come $1+\text{(qualcosa che tende a 0)}$.`,
           r`$\frac{x^2}{x^2+1}=1+\frac{-1}{x^2+1}$.`,
           r`Fai comparire l'esponente $x^2+1$, così da usare $\left(1+\frac ay\right)^y\to e^a$.` ],
  sol: r`$\left(\dfrac{x^2}{x^2+1}\right)^{x^2-x}=\left(1+\dfrac{-1}{x^2+1}\right)^{x^2-x}=\left[\left(1+\dfrac{-1}{x^2+1}\right)^{x^2+1}\right]^{\frac{x^2-x}{x^2+1}}.$<br>
La parentesi quadra tende a $e^{-1}$ (limite notevole con $y=x^2+1\to+\infty$) e l'esponente $\frac{x^2-x}{x^2+1}\to1$: il limite è $\left(e^{-1}\right)^1=\boxed{\tfrac1e}$. <strong>Controllo:</strong> $x=1000$ dà $0{,}3682$, e $\frac1e\approx0{,}3679$. $\blacksquare$` },

{ id: 'E4.25', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to\frac12}\frac{\cos(\pi x)}{x-2x^2}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Per usare $\sin t\sim t$ serve un argomento che tende a $0$: scrivi $\pi x=\pi\left(x-\frac12\right)+\frac\pi2$.`,
           r`$\cos\left(\theta+\frac\pi2\right)=-\sin\theta$.`,
           r`Al denominatore raccogli: $x-2x^2=2x\left(\frac12-x\right)$.` ],
  sol: r`$\cos(\pi x)=\cos\left(\pi\left(x-\tfrac12\right)+\tfrac\pi2\right)=\cos\left(\pi\left(x-\tfrac12\right)\right)\underbrace{\cos\tfrac\pi2}_{=0}-\sin\left(\pi\left(x-\tfrac12\right)\right)\underbrace{\sin\tfrac\pi2}_{=1}=-\sin\left(\pi\left(x-\tfrac12\right)\right)\sim\pi\left(\tfrac12-x\right).$<br>
Con $x-2x^2=2x\left(\frac12-x\right)$ e $2x\to1$: $$\frac{\cos(\pi x)}{x-2x^2}\sim\frac{\pi\left(\frac12-x\right)}{\frac12-x}=\pi.$$ Il limite vale $\boxed{\pi}$. <strong>Controllo:</strong> $x=0{,}5001$ dà $3{,}1410$. $\blacksquare$` },

{ id: 'E4.26', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to+\infty}\left[1+\sin\left(\frac2{x^2}\right)\right]^{x^3\log\left(1+\frac1{2x}\right)}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Forma $1^\infty$: scrivi la potenza come $e^{\text{esponente}\cdot\log(\text{base})}$.`,
           r`Tre fattori infinitesimi o infiniti: $x^3$, $\log\left(1+\frac1{2x}\right)\sim\frac1{2x}$, $\log\left(1+\sin\frac2{x^2}\right)\sim\frac2{x^2}$.` ],
  sol: r`$\left[1+\sin\frac2{x^2}\right]^{x^3\log\left(1+\frac1{2x}\right)}=e^{\,x^3\log\left(1+\frac1{2x}\right)\log\left(1+\sin\frac2{x^2}\right)}$. Per $x\to+\infty$: $$x^3\log\left(1+\frac1{2x}\right)\log\left(1+\sin\frac2{x^2}\right)\sim x^3\cdot\frac1{2x}\cdot\sin\frac2{x^2}\sim\frac{x^3}{2x}\cdot\frac2{x^2}=1.$$ Per la continuità dell'esponenziale il limite è $e^1=\boxed{e}$. <strong>Controllo:</strong> $x=1000$ dà $2{,}7176$. $\blacksquare$` },

{ id: 'E4.27', sez: 4, tema: 'Calcolo di limiti', d: 1,
  t: r`Calcolare $\displaystyle\lim_{x\to0^-}\frac{\operatorname{tg}(2x)+4x^5+2^x}{\sin x+x^2}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Prima di cercare asintotici, sostituisci: il numeratore tende davvero a $0$?`,
           r`Il denominatore: $\sin x=x+o(x)$ e $x^2=o(x)$. Che segno ha per $x\to0^-$?` ],
  sol: r`Il numeratore tende a $0+0+2^0=1$, quindi è $\sim1$: <strong>non</strong> è una forma $\frac00$. Al denominatore $\sin x+x^2=x+o(x)+x^2=x+o(x)\sim x$, perché $x^2=o(x)$ per $x\to0$. Allora $$\frac{\operatorname{tg}(2x)+4x^5+2^x}{\sin x+x^2}\sim\frac1x\xrightarrow{x\to0^-}\frac1{0^-}=\boxed{-\infty}.$$ <strong>Controllo:</strong> $x=-10^{-5}$ dà circa $-10^5$. $\blacksquare$<br><em>Morale:</em> sostituire prima di tutto; da destra lo stesso limite vale $+\infty$.` },

{ id: 'E4.28', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to2}\frac{\operatorname{tg}(x-2)}{|x^2-4|}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`$\operatorname{tg}(x-2)\sim x-2$. Il modulo cambia forma a seconda che $x$ sia a destra o a sinistra di $2$.`,
           r`$|x^2-4|=|x+2|\,|x-2|$: per $x\to2^+$ vale $(x+2)(x-2)$, per $x\to2^-$ vale $(x+2)(2-x)$.` ],
  sol: r`$\operatorname{tg}(x-2)\sim x-2$. In un intorno destro di $2$ si ha $x-2>0$ e $|x^2-4|=(x+2)(x-2)$; in un intorno sinistro $x-2\lt0$ e $|x^2-4|=(x+2)(2-x)$. Quindi $$\lim_{x\to2^+}=\lim\frac{x-2}{(x+2)(x-2)}=\frac14,\qquad\lim_{x\to2^-}=\lim\frac{x-2}{(x+2)(2-x)}=-\frac14.$$ I limiti laterali sono diversi: il limite <strong>non esiste</strong>. Ogni prolungamento di $f$ in $x_0=2$ ha lì una discontinuità di prima specie (salto $\frac12$). <strong>Controllo:</strong> $x=2\pm10^{-4}$ dà $\pm0{,}25$. $\blacksquare$` },

{ id: 'E4.29', sez: 4, tema: 'Calcolo di limiti', d: 3,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{\sqrt[3]{\sqrt{|x|}+1}-\cos^2x}{\sqrt{|x|}+\log\left(\cos^2x\right)}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Al numeratore aggiungi e togli $1$: $\left[(1+|x|^{1/2})^{1/3}-1\right]+\left[1-\cos^2x\right]$.`,
           r`$(1+t)^{1/3}-1\sim\frac t3$; $1-\cos^2x=(1+\cos x)(1-\cos x)\sim x^2$. Quale dei due addendi comanda?`,
           r`$x^2=o\left(|x|^{1/2}\right)$, perché $\frac{x^2}{|x|^{1/2}}=|x|^{3/2}\to0$. Lo stesso confronto serve al denominatore.` ],
  sol: r`<strong>Numeratore.</strong> $\sqrt[3]{\sqrt{|x|}+1}-\cos^2x=\underbrace{(1+|x|^{1/2})^{1/3}-1}_{\sim\frac13|x|^{1/2}}+\underbrace{1-\cos^2x}_{\sim x^2}=\frac13|x|^{1/2}+o\left(|x|^{1/2}\right)+x^2+o(x^2)$. Poiché $x^2=o\left(|x|^{1/2}\right)$, il numeratore è $\frac13|x|^{1/2}+o\left(|x|^{1/2}\right)\sim\frac13|x|^{1/2}$.<br>
<strong>Denominatore.</strong> $\log(\cos^2x)=\log\bigl(1+(\cos^2x-1)\bigr)\sim\cos^2x-1\sim-x^2$, quindi $\sqrt{|x|}+\log(\cos^2x)=|x|^{1/2}-x^2+o(x^2)=|x|^{1/2}+o\left(|x|^{1/2}\right)\sim|x|^{1/2}$ (assorbimento degli o-piccoli, Esercitazione 5).<br>
Il rapporto è $\sim\frac{\frac13|x|^{1/2}}{|x|^{1/2}}$ e il limite vale $\boxed{\tfrac13}$. <strong>Controllo:</strong> $x=10^{-8}$ dà $0{,}33332$. $\blacksquare$` },

{ id: 'E4.30', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to1^+}\log(x)\cdot\log\bigl[\log(x)\bigr]$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Forma $0\cdot\infty$. Sostituisci $t=\log x$: dove va $t$?`,
           r`Resta $\lim_{t\to0^+}t\log t$. Sostituisci ancora $t=e^{-u}$.` ],
  sol: r`Con $t=\log x$ si ha $t\to0^+$ per $x\to1^+$, e il limite diventa $\lim_{t\to0^+}t\log t$.<br>
<strong>Metodo 1.</strong> $t=e^u$, con $u\to-\infty$: $\lim_{u\to-\infty}u\,e^u$. Per la gerarchia degli infiniti $|u|\le e^{-u/2}$ definitivamente per $u\to-\infty$, quindi $0\le|u\,e^u|\le e^u e^{-u/2}=e^{u/2}\to0$, e per confronto il limite è $0$.<br>
<strong>Metodo 2.</strong> $t=e^{-u}$, con $u\to+\infty$: $\lim_{u\to+\infty}e^{-u}\log(e^{-u})=-\lim_{u\to+\infty}\frac u{e^u}=0$, direttamente per la gerarchia degli infiniti.<br>
Il limite vale $\boxed{0}$ (da valori negativi). <strong>Controllo:</strong> $x=1+10^{-5}$ dà $-0{,}000115$. $\blacksquare$` },

{ id: 'E4.31', sez: 4, tema: 'Calcolo di limiti', d: 1,
  t: r`Calcolare $\displaystyle\lim_{x\to0}x\,e^{\sin(1/x)}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`$e^{\sin(1/x)}$ non ha limite per $x\to0$, ma è limitata: fra quali numeri?`,
           r`$\frac1e\le e^{\sin(1/x)}\le e$, e $x\to0$: quale teorema sul prodotto conosci?` ],
  sol: r`Poiché $-1\le\sin\frac1x\le1$ e l'esponenziale è crescente, $\frac1e\le e^{\sin(1/x)}\le e$: la funzione è <strong>limitata</strong>. $x$ è infinitesima, e infinitesima per limitata è infinitesima: il limite vale $\boxed{0}$. In modo esplicito, $0\le\left|x\,e^{\sin(1/x)}\right|\le e|x|\to0$ e si conclude con i carabinieri. $\blacksquare$` },

{ id: 'E4.32', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to+\infty}\log\left(1+e^x\right)\log\left(1+\frac1x\right)$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Il secondo fattore: $\log\left(1+\frac1x\right)\sim\frac1x$.`,
           r`Il primo: raccogli $e^x$ dentro il logaritmo, $\log(1+e^x)=x+\log(1+e^{-x})$.` ],
  sol: r`$\log(1+e^x)=\log\bigl(e^x(1+e^{-x})\bigr)=x+\log(1+e^{-x})\sim x$, perché $\log(1+e^{-x})\to0$. E $\log\left(1+\frac1x\right)\sim\frac1x$. Il prodotto è $\sim x\cdot\frac1x=1$: il limite vale $\boxed{1}$. <strong>Controllo:</strong> $x=300$ dà $0{,}9983$. $\blacksquare$` },

{ id: 'E4.33', sez: 4, tema: 'Calcolo di limiti', d: 1,
  t: r`Calcolare $\displaystyle\lim_{x\to0^+}\frac{\log\left(1+\sqrt x\sin x\right)}{2x}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`L'argomento del logaritmo: $\sqrt x\sin x\to0$, quindi $\log(1+t)\sim t$.`,
           r`$\sqrt x\sin x\sim x^{3/2}$.` ],
  sol: r`$\sqrt x\sin x\sim\sqrt x\cdot x=x^{3/2}\to0$, quindi $\log\left(1+\sqrt x\sin x\right)\sim x^{3/2}$ e $$\frac{\log\left(1+\sqrt x\sin x\right)}{2x}\sim\frac{x^{3/2}}{2x}=\frac{\sqrt x}2\to\boxed{0}.$$ <strong>Controllo:</strong> $x=10^{-6}$ dà $0{,}0005$. $\blacksquare$` },

{ id: 'E4.34', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{x^2}-\cos x}{x^2}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Aggiungi e togli $1$: $e^{x^2}-\cos x=(e^{x^2}-1)+(1-\cos x)$.`,
           r`I due addendi sono dello stesso ordine: scrivili con gli o-piccoli e sommali.` ],
  sol: r`$e^{x^2}-\cos x=\underbrace{e^{x^2}-1}_{\sim x^2}+\underbrace{1-\cos x}_{\sim\frac12x^2}=x^2+o(x^2)+\frac12x^2+o(x^2)=\frac32x^2+o(x^2)$. Diviso per $x^2$ tende a $\boxed{\tfrac32}$. <strong>Controllo:</strong> $x=10^{-3}$ dà $1{,}5000$. $\blacksquare$<br><strong>Attenzione:</strong> la somma di asintotici si fa con gli o-piccoli; qui funziona perché i coefficienti $1$ e $\frac12$ non si cancellano.` },

{ id: 'E4.35', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{\log\left(1+x^2\right)-2\sqrt[3]{\left(e^x-1\right)^2}}{\sqrt[3]{x^2}}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Spezza la frazione in due.`,
           r`$\log(1+x^2)\sim x^2$, e $x^2$ è $o\left(x^{2/3}\right)$.`,
           r`$\dfrac{\sqrt[3]{(e^x-1)^2}}{\sqrt[3]{x^2}}=\sqrt[3]{\left(\dfrac{e^x-1}x\right)^2}$.` ],
  sol: r`$\dfrac{\log(1+x^2)}{\sqrt[3]{x^2}}\sim\dfrac{x^2}{|x|^{2/3}}=|x|^{4/3}\to0$, e $\dfrac{2\sqrt[3]{(e^x-1)^2}}{\sqrt[3]{x^2}}=2\sqrt[3]{\left(\dfrac{e^x-1}x\right)^2}\to2\sqrt[3]{1}=2$, per la continuità della radice cubica. Il limite vale $0-2=\boxed{-2}$. <strong>Controllo:</strong> $x=\pm10^{-5}$ dà $-2{,}0000$. $\blacksquare$` },

{ id: 'E4.36', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\frac{\sqrt2-\sqrt{1+\cos x}}{\sin^2x}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Differenza di radici: moltiplica e dividi per $\sqrt2+\sqrt{1+\cos x}$.`,
           r`Il numeratore diventa $2-(1+\cos x)=1-\cos x\sim\frac{x^2}2$.` ],
  sol: r`$$\frac{\sqrt2-\sqrt{1+\cos x}}{\sin^2x}=\frac{2-(1+\cos x)}{\sin^2x\left(\sqrt2+\sqrt{1+\cos x}\right)}=\frac{1-\cos x}{\sin^2x}\cdot\frac1{\sqrt2+\sqrt{1+\cos x}}.$$ Il primo fattore è $\sim\frac{x^2/2}{x^2}=\frac12$, il secondo tende a $\frac1{2\sqrt2}$. Il limite vale $\frac1{4\sqrt2}=\boxed{\tfrac{\sqrt2}8}$. <strong>Controllo:</strong> $x=10^{-3}$ dà $0{,}17678$, e $\frac{\sqrt2}8\approx0{,}17678$. $\blacksquare$` },

{ id: 'E4.37', sez: 4, tema: 'Calcolo di limiti', d: 2,
  t: r`Calcolare $\displaystyle\lim_{x\to0}\left(\cos x\right)^{\frac1{\sin^2x}}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Forma $1^\infty$: $(\cos x)^{1/\sin^2x}=e^{\frac{\log(\cos x)}{\sin^2x}}$.`,
           r`$\log(\cos x)=\log\bigl(1+(\cos x-1)\bigr)\sim\cos x-1\sim-\frac{x^2}2$.` ],
  sol: r`$(\cos x)^{1/\sin^2x}=e^{\log(\cos x)/\sin^2x}$, e $$\frac{\log(\cos x)}{\sin^2x}\sim\frac{\cos x-1}{x^2}\sim\frac{-\frac12x^2}{x^2}=-\frac12.$$ Il limite vale $\boxed{e^{-1/2}=\tfrac1{\sqrt e}}$. <strong>Controllo:</strong> $x=10^{-3}$ dà $0{,}60652$. $\blacksquare$` },

{ id: 'E4.38', sez: 4, tema: 'Asintoti', d: 3,
  t: r`Trovare il dominio e gli eventuali asintoti di $f(x)=\sqrt[3]{3x^3+5x^2+x}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`La radice cubica è definita ovunque. Per $x\to\pm\infty$ comanda $3x^3$: $f(x)\sim\sqrt[3]3\,x$.`,
           r`$m=\sqrt[3]3$. Per $q$ raccogli $\sqrt[3]{3}\,x$: $f(x)-\sqrt[3]3x=\sqrt[3]3x\left(\sqrt[3]{1+\frac5{3x}+\frac1{3x^2}}-1\right)$.`,
           r`$(1+t)^{1/3}-1\sim\frac t3$ con $t=\frac5{3x}+\frac1{3x^2}\to0$.` ],
  sol: r`Il dominio è $\R$, e $f\to\pm\infty$ per $x\to\pm\infty$: niente asintoti orizzontali (né verticali). Poiché $3x^3+5x^2+x\sim3x^3$, $f(x)\sim\sqrt[3]3\,x$ e $m=\lim\frac{f(x)}x=\sqrt[3]3$. Poi $$f(x)-\sqrt[3]3\,x=\sqrt[3]3\,x\left(\sqrt[3]{1+\tfrac5{3x}+\tfrac1{3x^2}}-1\right)\sim\sqrt[3]3\,x\cdot\frac13\left(\frac5{3x}+\frac1{3x^2}\right)=\frac5{\sqrt[3]{3^5}}+\frac1{\sqrt[3]{3^5}\,x}\to\frac5{\sqrt[3]{3^5}}.$$ Asintoto obliquo $\boxed{y=\sqrt[3]3\,x+\frac5{3\sqrt[3]9}}$ sia a $+\infty$ sia a $-\infty$ ($\sqrt[3]{3^5}=3\sqrt[3]9$). <strong>Controllo:</strong> $\frac5{3\sqrt[3]9}\approx0{,}8012$, e $f(10^4)-\sqrt[3]3\cdot10^4\approx0{,}8012$. $\blacksquare$` },

{ id: 'E4.39', sez: 4, tema: 'Asintoti', d: 2,
  t: r`Trovare il dominio e gli eventuali asintoti di $f(x)=e^{\frac1{4-x^2}}$. <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Dominio: $4-x^2\ne0$. La funzione è pari: basta studiare $x\to2$ e $x\to+\infty$.`,
           r`Per $x\to2^\pm$ l'esponente $\frac1{4-x^2}$ va a $\mp\infty$: attenzione al segno di $4-x^2$.` ],
  sol: r`Dominio: $\R\setminus\{\pm2\}$. $f$ è pari, quindi basta studiare $2$ e $+\infty$.<ul class="mb0">
<li>$x\to\pm\infty$: $\frac1{4-x^2}\to0$ e $f\to e^0=1$. La retta $\boxed{y=1}$ è asintoto orizzontale a $\pm\infty$ (e quindi non ci sono obliqui).</li>
<li>$x\to2^+$: $4-x^2\to0^-$, l'esponente va a $-\infty$ e $f\to0$. $x\to2^-$: $4-x^2\to0^+$, l'esponente va a $+\infty$ e $f\to+\infty$. Quindi $\boxed{x=2}$ è asintoto verticale (da sinistra), e per simmetria $\boxed{x=-2}$ (da destra).</li></ul>
<strong>Controllo:</strong> $f(1{,}99)\approx e^{25}$, $f(2{,}01)\approx e^{-25}$. $\blacksquare$` },

{ id: 'E4.40', sez: 4, tema: 'Asintoti', d: 3,
  t: r`Trovare il dominio e gli eventuali asintoti di $$f(x)=\begin{cases}e^{x\sin\left(\frac1x\right)-\operatorname{arctg}x}&x>0\\ 1&x=0\\ \dfrac{x^3-2x^2+1}{2x^2}&x\lt0.\end{cases}$$ <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Per $x\to+\infty$: $x\sin\frac1x=\frac{\sin(1/x)}{1/x}\to1$.`,
           r`Per $x\to0^+$: $x\sin\frac1x$ è infinitesima per limitata. Per $x\to0^-$ guarda il numeratore.`,
           r`Per $x\to-\infty$: $f(x)\sim\frac x2$, quindi $m=\frac12$; calcola $f(x)-\frac x2$.` ],
  sol: r`Ogni ramo è definito dove serve: il dominio è $\R$.<ul class="mb0">
<li>$x\to+\infty$: $x\sin\frac1x=\frac{\sin(1/x)}{1/x}\to1$ e $\operatorname{arctg}x\to\frac\pi2$, quindi $f\to e^{1-\pi/2}$: $\boxed{y=e^{1-\frac\pi2}}$ è asintoto orizzontale a $+\infty$.</li>
<li>$x\to0^+$: $0\le\left|x\sin\frac1x\right|\le x\to0$ e $\operatorname{arctg}x\to0$, quindi $f\to e^0=1=f(0)$. $x\to0^-$: $\frac{x^3-2x^2+1}{2x^2}\to\frac1{0^+}=+\infty$. Quindi $\boxed{x=0}$ è asintoto verticale (da sinistra).</li>
<li>$x\to-\infty$: $f\sim\frac{x^3}{2x^2}=\frac x2\to-\infty$. $\frac{f(x)}x=\frac{x^3-2x^2+1}{2x^3}\to\frac12$ e $f(x)-\frac x2=\frac{-2x^2+1}{2x^2}\to-1$: $\boxed{y=\frac12x-1}$ è asintoto obliquo a $-\infty$.</li></ul>
<strong>Controllo:</strong> $f(-10^4)-\left(-\frac{10^4}2-1\right)\approx5\cdot10^{-9}$. $\blacksquare$` },

{ id: 'E4.41', sez: 4, tema: 'Asintoti', d: 3,
  t: r`Trovare il dominio e gli eventuali asintoti di $f(x)=\sqrt[3]{\dfrac{(x+1)^5}{x^2}}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Dominio: $x\ne0$. In $0$ il numeratore tende a $1$ e il denominatore a $0^+$.`,
           r`Per $x\to\pm\infty$: $\frac{(x+1)^5}{x^2}=x^3\left(1+\frac1x\right)^5$, e la radice cubica di $x^3$ è $x$ (anche per $x\lt0$).`,
           r`$f(x)-x=x\left[\left(1+\frac1x\right)^{5/3}-1\right]$, e $(1+t)^{5/3}-1\sim\frac53t$.` ],
  sol: r`Dominio: $\R\setminus\{0\}$. Per $x\to0$: $\frac{(x+1)^5}{x^2}\to\frac1{0^+}=+\infty$ da entrambe le parti, quindi $f\to+\infty$ e $\boxed{x=0}$ è asintoto verticale.<br>
Per $x\to\pm\infty$: $f(x)=\sqrt[3]{x^3\left(1+\frac1x\right)^5}=x\left(1+\frac1x\right)^{5/3}$. Allora $m=\lim\left(1+\frac1x\right)^{5/3}=1$ e $$f(x)-x=x\left[\left(1+\tfrac1x\right)^{5/3}-1\right]\sim x\cdot\frac53\cdot\frac1x=\frac53.$$ Asintoto obliquo $\boxed{y=x+\frac53}$ sia a $+\infty$ sia a $-\infty$. <strong>Controllo:</strong> $f(10^4)-10^4\approx1{,}66667$, $f(-10^4)+10^4\approx1{,}66666$. $\blacksquare$` },

{ id: 'E4.42', sez: 4, tema: 'Asintoti', d: 2,
  t: r`Trovare il dominio e gli eventuali asintoti di $f(x)=x-2\operatorname{arctg}x$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Dominio $\R$, funzione continua: niente asintoti verticali.`,
           r`$\frac{f(x)}x=1-\frac{2\operatorname{arctg}x}x\to1$; $f(x)-x=-2\operatorname{arctg}x$ ha limiti diversi a $\pm\infty$.` ],
  sol: r`Dominio $\R$ e $f$ continua: nessun asintoto verticale; $f\to\pm\infty$ per $x\to\pm\infty$, quindi nessun orizzontale. $m=\lim\left(1-\frac{2\operatorname{arctg}x}x\right)=1$ (limitata su infinita), e $q=\lim(-2\operatorname{arctg}x)$ vale $-\pi$ a $+\infty$ e $\pi$ a $-\infty$. Asintoti obliqui: $\boxed{y=x-\pi}$ per $x\to+\infty$ e $\boxed{y=x+\pi}$ per $x\to-\infty$. <strong>Controllo:</strong> $f(10^4)-(10^4-\pi)\approx2\cdot10^{-4}$. $\blacksquare$` },

{ id: 'E4.43', sez: 4, tema: 'Asintoti', d: 1,
  t: r`Trovare il dominio e gli eventuali asintoti di $f(x)=\dfrac{e^x}{\sqrt{e^{2x}+1}}$. <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`Il denominatore non si annulla mai.`,
           r`A $+\infty$ dividi numeratore e denominatore per $e^x$; a $-\infty$ guarda chi va a $0$.` ],
  sol: r`Dominio $\R$, $f$ continua: nessun asintoto verticale. Per $x\to+\infty$: $f(x)=\dfrac1{\sqrt{1+e^{-2x}}}\to1$, asintoto orizzontale $\boxed{y=1}$. Per $x\to-\infty$: $e^x\to0$ e $\sqrt{e^{2x}+1}\to1$, quindi $f\to0$, asintoto orizzontale $\boxed{y=0}$. Con due asintoti orizzontali non ci sono obliqui. <strong>Controllo:</strong> $f(10)\approx1-10^{-9}$, $f(-10)\approx4{,}5\cdot10^{-5}$. $\blacksquare$` },

{ id: 'E4.44', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Determinare $\alpha,\beta\in\R$ tali che sia continua in $(-\infty,2\pi)$ la funzione $$f(x)=\begin{cases}\alpha\dfrac{\sqrt{1+4|x|}-1}{|x|}&x\lt0\\ \beta&x=0\\ \dfrac{e^{\sin^2x}-1}{\log(2-\cos x)}&0\lt x\lt2\pi.\end{cases}$$ <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Fuori da $0$ i rami sono continui (controlla che $\log(2-\cos x)\ne0$ in $(0,2\pi)$). Resta $x=0$.`,
           r`Da sinistra: $(1+t)^{1/2}-1\sim\frac t2$ con $t=4|x|$.`,
           r`Da destra: $e^{\sin^2x}-1\sim\sin^2x\sim x^2$ e $\log(2-\cos x)=\log\bigl(1+(1-\cos x)\bigr)\sim\frac{x^2}2$.` ],
  sol: r`Per $x\lt0$ il primo ramo è continuo; per $x\in(0,2\pi)$ anche il terzo, perché $2-\cos x>1$ e quindi $\log(2-\cos x)\ne0$. Resta la continuità in $0$.<br>
<strong>Da sinistra:</strong> $\alpha\dfrac{(1+4|x|)^{1/2}-1}{|x|}\sim\alpha\dfrac{\frac{4|x|}2}{|x|}=2\alpha$. <strong>Da destra:</strong> $\dfrac{e^{\sin^2x}-1}{\log\bigl(1+(1-\cos x)\bigr)}\sim\dfrac{\sin^2x}{1-\cos x}\sim\dfrac{x^2}{\frac12x^2}=2$.<br>
Serve $2\alpha=\beta=2$: $\boxed{\alpha=1,\ \beta=2}$. <strong>Controllo:</strong> $x=\mp10^{-4}$ dà $1{,}9998$ e $2{,}0000$. $\blacksquare$` },

{ id: 'E4.45', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Discutere al variare di $\alpha\in\R$ la continuità di $f(x)=\begin{cases}\dfrac{e^{-x^2/3}-\cos x}{|x|^\alpha}&x\ne0\\ 0&x=0.\end{cases}$ <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`Fuori da $0$ è continua. Al numeratore aggiungi e togli $1$.`,
           r`$e^{-x^2/3}-1\sim-\frac{x^2}3$ e $1-\cos x\sim\frac{x^2}2$: sommali con gli o-piccoli.`,
           r`Il rapporto è $\sim\frac16|x|^{2-\alpha}$: dipende dal segno di $2-\alpha$.` ],
  sol: r`$e^{-x^2/3}-\cos x=\left(e^{-x^2/3}-1\right)+(1-\cos x)=-\frac{x^2}3+\frac{x^2}2+o(x^2)=\frac16x^2+o(x^2)\sim\frac16x^2$. Quindi $$f(x)\sim\frac{\frac16|x|^2}{|x|^\alpha}=\frac16|x|^{2-\alpha}\xrightarrow{x\to0}\begin{cases}0&\alpha\lt2\\ \frac16&\alpha=2\\ +\infty&\alpha>2.\end{cases}$$ Con $f(0)=0$: $f$ è <strong>continua in $\R$ per $\alpha\lt2$</strong>; per $\alpha=2$ in $0$ c'è una <strong>discontinuità eliminabile</strong> (limiti laterali $\frac16$, valore $0$); per $\alpha>2$ una <strong>discontinuità di seconda specie</strong>. <strong>Controllo:</strong> con $\alpha=2$, $x=10^{-2}$ dà $0{,}16667$. $\blacksquare$<br><span class="small muted">Nella prima versione dell'esercitazione il tutor scriveva «discontinuità di III specie (eliminabile)», la numerazione di molti libri; nella versione del 16 novembre ha corretto in «di tipo eliminabile», come la prof, per la quale la terza specie è quella con un limite laterale che non esiste.</span>` },

{ id: 'E4.46', sez: 4, tema: 'Continuità e discontinuità', d: 3,
  t: r`Determinare $\alpha,\beta\in\R$ tali che sia continua in $[0,1]$ la funzione $f(x)=\begin{cases}\alpha&x=0\\ \dfrac{\sin[\pi(x+\log x)]}{\log x}&0\lt x\lt1\\ \beta&x=1.\end{cases}$ <span class="small muted">(Esercitazione 7)</span>`,
  hints: [ r`In $0^+$: il seno è limitato e $|\log x|\to+\infty$.`,
           r`In $1^-$: $\log x\sim x-1$, e l'argomento del seno tende a $\pi$, non a $0$: togli $\pi$ usando $\sin(\theta+\pi)=-\sin\theta$.`,
           r`$\sin[\pi(x+\log x)]=-\sin[\pi(x-1)+\pi\log x]\sim-\pi(x-1)-\pi\log x$.` ],
  sol: r`In $(0,1)$ la funzione è continua; bisogna imporre $\alpha=\lim_{x\to0^+}f$ e $\beta=\lim_{x\to1^-}f$.<br>
<strong>In $0^+$:</strong> $0\le\left|\frac{\sin[\pi(x+\log x)]}{\log x}\right|\le\frac1{|\log x|}\to0$, quindi $\boxed{\alpha=0}$.<br>
<strong>In $1^-$:</strong> $\log x=\log\bigl(1+(x-1)\bigr)\sim x-1$. Inoltre, per ogni $\theta$, $\sin(\theta+\pi)=\sin\theta\cos\pi+\cos\theta\sin\pi=-\sin\theta$, quindi $$\sin[\pi(x+\log x)]=-\sin[\pi(x+\log x)-\pi]=-\sin[\pi(x-1)+\pi\log x]\sim-\pi(x-1)-\pi\log x,$$ perché l'argomento tende a $0$. Allora $$f(x)\sim\frac{-\pi(x-1)-\pi\log x}{x-1}=-\pi-\pi\frac{\log x}{x-1}\to-\pi-\pi=-2\pi,$$ e $\boxed{\beta=-2\pi}$. <strong>Controllo:</strong> $x=1-10^{-5}$ dà $-6{,}2830$. $\blacksquare$<br><span class="small muted">Nella nota del tutor la formula è scritta $\sin(\theta+\pi)=\sin\theta\sin\pi-\cos\theta\cos\pi$ con $\sin\pi=-1$ e $\cos\pi=0$: sono due scambi fra seno e coseno che si compensano. Quella giusta è $\sin\theta\cos\pi+\cos\theta\sin\pi$, con $\cos\pi=-1$ e $\sin\pi=0$; il risultato $-\sin\theta$ è corretto.</span>` },

{ id: 'E4.47', sez: 4, tema: 'Continuità e discontinuità', d: 3,
  t: r`Stabilire per quali $\alpha,\beta\in\R$ è continua in $(0,+\infty)$ la funzione $$f(x)=\begin{cases}\dfrac{e^{x-1}-1}{x\sin(x^2-1)}&0\lt x\lt1\\ \alpha x+\beta&1\le x\le2\\ (x-2)^2\log^2(x-2)&x>2.\end{cases}$$ <span class="small muted">(Esercitazione 7, per casa)</span>`,
  hints: [ r`I tre rami sono continui nei loro intervalli (nel primo, $\sin(x^2-1)\ne0$ per $0\lt x\lt1$). Restano $x=1$ e $x=2$.`,
           r`In $1^-$: $e^{x-1}-1\sim x-1$ e $\sin(x^2-1)\sim x^2-1=(x-1)(x+1)$.`,
           r`In $2^+$: con $t=x-2\to0^+$ il ramo è $(t\log t)^2$.` ],
  sol: r`Nel primo ramo $x^2-1\in(-1,0)$, quindi $\sin(x^2-1)\ne0$: i tre rami sono continui. Il ramo lineare è continuo anche in $1$ e in $2$, quindi basta far coincidere i limiti dall'esterno con i suoi valori.<br>
<strong>In $x=1$:</strong> $\dfrac{e^{x-1}-1}{x\sin(x^2-1)}\sim\dfrac{x-1}{x(x-1)(x+1)}=\dfrac1{x(x+1)}\to\dfrac12$, e $f(1)=\alpha+\beta$: serve $\alpha+\beta=\frac12$.<br>
<strong>In $x=2$:</strong> con $t=x-2\to0^+$, $(x-2)^2\log^2(x-2)=(t\log t)^2\to0$ (Lezione 14), e $f(2)=2\alpha+\beta$: serve $2\alpha+\beta=0$.<br>
Sottraendo: $\alpha=-\frac12$, $\beta=1$. $\boxed{\alpha=-\tfrac12,\ \beta=1}$. <strong>Controllo:</strong> $\alpha+\beta=\frac12$, $2\alpha+\beta=0$; $x=1-10^{-5}$ dà $0{,}500005$. $\blacksquare$<br><span class="small muted">Il seguito (derivabilità e massimo) è l'esercizio 1 dell'Esercitazione 9, E5.16.</span>` },

/* ---------- Esercitazione 8 (13 novembre): natura dei punti di discontinuità ---------- */
{ id: 'E4.48', sez: 4, tema: 'Continuità e discontinuità', d: 1,
  t: r`Classificare i punti di discontinuità di $f(x)=\operatorname{arctg}\left(\dfrac1{x^3}\right)$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Dominio $\R\setminus\{0\}$, e lì $f$ è composta di funzioni continue. Resta $x=0$.`,
           r`$\frac1{x^3}\to\pm\infty$ per $x\to0^\pm$.` ],
  sol: r`Su $\R\setminus\{0\}$ $f$ è composta di funzioni continue. Per $x\to0^+$: $\frac1{x^3}\to+\infty$ e $f\to\frac\pi2$; per $x\to0^-$: $\frac1{x^3}\to-\infty$ e $f\to-\frac\pi2$. Limiti finiti e diversi: ogni prolungamento di $f$ in $0$ ha lì una <strong>discontinuità di prima specie</strong> (salto $\pi$). $\blacksquare$<br><span class="small muted">«Ogni prolungamento», perché $0$ non sta nel dominio: per la definizione della Lezione 15 si classificano i punti del dominio.</span>` },

{ id: 'E4.49', sez: 4, tema: 'Continuità e discontinuità', d: 3,
  t: r`Classificare i punti di discontinuità di $g(x)=\log|\sin(x^2)|-\log(x^2)$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Dominio: $x^2\ne0$ e $\sin(x^2)\ne0$, cioè $x^2\ne k\pi$. Poiché $x^2\ge0$, bastano i $k\in\N$.`,
           r`$g$ è pari: studia i punti $\sqrt{k\pi}$. Per $k\ne0$ il primo logaritmo va a $-\infty$, il secondo a $\log(k\pi)$.`,
           r`Per $k=0$ è $-\infty-(-\infty)$: riunisci in $\log\left|\frac{\sin(x^2)}{x^2}\right|$.` ],
  sol: r`<strong>Dominio:</strong> $\R\setminus\{\pm\sqrt{k\pi}:k\in\N\}$, e lì $g$ è continua. $g$ è pari, quindi basta $x_0=\sqrt{k\pi}$.<br>
<strong>$k\ge1$:</strong> $|\sin(x^2)|\to0^+$, quindi $\log|\sin(x^2)|\to-\infty$, mentre $\log(x^2)\to\log(k\pi)\in\R$: $g\to-\infty$ da tutte e due le parti, <strong>seconda specie</strong>.<br>
<strong>$k=0$:</strong> $g(x)=\log\left|\frac{\sin(x^2)}{x^2}\right|\to\log1=0$: limiti finiti e uguali, discontinuità <strong>eliminabile</strong> (estensione continua con $g(0)=0$). $\blacksquare$<br><strong>Controllo:</strong> $g(10^{-3})\approx-1{,}7\cdot10^{-13}$.` },

{ id: 'E4.50', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Classificare i punti di discontinuità di $h(x)=\dfrac1{x\sqrt{1+\frac1{x^2}}}$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Porta $x$ dentro la radice: $x\sqrt{1+\frac1{x^2}}=x\frac{\sqrt{x^2+1}}{|x|}$.`,
           r`Il segno di $\frac x{|x|}$ cambia in $0$.` ],
  sol: r`Dominio $\R\setminus\{0\}$, $h$ continua lì. Poiché $\sqrt{1+\frac1{x^2}}=\frac{\sqrt{x^2+1}}{|x|}$: $$h(x)=\frac{|x|}{x\sqrt{1+x^2}}=\begin{cases}-\frac1{\sqrt{1+x^2}}&x\lt0\\ \frac1{\sqrt{1+x^2}}&x>0.\end{cases}$$ Quindi $h\to-1$ per $x\to0^-$ e $h\to1$ per $x\to0^+$: <strong>prima specie</strong> in $x=0$, con salto $2$. $\blacksquare$<br><strong>Attenzione:</strong> $\sqrt{x^2}=|x|$, non $x$: è proprio il segno di $x$ che crea il salto.` },

{ id: 'E4.51', sez: 4, tema: 'Continuità e discontinuità', d: 2,
  t: r`Determinare $\alpha,\beta\in\R$ tali che $$f(x)=\begin{cases}\dfrac{\sin(2x)}x&-1\lt x\lt0\\ \beta&x=0\\ \alpha\left[\sin^2x\right]^{\frac1{\log(x^2)}}&0\lt x\lt1\end{cases}$$ abbia in $x_0=0$ una discontinuità eliminabile. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Eliminabile: limiti laterali finiti e uguali, e $f(0)$ diverso da quel valore.`,
           r`Da destra: $[\sin^2x]^{1/\log(x^2)}=e^{\frac{\log(\sin^2x)}{\log(x^2)}}$, e $\sin^2x\sim x^2$.`,
           r`Si può passare agli asintotici dentro il logaritmo perché $x^2\to0\ne1$ (Esercitazione 5).` ],
  sol: r`<strong>Da sinistra:</strong> $\frac{\sin(2x)}x=2\cdot\frac{\sin(2x)}{2x}\to2$.<br>
<strong>Da destra:</strong> $[\sin^2x]^{1/\log(x^2)}=e^{\frac{\log(\sin^2x)}{\log(x^2)}}$. Poiché $\sin^2x\sim x^2\to0\ne1$, $\log(\sin^2x)\sim\log(x^2)$, quindi l'esponente tende a $1$ e il limite è $\alpha e$.<br>
Discontinuità eliminabile: $\alpha e=2$ e $\beta\ne2$, cioè $\boxed{\alpha=\tfrac2e,\ \beta\ne2}$. $\blacksquare$<br><strong>Controllo:</strong> $x=10^{-4}$ dà $[\sin^2x]^{1/\log(x^2)}\approx2{,}71828$.` },

{ id: 'E4.52', sez: 4, tema: 'Continuità e discontinuità', d: 3,
  t: r`Dimostrare che esiste un solo $x_0\ge0$ in cui è continua la funzione $f(x)=\sqrt{\operatorname{arctg}x}$ per $x\in[0,+\infty)\cap\Q$, $f(x)=-\log x$ per $x\in[0,+\infty)\setminus\Q$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Prendi due successioni che tendono a $x_0$: una di razionali, una di irrazionali. Dove vanno $f(a_m)$ e $f(b_m)$?`,
           r`$f$ è continua in $x_0$ se e solo se $\sqrt{\operatorname{arctg}x_0}=-\log x_0$.`,
           r`Studia $g(x)=\sqrt{\operatorname{arctg}x}+\log x$ su $(0,+\infty)$: limiti agli estremi, monotonia, teorema degli zeri.` ],
  sol: r`Sia $x_0>0$ e siano $a_m\to x_0$ razionali e $b_m\to x_0$ irrazionali (esistono sempre: per esempio troncamenti decimali di $x_0$, e $b_m=a_m+\frac{\sqrt2}m$). Per la continuità di $\sqrt{\operatorname{arctg}x}$ e di $\log x$: $f(a_m)\to\sqrt{\operatorname{arctg}x_0}$ e $f(b_m)\to-\log x_0$.<br>
Se i due numeri sono diversi, per la caratterizzazione con le successioni $f$ non è continua in $x_0$. Se sono uguali, ogni successione $c_m\to x_0$ si spezza nella parte razionale e in quella irrazionale, che tendono allo stesso valore $f(x_0)$: $f$ è continua. In $x_0=0$, invece, $f(b_m)=-\log b_m\to+\infty\ne f(0)$.<br>
Dunque $f$ è continua in $x_0$ se e solo se $g(x_0)=0$, con $g(x)=\sqrt{\operatorname{arctg}x}+\log x$. $g$ è continua su $(0,+\infty)$, $g\to-\infty$ per $x\to0^+$ e $g\to+\infty$ per $x\to+\infty$: per il <strong>teorema degli zeri</strong> (su un intervallo $[\varepsilon,M]$ opportuno) $g$ si annulla; ed è strettamente crescente (somma di crescenti), quindi lo zero è <strong>unico</strong>. $\blacksquare$<br><strong>Controllo numerico:</strong> $x_0\approx0{,}5047$, dove $\sqrt{\operatorname{arctg}x_0}\approx-\log x_0\approx0{,}6837$.` },

/* ======================= SEZIONE 5 ======================= */
{ id: 'E5.1', sez: 5, tema: 'Derivata con la definizione', d: 1,
  t: r`Calcolare con la definizione la derivata di $f(x)=x^3$ in un punto $x$ qualsiasi.`,
  hints: [ r`Scrivi il rapporto incrementale $\frac{(x+h)^3-x^3}h$.`,
           r`$(x+h)^3=x^3+3x^2h+3xh^2+h^3$.` ],
  sol: r`$$\frac{(x+h)^3-x^3}h=\frac{3x^2h+3xh^2+h^3}h=3x^2+3xh+h^2\xrightarrow{h\to0}3x^2.$$ Quindi $Dx^3=\boxed{3x^2}$, come dà la formula $Dx^\alpha=\alpha x^{\alpha-1}$. $\blacksquare$` },

{ id: 'E5.2', sez: 5, tema: 'Derivata con la definizione', d: 1,
  t: r`Calcolare con la definizione la derivata di $f(x)=\frac1x$ in un punto $x\ne0$.`,
  hints: [ r`Fai il denominatore comune in $\frac1{x+h}-\frac1x$.`,
           r`$\frac1{x+h}-\frac1x=\frac{-h}{x(x+h)}$.` ],
  sol: r`$$\frac{\frac1{x+h}-\frac1x}h=\frac{x-(x+h)}{h\,x(x+h)}=-\frac1{x(x+h)}\xrightarrow{h\to0}-\frac1{x^2}.$$ $D\frac1x=\boxed{-\frac1{x^2}}$, che è $\alpha x^{\alpha-1}$ con $\alpha=-1$. <strong>Controllo:</strong> in $x=2$ la pendenza è $-\frac14$, e $\frac{1/2{,}001-1/2}{0{,}001}\approx-0{,}2499$. $\blacksquare$` },

{ id: 'E5.3', sez: 5, tema: 'Derivata con la definizione', d: 2,
  t: r`Dimostrare che $f(x)=|x|$ è continua ma non derivabile in $0$, mentre $g(x)=x|x|$ è derivabile in $0$. Quanto vale $g'(0)$?`,
  hints: [ r`Scrivi i due rapporti incrementali in $0$: $\frac{|h|}h$ e $\frac{h|h|}h$.`,
           r`$\frac{|h|}h$ vale $\pm1$ a seconda del segno di $h$; $\frac{h|h|}h=|h|$.` ],
  sol: r`<strong>$|x|$.</strong> È continua in $0$ ($|x|\to0=|0|$). Il rapporto incrementale $\frac{|0+h|-|0|}h=\frac{|h|}h$ vale $1$ per $h>0$ e $-1$ per $h\lt0$: i limiti laterali sono diversi e il limite non esiste, quindi $|x|$ <strong>non è derivabile</strong> in $0$. È il controesempio al viceversa della dimostrazione n° 18.<br>
<strong>$x|x|$.</strong> $\frac{g(h)-g(0)}h=\frac{h|h|}h=|h|\to0$: $g$ è derivabile in $0$ con $\boxed{g'(0)=0}$. $\blacksquare$<br><em>Morale:</em> moltiplicare per un fattore che si annulla nel punto «arrotonda» l'angolo.` },

{ id: 'E5.4', sez: 5, tema: 'Regole di derivazione', d: 1,
  t: r`Calcolare le derivate di: (a) $x^2\sin x$; (b) $\dfrac{e^x}{x^2+1}$; (c) $\log(x^2+1)$.`,
  hints: [ r`(a) regola del prodotto; (b) regola del quoziente; (c) derivata della composta.`,
           r`In (b) il numeratore è $e^x(x^2+1)-e^x\cdot2x$: raccogli $e^x$.` ],
  sol: r`(a) $D[x^2\sin x]=2x\sin x+x^2\cos x$.<br>
(b) $D\left[\dfrac{e^x}{x^2+1}\right]=\dfrac{e^x(x^2+1)-e^x\cdot2x}{(x^2+1)^2}=\dfrac{e^x(x-1)^2}{(x^2+1)^2}$.<br>
(c) $D\log(x^2+1)=\dfrac1{x^2+1}\cdot2x=\dfrac{2x}{x^2+1}$.<br>
<strong>Controllo</strong> con il rapporto incrementale simmetrico, $h=10^{-6}$, in $x=0{,}3$: i tre valori coincidono con le formule fino alla sesta cifra. $\blacksquare$` },

{ id: 'E5.5', sez: 5, tema: 'Regole di derivazione', d: 2,
  t: r`Calcolare le derivate di: (a) $e^{\sin x}$; (b) $\sqrt{1+x^2}$; (c) $\sin(\log x)$; (d) $x^x$ per $x>0$.`,
  hints: [ r`Sono tutte composte: derivata della funzione esterna calcolata nell'interna, per la derivata dell'interna.`,
           r`(d) Né $Dx^\alpha$ né $Da^x$: base ed esponente variano insieme. Scrivi $x^x=e^{x\log x}$, come fa il prof per $x^\alpha$.` ],
  sol: r`(a) $De^{\sin x}=e^{\sin x}\cos x$.<br>
(b) $D(1+x^2)^{1/2}=\frac12(1+x^2)^{-1/2}\cdot2x=\dfrac x{\sqrt{1+x^2}}$.<br>
(c) $D\sin(\log x)=\cos(\log x)\cdot\dfrac1x$.<br>
(d) $x^x=e^{x\log x}$, quindi $Dx^x=e^{x\log x}\cdot D(x\log x)=x^x\left(\log x+x\cdot\frac1x\right)=x^x(\log x+1)$.<br>
<strong>Controllo numerico:</strong> in $x=1$, (d) dà $1\cdot(0+1)=1$, e $\frac{1{,}001^{1{,}001}-1}{0{,}001}\approx1{,}001$. $\blacksquare$<br><strong>Attenzione:</strong> $Dx^x=x\cdot x^{x-1}$ e $Dx^x=x^x\log x$ sono i due errori tipici: ognuno tratta come costante una delle due $x$.` },

{ id: 'E5.6', sez: 5, tema: 'Retta tangente', d: 2,
  t: r`Scrivere l'equazione della retta tangente: (a) al grafico di $\log x$ nel punto di ascissa $e$; (b) al grafico di $e^{2x}$ nel punto di ascissa $0$.`,
  hints: [ r`La tangente in $x_0$ è $y=f(x_0)+f'(x_0)(x-x_0)$.`,
           r`(a) $f(e)=1$, $f'(e)=\frac1e$. (b) $f(0)=1$, $f'(x)=2e^{2x}$.` ],
  sol: r`(a) $y=1+\frac1e(x-e)=\boxed{\dfrac xe}$: passa per l'origine. (b) $y=1+2(x-0)=\boxed{2x+1}$.<br>
<strong>Controllo:</strong> in (a), per $x=e$ la retta vale $1=\log e$; in (b), per $x=0$ vale $1=e^0$. $\blacksquare$` },

{ id: 'E5.7', sez: 5, tema: 'Derivata della funzione inversa', d: 2,
  t: r`Ricavare $D\operatorname{arctg}x$ con il teorema sulla derivata della funzione inversa, come il prof fa per $\arcsin$.`,
  hints: [ r`$\operatorname{arctg}$ è l'inversa di $\operatorname{tg}y$ su $\left(-\frac\pi2,\frac\pi2\right)$, e $D\operatorname{tg}y=\frac1{\cos^2y}$.`,
           r`Scrivi $\frac1{\cos^2y}=\frac{\cos^2y+\sin^2y}{\cos^2y}=1+\operatorname{tg}^2y$.` ],
  sol: r`Con $y=\operatorname{arctg}x$, cioè $x=\operatorname{tg}y$, $y\in\left(-\frac\pi2,\frac\pi2\right)$: $$D\operatorname{arctg}x=\frac1{[D\operatorname{tg}y]_{y=\operatorname{arctg}x}}=\Bigl[\cos^2y\Bigr]_{y=\operatorname{arctg}x}=\frac1{1+\operatorname{tg}^2y}\Big|_{y=\operatorname{arctg}x}=\boxed{\frac1{1+x^2}},$$ usando $\cos^2y=\frac1{1+\operatorname{tg}^2y}$. Vale per ogni $x\in\R$, perché $D\operatorname{tg}y\ne0$ ovunque. <strong>Controllo:</strong> in $x=1$ la formula dà $\frac12$, e $\frac{\operatorname{arctg}(1{,}001)-\frac\pi4}{0{,}001}\approx0{,}49975$. $\blacksquare$` },

{ id: 'E5.8', sez: 5, tema: 'Derivata con la definizione', d: 3,
  t: r`Determinare $a,b\in\R$ in modo che $f(x)=\begin{cases}ax+b&x\le1\\ x^2&x>1\end{cases}$ sia derivabile in $x_0=1$.`,
  hints: [ r`Derivabile implica continua: comincia imponendo la continuità in $1$.`,
           r`Poi il rapporto incrementale $\frac{f(1+h)-f(1)}h$ deve avere limite: calcola i limiti per $h\to0^-$ e $h\to0^+$ (Sezione 4) e imponi che coincidano.` ],
  sol: r`<strong>Continuità:</strong> $f(1)=a+b$ e $\lim_{x\to1^+}x^2=1$, quindi serve $a+b=1$.<br>
<strong>Rapporto incrementale</strong>, con $f(1)=a+b=1$: per $h\lt0$, $\frac{a(1+h)+b-1}h=\frac{ah}h=a$; per $h>0$, $\frac{(1+h)^2-1}h=2+h\to2$. Il limite esiste se e solo se i limiti laterali coincidono: $a=2$, e quindi $b=-1$.<br>
$\boxed{a=2,\ b=-1}$: $f$ si raccorda con la retta $y=2x-1$, la tangente a $x^2$ in $1$ (Q105). <strong>Controllo:</strong> con $h=\mp10^{-5}$ i rapporti incrementali valgono $2$ e $2{,}00001$. $\blacksquare$<br><span class="small muted">Senza imporre prima la continuità, per $h\to0^-$ il rapporto sarebbe $\frac{ah+a+b-1}h$, che diverge se $a+b\ne1$: la continuità serve davvero.</span>` },

/* ---------- Esercitazione 8 (13 novembre): derivabilità ---------- */
{ id: 'E5.9', sez: 5, tema: 'Regole di derivazione', d: 2,
  t: r`Stabilire in quali punti del dominio sono derivabili, e calcolarne la derivata: (a) $|x|\,x$; (b) $\dfrac{x^2-2}{x(x+1)}$; (c) $\sqrt x\,e^{1-x^2}$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`(a) Separa $x>0$ e $x\lt0$; in $0$ usa il rapporto incrementale.`,
           r`(b) Quoziente; il numeratore si semplifica in $x^2+4x+2$.`,
           r`(c) Prodotto; in $0$ guarda il fattore $\frac1{2\sqrt x}$.` ],
  sol: r`(a) Dominio $\R$. Per $x>0$, $f=x^2$ e $f'=2x$; per $x\lt0$, $f=-x^2$ e $f'=-2x$; in $0$: $\frac{|h|h}h=|h|\to0$, quindi derivabile con $f'(0)=0$. In breve $f'(x)=2|x|$ ovunque.<br>
(b) Dominio $\R\setminus\{0,-1\}$, derivabile ovunque lì: $$f'(x)=\frac{2x(x^2+x)-(x^2-2)(2x+1)}{[x(x+1)]^2}=\frac{x^2+4x+2}{x^2(x+1)^2}.$$
(c) Dominio $[0,+\infty)$: $f'(x)=\left(\frac1{2\sqrt x}-2x\sqrt x\right)e^{1-x^2}$ per $x>0$; in $0$ il rapporto $\frac{\sqrt h\,e^{1-h^2}}h=\frac{e^{1-h^2}}{\sqrt h}\to+\infty$: <strong>non derivabile</strong> in $0$.<br>
<strong>Controllo</strong> con il rapporto incrementale simmetrico in $x=1{,}7$ per (b) e $x=0{,}6$ per (c): coincide con le formule fino alla nona cifra. $\blacksquare$` },

{ id: 'E5.10', sez: 5, tema: 'Regole di derivazione', d: 2,
  t: r`Stabilire in quali punti del dominio sono derivabili, e calcolarne la derivata: (d) $\cos\sqrt{1+x^2}$; (e) $\left(x^{3/2}+1\right)^{\sin x}$; (f) $\log\bigl|\log(\cos x)\bigr|$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`(e) Base ed esponente variano: scrivi $e^{\sin x\,\log(x^{3/2}+1)}$.`,
           r`(f) Dominio: $\cos x>0$ e $\cos x\ne1$. Lì $0\lt\cos x\lt1$, quindi $\log(\cos x)\lt0$ e il modulo si toglie con un segno meno.` ],
  sol: r`(d) Dominio $\R$: $f'(x)=-\sin\sqrt{1+x^2}\cdot\dfrac{2x}{2\sqrt{1+x^2}}=-\dfrac{x\sin\sqrt{1+x^2}}{\sqrt{1+x^2}}$.<br>
(e) Dominio $[0,+\infty)$: $f=e^{\sin x\log(x^{3/2}+1)}$ e $$f'(x)=\left[\cos x\,\log\left(x^{3/2}+1\right)+\frac32\cdot\frac{\sqrt x\,\sin x}{x^{3/2}+1}\right]\left(x^{3/2}+1\right)^{\sin x}.$$
(f) Dominio: $-\frac\pi2+2k\pi\lt x\lt\frac\pi2+2k\pi$, $x\ne2k\pi$ ($k\in\Z$). Lì $f=\log\bigl(-\log(\cos x)\bigr)$ e $$f'(x)=\frac1{-\log(\cos x)}\cdot\left(-\frac{-\sin x}{\cos x}\right)=\frac{\operatorname{tg}x}{-\log(\cos x)}=\frac{\operatorname{tg}x}{|\log(\cos x)|}.$$
<strong>Controllo:</strong> in $x=1{,}3$, $0{,}8$, $0{,}5$ e $-0{,}9$ le formule coincidono con il rapporto incrementale numerico. $\blacksquare$` },

{ id: 'E5.11', sez: 5, tema: 'Punti di non derivabilità', d: 3,
  t: r`Determinare i punti di derivabilità, e calcolare la derivata, di $f(x)=\dfrac1{\sqrt{|x^2-x|+x}}$. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Togli il modulo: $x^2-x\ge0\iff x\le0\vee x\ge1$.`,
           r`Viene $f=\frac1{|x|}$ per $x\lt0$ e per $x\ge1$, $f=\frac1{\sqrt{2x-x^2}}$ per $0\lt x\lt1$; in $0$ non è definita.`,
           r`In $x_0=1$ calcola i due rapporti incrementali. A sinistra $\frac1{\sqrt{1-(x-1)^2}}-1\sim\frac12(x-1)^2$.` ],
  sol: r`Per $x\lt0$ o $x\ge1$: $|x^2-x|+x=x^2$; per $0\lt x\lt1$: $x-x^2+x=2x-x^2>0$. In $0$ il radicando è $0$. Quindi $\mathrm{Dom}=\R\setminus\{0\}$ e $$f(x)=\begin{cases}-\frac1x&x\lt0\\ \frac1{\sqrt{2x-x^2}}&0\lt x\lt1\\ \frac1x&x\ge1.\end{cases}$$
Derivate: $f'(x)=\frac1{x^2}$ in $(-\infty,0)$; $f'(x)=-\frac{2-2x}{2(2x-x^2)^{3/2}}=\frac{x-1}{(2x-x^2)^{3/2}}$ in $(0,1)$; $f'(x)=-\frac1{x^2}$ in $(1,+\infty)$.<br>
<strong>In $x_0=1$</strong> ($f(1)=1$): da sinistra $\dfrac{\frac1{\sqrt{2x-x^2}}-1}{x-1}=\dfrac{1-\sqrt{1-(x-1)^2}}{\sqrt{2x-x^2}\,(x-1)}\sim\dfrac{\frac12(x-1)^2}{x-1}\to0$; da destra $\dfrac{\frac1x-1}{x-1}=-\dfrac1x\to-1$. Derivate laterali finite e diverse: <strong>punto angoloso</strong>, $f$ non è derivabile in $1$. $\blacksquare$<br><strong>Controllo:</strong> con $h=\mp10^{-6}$ i rapporti valgono circa $0$ e $-1$.` },

{ id: 'E5.12', sez: 5, tema: 'Derivata con la definizione', d: 2,
  t: r`Dimostrare che $f(x)=x^2\sin\frac1x$ per $x\ne0$, $f(0)=0$, è derivabile su tutto $\R$, ma che $f'$ non è continua in $0$. <span class="small muted">(Esercitazione 8; è anche l'esempio della Lezione 17)</span>`,
  hints: [ r`Fuori da $0$ è composta di derivabili. In $0$ usa il rapporto incrementale e i carabinieri.`,
           r`Per $x\ne0$, $f'(x)=2x\sin\frac1x-\cos\frac1x$: che cosa fa $\cos\frac1x$ per $x\to0$?` ],
  sol: r`Per $x\ne0$ $f$ è derivabile (prodotto e composta di derivabili). In $0$: $\frac{f(x)-f(0)}x=x\sin\frac1x$ e $0\le\left|x\sin\frac1x\right|\le|x|\to0$, quindi $f'(0)=0$.<br>
Per $x\ne0$: $f'(x)=2x\sin\frac1x+x^2\cos\frac1x\cdot\left(-\frac1{x^2}\right)=2x\sin\frac1x-\cos\frac1x$. Il primo termine tende a $0$, ma $\cos\frac1x$ non ha limite (oscilla fra $-1$ e $1$): $\lim_{x\to0}f'(x)$ <strong>non esiste</strong>, quindi $f'$ non è continua in $0$, pur essendo $f'(0)=0$. $\blacksquare$<br><em>Morale:</em> il teorema sul limite della derivata non si può usare al contrario: «il limite di $f'$ non esiste» non vuol dire «non derivabile».` },

{ id: 'E5.13', sez: 5, tema: 'Derivata con la definizione', d: 3,
  t: r`Data $f(x)=x^2$ per $x\in\Q$ e $f(x)=-x^2$ per $x\in\R\setminus\Q$, stabilire in quali $x\in\R$ è derivabile. <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Derivabile implica continua: dove è continua? Usa una successione di razionali e una di irrazionali.`,
           r`In $x_0=0$: $\left|\frac{f(x)}x\right|=|x|$.` ],
  sol: r`<strong>$x_0\ne0$.</strong> Con $a_m\to x_0$ razionali e $b_m\to x_0$ irrazionali: $f(a_m)=a_m^2\to x_0^2$ e $f(b_m)=-b_m^2\to-x_0^2\ne x_0^2$. Quindi $f$ non è continua in $x_0$, e tanto meno derivabile.<br>
<strong>$x_0=0$.</strong> $0\le\left|\frac{f(x)-f(0)}x\right|=\frac{x^2}{|x|}=|x|\to0$: $f$ è derivabile in $0$ con $f'(0)=0$.<br>
$f$ è derivabile <strong>solo</strong> in $x_0=0$. $\blacksquare$` },

{ id: 'E5.14', sez: 5, tema: 'Derivabilità con parametri', d: 3,
  t: r`Determinare $\alpha,\beta\in\R$ tali che $f(x)=\alpha\sqrt x\operatorname{arctg}x$ per $x\ge0$, $f(x)=\arcsin^2x+\beta$ per $x\in(-1,0)$ sia derivabile in $(-1,+\infty)$. Per quali di questi valori è derivabile in $(-1,+\infty)$ la funzione $g$ che vale $f'(x)$ per $x\ne0$ e $g(0)=0$? <span class="small muted">(Esercitazione 8)</span>`,
  hints: [ r`Prima la continuità in $0$, poi il rapporto incrementale: $\frac{\operatorname{arctg}x}x\to1$, $\arcsin x\sim x$.`,
           r`Per $g$: scrivi $f'$ sui due lati, controlla la continuità in $0$, poi i rapporti incrementali di $g$ da destra e da sinistra.`,
           r`Da sinistra $\frac{g(x)}x=\frac{2\arcsin x}{x\sqrt{1-x^2}}\to2$. Da destra il rapporto contiene $\frac\alpha{\sqrt x}$.` ],
  sol: r`<strong>$f$.</strong> Fuori da $0$ è derivabile per ogni $\alpha,\beta$. In $0$: $\lim_{0^+}f=0=f(0)$ e $\lim_{0^-}f=\beta$, quindi serve $\beta=0$. Poi $\frac{\alpha\sqrt x\operatorname{arctg}x}x=\alpha\sqrt x\cdot\frac{\operatorname{arctg}x}x\to0$ e $\frac{\arcsin^2x}x\sim\frac{x^2}x\to0$: $f$ è derivabile in $(-1,+\infty)$ per $\boxed{\beta=0}$ e ogni $\alpha$, con $f'(0)=0$.<br>
<strong>$g$.</strong> $g(x)=\alpha\left[\frac{\operatorname{arctg}x}{2\sqrt x}+\frac{\sqrt x}{1+x^2}\right]$ per $x>0$, $g(x)=\frac{2\arcsin x}{\sqrt{1-x^2}}$ per $-1\lt x\lt0$. È continua in $0$ (i due rami tendono a $0$). Da destra: $\frac{g(x)}x=\alpha\left[\frac{\operatorname{arctg}x}x\cdot\frac1{2\sqrt x}+\frac1{\sqrt x(1+x^2)}\right]\to\pm\infty$ se $\alpha\ne0$, e $0$ se $\alpha=0$. Da sinistra: $\frac{2\arcsin x}{x\sqrt{1-x^2}}\to2$. Quindi $g$ <strong>non è derivabile in $0$ per nessun $\alpha$</strong>: per $\alpha=0$ le derivate laterali sono $0$ e $2$. $\blacksquare$<br><strong>Controllo:</strong> con $\alpha=1$, $h=10^{-6}$: rapporto destro $\approx1500$, sinistro $\approx2$.` },

{ id: 'E5.15', sez: 5, tema: 'Derivata con la definizione', d: 2,
  t: r`Siano $f,g:I\to\R$ derivabili sull'intervallo aperto $I$, con $f'(x)\ne0$ e $g'(x)\ne0$ per ogni $x\in I$, e sia $f\sim g$ per $x\to x_0\in I$. È vero che allora $f'\sim g'$ per $x\to x_0$? <span class="small muted">(Esercitazione 8, per casa)</span>`,
  hints: [ r`Se $f(x_0)=g(x_0)\ne0$, $f\sim g$ è automatico per continuità.`,
           r`Prova con due rette per lo stesso punto, con pendenze diverse.` ],
  sol: r`<strong>No.</strong> Controesempio: $I=\R$, $x_0=0$, $f(x)=x+1$, $g(x)=2x+1$. Sono derivabili con $f'=1\ne0$ e $g'=2\ne0$, e $\frac{f(x)}{g(x)}\to\frac11=1$, cioè $f\sim g$. Ma $\frac{f'(x)}{g'(x)}=\frac12\not\to1$. $\blacksquare$<br><em>Morale:</em> gli asintotici non si derivano. Due funzioni possono avere lo stesso valore in un punto e pendenze diverse.` },

/* ---------- Esercitazione 9 (20 novembre): massimi, minimi, Lagrange ---------- */
{ id: 'E5.16', sez: 5, tema: 'Derivabilità con parametri', d: 3,
  t: r`Per $f(x)=\dfrac{e^{x-1}-1}{x\sin(x^2-1)}$ in $(0,1)$, $\alpha x+\beta$ in $[1,2]$, $(x-2)^2\log^2(x-2)$ in $(2,+\infty)$, con $\alpha,\beta$ che la rendono continua in $(0,+\infty)$ (E4.47: $\alpha=-\frac12$, $\beta=1$): $f$ è derivabile in $(0,+\infty)$? Ammette massimo assoluto? <span class="small muted">(Esercitazioni 8 e 9)</span>`,
  hints: [ r`Derivabile implica continua: restano solo $\alpha=-\frac12$, $\beta=1$. Controlla i punti di raccordo.`,
           r`In $x=2$: da sinistra la pendenza è $\alpha$; da destra il rapporto è $\frac{t^2\log^2t}t=t\log^2t$ con $t=x-2$.`,
           r`Per il massimo: che cosa fa $f$ per $x\to+\infty$?` ],
  sol: r`La derivabilità richiede la continuità, quindi $\alpha=-\frac12$, $\beta=1$ (E4.47). In $x=2$, $f(2)=0$: da sinistra $\frac{-\frac12x+1-0}{x-2}=-\frac12$; da destra, con $t=x-2\to0^+$, $\frac{t^2\log^2t}t=\left(\sqrt t\log t\right)^2\to0$ (con $t=e^{-u}$: $\left(\frac u{e^{u/2}}\right)^2\to0$ per la gerarchia degli infiniti). Derivate laterali $-\frac12\ne0$: <strong>$f$ non è derivabile in $x=2$</strong>, per nessuna scelta dei parametri.<br>
<strong>Massimo:</strong> $\lim_{x\to+\infty}(x-2)^2\log^2(x-2)=+\infty$, quindi $f$ non è limitata superiormente e <strong>non ha massimo assoluto</strong> in $(0,+\infty)$ (lo stesso succede per $x\to0^+$, dove $f\to+\infty$). $\blacksquare$<br><span class="small muted">In $x=1$ invece $f$ è derivabile: il rapporto incrementale da sinistra tende a $-\frac12=\alpha$ (controllo numerico), ma non serve per rispondere, perché basta il punto $x=2$.</span>` },

{ id: 'E5.17', sez: 5, tema: 'Studio di funzione', d: 2,
  t: r`Stabilire al variare di $c\in\R$ il numero delle soluzioni reali dell'equazione $x^2=\log x+c$. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Studia $f(x)=x^2-\log x-c$ su $(0,+\infty)$: limiti agli estremi e segno di $f'$.`,
           r`$f'(x)=\frac{2x^2-1}x$: minimo in $\frac1{\sqrt2}$. Quanto vale $f$ lì?` ],
  sol: r`$f(x)=x^2-\log x-c$ è continua e derivabile su $(0,+\infty)$, con $f\to+\infty$ per $x\to0^+$ e per $x\to+\infty$ (gerarchia degli infiniti). $f'(x)=2x-\frac1x=\frac{2x^2-1}x$: $f$ è strettamente decrescente in $\left(0,\frac1{\sqrt2}\right)$ e strettamente crescente in $\left(\frac1{\sqrt2},+\infty\right)$, con minimo assoluto $$f\left(\tfrac1{\sqrt2}\right)=\tfrac12-\log\tfrac1{\sqrt2}-c=\tfrac12(1+\log2)-c.$$
Quindi (valori intermedi su ciascun tratto monotòno): <strong>due soluzioni</strong> se $c>\frac12(1+\log2)$, <strong>una</strong> se $c=\frac12(1+\log2)$, <strong>nessuna</strong> se $c\lt\frac12(1+\log2)$. $\blacksquare$<br><strong>Controllo:</strong> $\frac12(1+\log2)\approx0{,}8466$; per $c=1$ una soluzione è $x=1$ ($1=0+1$), l'altra sta in $\left(0,\frac1{\sqrt2}\right)$.` },

{ id: 'E5.18', sez: 5, tema: 'Massimi e minimi', d: 2,
  t: r`Stabilire se $f(x)=\left(1+\sqrt{\dfrac x{2-x}}\right)e^{-\sqrt{1-x}}$ ammette massimo e minimo assoluti, e in caso affermativo calcolarli. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Dominio: $\frac x{2-x}\ge0$ e $1-x\ge0$. Viene un intervallo chiuso e limitato: che teorema si usa?`,
           r`Ognuno dei due fattori è positivo e crescente su $[0,1]$.` ],
  sol: r`Dominio: $0\le x\lt2$ e $x\le1$, cioè $[0,1]$. $f$ è continua sull'intervallo chiuso e limitato $[0,1]$: per <strong>Weierstrass</strong> ha massimo e minimo assoluti.<br>
<strong>Modo 1.</strong> Per $0\le a\lt b\le1$: $\frac a{2-a}\lt\frac b{2-b}$, quindi $1+\sqrt{\frac x{2-x}}$ è strettamente crescente; e $1-a>1-b$ dà $e^{-\sqrt{1-a}}\lt e^{-\sqrt{1-b}}$. Prodotto di funzioni positive strettamente crescenti: $f$ è strettamente crescente.<br>
<strong>Modo 2.</strong> In $(0,1)$: $f'(x)=\left[\sqrt{\frac{2-x}x}\cdot\frac1{(2-x)^2}+\left(1+\sqrt{\frac x{2-x}}\right)\frac1{2\sqrt{1-x}}\right]e^{-\sqrt{1-x}}>0$.<br>
Minimo in $x=0$: $f(0)=\boxed{\tfrac1e}$; massimo in $x=1$: $f(1)=(1+1)e^0=\boxed{2}$. $\blacksquare$` },

{ id: 'E5.19', sez: 5, tema: 'Massimi e minimi', d: 2,
  t: r`Determinare massimo e minimo assoluti di $f(x)=x\log|x|$ per $x\in[-1,1]\setminus\{0\}$, $f(0)=0$. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`È continua in $0$? ($x\log x\to0$.) Allora vale Weierstrass.`,
           r`$f$ è dispari: studia $(0,1)$, dove $f'(x)=\log x+1$.` ],
  sol: r`$f$ è continua su $[-1,1]$ ($x\log|x|\to0=f(0)$, Lezione 14), quindi ha massimo e minimo assoluti. È dispari, quindi basta $[0,1]$: per $x\in(0,1)$, $f'(x)=\log x+1$, negativa per $0\lt x\lt\frac1e$ e positiva per $\frac1e\lt x\lt1$. Su $[0,1]$: minimo in $\frac1e$, e siccome $f(0)=f(1)=0$ i punti di massimo sono $0$ e $1$.<br>
Per disparità su $[-1,0]$: massimo in $-\frac1e$, minimi in $-1$ e $0$. In tutto $[-1,1]$: $$\min f=f\left(\tfrac1e\right)=\boxed{-\tfrac1e},\qquad\max f=f\left(-\tfrac1e\right)=\boxed{\tfrac1e}.$$ $\blacksquare$ <strong>Controllo:</strong> su una griglia di passo $10^{-4}$ i valori estremi sono $\pm0{,}36788$.` },

{ id: 'E5.20', sez: 5, tema: 'Lagrange', d: 1,
  t: r`Dimostrare che per ogni $a,b\in\R$ vale $|\sin b-\sin a|\le|b-a|$. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Se $a=b$ è ovvio; altrimenti supponi $a\lt b$ e applica Lagrange a $\sin x$ su $[a,b]$.`,
           r`Lagrange dà $\frac{\sin b-\sin a}{b-a}=\cos c$ per un $c\in(a,b)$: quanto può valere al massimo $|\cos c|$?` ],
  sol: r`Se $a=b$ è ovvio; sia $a\lt b$. $\sin x$ è derivabile su $\R$ con derivata $\cos x$: per <strong>Lagrange</strong> su $[a,b]$ esiste $c\in(a,b)$ con $\frac{\sin b-\sin a}{b-a}=\cos c$. Poiché $|\cos c|\le1$: $$\frac{|\sin b-\sin a|}{|b-a|}=|\cos c|\le1\ \Longrightarrow\ |\sin b-\sin a|\le|b-a|.$$ $\blacksquare$ <em>Morale:</em> è la stima che nella Lezione 14 si otteneva con le prostaferesi, qui in una riga.` },

{ id: 'E5.21', sez: 5, tema: 'Funzioni costanti', d: 2,
  t: r`Dimostrare che $\operatorname{arctg}x+\operatorname{arctg}\dfrac1x=\begin{cases}\frac\pi2&x>0\\ -\frac\pi2&x\lt0.\end{cases}$ <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Deriva $f(x)=\operatorname{arctg}x+\operatorname{arctg}\frac1x$.`,
           r`$f'=0$ su $(-\infty,0)$ e su $(0,+\infty)$: su ciascuno dei due intervalli $f$ è costante. Calcola la costante in un punto comodo.` ],
  sol: r`$\mathrm{Dom}f=(-\infty,0)\cup(0,+\infty)$ e $$f'(x)=\frac1{1+x^2}+\frac1{1+\frac1{x^2}}\cdot\left(-\frac1{x^2}\right)=\frac1{1+x^2}-\frac1{x^2+1}=0.$$ Per la caratterizzazione delle funzioni costanti, $f$ è costante <strong>su ciascuno dei due intervalli</strong> (non su tutto il dominio, che non è un intervallo): $f=c_1$ su $(-\infty,0)$, $f=c_2$ su $(0,+\infty)$. $f(1)=2\operatorname{arctg}1=\frac\pi2$, e $f$ è dispari, quindi $f(-1)=-\frac\pi2$. $\blacksquare$<br>È l'esempio della Lezione 18 di funzione con derivata nulla e non costante.` },

{ id: 'E5.22', sez: 5, tema: 'Funzioni costanti', d: 2,
  t: r`Dimostrare che $\arccos x+\arcsin x=\frac\pi2$ per ogni $x\in[-1,1]$. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`$D\arcsin x=\frac1{\sqrt{1-x^2}}$ (Lezione 16); $D\arccos x$ si ricava allo stesso modo con l'inversa di $\cos$ su $(0,\pi)$.`,
           r`La derivata della somma è $0$ su $(-1,1)$, che è un intervallo. Poi controlla a parte $x=\pm1$.` ],
  sol: r`<strong>$D\arccos x$.</strong> $\cos:[0,\pi]\to[-1,1]$ è invertibile e continua, con inversa continua, e $\cos'(t)=-\sin t\ne0$ per $t\in(0,\pi)$. Per la derivata dell'inversa, con $x=\cos t$: $(\arccos)'(x)=\frac1{-\sin t}=-\frac1{\sqrt{1-x^2}}$, perché $\sin t>0$ in $(0,\pi)$ e quindi $\sin t=\sqrt{1-\cos^2t}$.<br>
<strong>La somma.</strong> $g(x)=\arccos x+\arcsin x$ è continua in $[-1,1]$ e in $(-1,1)$ ha $g'(x)=-\frac1{\sqrt{1-x^2}}+\frac1{\sqrt{1-x^2}}=0$: è costante sull'intervallo $(-1,1)$, e $g(0)=\frac\pi2+0=\frac\pi2$. Negli estremi: $g(-1)=\pi-\frac\pi2=\frac\pi2$ e $g(1)=0+\frac\pi2=\frac\pi2$. $\blacksquare$<br><span class="small muted">L'esercitazione rimanda alla derivata di $\arcsin$ «vista nella Lezione 15 dell'11/11/2026»: con la numerazione del 19 novembre è la Lezione 16.</span>` },

{ id: 'E5.23', sez: 5, tema: 'Monotonia', d: 2,
  t: r`Studiare la monotonia della successione $a_n=\sqrt{n^2+2}-(n+1)$. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Considera la funzione $f(x)=\sqrt{x^2+2}-(x+1)$, con $a_n=f(n)$.`,
           r`$f'(x)=\frac x{\sqrt{x^2+2}}-1$: può essere $\ge0$?` ],
  sol: r`Sia $f(x)=\sqrt{x^2+2}-(x+1)$, derivabile su $\R$, con $f'(x)=\dfrac x{\sqrt{x^2+2}}-1$. $f'(x)\ge0\iff x\ge\sqrt{x^2+2}$: impossibile per $x\lt0$, e per $x\ge0$ equivale a $x^2\ge x^2+2$, impossibile. Quindi $f'\lt0$ su $\R$: $f$ è strettamente decrescente, e $a_n=f(n)$ è <strong>strettamente decrescente</strong>. $\blacksquare$<br><strong>Controllo:</strong> $a_1\approx-0{,}268$, $a_2\approx-0{,}551$, $a_3\approx-0{,}683$, $a_{100}\approx-0{,}990$ (tende a $-1$).` },

{ id: 'E5.24', sez: 5, tema: 'Punti di non derivabilità', d: 3,
  t: r`Determinare gli eventuali punti di non derivabilità di $$f(x)=\begin{cases}\frac23x\,e^{\sqrt[3]x}+\sqrt[3]{x-1}&x\ge0\\ \arcsin x-1&-1\le x\lt0\\ \sqrt{-x-1}+x-\frac\pi2&x\lt-1\end{cases}$$ specificandone la natura. <span class="small muted">(Esercitazione 9)</span>`,
  hints: [ r`Prima controlla la continuità nei raccordi $0$ e $-1$. Poi i punti sospetti sono $1$, $0$, $-1$ (per $\sqrt[3]{x-1}$, $\sqrt[3]x$, $\sqrt{-x-1}$).`,
           r`Calcola $f'$ sui vari tratti e usa il teorema sul limite della derivata («tappabuchi»).`,
           r`In $1$: il termine $\frac1{3\sqrt[3]{(x-1)^2}}$. In $-1$: da destra $\frac1{\sqrt{1-x^2}}$, da sinistra $-\frac1{2\sqrt{-x-1}}+1$.` ],
  sol: r`<strong>Continuità.</strong> In $0$: $f(0)=\sqrt[3]{-1}=-1$ e $\lim_{0^-}(\arcsin x-1)=-1$. In $-1$: $f(-1)=-\frac\pi2-1$ e $\lim_{-1^-}\left(\sqrt{-x-1}+x-\frac\pi2\right)=-1-\frac\pi2$. $f$ è continua su $\R$ e derivabile fuori da $\{-1,0,1\}$.<br>
<strong>$x_0=1$.</strong> Per $x>0$: $f'(x)=\frac23e^{\sqrt[3]x}+\frac29\sqrt[3]x\,e^{\sqrt[3]x}+\frac1{3\sqrt[3]{(x-1)^2}}\to+\infty$ per $x\to1^\pm$: <strong>flesso a tangente verticale</strong>.<br>
<strong>$x_0=0$.</strong> $f'(x)\to\frac23+0+\frac13=1$ per $x\to0^+$, e $f'(x)=\frac1{\sqrt{1-x^2}}\to1$ per $x\to0^-$: per il teorema sul limite della derivata $f$ è <strong>derivabile</strong> in $0$, con $f'(0)=1$.<br>
<strong>$x_0=-1$.</strong> $f'(x)=\frac1{\sqrt{1-x^2}}\to+\infty$ per $x\to-1^+$, e $f'(x)=-\frac1{2\sqrt{-x-1}}+1\to-\infty$ per $x\to-1^-$: <strong>cuspide</strong>. $\blacksquare$<br><span class="small muted">Nella soluzione del tutor il secondo termine è scritto $\frac23\sqrt[3]x\,e^{\sqrt[3]x}$: da $\frac23x\,e^{\sqrt[3]x}\cdot\frac1{3x^{2/3}}$ viene $\frac29\sqrt[3]x\,e^{\sqrt[3]x}$. Le conclusioni non cambiano, perché quel termine resta finito in $1$ e tende a $0$ in $0$.</span>` },

{ id: 'E5.25', sez: 5, tema: 'Monotonia', d: 1,
  t: r`Studiare la monotonia della successione $a_n=n-\frac23\log\left(1+n^2\right)$. <span class="small muted">(Esercitazione 9, per casa)</span>`,
  hints: [ r`Studia $f(x)=x-\frac23\log(1+x^2)$ e il segno di $f'$.`,
           r`$f'(x)=\frac{3x^2-4x+3}{3(1+x^2)}$: guarda il discriminante.` ],
  sol: r`$f(x)=x-\frac23\log(1+x^2)$ ha $f'(x)=1-\frac23\cdot\frac{2x}{1+x^2}=\frac{3x^2-4x+3}{3(1+x^2)}$. Il numeratore ha discriminante $16-36\lt0$ e coefficiente direttore positivo: $f'(x)>0$ per ogni $x$. Quindi $f$ è strettamente crescente e $a_n=f(n)$ è <strong>strettamente crescente</strong>. $\blacksquare$<br><strong>Controllo:</strong> $a_0=0$, $a_1\approx0{,}538$, $a_2\approx0{,}927$, $a_3\approx1{,}465$.` },

{ id: 'E5.26', sez: 5, tema: 'Monotonia', d: 3,
  t: r`Stabilire il carattere semplice e assoluto della serie $\displaystyle\sum_{n=1}^{+\infty}(-1)^n\operatorname{tg}\left(\frac1n\right)\sqrt n$. <span class="small muted">(Esercitazione 9, per casa)</span>`,
  hints: [ r`Assoluta: $\operatorname{tg}\frac1n\sim\frac1n$, quindi $|a_n|\sim\frac1{\sqrt n}$.`,
           r`Semplice: Leibniz. Serve che $b_n=\sqrt n\operatorname{tg}\frac1n$ sia decrescente: studia $g(x)=\sqrt x\operatorname{tg}\frac1x$.`,
           r`Con $t=\frac1x\in(0,1]$, $g'\lt0$ diventa $\sin(2t)\lt4t$.` ],
  sol: r`<strong>Assoluta.</strong> $|a_n|=\sqrt n\operatorname{tg}\frac1n\sim\frac{\sqrt n}n=\frac1{\sqrt n}$, e $\sum\frac1{\sqrt n}$ diverge: per il confronto asintotico la serie <strong>non converge assolutamente</strong>.<br>
<strong>Semplice.</strong> $b_n=\sqrt n\operatorname{tg}\frac1n>0$ e $b_n\to0$. Per la decrescenza, $g(x)=\sqrt x\operatorname{tg}\frac1x$ su $[1,+\infty)$ ha $$g'(x)=\frac{\operatorname{tg}\frac1x}{2\sqrt x}-\frac{\sqrt x}{x^2\cos^2\frac1x}=\frac1{x^{3/2}}\left[\frac{\operatorname{tg}t}{2t}-\frac1{\cos^2t}\right]_{t=1/x},$$ e $\frac{\operatorname{tg}t}{2t}\lt\frac1{\cos^2t}\iff\sin t\cos t\lt2t\iff\sin(2t)\lt4t$, vero per ogni $t>0$ perché $\sin(2t)\le2t$. Quindi $g'\lt0$, $b_n$ è decrescente, e per <strong>Leibniz</strong> la serie <strong>converge semplicemente</strong>. $\blacksquare$<br><strong>Controllo:</strong> $b_1\approx1{,}557$, $b_2\approx0{,}773$, e $b_n$ decresce per $n\le2000$.` },

{ id: 'E5.27', sez: 5, tema: 'Convessità e flessi', d: 2,
  t: r`Determinare gli intervalli di convessità e di concavità di $f(x)=\dfrac x2+\log\left(\dfrac{x-1}{x-2}\right)$. <span class="small muted">(Esercitazione 10)</span>`,
  hints: [ r`Prima il dominio: $\frac{x-1}{x-2}>0$.`,
           r`$\log\frac{x-1}{x-2}=\log|x-1|-\log|x-2|$ nel dominio: la derivata diventa $\frac1{x-1}-\frac1{x-2}$.`,
           r`$f'(x)=\frac12-\frac1{(x-1)(x-2)}$: per $f''$ ricorda che $D\left[-\frac1u\right]=\frac{u'}{u^2}$.` ],
  sol: r`<strong>Dominio:</strong> $\frac{x-1}{x-2}>0\iff x\lt1$ oppure $x>2$, cioè $(-\infty,1)\cup(2,+\infty)$.<br>
<strong>Derivate:</strong> $f'(x)=\frac12+\frac1{x-1}-\frac1{x-2}=\frac12-\frac1{(x-1)(x-2)}$, e $$f''(x)=\frac{[(x-1)(x-2)]'}{(x-1)^2(x-2)^2}=\frac{2x-3}{(x-1)^2(x-2)^2}.$$
<strong>Segno:</strong> il denominatore è positivo, quindi $f''(x)\ge0\iff x\ge\frac32$; intersecato con il dominio, $x>2$.<br>
<strong>Conclusione:</strong> $f$ è <strong>convessa in $(2,+\infty)$</strong> e <strong>concava in $(-\infty,1)$</strong>. Non ci sono flessi: $\frac32$, dove $f''$ cambierebbe segno, non sta nel dominio.<br>
<strong>Controllo:</strong> $f''(0)=\frac{-3}{1\cdot4}=-\frac34\lt0$ e $f''(3)=\frac3{4\cdot1}=\frac34>0$.<br>
<strong>Morale:</strong> la concavità può cambiare «attraverso un buco» del dominio senza che ci sia un flesso.` },

{ id: 'E5.28', sez: 5, tema: 'Convessità e flessi', d: 2,
  t: r`Per quali valori di $\alpha>0$ la funzione $f(x)=e^x-\dfrac\alpha{20}x^5$ è convessa in $(0,+\infty)$? <span class="small muted">(Esercitazione 10)</span>`,
  hints: [ r`Test del secondo ordine: serve $f''(x)\ge0$ per ogni $x>0$.`,
           r`$f''(x)=e^x-\alpha x^3$. Separa il parametro: dividi per $x^3>0$.`,
           r`Serve $\alpha\le\frac{e^x}{x^3}$ per ogni $x>0$, cioè $\alpha\le\min_{x>0}\frac{e^x}{x^3}$.` ],
  sol: r`$f'(x)=e^x-\frac\alpha4x^4$, $f''(x)=e^x-\alpha x^3$. $f$ è convessa in $(0,+\infty)$ se e solo se $e^x\ge\alpha x^3$ per ogni $x>0$, cioè (dividendo per $x^3>0$) $$g(x):=\frac{e^x}{x^3}\ge\alpha\quad\forall x>0.$$
$g'(x)=\frac{e^xx^3-3x^2e^x}{x^6}=\frac{e^x}{x^4}(x-3)$: $g$ decresce in $(0,3)$ e cresce in $(3,+\infty)$, quindi ha minimo assoluto $g(3)=\frac{e^3}{27}$.<br>
<strong>Risposta:</strong> $f$ è convessa in $(0,+\infty)$ se e solo se $0\lt\alpha\le\dfrac{e^3}{27}\approx0{,}744$.<br>
<strong>Controllo:</strong> con $\alpha=\frac{e^3}{27}$, $f''(3)=e^3-\frac{e^3}{27}\cdot27=0$, e altrove $f''>0$: è il caso limite.` },

{ id: 'E5.29', sez: 5, tema: 'Convessità e flessi', d: 2,
  t: r`Determinare i punti di flesso di $f(x)=\dfrac{x^3+9x}{x^2+1}$ e i suoi intervalli di convessità e concavità. <span class="small muted">(Esercitazione 10)</span>`,
  hints: [ r`Prima di derivare, dividi: $x^3+9x=x(x^2+1)+8x$.`,
           r`$f(x)=x+\frac{8x}{x^2+1}$, $f'(x)=1-8\frac{x^2-1}{(x^2+1)^2}$.`,
           r`$f''(x)=\frac{16\,x(x^2-3)}{(x^2+1)^3}$: studia il segno di $x(x^2-3)$.` ],
  sol: r`Dominio $\R$. Con la divisione, $f(x)=x+\frac{8x}{x^2+1}$, quindi $f'(x)=1+\frac{8(x^2+1)-16x^2}{(x^2+1)^2}=1-8\frac{x^2-1}{(x^2+1)^2}$ e $$f''(x)=-8\,\frac{2x(x^2+1)^2-(x^2-1)\cdot2(x^2+1)\cdot2x}{(x^2+1)^4}=\frac{16}{(x^2+1)^3}\,x(x^2-3).$$
$f''\ge0\iff x(x^2-3)\ge0\iff-\sqrt3\le x\le0$ oppure $x\ge\sqrt3$.<br>
<strong>Conclusione:</strong> convessa in $(-\sqrt3,0)$ e in $(\sqrt3,+\infty)$, concava in $(-\infty,-\sqrt3)$ e in $(0,\sqrt3)$; <strong>flessi in $x=-\sqrt3$, $0$, $\sqrt3$</strong>. Con i nomi del tutor, $\pm\sqrt3$ sono flessi ascendenti (da concava a convessa) e $0$ è discendente.<br>
<strong>Controllo:</strong> $f''(1)=\frac{16\cdot(-2)}8=-4\lt0$, $f''(-1)=\frac{16\cdot2}8=4>0$.<br>
<strong>Morale:</strong> dividere prima di derivare dimezza i conti.` },

{ id: 'E5.30', sez: 5, tema: 'Studio di funzione', d: 3,
  t: r`Studiare $f(x)=e^{\operatorname{arctg}|x^2-1|}$: dominio, segno, simmetrie, estremi relativi e assoluti, asintoti, flessi, convessità e concavità, punti di non derivabilità; tracciarne un grafico qualitativo. <span class="small muted">(Esercitazione 10)</span>`,
  hints: [ r`$f$ è pari: basta $x\ge0$. Togli il valore assoluto separando $[0,1]$ e $(1,+\infty)$.`,
           r`Per $x\to\pm\infty$, $\operatorname{arctg}\to\frac\pi2$. In $x=1$ calcola i limiti del rapporto incrementale con $e^t-1\sim t$ e $\operatorname{arctg}t\sim t$.`,
           r`$f''$ su $(0,1)$ ha il segno di $3x^4-2$; su $(1,+\infty)$ il segno opposto a $3x^4-4x^2-2$.` ],
  sol: r`<strong>Dominio, segno, simmetria:</strong> $\R$, $f>0$, $f$ pari. $f(0)=e^{\pi/4}$, $f(\pm1)=e^0=1$.<br>
<strong>Asintoti:</strong> $f(x)\to e^{\pi/2}$ per $x\to\pm\infty$: $y=e^{\pi/2}$ asintoto orizzontale da entrambe le parti, quindi niente obliqui.<br>
<strong>Derivata prima</strong> ($x\ge0$): per $x\in(0,1)$, $f'(x)=e^{\operatorname{arctg}(1-x^2)}\frac{-2x}{1+(1-x^2)^2}\lt0$; per $x>1$, $f'(x)=e^{\operatorname{arctg}(x^2-1)}\frac{2x}{1+(x^2-1)^2}>0$.<br>
<strong>In $0$:</strong> $f'(x)\to0$ per $x\to0^\pm$ e $f$ è continua, quindi $f'(0)=0$.<br>
<strong>In $1$:</strong> $\frac{f(x)-1}{x-1}\sim\frac{1-x^2}{x-1}\to-2$ per $x\to1^-$ e $\sim\frac{x^2-1}{x-1}\to2$ per $x\to1^+$: <strong>punto angoloso</strong>.<br>
<strong>Estremi:</strong> $x=\pm1$ sono punti di <strong>minimo assoluto</strong> ($f=1$); $x=0$ è un massimo relativo ma non assoluto, perché $e^{\pi/4}\lt e^{\pi/2}$. $f$ non ha massimo assoluto: $\sup f=e^{\pi/2}$ non è raggiunto.<br>
<span class="small muted">Negli appunti dell'esercitazione si legge «$x=1$ sarà un punto di massimo globale»: è un refuso, $f$ decresce prima di $1$ e cresce dopo, quindi è un minimo.</span><br>
<strong>Derivata seconda:</strong> per $x\in(0,1)$, $f''(x)=\frac{2e^{\operatorname{arctg}(1-x^2)}}{[1+(1-x^2)^2]^2}(3x^4-2)$; per $x>1$, $f''(x)=\frac{-2e^{\operatorname{arctg}(x^2-1)}}{[1+(x^2-1)^2]^2}(3x^4-4x^2-2)$.<br>
<strong>Concavità ($x\ge0$):</strong> concava in $\left(0,\sqrt[4]{2/3}\right)$, convessa in $\left(\sqrt[4]{2/3},1\right)$ e in $\left(1,\sqrt{\frac{2+\sqrt{10}}3}\right)$, concava in $\left(\sqrt{\frac{2+\sqrt{10}}3},+\infty\right)$. Flessi in $\pm\sqrt[4]{2/3}\approx\pm0{,}904$ e in $\pm\sqrt{\frac{2+\sqrt{10}}3}\approx\pm1{,}312$; il resto per simmetria.<br>
<strong>Controllo:</strong> $3\cdot\frac23-2=0$ e $3t^2-4t-2=0$ per $t=x^2=\frac{2+\sqrt{10}}3$; numericamente $f''$ cambia segno in quei punti.` },

{ id: 'E5.31', sez: 5, tema: 'Studio di funzione', d: 2,
  t: r`Studiare la funzione $f(x)=\dfrac{x^3-3x+2}{x^2-1}$. <span class="small muted">(Esercitazione 10, per casa; soluzione nostra)</span>`,
  hints: [ r`Scomponi: $x^3-3x+2=(x-1)^2(x+2)$ e $x^2-1=(x-1)(x+1)$.`,
           r`Per $x\ne\pm1$, $f(x)=\frac{(x-1)(x+2)}{x+1}=x-\frac2{x+1}$.`,
           r`Da questa forma: $f'=1+\frac2{(x+1)^2}$, $f''=-\frac4{(x+1)^3}$, asintoto obliquo $y=x$.` ],
  sol: r`<strong>Dominio:</strong> $\R\setminus\{-1,1\}$. Per $x\ne\pm1$, $f(x)=\frac{(x-1)^2(x+2)}{(x-1)(x+1)}=\frac{(x-1)(x+2)}{x+1}=x-\frac2{x+1}$.<br>
<strong>Zeri e segno:</strong> $f=0$ solo in $x=-2$ ($x=1$ è escluso). $f\lt0$ in $(-\infty,-2)$ e in $(-1,1)$, $f>0$ in $(-2,-1)$ e in $(1,+\infty)$. $f(0)=-2$.<br>
<strong>Limiti e asintoti:</strong> $\lim_{x\to1}f(x)=0$: in $1$ il grafico ha un «buco» (discontinuità eliminabile, se si estende $f$). $\lim_{x\to-1^+}f=-\infty$, $\lim_{x\to-1^-}f=+\infty$: $x=-1$ asintoto verticale. $f(x)-x=-\frac2{x+1}\to0$: $y=x$ asintoto obliquo a $\pm\infty$.<br>
<strong>Monotonia:</strong> $f'(x)=1+\frac2{(x+1)^2}>0$: $f$ è crescente su ciascun intervallo del dominio, senza estremi relativi.<br>
<strong>Concavità:</strong> $f''(x)=-\frac4{(x+1)^3}$: convessa in $(-\infty,-1)$, concava in $(-1,1)$ e in $(1,+\infty)$. Nessun flesso ($-1$ non è nel dominio).<br>
<strong>Controllo:</strong> $f(-3)=-2$, $f(-1{,}5)=2{,}5$, $f(2)=\frac43$, coerenti con il segno; $f'(0)=3$ sia dalla formula sia numericamente.` },

{ id: 'E5.32', sez: 5, tema: 'Sviluppi di Taylor', d: 2,
  t: r`Scrivere lo sviluppo di Taylor del III ordine, con resto di Peano, di $f(x)=\log(2+x+x^2)$ centrato in $x_0=-1$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Servono $f(-1)$, $f'(-1)$, $f''(-1)$, $f'''(-1)$.`,
           r`$f'(x)=\frac{2x+1}{2+x+x^2}$, $f''(x)=\frac{-2x^2-2x+3}{(2+x+x^2)^2}$.`,
           r`I coefficienti sono $\frac{f^{(k)}(-1)}{k!}$ e le potenze sono di $(x+1)$.` ],
  sol: r`$f(-1)=\log2$; $f'(x)=\frac{2x+1}{2+x+x^2}$, $f'(-1)=-\frac12$; $f''(x)=\frac{-2x^2-2x+3}{(2+x+x^2)^2}$, $f''(-1)=\frac34$; $$f'''(x)=\frac{(-4x-2)(2+x+x^2)^2-(-2x^2-2x+3)\cdot2(2+x+x^2)(2x+1)}{(2+x+x^2)^4},\quad f'''(-1)=\frac{2\cdot4+3\cdot4}{16}=\frac54.$$
Quindi $$\log(2+x+x^2)=\log2-\frac12(x+1)+\frac38(x+1)^2+\frac5{24}(x+1)^3+o\big((x+1)^3\big).$$
<strong>Controllo:</strong> derivate numeriche in $-1$: $-0{,}5$, $0{,}75$, $1{,}25$.` },

{ id: 'E5.33', sez: 5, tema: 'Sviluppi di Taylor', d: 2,
  t: r`Scrivere lo sviluppo di Taylor del II ordine, con resto di Peano, di $f(x)=\sqrt[4]{3x-2}+\sin\left(\frac\pi2x\right)$ centrato in $x_0=1$. <span class="small muted">(Esercitazione 11, per casa)</span>`,
  hints: [ r`$f(1)=1+1=2$.`,
           r`$f'(x)=\frac34(3x-2)^{-3/4}+\frac\pi2\cos\left(\frac\pi2x\right)$.`,
           r`Non dimenticare il $\frac1{2!}$ davanti a $f''(1)$.` ],
  sol: r`$f(1)=2$. $f'(x)=\frac34(3x-2)^{-3/4}+\frac\pi2\cos\left(\frac\pi2x\right)$, $f'(1)=\frac34$. $f''(x)=-\frac{27}{16}(3x-2)^{-7/4}-\frac{\pi^2}4\sin\left(\frac\pi2x\right)$, $f''(1)=-\frac{27}{16}-\frac{\pi^2}4=-\frac{27+4\pi^2}{16}$. Quindi $$f(x)=2+\frac34(x-1)-\frac{27+4\pi^2}{32}(x-1)^2+o\big((x-1)^2\big).$$
<span class="small muted">La soluzione proposta nell'esercitazione ha $\frac{27+4\pi^2}{16}$ come coefficiente: quello è $f''(1)$ cambiato di segno, manca la divisione per $2!$.</span><br>
<strong>Controllo:</strong> numericamente $\frac{f''(1)}2\approx-2{,}078=-\frac{27+4\pi^2}{32}$.` },

{ id: 'E5.34', sez: 5, tema: 'Sviluppi di Taylor', d: 2,
  t: r`Scrivere lo sviluppo di Mac-Laurin del IV ordine di $f(x)=e^{\sin^2x}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`$\sin^2x\to0$: usa $e^y=1+y+\frac{y^2}2+\dots$ con $y=\sin^2x$.`,
           r`$\sin^2x=\left(x-\frac{x^3}6+o(x^3)\right)^2=x^2-\frac{x^4}3+o(x^4)$.`,
           r`Di $y^2$ serve solo il termine $x^4$; $y^3$ ha già grado $6$.` ],
  sol: r`$\sin^2x=x^2-\frac{x^4}3+o(x^4)$, quindi con $y=\sin^2x$: $$e^{\sin^2x}=1+\left(x^2-\frac{x^4}3\right)+\frac12x^4+o(x^4)=1+x^2+\frac{x^4}6+o(x^4).$$
<strong>Controllo:</strong> per $x=0{,}01$, $\frac{f(x)-(1+x^2+x^4/6)}{x^4}$ è piccolo (resto $o(x^4)$).<br>
<strong>Attenzione:</strong> $(x^2)^2=x^4$ sembra «di ordine superiore», ma è proprio dell'ordine richiesto.` },

{ id: 'E5.35', sez: 5, tema: 'Sviluppi di Taylor', d: 2,
  t: r`Scrivere lo sviluppo di Mac-Laurin del VI ordine di $f(x)=\operatorname{arctg}(\cos x-1)$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`$y=\cos x-1=-\frac{x^2}2+\frac{x^4}{24}-\frac{x^6}{720}+o(x^6)$.`,
           r`$\operatorname{arctg}y=y-\frac{y^3}3+o(y^4)$, e $y^3$ comincia con $x^6$.`,
           r`$y^3=\left(-\frac{x^2}2\right)^3+o(x^6)=-\frac{x^6}8+o(x^6)$.` ],
  sol: r`Con $y=\cos x-1=-\frac{x^2}2+\frac{x^4}{24}-\frac{x^6}{720}+o(x^6)$: $$\operatorname{arctg}y=y-\frac{y^3}3+o(x^6)=-\frac{x^2}2+\frac{x^4}{24}-\frac{x^6}{720}+\frac{x^6}{24}+o(x^6)=-\frac{x^2}2+\frac{x^4}{24}+\frac{29}{720}x^6+o(x^6).$$
<strong>Controllo:</strong> $-\frac1{720}+\frac{30}{720}=\frac{29}{720}$; numericamente il coefficiente di $x^6$ è $\approx0{,}0403$.` },

{ id: 'E5.36', sez: 5, tema: 'Sviluppi di Taylor', d: 3,
  t: r`Data $f(x)=\log\left(e^{x^3}+\dfrac{x^8}{120}\right)$, calcolare $f^{(6)}(0)$ e $f^{(8)}(0)$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Non derivare otto volte: scrivi lo sviluppo di Mac-Laurin dell'VIII ordine e leggi i coefficienti.`,
           r`$e^{x^3}+\frac{x^8}{120}-1=x^3+\frac{x^6}2+\frac{x^8}{120}+o(x^8)$.`,
           r`$\log(1+y)=y-\frac{y^2}2+\dots$ con $y^2=x^6+o(x^8)$; il coefficiente di $x^k$ è $\frac{f^{(k)}(0)}{k!}$.` ],
  sol: r`$y=e^{x^3}+\frac{x^8}{120}-1=x^3+\frac{x^6}2+\frac{x^8}{120}+o(x^8)$, $y^2=x^6+o(x^8)$, $y^3=o(x^8)$. Quindi $$f(x)=y-\frac{y^2}2+o(x^8)=x^3+\frac{x^6}2+\frac{x^8}{120}-\frac{x^6}2+o(x^8)=x^3+\frac{x^8}{120}+o(x^8).$$
Per l'unicità dello sviluppo, $\frac{f^{(6)}(0)}{6!}=0$ e $\frac{f^{(8)}(0)}{8!}=\frac1{120}$: $$f^{(6)}(0)=0,\qquad f^{(8)}(0)=\frac{8!}{120}=\frac{8!}{5!}=8\cdot7\cdot6=336.$$
<strong>Controllo:</strong> $40320/120=336$.` },

{ id: 'E5.37', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esistono, $\displaystyle\lim_{x\to\pm\infty}\left(\frac{x^2e^{-1/|x|}}{x+5}-x\right)$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`$-\frac1{|x|}\to0$: sviluppa $e^y=1+y+\frac{y^2}2+o(y^2)$.`,
           r`Attenzione al valore assoluto: per $x\to-\infty$, $-\frac1{|x|}=\frac1x$.`,
           r`Metti tutto su $x+5$: il numeratore diventa $-6x+\dots$ oppure $-4x+\dots$.` ],
  sol: r`<strong>$x\to+\infty$:</strong> $e^{-1/x}=1-\frac1x+\frac1{2x^2}+o\left(\frac1{x^2}\right)$, quindi $$\frac{x^2e^{-1/x}-x(x+5)}{x+5}=\frac{x^2-x+\frac12+o(1)-x^2-5x}{x+5}=\frac{-6x+\frac12+o(1)}{x+5}\to-6.$$
<strong>$x\to-\infty$:</strong> $-\frac1{|x|}=\frac1x$ e $e^{1/x}=1+\frac1x+\frac1{2x^2}+o\left(\frac1{x^2}\right)$: il numeratore è $-4x+\frac12+o(1)$, e il limite è $-4$.<br>
<strong>Controllo:</strong> con $x=\pm10^6$ si ottiene $-6{,}000$ e $-4{,}000$.` },

{ id: 'E5.38', sez: 5, tema: 'Limiti con Taylor', d: 3,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to+\infty}x^3\left[\operatorname{arctg}x-\arccos\frac1x\right]$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Forma $\infty\cdot0$. Per $x>0$, $\operatorname{arctg}x=\frac\pi2-\operatorname{arctg}\frac1x$.`,
           r`Con $y=\frac1x\to0$: $\operatorname{arctg}y=y-\frac{y^3}3+o(y^3)$ e $\arccos y=\frac\pi2-y-\frac{y^3}6+o(y^3)$.`,
           r`$\arccos y=\frac\pi2-\arcsin y$: lo sviluppo viene da quello di $\arcsin$.` ],
  sol: r`Per $x>0$, $\operatorname{arctg}x-\arccos\frac1x=\frac\pi2-\operatorname{arctg}\frac1x-\arccos\frac1x$. Con $y=\frac1x$: $$\frac\pi2-\left(y-\frac{y^3}3\right)-\left(\frac\pi2-y-\frac{y^3}6\right)+o(y^3)=\frac{y^3}2+o(y^3)=\frac1{2x^3}+o\left(\frac1{x^3}\right).$$ Quindi $x^3\left[\operatorname{arctg}x-\arccos\frac1x\right]=\frac12+o(1)\to\dfrac12$.<br>
<strong>Controllo:</strong> con $x=100$ si ottiene $\approx0{,}500$.` },

{ id: 'E5.39', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{x\sin^2x-x^3}{5x\log(1+x^4)}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Denominatore: $\log(1+x^4)\sim x^4$, quindi $\sim5x^5$.`,
           r`Il numeratore va sviluppato fino all'ordine $5$: serve $\sin^2x$ fino all'ordine $4$.` ],
  sol: r`Denominatore: $5x\log(1+x^4)\sim5x^5$. Numeratore: $\sin^2x=x^2-\frac{x^4}3+o(x^4)$, quindi $x\sin^2x-x^3=-\frac{x^5}3+o(x^5)$. Il limite è $$\frac{-x^5/3}{5x^5}\to-\frac1{15}.$$
<strong>Controllo:</strong> con $x=0{,}01$ il rapporto vale $\approx-0{,}0667$.` },

{ id: 'E5.40', sez: 5, tema: "de l'Hôpital", d: 1,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{\operatorname{arctg}(1+x^2)-\frac\pi4}{\sin x}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`È una forma $\frac00$: $\operatorname{arctg}1=\frac\pi4$.`,
           r`de l'Hôpital: $f'(x)=\frac{2x}{1+(1+x^2)^2}$, $g'(x)=\cos x\ne0$ vicino a $0$.` ],
  sol: r`$f(x)=\operatorname{arctg}(1+x^2)-\frac\pi4\to0$, $g(x)=\sin x\to0$; entrambe derivabili, $g'(x)=\cos x\ne0$ vicino a $0$, e $$\frac{f'(x)}{g'(x)}=\frac{2x}{[1+(1+x^2)^2]\cos x}\to\frac0{2}=0.$$ Per de l'Hôpital il limite è $0$.<br>
<strong>Senza de l'Hôpital:</strong> $f'(0)=0$, quindi $f(x)=o(x)$, mentre $\sin x=x+o(x)$: il rapporto è $\frac{o(x)}{x(1+o(1))}\to0$.` },

{ id: 'E5.41', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to2}\frac{e^{3(x-2)}-(x-1)^3-\frac32(x-2)^2}{(x-2)^4}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Poni $t=x-2\to0$: $x-1=t+1$.`,
           r`$e^{3t}=1+3t+\frac92t^2+\frac92t^3+\frac{27}8t^4+o(t^4)$.`,
           r`Il numeratore comincia con $t^3$, il denominatore è $t^4$: guarda i due lati.` ],
  sol: r`Con $t=x-2$: $e^{3t}-(t+1)^3-\frac32t^2=\left(1+3t+\frac92t^2+\frac92t^3+\frac{27}8t^4\right)-(1+3t+3t^2+t^3)-\frac32t^2+o(t^4)=\frac72t^3+\frac{27}8t^4+o(t^4)$. Quindi $$\frac{\dots}{t^4}=\frac7{2t}+\frac{27}8+o(1)\to\begin{cases}+\infty&t\to0^+\\-\infty&t\to0^-\end{cases}$$ e il limite <strong>non esiste</strong>.<br>
<strong>Controllo:</strong> con $t=\pm10^{-3}$ il rapporto vale circa $\pm3500$.` },

{ id: 'E5.42', sez: 5, tema: "de l'Hôpital", d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0^+}\frac{2x^2\sin\frac1x}{x+\sin x}$. Si può usare de l'Hôpital? <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Verifica le ipotesi una per una: derivabilità, $g'\ne0$, forma $\frac00$, esistenza del limite di $\frac{f'}{g'}$.`,
           r`$f'(x)=4x\sin\frac1x-2\cos\frac1x$: il secondo pezzo non ha limite.`,
           r`Allora carabinieri: per $x\in(0,\pi)$, $x+\sin x>x$.` ],
  sol: r`Ipotesi di de l'Hôpital: $f,g$ derivabili per $x>0$, $g'(x)=1+\cos x\ne0$ vicino a $0$, forma $\frac00$ (perché $|f(x)|\le2x^2\to0$). Ma $$\frac{f'(x)}{g'(x)}=\frac{4x\sin\frac1x}{1+\cos x}-\frac{2\cos\frac1x}{1+\cos x}$$ non ha limite (il primo pezzo $\to0$, il secondo oscilla): <strong>de l'Hôpital non si applica</strong>.<br>
Però per $x\in(0,\pi)$ si ha $\sin x>0$, quindi $0\le\left|\frac{2x^2\sin(1/x)}{x+\sin x}\right|\le\frac{2x^2}x=2x\to0$, e per i carabinieri il limite è <strong>$0$</strong>.<br>
<strong>Morale:</strong> se $\frac{f'}{g'}$ non ha limite, de l'Hôpital tace: non dice che il limite non esiste.` },

{ id: 'E5.43', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0^+}\left(\frac{\operatorname{tg}x}x\right)^{1/x^3}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Forma $1^\infty$: scrivi la potenza come $e^{\frac1{x^3}\log\frac{\operatorname{tg}x}x}$.`,
           r`$\log(1+u)\sim u$ con $u=\frac{\operatorname{tg}x}x-1$.`,
           r`$\operatorname{tg}x=x+\frac{x^3}3+o(x^3)$, quindi $u=\frac{x^2}3+o(x^2)$.` ],
  sol: r`$\left(\frac{\operatorname{tg}x}x\right)^{1/x^3}=e^{\frac{\log(\operatorname{tg}x/x)}{x^3}}$. Poiché $\frac{\operatorname{tg}x}x-1=\frac{x^2}3+o(x^2)\to0$, $\log\frac{\operatorname{tg}x}x\sim\frac{x^2}3$, e $$\frac{\log(\operatorname{tg}x/x)}{x^3}\sim\frac1{3x}\to+\infty\quad(x\to0^+).$$ Quindi il limite è $e^{+\infty}=+\infty$.<br>
<strong>Controllo:</strong> con $x=0{,}01$, $\frac{\log(\operatorname{tg}x/x)}{x^3}\approx33{,}3\approx\frac1{3x}$.` },

{ id: 'E5.44', sez: 5, tema: 'Serie con Taylor', d: 3,
  t: r`Stabilire al variare di $\alpha>0$ il carattere della serie $\displaystyle\sum_{n=1}^{+\infty}\frac{\log\left(1+\frac1{n^3}\right)-\sinh\frac1{n^3}}{1-\cos\frac1{n^\alpha}}$. <span class="small muted">(Esercitazione 11)</span>`,
  hints: [ r`Con $y=\frac1{n^3}$: $\log(1+y)=y-\frac{y^2}2+o(y^2)$ e $\sinh y=y+o(y^2)$.`,
           r`$1-\cos\frac1{n^\alpha}\sim\frac1{2n^{2\alpha}}$.`,
           r`$a_n\sim-\frac1{n^{6-2\alpha}}$: termini definitivamente negativi, confronto asintotico con $-a_n$.` ],
  sol: r`Numeratore: $\left(\frac1{n^3}-\frac1{2n^6}\right)-\left(\frac1{n^3}+\frac1{6n^9}\right)+o\left(\frac1{n^6}\right)\sim-\frac1{2n^6}$. Denominatore: $\sim\frac1{2n^{2\alpha}}$. Quindi $$a_n\sim-\frac1{n^{6-2\alpha}}.$$ I termini sono definitivamente negativi: la serie ha lo stesso carattere di $\sum(-a_n)$, a termini positivi, e per confronto asintotico con la serie armonica generalizzata <strong>converge se e solo se $6-2\alpha>1$, cioè $0\lt\alpha\lt\frac52$</strong>; per $\alpha\ge\frac52$ <strong>diverge a $-\infty$</strong>.<br>
<strong>Controllo:</strong> per $\alpha=1$ e $n=20$, $a_n\cdot n^4\approx-1$.` },

{ id: 'E5.45', sez: 5, tema: 'Sviluppi di Taylor', d: 3,
  t: r`Scrivere lo sviluppo di Mac-Laurin del VI ordine di $f(x)=\log\left(\sinh^2x+1\right)$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$\sinh^2x+1=\cosh^2x$, quindi $f(x)=2\log\cosh x$.`,
           r`$\cosh x=1+u$ con $u=\frac{x^2}2+\frac{x^4}{24}+\frac{x^6}{720}+o(x^6)$.`,
           r`$\log(1+u)=u-\frac{u^2}2+\frac{u^3}3+o(u^3)$; $u^2=\frac{x^4}4+\frac{x^6}{24}+o(x^6)$, $u^3=\frac{x^6}8+o(x^6)$.` ],
  sol: r`$f(x)=\log\cosh^2x=2\log\cosh x$. Con $u=\cosh x-1$: $$\log\cosh x=u-\frac{u^2}2+\frac{u^3}3+o(x^6)=\frac{x^2}2+\left(\frac1{24}-\frac18\right)x^4+\left(\frac1{720}-\frac1{48}+\frac1{24}\right)x^6+o(x^6)=\frac{x^2}2-\frac{x^4}{12}+\frac{x^6}{45}+o(x^6).$$ Quindi $$\log(\sinh^2x+1)=x^2-\frac{x^4}6+\frac{2}{45}x^6+o(x^6).$$
<strong>Controllo:</strong> $\frac{1-15+30}{720}=\frac{16}{720}=\frac1{45}$; numericamente il coefficiente di $x^6$ è $\approx0{,}0444$.` },

{ id: 'E5.46', sez: 5, tema: 'Sviluppi di Taylor', d: 2,
  t: r`Scrivere lo sviluppo di Mac-Laurin del V ordine di $f(x)=\cos(\sin x)$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$\cos y=1-\frac{y^2}2+\frac{y^4}{24}+o(y^5)$ con $y=\sin x$.`,
           r`$\sin^2x=x^2-\frac{x^4}3+o(x^5)$ e $\sin^4x=x^4+o(x^5)$.`,
           r`$f$ è pari: il termine di grado $5$ è nullo.` ],
  sol: r`Con $y=\sin x$: $$\cos(\sin x)=1-\frac12\left(x^2-\frac{x^4}3\right)+\frac{x^4}{24}+o(x^5)=1-\frac{x^2}2+\frac{5}{24}x^4+o(x^5).$$ Il resto è $o(x^5)$ perché $f$ è pari e non ha termini dispari.<br>
<strong>Controllo:</strong> $\frac16+\frac1{24}=\frac5{24}$; numericamente $\frac{f(x)-(1-x^2/2+5x^4/24)}{x^5}\to0$.` },

{ id: 'E5.47', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{\sqrt[4]{1-4x^2+x^4}-1+x^2}{x^4}$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$(1+y)^{1/4}=1+\frac y4-\frac3{32}y^2+o(y^2)$ con $y=-4x^2+x^4$.`,
           r`$y^2=16x^4+o(x^4)$.` ],
  sol: r`Con $y=-4x^2+x^4$: $(1+y)^{1/4}=1+\frac{-4x^2+x^4}4-\frac3{32}\cdot16x^4+o(x^4)=1-x^2+\frac{x^4}4-\frac32x^4+o(x^4)=1-x^2-\frac54x^4+o(x^4)$. Il numeratore è $-\frac54x^4+o(x^4)$ e il limite è $\boxed{-\frac54}$.<br>
<strong>Controllo:</strong> $\binom{1/4}2=\frac{\frac14\left(-\frac34\right)}2=-\frac3{32}$; con $x=0{,}01$ il rapporto vale $\approx-1{,}250$.` },

{ id: 'E5.48', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{\log(1+\sin^2x)-x^2}{\operatorname{tg}^3x}$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`Denominatore: $\operatorname{tg}^3x\sim x^3$.`,
           r`$\log(1+y)=y-\frac{y^2}2+o(y^2)$ con $y=\sin^2x=x^2-\frac{x^4}3+o(x^4)$.` ],
  sol: r`$\log(1+\sin^2x)=\sin^2x-\frac{\sin^4x}2+o(x^4)=x^2-\frac{x^4}3-\frac{x^4}2+o(x^4)=x^2-\frac56x^4+o(x^4)$. Il numeratore è $\sim-\frac56x^4$, il denominatore $\sim x^3$: il rapporto è $\sim-\frac56x\to\boxed0$.<br>
<strong>Controllo:</strong> con $x=0{,}01$ il rapporto vale $\approx-0{,}0083\approx-\frac56\cdot0{,}01$.` },

{ id: 'E5.49', sez: 5, tema: 'Limiti con Taylor', d: 2,
  t: r`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{\cos x-\frac12\sin x-\log\left((1+x)^{1/x}\right)}{x^2}$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$\log\left((1+x)^{1/x}\right)=\frac{\log(1+x)}x$.`,
           r`Servono tutti i pezzi fino all'ordine $2$: $\frac{\log(1+x)}x=1-\frac x2+\frac{x^2}3+o(x^2)$.` ],
  sol: r`$\cos x=1-\frac{x^2}2+o(x^2)$, $\frac12\sin x=\frac x2+o(x^2)$, $\frac{\log(1+x)}x=1-\frac x2+\frac{x^2}3+o(x^2)$. Il numeratore è $$1-\frac{x^2}2-\frac x2-1+\frac x2-\frac{x^2}3+o(x^2)=-\frac56x^2+o(x^2),$$ e il limite è $\boxed{-\frac56}$.<br>
<strong>Controllo:</strong> con $x=0{,}001$ il rapporto vale $\approx-0{,}833$.` },

{ id: 'E5.50', sez: 5, tema: 'Serie con Taylor', d: 1,
  t: r`Stabilire il carattere di $\displaystyle\sum_{n=1}^{+\infty}\left(\frac1{\sqrt n}-\sin\frac1{\sqrt n}\right)$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$y-\sin y=\frac{y^3}6+o(y^3)$ con $y=\frac1{\sqrt n}$.` ],
  sol: r`Con $y=\frac1{\sqrt n}\to0$: $y-\sin y\sim\frac{y^3}6=\frac1{6n^{3/2}}$. I termini sono positivi (perché $\sin y\lt y$ per $y>0$) e $\sum\frac1{n^{3/2}}$ converge ($\frac32>1$): per confronto asintotico la serie <strong>converge</strong>.<br>
<strong>Controllo:</strong> per $n=10^4$, $a_n\cdot6n^{3/2}\approx1{,}000$.` },

{ id: 'E5.51', sez: 5, tema: 'Serie con Taylor', d: 2,
  t: r`Stabilire il carattere di $\displaystyle\sum_{n=1}^{+\infty}\frac{e^{2/n^3}-1}{\sin\frac1n-\frac1n}\cdot\log\left(\left(1+\frac1{4n}\right)^n\right)$. <span class="small muted">(Esercitazione 11, per casa; soluzione nostra)</span>`,
  hints: [ r`$e^{2/n^3}-1\sim\frac2{n^3}$ e $\sin\frac1n-\frac1n\sim-\frac1{6n^3}$.`,
           r`$\log\left(\left(1+\frac1{4n}\right)^n\right)=n\log\left(1+\frac1{4n}\right)\to\frac14$.`,
           r`Il termine generale tende a un numero diverso da $0$.` ],
  sol: r`$\frac{e^{2/n^3}-1}{\sin\frac1n-\frac1n}\sim\frac{2/n^3}{-1/(6n^3)}=-12$ e $n\log\left(1+\frac1{4n}\right)\to\frac14$, quindi $a_n\to-3\ne0$. Manca la condizione necessaria: la serie non converge; i termini sono definitivamente negativi, quindi <strong>diverge a $-\infty$</strong>.<br>
<strong>Controllo:</strong> per $n=1000$, $a_n\approx-3{,}000$.<br>
<strong>Morale:</strong> prima di qualunque criterio, controlla che $a_n\to0$.` },

{ id: 'E5.52', sez: 5, tema: 'Studio di funzione', d: 1,
  t: r`Studiare $f(x)=x^3-3x^2$: dominio, segno, limiti agli estremi, estremi relativi e assoluti, concavità e flessi; tracciarne un grafico qualitativo. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Un compito per ogni derivata: il <strong>segno di $f'$</strong> dice dove $f$ cresce e dove decresce, quindi gli estremi; il <strong>segno di $f''$</strong> dice dov'è convessa e dov'è concava, quindi i flessi.`,
           r`Scomponi prima di studiare il segno: $f(x)=x^2(x-3)$, $f'(x)=3x(x-2)$.`,
           r`$f''(x)=6(x-1)$ cambia segno una volta sola.` ],
  sol: r`<strong>Dominio e segno:</strong> $\R$. $f(x)=x^2(x-3)$, e $x^2\ge0$ non cambia mai segno: $f=0$ in $x=0$ e in $x=3$, $f>0$ per $x>3$, $f\lt0$ per $x\lt3$ con $x\ne0$.<br>
<strong>Limiti:</strong> $f\to+\infty$ per $x\to+\infty$ e $f\to-\infty$ per $x\to-\infty$. Niente asintoti: $\frac{f(x)}x=x^2-3x\to+\infty$ da tutte e due le parti.<br>
<strong>Derivata prima, per gli estremi:</strong> $f'(x)=3x^2-6x=3x(x-2)$ si annulla in $0$ e in $2$. $f'>0$ in $(-\infty,0)$, $f'\lt0$ in $(0,2)$, $f'>0$ in $(2,+\infty)$. In $0$ il segno passa da $+$ a $-$: <strong>massimo relativo</strong>, $f(0)=0$. In $2$ passa da $-$ a $+$: <strong>minimo relativo</strong>, $f(2)=8-12=-4$. Non sono assoluti, perché $f$ va a $\pm\infty$.<br>
<strong>Derivata seconda, per la concavità:</strong> $f''(x)=6x-6=6(x-1)$. $f''\lt0$ per $x\lt1$: $f$ è concava. $f''>0$ per $x>1$: $f$ è convessa. In $x=1$ la concavità cambia: <strong>flesso</strong>, $f(1)=-2$.<br>
<strong>Controllo:</strong> $f''$ conferma gli estremi: $f'(0)=0$ e $f''(0)=-6\lt0$, massimo; $f'(2)=0$ e $f''(2)=6>0$, minimo. E $f(-1)=-4$, $f(3)=0$ sono coerenti con il segno.<br>
<strong>Morale:</strong> il segno di $f''$ in un punto serve per gli estremi <strong>solo</strong> se lì $f'=0$. È una scorciatoia: il segno di $f'$ funziona sempre, anche quando $f''$ è lunga da calcolare o quando $f$ in quel punto non è derivabile (E5.53).` },

{ id: 'E5.53', sez: 5, tema: 'Studio di funzione', d: 2,
  t: r`Studiare $f(x)=|x|\,e^{-x}$: dominio, segno, asintoti, punti di non derivabilità, estremi relativi e assoluti, concavità e flessi; tracciarne un grafico qualitativo. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Dividi i casi sul segno di quello che sta <strong>dentro</strong> il valore assoluto, qui $x$: $f(x)=xe^{-x}$ per $x\ge0$, $f(x)=-xe^{-x}$ per $x\lt0$.`,
           r`$f'(x)=(1-x)e^{-x}$ per $x>0$, $f'(x)=(x-1)e^{-x}$ per $x\lt0$. La derivata del secondo pezzo è la prima cambiata di segno.`,
           r`Nel punto di giunzione $x=0$ calcola il limite del rapporto incrementale da destra e da sinistra, poi guarda come cambia il segno di $f'$ passando da lì.` ],
  sol: r`<strong>Dominio e segno:</strong> $\R$. $f\ge0$ ovunque e $f=0$ solo in $x=0$. Non è né pari né dispari, per colpa di $e^{-x}$.<br>
<strong>Limiti e asintoti:</strong> per $x\to+\infty$, $f(x)=\frac x{e^x}\to0$ (gerarchia degli infiniti): $y=0$ è asintoto orizzontale a $+\infty$. Per $x\to-\infty$, $f(x)=-xe^{-x}\to+\infty$ e $\frac{f(x)}x=-e^{-x}\to-\infty$: a $-\infty$ non c'è asintoto obliquo.<br>
<strong>Derivata prima:</strong> per $x>0$, $f'(x)=(1-x)e^{-x}$, positiva in $(0,1)$ e negativa in $(1,+\infty)$. Per $x\lt0$, $f'(x)=(x-1)e^{-x}\lt0$.<br>
<strong>In $0$, dove si uniscono i due pezzi:</strong> $f$ è continua, e $\frac{f(x)-f(0)}x=\frac{|x|}xe^{-x}$ tende a $1$ per $x\to0^+$ e a $-1$ per $x\to0^-$: <strong>punto angoloso</strong>.<br>
<strong>Estremi:</strong> in $0$ il segno di $f'$ passa da $-$ a $+$: minimo, ed è <strong>assoluto</strong> perché $f\ge0=f(0)$. In $1$ passa da $+$ a $-$: <strong>massimo relativo</strong>, $f(1)=\frac1e$. Non è assoluto, perché $f\to+\infty$ per $x\to-\infty$.<br>
<strong>Derivata seconda:</strong> per $x>0$, $f''(x)=(x-2)e^{-x}$: concava in $(0,2)$, convessa in $(2,+\infty)$. Per $x\lt0$, $f''(x)=(2-x)e^{-x}>0$: convessa. <strong>Flesso</strong> in $x=2$, $f(2)=\frac2{e^2}$.<br>
<span class="small muted">Anche in $0$ la concavità cambia, da convessa a concava. Con la definizione degli appunti («punto in cui $f$ cambia concavità») sarebbe un flesso anche quello; molti libri però chiedono che ci sia la retta tangente, e in un punto angoloso non c'è. Nel compito scrivi tutte e due le cose: cambia concavità ed è un punto angoloso.</span><br>
<strong>Controllo:</strong> $f(1)\approx0{,}368$, $f(2)\approx0{,}271$, $f(-1)=e\approx2{,}718$.<br>
<strong>Morale:</strong> in $0$ c'è il minimo assoluto, ma $f'(0)$ non esiste. Chi cerca gli estremi solo dove $f'=0$ non lo vede, e $f''$ non può aiutare. Con un valore assoluto il punto di giunzione si controlla <strong>sempre</strong>, come in E5.30.` },

{ id: 'E6.1', sez: 6, tema: 'Primitive immediate', d: 1,
  t: r`Calcolare $\displaystyle\int\left(3x^2-\frac4x+e^x\right)dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Linearità: integra un pezzo alla volta.`,
           r`$\int\frac{dx}x=\log|x|+c$.` ],
  sol: r`$\displaystyle\int\left(3x^2-\frac4x+e^x\right)dx=x^3-4\log|x|+e^x+c$, su ciascun intervallo che non contiene $0$.<br>
<strong>Controllo:</strong> $D\left[x^3-4\log|x|+e^x\right]=3x^2-\frac4x+e^x$.` },

{ id: 'E6.2', sez: 6, tema: 'Sostituzione', d: 1,
  t: r`Calcolare $\displaystyle\int xe^{x^2}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`$x$ è quasi la derivata dell'esponente $x^2$.`,
           r`$u=x^2$, $du=2x\,dx$.` ],
  sol: r`Con $u=x^2$, $du=2x\,dx$: $\displaystyle\int xe^{x^2}dx=\frac12\int e^u\,du=\frac12e^{x^2}+c$.<br>
<strong>Controllo:</strong> $D\left[\frac12e^{x^2}\right]=\frac12e^{x^2}\cdot2x=xe^{x^2}$.` },

{ id: 'E6.3', sez: 6, tema: 'Per parti', d: 1,
  t: r`Calcolare $\displaystyle\int x\cos x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Per parti: quale fattore conviene derivare?`,
           r`$f=x$ (si semplifica derivando), $g'=\cos x$, $g=\sin x$.` ],
  sol: r`Con $f=x$, $g'=\cos x$: $\displaystyle\int x\cos x\,dx=x\sin x-\int\sin x\,dx=x\sin x+\cos x+c$.<br>
<strong>Controllo:</strong> $D[x\sin x+\cos x]=\sin x+x\cos x-\sin x=x\cos x$.` },

{ id: 'E6.4', sez: 6, tema: 'Per parti', d: 2,
  t: r`Calcolare $\displaystyle\int x^2e^x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Per parti con $f=x^2$, $g'=e^x$: il grado del polinomio scende di uno.`,
           r`Resta $\int2xe^x\,dx$: ancora per parti, come nell'esempio $(x+1)e^x$ della Lezione 22.` ],
  sol: r`$\displaystyle\int x^2e^x\,dx=x^2e^x-2\int xe^x\,dx=x^2e^x-2\left(xe^x-e^x\right)+c=(x^2-2x+2)e^x+c$.<br>
<strong>Controllo:</strong> $D\left[(x^2-2x+2)e^x\right]=(2x-2)e^x+(x^2-2x+2)e^x=x^2e^x$.<br>
<strong>Morale:</strong> con $x^ne^x$ servono $n$ integrazioni per parti.` },

{ id: 'E6.5', sez: 6, tema: 'Per parti', d: 2,
  t: r`Calcolare $\displaystyle\int e^x\sin x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Nessuno dei due fattori si semplifica derivando: fai due volte per parti, con lo stesso ruolo per $e^x$.`,
           r`Dopo due passaggi ricompare l'integrale di partenza, come per $\sin^2x$ nella Lezione 22.`,
           r`Chiama $I$ l'integrale e risolvi l'equazione $I=\dots-I$.` ],
  sol: r`Sia $I=\int e^x\sin x\,dx$. Per parti con $g'=e^x$: $I=e^x\sin x-\int e^x\cos x\,dx$, e ancora $\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+I$. Quindi $I=e^x\sin x-e^x\cos x-I$, cioè $$\int e^x\sin x\,dx=\frac12e^x(\sin x-\cos x)+c.$$
<strong>Controllo:</strong> $D\left[\frac12e^x(\sin x-\cos x)\right]=\frac12e^x(\sin x-\cos x+\cos x+\sin x)=e^x\sin x$.<br>
<strong>Attenzione:</strong> se al secondo passaggio si scambiano i ruoli, si torna indietro e si ottiene $I=I$.` },

{ id: 'E6.6', sez: 6, tema: 'Per parti', d: 2,
  t: r`Calcolare $\displaystyle\int\operatorname{arctg}x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Lo stesso trucco di $\int\log x\,dx$: scrivi $\operatorname{arctg}x=1\cdot\operatorname{arctg}x$.`,
           r`Derivando l'arcotangente resta $\int\frac x{1+x^2}dx$, quasi immediato.` ],
  sol: r`Con $f=\operatorname{arctg}x$, $g'=1$: $\displaystyle\int\operatorname{arctg}x\,dx=x\operatorname{arctg}x-\int\frac x{1+x^2}dx=x\operatorname{arctg}x-\frac12\log(1+x^2)+c$.<br>
<strong>Controllo:</strong> $D\left[x\operatorname{arctg}x-\frac12\log(1+x^2)\right]=\operatorname{arctg}x+\frac x{1+x^2}-\frac x{1+x^2}=\operatorname{arctg}x$.` },

{ id: 'E6.7', sez: 6, tema: 'Funzioni razionali', d: 2,
  t: r`Calcolare $\displaystyle\int\frac{x+5}{x^2+x-2}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Il denominatore ha $\Delta=9>0$: $x^2+x-2=(x-1)(x+2)$.`,
           r`Cerca $A$, $B$ con $\frac{x+5}{(x-1)(x+2)}=\frac A{x-1}+\frac B{x+2}$: prova $x=1$ e $x=-2$.` ],
  sol: r`$A(x+2)+B(x-1)=x+5$: con $x=1$, $3A=6$, $A=2$; con $x=-2$, $-3B=3$, $B=-1$. Quindi $$\int\frac{x+5}{x^2+x-2}dx=\int\left(\frac2{x-1}-\frac1{x+2}\right)dx=2\log|x-1|-\log|x+2|+c.$$
<strong>Controllo:</strong> $\frac2{x-1}-\frac1{x+2}=\frac{2x+4-x+1}{(x-1)(x+2)}=\frac{x+5}{x^2+x-2}$.` },

{ id: 'E6.8', sez: 6, tema: 'Funzioni razionali', d: 2,
  t: r`Calcolare $\displaystyle\int\frac{3x+1}{(x+1)^2}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`$\Delta=0$: cerca $\frac A{x+1}+\frac B{(x+1)^2}$.`,
           r`$A(x+1)+B=3x+1$: $A=3$, $B=-2$.` ],
  sol: r`$\frac{3x+1}{(x+1)^2}=\frac3{x+1}-\frac2{(x+1)^2}$, quindi $$\int\frac{3x+1}{(x+1)^2}dx=3\log|x+1|+\frac2{x+1}+c.$$
<strong>Controllo:</strong> $D\left[3\log|x+1|+\frac2{x+1}\right]=\frac3{x+1}-\frac2{(x+1)^2}=\frac{3x+3-2}{(x+1)^2}$.` },

{ id: 'E6.9', sez: 6, tema: 'Funzioni razionali', d: 2,
  t: r`Calcolare $\displaystyle\int\frac{2x+5}{x^2+2x+5}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`$\Delta=-16\lt0$: separa al numeratore la derivata del denominatore, $2x+2$.`,
           r`$2x+5=(2x+2)+3$. Il primo pezzo dà un logaritmo.`,
           r`$x^2+2x+5=(x+1)^2+4$: il secondo pezzo dà un'arcotangente.` ],
  sol: r`$$\int\frac{2x+5}{x^2+2x+5}dx=\int\frac{2x+2}{x^2+2x+5}dx+3\int\frac{dx}{(x+1)^2+4}=\log(x^2+2x+5)+\frac32\operatorname{arctg}\frac{x+1}2+c.$$ Per il secondo: $\frac1{(x+1)^2+4}=\frac14\cdot\frac1{1+\left(\frac{x+1}2\right)^2}$ e con $u=\frac{x+1}2$, $dx=2\,du$.<br>
<strong>Controllo:</strong> $D\left[\frac32\operatorname{arctg}\frac{x+1}2\right]=\frac32\cdot\frac{1/2}{1+(x+1)^2/4}=\frac3{x^2+2x+5}$, e con $\frac{2x+2}{x^2+2x+5}$ si ritrova $\frac{2x+5}{x^2+2x+5}$.` },

{ id: 'E6.10', sez: 6, tema: 'Funzioni razionali', d: 2,
  t: r`Calcolare $\displaystyle\int\frac{x^3}{x+1}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Il grado del numeratore supera quello del denominatore: prima la divisione.`,
           r`$x^3=(x+1)(x^2-x+1)-1$.` ],
  sol: r`$\frac{x^3}{x+1}=x^2-x+1-\frac1{x+1}$, quindi $$\int\frac{x^3}{x+1}dx=\frac{x^3}3-\frac{x^2}2+x-\log|x+1|+c.$$
<strong>Controllo:</strong> $(x+1)(x^2-x+1)=x^3+1$, quindi $x^3=(x+1)(x^2-x+1)-1$; derivando la primitiva si ritrova $x^2-x+1-\frac1{x+1}$.` },

{ id: 'E6.11', sez: 6, tema: 'Sostituzione', d: 3,
  t: r`Calcolare $\displaystyle\int\frac{\sqrt x}{1+x}\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Togli la radice con una sostituzione inversa, come per $\frac1{1+\sqrt{1+x}}$ nella Lezione 21.`,
           r`$x=t^2$ con $t=\sqrt x>0$, $dx=2t\,dt$.`,
           r`Resta $\int\frac{2t^2}{1+t^2}dt$: $\frac{t^2}{1+t^2}=1-\frac1{1+t^2}$.` ],
  sol: r`Con $x=t^2$, $t=\sqrt x$, $dx=2t\,dt$: $$\int\frac{\sqrt x}{1+x}dx=\int\frac{t}{1+t^2}\,2t\,dt=\int\left(2-\frac2{1+t^2}\right)dt=2t-2\operatorname{arctg}t+c=2\sqrt x-2\operatorname{arctg}\sqrt x+c.$$
<strong>Controllo:</strong> $D\left[2\sqrt x-2\operatorname{arctg}\sqrt x\right]=\frac1{\sqrt x}-\frac{1}{\sqrt x(1+x)}=\frac{x}{\sqrt x(1+x)}=\frac{\sqrt x}{1+x}$.` },

{ id: 'E6.12', sez: 6, tema: 'Somme integrali', d: 2,
  t: r`Sia $f(x)=x$ su $[0,1]$ e $\mathcal P_m$ la partizione in $m$ parti uguali. Calcolare $s(\mathcal P_m)$ e $S(\mathcal P_m)$, e dedurre che $f$ è integrabile con $\int_0^1x\,dx=\frac12$, senza usare primitive. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`$x_k=\frac km$; $f$ è crescente, quindi $m_k=f(x_{k-1})$ e $M_k=f(x_k)$.`,
           r`Serve $1+2+\dots+m=\frac{m(m+1)}2$.`,
           r`$s(f)\ge s(\mathcal P_m)$ e $S(f)\le S(\mathcal P_m)$ per ogni $m$: passa al limite.` ],
  sol: r`Con $x_k=\frac km$: $m_k=\frac{k-1}m$, $M_k=\frac km$, ogni intervallino è lungo $\frac1m$. Quindi $$s(\mathcal P_m)=\frac1{m^2}\sum_{k=1}^m(k-1)=\frac{m-1}{2m},\qquad S(\mathcal P_m)=\frac1{m^2}\sum_{k=1}^mk=\frac{m+1}{2m}.$$
Per ogni $m$: $\frac{m-1}{2m}\le s(f)\le S(f)\le\frac{m+1}{2m}$. Per $m\to+\infty$ entrambi gli estremi tendono a $\frac12$, quindi $s(f)=S(f)=\frac12$: $f$ è integrabile e $\int_0^1x\,dx=\frac12$.<br>
<strong>Controllo:</strong> per $m=4$, $s=\frac38$ e $S=\frac58$; $S-s=\frac1m$, come nel quiz sulle monotòne. E $\left[\frac{x^2}2\right]_0^1=\frac12$ con il teorema fondamentale.` },

{ id: 'E6.13', sez: 6, tema: 'Integrali definiti', d: 1,
  t: r`Calcolare, cambiando anche gli estremi: a) $\displaystyle\int_0^1x\,e^{x^2}dx$; b) $\displaystyle\int_0^{\pi/2}\sin x\cos^2x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`In tutti e due c'è una funzione insieme alla sua derivata: $x^2$ e $2x$, $\cos x$ e $-\sin x$.`,
           r`a) $u=x^2$, $du=2x\,dx$: per $x=0$ è $u=0$, per $x=1$ è $u=1$.`,
           r`b) $u=\cos x$, $du=-\sin x\,dx$: per $x=0$ è $u=1$, per $x=\frac\pi2$ è $u=0$. Gli estremi escono «al contrario».` ],
  sol: r`a) Con $u=x^2$, $du=2x\,dx$, estremi $0$ e $1$: $$\int_0^1x\,e^{x^2}dx=\frac12\int_0^1e^u\,du=\frac12\bigl[e^u\bigr]_0^1=\frac{e-1}2.$$
b) Con $u=\cos x$, $du=-\sin x\,dx$, estremi $1$ e $0$: $$\int_0^{\pi/2}\sin x\cos^2x\,dx=-\int_1^0u^2\,du=\int_0^1u^2\,du=\frac13.$$
<strong>Controllo:</strong> a) $D\left[\frac12e^{x^2}\right]=x\,e^{x^2}$ e $\frac12(e-1)$; b) $D\left[-\frac{\cos^3x}3\right]=\sin x\cos^2x$ e $-\frac{0-1}3=\frac13$.<br>
<strong>Attenzione:</strong> in b) gli estremi nuovi sono $1$ e $0$ in quest'ordine; il segno meno di $du$ li rimette a posto. Dimenticarne uno dei due dà $-\frac13$, che è impossibile: l'integranda è $\ge0$.` },

{ id: 'E6.14', sez: 6, tema: 'Integrali definiti', d: 2,
  t: r`Calcolare per parti: a) $\displaystyle\int_1^ex\log x\,dx$; b) $\displaystyle\int_0^1x\,e^x\,dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Formula: $\int_a^bf\,g'=\bigl[fg\bigr]_a^b-\int_a^bf'g$. Il termine fra parentesi quadre si calcola subito fra gli estremi.`,
           r`a) Deriva il logaritmo: $f=\log x$, $g'=x$, $g=\frac{x^2}2$.`,
           r`b) Deriva il polinomio: $f=x$, $g'=e^x$.` ],
  sol: r`a) $f=\log x$, $g=\frac{x^2}2$: $$\int_1^ex\log x\,dx=\left[\frac{x^2}2\log x\right]_1^e-\int_1^e\frac x2\,dx=\frac{e^2}2-\left[\frac{x^2}4\right]_1^e=\frac{e^2}2-\frac{e^2-1}4=\frac{e^2+1}4.$$
b) $f=x$, $g=e^x$: $$\int_0^1x\,e^x\,dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1e^x\,dx=e-(e-1)=1.$$
<strong>Controllo:</strong> a) $D\left[\frac{x^2}2\log x-\frac{x^2}4\right]=x\log x+\frac x2-\frac x2=x\log x$, e in $1$ vale $-\frac14$, in $e$ vale $\frac{e^2}4$: differenza $\frac{e^2+1}4\approx2{,}10$. b) $D\left[(x-1)e^x\right]=x\,e^x$, e $0-(-1)=1$.` },

{ id: 'E6.15', sez: 6, tema: 'Aree', d: 2,
  t: r`Calcolare l'area della regione limitata compresa fra i grafici di $y=x^3$ e $y=x$. Perché $\int_{-1}^1(x-x^3)\,dx$ non è la risposta? <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Trova dove i grafici si incontrano: $x^3=x$.`,
           r`Si incontrano in $-1$, $0$, $1$. In ognuno dei due intervalli, quale sta sopra? Prova con $x=\pm\frac12$.`,
           r`In $[-1,0]$ sta sopra $x^3$, in $[0,1]$ sta sopra $x$: si spezza l'integrale.` ],
  sol: r`$x^3=x\iff x(x-1)(x+1)=0$: i grafici si incontrano in $-1$, $0$, $1$. In $[-1,0]$ è $x^3\ge x$ (per $x=-\frac12$: $-\frac18\ge-\frac12$), in $[0,1]$ è $x\ge x^3$. Quindi $$\text{area}=\int_{-1}^0(x^3-x)\,dx+\int_0^1(x-x^3)\,dx=\left[\frac{x^4}4-\frac{x^2}2\right]_{-1}^0+\left[\frac{x^2}2-\frac{x^4}4\right]_0^1=\frac14+\frac14=\frac12.$$
$\int_{-1}^1(x-x^3)\,dx=0$: la funzione è dispari e le due parti si compensano, ma l'area è positiva.<br>
<strong>Controllo:</strong> la figura è simmetrica rispetto all'origine, quindi le due parti devono essere uguali: $\frac14$ e $\frac14$.<br>
<strong>Morale:</strong> l'area vuole sempre «quella sopra meno quella sotto», che cambia dove i grafici si incrociano.` },

{ id: 'E6.16', sez: 6, tema: 'Integrali impropri', d: 1,
  t: r`Dire se convergono e, se sì, calcolare: a) $\displaystyle\int_1^{+\infty}\frac{dx}{x^3}$; b) $\displaystyle\int_0^1\frac{dx}{\sqrt[3]x}$; c) $\displaystyle\int_0^{+\infty}e^{-2x}dx$; d) $\displaystyle\int_0^1\frac{dx}{x^2}$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`a), b) e d) sono gli esempi notevoli della Lezione 23: che cosa conta è $\beta$.`,
           r`Verso $+\infty$ converge per $\beta>1$; vicino a $0$ per $\beta\lt1$.`,
           r`c) Integra in $[0,\alpha]$ e fai $\alpha\to+\infty$.` ],
  sol: r`a) $\beta=3>1$: converge. $\int_1^\alpha x^{-3}dx=\left[-\frac1{2x^2}\right]_1^\alpha=\frac12-\frac1{2\alpha^2}\to\frac12$.<br>
b) $\beta=\frac13\lt1$: converge. $\int_\alpha^1x^{-1/3}dx=\left[\frac32x^{2/3}\right]_\alpha^1=\frac32-\frac32\alpha^{2/3}\to\frac32$.<br>
c) $\int_0^\alpha e^{-2x}dx=\left[-\frac{e^{-2x}}2\right]_0^\alpha=\frac12-\frac{e^{-2\alpha}}2\to\frac12$: converge.<br>
d) $\beta=2\ge1$: diverge. $\int_\alpha^1x^{-2}dx=\left[-\frac1x\right]_\alpha^1=\frac1\alpha-1\to+\infty$.<br>
<strong>Controllo:</strong> con le formule della lezione, $\frac1{\beta-1}=\frac12$ in a) e $\frac1{1-\beta}=\frac32$ in b).` },

{ id: 'E6.17', sez: 6, tema: 'Integrali impropri', d: 2,
  t: r`Calcolare $\displaystyle\int_1^{+\infty}\frac{dx}{x(x+1)}$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Prima l'integrale su $[1,\alpha]$, poi il limite per $\alpha\to+\infty$.`,
           r`Fratti semplici: $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$.`,
           r`$\log\alpha-\log(\alpha+1)=\log\frac\alpha{\alpha+1}$: a che cosa tende?` ],
  sol: r`$\frac1{x(x+1)}=\frac1x-\frac1{x+1}$, quindi per $\alpha>1$ $$\int_1^\alpha\frac{dx}{x(x+1)}=\Bigl[\log x-\log(x+1)\Bigr]_1^\alpha=\log\frac\alpha{\alpha+1}-\log\frac12\xrightarrow[\alpha\to+\infty]{}0+\log2=\log2.$$ L'integrale converge e vale $\log 2$.<br>
<strong>Controllo:</strong> $D\log\frac x{x+1}=\frac1x-\frac1{x+1}=\frac1{x(x+1)}$; e $0\le\frac1{x(x+1)}\le\frac1{x^2}$, il cui integrale su $[1,+\infty)$ vale $1$: infatti $\log2\approx0{,}69\le1$, come vuole il confronto.<br>
<strong>Attenzione:</strong> separare $\int_1^{+\infty}\frac{dx}x-\int_1^{+\infty}\frac{dx}{x+1}$ dà $+\infty-\infty$. Si fa il limite <em>dopo</em> aver messo insieme i logaritmi.` },

{ id: 'E6.18', sez: 6, tema: 'Confronto', d: 2,
  t: r`Con il teorema del confronto, dire se convergono: a) $\displaystyle\int_1^{+\infty}\frac{dx}{x^2+\sqrt x}$; b) $\displaystyle\int_2^{+\infty}\frac{dx}{\sqrt x-1}$; c) $\displaystyle\int_1^{+\infty}e^{-x^2}dx$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Per la convergenza serve una maggiorante con integrale finito; per la divergenza una minorante $\ge0$ con integrale $+\infty$.`,
           r`a) Togliere $\sqrt x$ dal denominatore fa crescere la frazione. b) Togliere $-1$ la fa diminuire.`,
           r`c) Per $x\ge1$ è $x^2\ge x$, quindi $e^{-x^2}\le e^{-x}$.` ],
  sol: r`a) $0\le\frac1{x^2+\sqrt x}\le\frac1{x^2}$ e $\int_1^{+\infty}\frac{dx}{x^2}$ converge ($\beta=2>1$): <strong>converge</strong>.<br>
b) Per $x\ge2$ è $\sqrt x-1>0$ e $\sqrt x-1\lt\sqrt x$, quindi $\frac1{\sqrt x-1}\ge\frac1{\sqrt x}\ge0$, e $\int_2^{+\infty}\frac{dx}{\sqrt x}$ diverge ($\beta=\frac12\le1$): <strong>diverge</strong>.<br>
c) Per $x\ge1$, $0\le e^{-x^2}\le e^{-x}$, e $\int_1^{+\infty}e^{-x}dx=\lim_{\alpha\to+\infty}\bigl(e^{-1}-e^{-\alpha}\bigr)=\frac1e$: <strong>converge</strong>, con integrale $\le\frac1e$.<br>
<strong>Controllo:</strong> in tutti e tre i casi le funzioni confrontate sono continue e $\ge0$ nell'intervallo, come vuole il teorema.<br>
<strong>Morale:</strong> una primitiva di $e^{-x^2}$ non si scrive con le funzioni elementari, eppure si sa che l'integrale converge: è a questo che serve il confronto.` },

{ id: 'E6.19', sez: 6, tema: 'Confronto', d: 3,
  t: r`Per quali $\beta>0$ converge $\displaystyle\int_1^{+\infty}\frac{dx}{x^\beta+x}$? Usare solo il teorema del confronto. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`Distingui $\beta>1$ e $\beta\le1$: quale dei due addendi del denominatore «comanda» per $x$ grande?`,
           r`Per $\beta>1$: $x^\beta+x\ge x^\beta$.`,
           r`Per $\beta\le1$ e $x\ge1$: $x^\beta\le x$, quindi $x^\beta+x\le2x$.` ],
  sol: r`La funzione è continua e positiva in $[1,+\infty)$.<br>
<strong>$\beta>1$.</strong> $x^\beta+x\ge x^\beta$, quindi $\frac1{x^\beta+x}\le\frac1{x^\beta}$, il cui integrale converge: <strong>converge</strong>.<br>
<strong>$0\lt\beta\le1$.</strong> Per $x\ge1$ è $x^\beta\le x$, quindi $x^\beta+x\le2x$ e $\frac1{x^\beta+x}\ge\frac1{2x}\ge0$; $\int_1^{+\infty}\frac{dx}{2x}=+\infty$: <strong>diverge</strong>.<br>
Converge se e solo se $\beta>1$.<br>
<strong>Controllo:</strong> per $\beta=1$ l'integranda è $\frac1{2x}$, che diverge davvero; per $\beta=2$, $\frac1{x^2+x}\le\frac1{x^2}$, e infatti l'integrale vale $\log2$ (esercizio E6.17).` },

{ id: 'E6.20', sez: 6, tema: 'Funzione integrale', d: 2,
  t: r`Sia $F(x)=\displaystyle\int_0^xt\,e^{-t}dt$ per $x\ge0$. a) Calcolare $F'(x)$ senza calcolare l'integrale e dire dove $F$ cresce. b) Calcolare $F(x)$ esplicitamente. c) Dedurre $\displaystyle\int_0^{+\infty}t\,e^{-t}dt$. <span class="small muted">(esercizio nostro)</span>`,
  hints: [ r`a) $t\,e^{-t}$ è continua: teorema fondamentale.`,
           r`b) Per parti, derivando $t$.`,
           r`c) È $\lim_{x\to+\infty}F(x)$: serve $x\,e^{-x}\to0$.` ],
  sol: r`a) L'integranda è continua, quindi $F'(x)=x\,e^{-x}\ge0$: $F$ è crescente in $[0,+\infty)$ (si aggiunge area positiva).<br>
b) Per parti con $f=t$, $g=-e^{-t}$: $$F(x)=\bigl[-t\,e^{-t}\bigr]_0^x+\int_0^xe^{-t}dt=-x\,e^{-x}+1-e^{-x}=1-(x+1)e^{-x}.$$
c) $\int_0^{+\infty}t\,e^{-t}dt=\lim_{x\to+\infty}\bigl[1-(x+1)e^{-x}\bigr]=1$, perché $(x+1)e^{-x}\to0$ (l'esponenziale batte il polinomio): converge e vale $1$.<br>
<strong>Controllo:</strong> $F(0)=1-1=0$ e $D\bigl[1-(x+1)e^{-x}\bigr]=-e^{-x}+(x+1)e^{-x}=x\,e^{-x}$, come in a).` }
  ];

  const AM = (window.AM = window.AM || {});
  AM.ESERCIZI = E;
  AM.temiEsercizi = (sez) => [...new Set(E.filter(e => !sez || e.sez === sez).map(e => e.tema))];
})();
