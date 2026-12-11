/* ============================================================
   esercizi.js — palestra di Geometria e Algebra Lineare
   d: 1 base · 2 standard · 3 impegnativo
   ============================================================ */
(function () {
  'use strict';
  const r = String.raw;

  const E = [

/* ==================== SEZIONE 1: MEG ==================== */
{ id: 'G1.1', sez: 1, tema: 'Riduzione a scala', d: 1,
  t: r`Ridurre a scala con il MEG la matrice $$A=\begin{bmatrix}1&2&-1\\2&5&1\\3&7&0\end{bmatrix}$$ e determinarne il rango.`,
  hints: [ r`Il pivot della prima colonna è già $a_{11}=1$: annulla gli elementi sotto di esso.`,
           r`$R_2\to R_2-2R_1$ e $R_3\to R_3-3R_1$.`,
           r`Dopo il primo passo la terza riga diventa uguale alla seconda: che cosa succede facendo $R_3\to R_3-R_2$?` ],
  sol: r`<strong>Primo passo</strong> — pivot $a_{11}=1$, annullo sotto:
$$R_2\to R_2-2R_1,\qquad R_3\to R_3-3R_1$$
$$\begin{bmatrix}1&2&-1\\2&5&1\\3&7&0\end{bmatrix}\longrightarrow\begin{bmatrix}1&2&-1\\0&1&3\\0&1&3\end{bmatrix}$$
<strong>Secondo passo</strong> — pivot $a_{22}=1$, annullo sotto:
$$R_3\to R_3-R_2\qquad\Longrightarrow\qquad U=\begin{bmatrix}1&2&-1\\0&1&3\\0&0&0\end{bmatrix}$$
<strong>Verifica che sia a scala.</strong> Gli zeri iniziali sono $\ell_1=0$, $\ell_2=1$, $\ell_3=3=n$: crescono strettamente fino alla riga nulla, che sta in fondo. ✓<br><br>
<strong>Rango.</strong> I pivot sono $2$ (posti $(1,1)$ e $(2,2)$), quindi
$$\boxed{\rg A=2}$$
Coerente con $r\le\min\{3,3\}=3$. La terza riga di $A$ era la somma delle prime due, e il MEG l'ha fatta emergere azzerandola. $\blacksquare$` },

{ id: 'G1.2', sez: 1, tema: 'Risoluzione di sistemi', d: 2,
  t: r`Risolvere con il MEG il sistema $$\begin{cases}x+2y+z=4\\ 2x+5y-z=3\\ 3x+7y+2z=12\end{cases}$$`,
  hints: [ r`Scrivi la matrice completa $[A\,|\,\vb]$ e riducila a scala.`,
           r`Dopo il primo passo controlla se compare uno 0-pivot nella colonna dei termini noti.`,
           r`Se non c'è, conta i pivot: $r$ rispetto a $n=3$ dice quante soluzioni ci sono.` ],
  sol: r`<strong>Matrice completa e riduzione.</strong>
$$[A\,|\,\vb]=\left[\begin{array}{ccc|c}1&2&1&4\\2&5&-1&3\\3&7&2&12\end{array}\right]
\xrightarrow[R_3-3R_1]{R_2-2R_1}
\left[\begin{array}{ccc|c}1&2&1&4\\0&1&-3&-5\\0&1&-1&0\end{array}\right]$$
$$\xrightarrow{R_3-R_2}\left[\begin{array}{ccc|c}1&2&1&4\\0&1&-3&-5\\0&0&2&5\end{array}\right]$$
<strong>Compatibilità.</strong> Nessun pivot nella colonna dei termini noti: niente 0-pivot, il sistema è compatibile. I pivot sono $3$, quindi $\rg A=\rg[A\,|\,\vb]=3=n$: per Rouché-Capelli la soluzione è <strong>unica</strong>.<br><br>
<strong>Sostituzione all'indietro.</strong>
$$2z=5\ \Longrightarrow\ z=\tfrac52$$
$$y-3z=-5\ \Longrightarrow\ y=-5+3\cdot\tfrac52=\tfrac52$$
$$x+2y+z=4\ \Longrightarrow\ x=4-2\cdot\tfrac52-\tfrac52=4-5-\tfrac52=-\tfrac72$$
$$\boxed{(x,y,z)=\left(-\tfrac72,\ \tfrac52,\ \tfrac52\right)}$$
<strong>Verifica</strong> nella terza equazione: $3(-\frac72)+7\cdot\frac52+2\cdot\frac52=-\frac{21}{2}+\frac{35}{2}+5=7+5=12$ ✓ $\blacksquare$` },

{ id: 'G1.3', sez: 1, tema: 'Incognite libere', d: 2,
  t: r`Risolvere e descrivere tutte le soluzioni di $$\begin{cases}x_1+2x_2+\ \ \ \ \ \ +x_4=1\\ x_1+2x_2+2x_3+4x_4=1\\ 2x_1+4x_2+2x_3+5x_4=2\end{cases}$$`,
  hints: [ r`È il sistema $3\times4$: con $n=4$ incognite e al più $3$ pivot, avrai per forza incognite libere.`,
           r`Riduci $[A\,|\,\vb]$ a scala e individua le colonne con pivot.`,
           r`Le incognite corrispondenti alle colonne <em>senza</em> pivot sono libere: assegna loro un parametro.` ],
  sol: r`<strong>Riduzione.</strong>
$$\left[\begin{array}{cccc|c}1&2&0&1&1\\1&2&2&4&1\\2&4&2&5&2\end{array}\right]
\xrightarrow[R_3-2R_1]{R_2-R_1}
\left[\begin{array}{cccc|c}1&2&0&1&1\\0&0&2&3&0\\0&0&2&3&0\end{array}\right]
\xrightarrow{R_3-R_2}
\left[\begin{array}{cccc|c}1&2&0&1&1\\0&0&2&3&0\\0&0&0&0&0\end{array}\right]$$
<strong>Lettura.</strong> Pivot nelle colonne $1$ e $3$ $\Rightarrow r=2$. Nessuno 0-pivot $\Rightarrow$ compatibile. Incognite:
<ul><li><strong>di base</strong> (colonne con pivot): $x_1,x_3$;</li>
<li><strong>libere</strong> (colonne senza pivot): $x_2,x_4$ — sono $n-r=4-2=2$.</li></ul>
<strong>Parametri.</strong> Poniamo $x_2=t$, $x_4=s$ con $t,s\in\K$.
$$2x_3+3s=0\ \Longrightarrow\ x_3=-\tfrac32 s$$
$$x_1+2t+s=1\ \Longrightarrow\ x_1=1-2t-s$$
<strong>Soluzione in forma vettoriale</strong> (quella che il teorema sulla struttura prevede):
$$\vx=\begin{bmatrix}1\\0\\0\\0\end{bmatrix}+t\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+s\begin{bmatrix}-1\\0\\-\tfrac32\\1\end{bmatrix},\qquad t,s\in\K$$
Il primo vettore è una soluzione particolare $\vx_0$; gli altri due sono $\vv_1,\vv_2$ e generano le soluzioni dell'omogeneo. Nota che $\vv_1,\vv_2$ dipendono solo da $A$. $\blacksquare$` },

{ id: 'G1.4', sez: 1, tema: 'Riduzione a scala', d: 1,
  t: r`Dire quali delle seguenti matrici sono a scala, giustificando con gli $\ell_i$:
$$A=\begin{bmatrix}0&1&0&0\\0&2&1&2\\0&0&0&5\end{bmatrix},\quad B=\begin{bmatrix}1&2&3\\0&0&0\\0&0&1\end{bmatrix},\quad C=\begin{bmatrix}0&2&3&0\\0&0&0&1\\0&0&0&0\end{bmatrix}$$`,
  hints: [ r`$\ell_i$ è il numero di zeri <em>iniziali</em> della riga $i$ (vale $n$ se la riga è nulla).`,
           r`La condizione è $\ell_1<\ell_2<\dots$ finché $\ell_i\lt n$; le righe nulle devono stare in fondo.` ],
  sol: r`<strong>Matrice $A$</strong> ($n=4$): $\ell_1=1$, $\ell_2=1$, $\ell_3=3$.<br>
Poiché $\ell_1=\ell_2$ la crescita <em>non</em> è stretta: <strong>non è a scala</strong>.<br><br>
<strong>Matrice $B$</strong> ($n=3$): $\ell_1=0$, $\ell_2=3$ (riga nulla), $\ell_3=2$.<br>
Si ha $\ell_2>\ell_3$: la riga nulla non è in fondo. <strong>Non è a scala</strong>.<br><br>
<strong>Matrice $C$</strong> ($n=4$): $\ell_1=1$, $\ell_2=3$, $\ell_3=4=n$.<br>
Crescita stretta fino alla riga nulla, che è l'ultima: <strong>è a scala</strong> ✓<br>
I pivot sono nei posti $(1,2)$ e $(2,4)$, quindi $\rg C=2$. $\blacksquare$<br><br>
<em>Nota:</em> il criterio guarda solo la <em>posizione</em> degli zeri iniziali, non i valori. $C$ è a scala anche se i pivot non valgono $1$.` },

{ id: 'G1.5', sez: 1, tema: 'Riduzione a scala', d: 1,
  t: r`(Esercitazione del 23 settembre.) Ridurre a scala con il MEG e calcolare il rango di $$A=\begin{bmatrix}1&-1&0&3\\3&-1&1&10\\-1&5&2&1\end{bmatrix}.$$`,
  hints: [ r`Pivot $a_{11}=1$: annulla la prima colonna con $R_2-3R_1$ e $R_3+R_1$.`,
           r`Dopo il primo passo la terza riga ha in seconda e terza posizione il doppio della seconda riga.` ],
  sol: r`$$A\xrightarrow[R_3+R_1]{R_2-3R_1}\begin{bmatrix}1&-1&0&3\\0&2&1&1\\0&4&2&4\end{bmatrix}\xrightarrow{R_3-2R_2}\begin{bmatrix}1&-1&0&3\\0&2&1&1\\0&0&0&2\end{bmatrix}$$
I pivot sono $a_{11}=1$, $a_{22}=2$, $a_{34}=2$:
$$\boxed{\rg A=3}$$
<strong>Controllo:</strong> $\ell_1=0\lt\ell_2=1\lt\ell_3=3$ ✓, e $r\le\min\{3,4\}=3$: il rango è massimo.<br>
<em>Attenzione:</em> il terzo pivot sta nella colonna $4$, non nella $3$. I pivot non devono stare sulla diagonale. $\blacksquare$` },

{ id: 'G1.6', sez: 1, tema: 'Riduzione a scala', d: 2,
  t: r`(Esercitazione del 23 settembre.) Ridurre a scala e calcolare il rango di $$B=\begin{bmatrix}1&2&1&0&3\\-3&-4&-4&3&0\\2&2&3&-3&-6\\3&10&3&3&1\end{bmatrix}.$$`,
  hints: [ r`Primo passo: $R_2+3R_1$, $R_3-2R_1$, $R_4-3R_1$.`,
           r`Dopo $R_3+R_2$ la terza riga diventa $(0,0,0,0,-3)$: non è ancora a scala, perché sotto c'è una riga con meno zeri iniziali.`,
           r`Scambia $R_3\leftrightarrow R_4$ e continua.` ],
  sol: r`$$B\longrightarrow\begin{bmatrix}1&2&1&0&3\\0&2&-1&3&9\\0&-2&1&-3&-12\\0&4&0&3&-8\end{bmatrix}\xrightarrow{R_3+R_2}\begin{bmatrix}1&2&1&0&3\\0&2&-1&3&9\\0&0&0&0&-3\\0&4&0&3&-8\end{bmatrix}$$
La terza riga ha $\ell_3=4$, la quarta $\ell_4=1$: si scambiano e si annulla sotto il secondo pivot.
$$\xrightarrow{R_3\leftrightarrow R_4}\ \xrightarrow{R_3-2R_2}\begin{bmatrix}1&2&1&0&3\\0&2&-1&3&9\\0&0&2&-3&-26\\0&0&0&0&-3\end{bmatrix}$$
Pivot $a_{11}$, $a_{22}$, $a_{33}$, $a_{45}$:
$$\boxed{\rg B=4}$$
<strong>Controllo:</strong> $(0,4,0,3,-8)-2(0,2,-1,3,9)=(0,0,2,-3,-26)$ ✓. Rango massimo per una $4\times5$. $\blacksquare$` },

{ id: 'G1.7', sez: 1, tema: 'Riduzione a scala', d: 2,
  t: r`(Esercitazione del 23 settembre.) Ridurre a scala e calcolare il rango di $$C=\begin{bmatrix}1&-1&3&-2&0\\-2&2&-4&0&2\\3&-4&8&-3&1\\2&-1&8&-4&1\end{bmatrix}.$$`,
  hints: [ r`Dopo $R_2+2R_1$ la seconda riga comincia con <strong>due</strong> zeri: il secondo pivot va cercato in un'altra riga.`,
           r`Il tutor scambia $R_2\leftrightarrow R_4$ dopo aver annullato la prima colonna.` ],
  sol: r`Con $R_2+2R_1$, $R_3-3R_1$, $R_4-2R_1$:
$$\begin{bmatrix}1&-1&3&-2&0\\0&0&2&-4&2\\0&-1&-1&3&1\\0&1&2&0&1\end{bmatrix}\xrightarrow{R_2\leftrightarrow R_4}\begin{bmatrix}1&-1&3&-2&0\\0&1&2&0&1\\0&-1&-1&3&1\\0&0&2&-4&2\end{bmatrix}$$
$$\xrightarrow{R_3+R_2}\begin{bmatrix}1&-1&3&-2&0\\0&1&2&0&1\\0&0&1&3&2\\0&0&2&-4&2\end{bmatrix}\xrightarrow{R_4-2R_3}\begin{bmatrix}1&-1&3&-2&0\\0&1&2&0&1\\0&0&1&3&2\\0&0&0&-10&-2\end{bmatrix}$$
Quattro pivot:
$$\boxed{\rg C=4}$$
<strong>Controllo</strong> con un'altra strada (scambiando invece $R_2\leftrightarrow R_3$, come fa il laboratorio del MEG): si arriva a pivot $1,-1,2,5$ sulle stesse colonne $1,2,3,4$. Le forme a scala sono diverse, il numero di pivot no. $\blacksquare$` },

{ id: 'G1.8', sez: 1, tema: 'Rango con parametro', d: 2,
  t: r`(Esercitazione del 23 settembre.) Determinare al variare di $\alpha\in\R$ il rango di $$A=\begin{bmatrix}1&2&-1&-1&0\\2&5&2&-2&0\\-1&-1&5&3&1\\3&8&5&-1&1\\3&9&9&1&\alpha\end{bmatrix}.$$`,
  hints: [ r`Il parametro sta solo nell'ultima riga: riduci normalmente, e tienilo per ultimo.`,
           r`Dopo il secondo passo la terza e la quarta riga coincidono.`,
           r`Alla fine resta una riga $(0,0,0,0,\alpha-2)$: quando è un pivot?` ],
  sol: r`$$\xrightarrow[\substack{R_4-3R_1\\R_5-3R_1}]{\substack{R_2-2R_1\\R_3+R_1}}\begin{bmatrix}1&2&-1&-1&0\\0&1&4&0&0\\0&1&4&2&1\\0&2&8&2&1\\0&3&12&4&\alpha\end{bmatrix}\xrightarrow[\substack{R_4-2R_2\\R_5-3R_2}]{R_3-R_2}\begin{bmatrix}1&2&-1&-1&0\\0&1&4&0&0\\0&0&0&2&1\\0&0&0&2&1\\0&0&0&4&\alpha\end{bmatrix}$$
$$\xrightarrow[R_5-2R_3]{R_4-R_3}\begin{bmatrix}1&2&-1&-1&0\\0&1&4&0&0\\0&0&0&2&1\\0&0&0&0&0\\0&0&0&0&\alpha-2\end{bmatrix}\xrightarrow{R_4\leftrightarrow R_5}\begin{bmatrix}1&2&-1&-1&0\\0&1&4&0&0\\0&0&0&2&1\\0&0&0&0&\alpha-2\\0&0&0&0&0\end{bmatrix}$$
Pivot sicuri: $a_{11}=1$, $a_{22}=1$, $a_{34}=2$. Il quarto, $a_{45}=\alpha-2$, c'è solo se $\alpha\ne2$:
$$\boxed{\rg A=4\ \text{se}\ \alpha\ne2,\qquad \rg A=3\ \text{se}\ \alpha=2}$$
<strong>Controllo</strong> con $\alpha=2$ e $\alpha=0$ nel laboratorio: ranghi $3$ e $4$ ✓. Il rango non è mai $5$: la terza colonna, dopo la riduzione, non ha pivot. $\blacksquare$` },

{ id: 'G1.9', sez: 1, tema: 'Rango', d: 3,
  t: r`(Esercitazione del 23 settembre.) Dimostrare che se $A\in\M_{\K}(2,n)$ ha rango $\lt2$, allora o la prima riga è nulla, oppure la seconda è un multiplo scalare della prima.`,
  hints: [ r`Chiama $A_1$, $A_2$ le due righe. Se una delle due è nulla hai quasi finito: attenzione a quale.`,
           r`Se entrambe sono non nulle il rango è $1$. Siano $a_{1i}$ e $a_{2j}$ i primi elementi non nulli delle due righe: che cosa succederebbe se $i\lt j$?`,
           r`Con $i=j$, fai $R_2-\frac{a_{2i}}{a_{1i}}R_1$: se il risultato non fosse nullo, quanti pivot avresti?` ],
  sol: r`Siano $A_1$, $A_2$ le righe di $A$.<br><br>
<strong>Casi banali.</strong> Se $A_1=\vzero$ la tesi vale. Se $A_2=\vzero$, allora $A_2=0\cdot A_1$ è un multiplo della prima. Resta il caso $A_1\ne\vzero$, $A_2\ne\vzero$: allora $\rg A\ge1$, e per ipotesi $\rg A=1$.<br><br>
<strong>I primi elementi non nulli stanno nella stessa colonna.</strong> Siano $a_{1i}$ e $a_{2j}$ i primi elementi non nulli delle due righe. Se fosse $i\lt j$, la matrice sarebbe già a scala con <em>due</em> pivot, contro $\rg A=1$. Se fosse $i>j$, scambiando le righe si ricade nel caso precedente. Dunque $i=j$.<br><br>
<strong>Conclusione.</strong> Con $R_2\to R_2-\frac{a_{2i}}{a_{1i}}R_1$ la nuova seconda riga ha zeri fino alla colonna $i$ compresa. Se avesse un elemento non nullo in una colonna $k>i$, ci sarebbero due pivot. Quindi è nulla:
$$A_2-\frac{a_{2i}}{a_{1i}}A_1=\vzero\quad\Longrightarrow\quad A_2=\frac{a_{2i}}{a_{1i}}A_1.\qquad\blacksquare$$
<strong>Collegamento:</strong> nel linguaggio della Lezione 6 è il corollario «due vettori sono dipendenti se e solo se uno è multiplo dell'altro», applicato alle righe. <strong>Attenzione</strong> all'«o la prima riga è nulla»: se è nulla, la seconda può essere qualsiasi e non è un suo multiplo.` },

{ id: 'G1.10', sez: 1, tema: 'Risoluzione di sistemi', d: 2,
  t: r`(Esercitazione del 23 settembre.) Risolvere con il MEG:
$$\text{(a)}\ \begin{cases}x+2y=4\\2x+5y-3z=0\\x+4y-8z=-18\end{cases}\qquad\text{(b)}\ \begin{cases}x+2y-z=2\\3x+8y-2z=2\\2x-2z=8\\3x+4y-8z=18\end{cases}\qquad\text{(c)}\ \begin{cases}2x+y+3z=-1\\4x+4y+6z=1\\6x+5y+6z=-1\\6x+y+3z=-11\end{cases}$$`,
  hints: [ r`Riduci ogni matrice completa e confronta i pivot di $A$ e di $[A|\vb]$.`,
           r`(b) ha quattro equazioni e tre incognite: non per questo è impossibile.`,
           r`In (c) dopo tre passi compare una riga $(0\ 0\ 0\,|\,k)$ con $k\ne0$.` ],
  sol: r`<strong>(a)</strong>
$$\left[\begin{array}{ccc|c}1&2&0&4\\2&5&-3&0\\1&4&-8&-18\end{array}\right]\xrightarrow[R_3-R_1]{R_2-2R_1}\left[\begin{array}{ccc|c}1&2&0&4\\0&1&-3&-8\\0&2&-8&-22\end{array}\right]\xrightarrow{R_3-2R_2}\left[\begin{array}{ccc|c}1&2&0&4\\0&1&-3&-8\\0&0&-2&-6\end{array}\right]$$
$\rg A=\rg[A|\vb]=3=n$: soluzione unica. $z=3$, $y=-8+9=1$, $x=4-2=2$: $\ \boxed{(2,1,3)}$. Controllo nella terza: $2+4-24=-18$ ✓.<br><br>
<strong>(b)</strong> Con $R_2-3R_1$, $R_3-2R_1$, $R_4-3R_1$, poi $R_3+2R_2$, $R_4+R_2$ e infine $R_4+2R_3$:
$$\left[\begin{array}{ccc|c}1&2&-1&2\\0&2&1&-4\\0&0&2&-4\\0&0&0&0\end{array}\right]$$
$\rg A=\rg[A|\vb]=3$: soluzione unica (una equazione era superflua). $z=-2$, $y=\frac{-4-z}2=-1$, $x=2-2y+z=2$: $\ \boxed{(2,-1,-2)}$. Controllo nella quarta: $6-4+16=18$ ✓.<br><br>
<strong>(c)</strong> Con $R_2-2R_1$, $R_3-3R_1$, $R_4-3R_1$, poi $R_3-R_2$, $R_4+R_2$ e $R_4-2R_3$:
$$\left[\begin{array}{ccc|c}2&1&3&-1\\0&2&0&3\\0&0&-3&-1\\0&0&0&-3\end{array}\right]$$
L'ultima riga è $0=-3$: uno 0-pivot. $\rg A=3\lt4=\rg[A|\vb]$, il sistema è <strong>impossibile</strong>.<br><br>
<strong>Morale:</strong> il numero di equazioni non decide nulla; decidono i pivot. $\blacksquare$` },

{ id: 'G1.11', sez: 1, tema: 'Risoluzione di sistemi', d: 1,
  t: r`(Esercitazione del 23 settembre.) Fra le parabole $y=ax^{2}+bx+c$ determinare quelle che passano per $A(-1,2)$, $B(0,3)$, $C(1,6)$. È un problema di primo o di secondo grado?`,
  hints: [ r`Imponi il passaggio per ciascun punto: ottieni un'equazione nelle incognite $a,b,c$.`,
           r`Le incognite sono i coefficienti, e compaiono al primo grado.` ],
  sol: r`Il passaggio per i tre punti dà
$$\begin{cases}a-b+c=2\\c=3\\a+b+c=6\end{cases}\qquad\left[\begin{array}{ccc|c}1&-1&1&2\\0&0&1&3\\1&1&1&6\end{array}\right]\xrightarrow{R_3-R_1}\ \xrightarrow{R_2\leftrightarrow R_3}\left[\begin{array}{ccc|c}1&-1&1&2\\0&2&0&4\\0&0&1&3\end{array}\right]$$
Tre pivot in $A$ e in $[A|\vb]$: soluzione unica. $c=3$, $b=2$, $a=b-c+2=1$:
$$\boxed{y=x^{2}+2x+3}$$
<strong>Controllo:</strong> $A$: $1-2+3=2$ ✓; $B$: $3$ ✓; $C$: $1+2+3=6$ ✓.<br><br>
<strong>Risposta alla domanda:</strong> la curva è di secondo grado in $x$, ma il problema è <strong>lineare</strong> nelle incognite $a,b,c$: per questo si risolve con un sistema lineare. $\blacksquare$` },

/* ============= SEZIONE 2: matrici e teoremi ============= */
{ id: 'G2.1', sez: 2, tema: 'Prodotto di matrici', d: 1,
  t: r`Date $$A=\begin{bmatrix}1&2\\0&-1\\3&1\end{bmatrix},\qquad B=\begin{bmatrix}2&0&1\\1&3&-2\end{bmatrix}$$ calcolare, quando è possibile, $AB$ e $BA$.`,
  hints: [ r`Controlla i tipi <strong>prima</strong> di calcolare: il prodotto $XY$ esiste se le colonne di $X$ sono quante le righe di $Y$.`,
           r`$A$ è $3\times2$, $B$ è $2\times3$: entrambi i prodotti esistono, ma di tipo diverso.`,
           r`$[AB]_{ij}$ è il prodotto scalare della riga $i$ di $A$ per la colonna $j$ di $B$.` ],
  sol: r`<strong>Tipi.</strong> $A$ è $3\times2$ e $B$ è $2\times3$. Quindi $AB$ è $3\times3$ e $BA$ è $2\times2$: esistono entrambi ma <em>non sono confrontabili</em>.<br><br>
<strong>Calcolo di $AB$</strong> ($3\times3$):
$$AB=\begin{bmatrix}1\cdot2+2\cdot1 & 1\cdot0+2\cdot3 & 1\cdot1+2\cdot(-2)\\ 0\cdot2+(-1)\cdot1 & 0\cdot0+(-1)\cdot3 & 0\cdot1+(-1)(-2)\\ 3\cdot2+1\cdot1 & 3\cdot0+1\cdot3 & 3\cdot1+1\cdot(-2)\end{bmatrix}=\begin{bmatrix}4&6&-3\\-1&-3&2\\7&3&1\end{bmatrix}$$
<strong>Calcolo di $BA$</strong> ($2\times2$):
$$BA=\begin{bmatrix}2\cdot1+0\cdot0+1\cdot3 & 2\cdot2+0\cdot(-1)+1\cdot1\\ 1\cdot1+3\cdot0+(-2)\cdot3 & 1\cdot2+3\cdot(-1)+(-2)\cdot1\end{bmatrix}=\begin{bmatrix}5&5\\-5&-3\end{bmatrix}$$
$$\boxed{AB\ \text{è }3\times3,\quad BA\ \text{è }2\times2:\ \text{il prodotto non è commutativo}}$$
Qui la non commutatività è evidente già dai <em>tipi</em>, prima ancora che dai valori. $\blacksquare$` },

{ id: 'G2.2', sez: 2, tema: 'Rouché-Capelli', d: 2,
  t: r`Discutere, al variare di $k\in\R$, il sistema $$\begin{cases}x+y+z=1\\ x+ky+z=2\\ x+y+kz=3\end{cases}$$`,
  hints: [ r`Riduci a scala trattando $k$ come una costante, ma <strong>senza mai dividere per quantità che possono annullarsi</strong>.`,
           r`$R_2-R_1$ e $R_3-R_1$ danno righe con $(k-1)$ come coefficiente: è lì che si biforca la discussione.`,
           r`Separa i casi $k\ne1$ e $k=1$, e usa Rouché-Capelli in ciascuno.` ],
  sol: r`<strong>Riduzione</strong> (le operazioni sono lecite per ogni $k$, perché non dividiamo per nulla):
$$\left[\begin{array}{ccc|c}1&1&1&1\\1&k&1&2\\1&1&k&3\end{array}\right]
\xrightarrow[R_3-R_1]{R_2-R_1}
\left[\begin{array}{ccc|c}1&1&1&1\\0&k-1&0&1\\0&0&k-1&2\end{array}\right]$$
La matrice è già a scala quando $k\ne1$.<br><br>
<strong>Caso $k\ne1$.</strong> I pivot sono $1$, $k-1$, $k-1$: tre pivot, quindi $\rg A=\rg[A\,|\,\vb]=3=n$. Per Rouché-Capelli la soluzione è <strong>unica</strong>:
$$z=\frac{2}{k-1},\qquad y=\frac{1}{k-1},\qquad x=1-y-z=1-\frac{3}{k-1}=\frac{k-4}{k-1}$$
<strong>Caso $k=1$.</strong> La matrice ridotta diventa
$$\left[\begin{array}{ccc|c}1&1&1&1\\0&0&0&1\\0&0&0&2\end{array}\right]$$
La seconda riga è l'equazione $0=1$: c'è uno <strong>0-pivot</strong>. Quindi $\rg A=1$ ma $\rg[A\,|\,\vb]=2$, e il sistema è <strong>incompatibile</strong>.<br><br>
$$\boxed{\begin{aligned}k\ne1 &\ \Rightarrow\ \text{soluzione unica}\\ k=1 &\ \Rightarrow\ \text{nessuna soluzione}\end{aligned}}$$
<em>Nota metodologica:</em> l'errore classico è dividere subito per $k-1$ per «normalizzare» il pivot. Se lo fai, perdi proprio il caso $k=1$, che è quello interessante. In presenza di parametri, <strong>non dividere mai</strong> per un'espressione che può annullarsi senza discuterla. $\blacksquare$` },

{ id: 'G2.3', sez: 2, tema: 'Matrice inversa', d: 2,
  t: r`Calcolare, se esiste, l'inversa di $$A=\begin{bmatrix}1&2&0\\0&1&3\\1&1&-2\end{bmatrix}$$ usando il metodo $[A\,|\,I]\to[I\,|\,A^{-1}]$.`,
  hints: [ r`Affianca la matrice identità e applica il MEG fino a ottenere $I$ a sinistra.`,
           r`Dopo aver ottenuto la forma a scala, prosegui verso l'alto (Gauss-Jordan) per azzerare anche sopra i pivot.`,
           r`Se durante la riduzione ottieni una riga nulla a sinistra, $\rg A<3$ e l'inversa non esiste.` ],
  sol: r`<strong>Affiancamento e discesa.</strong>
$$\left[\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&3&0&1&0\\1&1&-2&0&0&1\end{array}\right]
\xrightarrow{R_3-R_1}
\left[\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&3&0&1&0\\0&-1&-2&-1&0&1\end{array}\right]$$
$$\xrightarrow{R_3+R_2}
\left[\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&3&0&1&0\\0&0&1&-1&1&1\end{array}\right]$$
Tre pivot $\Rightarrow\rg A=3\Rightarrow A$ è invertibile.<br><br>
<strong>Risalita (Gauss-Jordan).</strong>
$$\xrightarrow{R_2-3R_3}
\left[\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&0&3&-2&-3\\0&0&1&-1&1&1\end{array}\right]
\xrightarrow{R_1-2R_2}
\left[\begin{array}{ccc|ccc}1&0&0&-5&4&6\\0&1&0&3&-2&-3\\0&0&1&-1&1&1\end{array}\right]$$
$$\boxed{A^{-1}=\begin{bmatrix}-5&4&6\\3&-2&-3\\-1&1&1\end{bmatrix}}$$
<strong>Verifica</strong> (prima riga di $A$ per prima colonna di $A^{-1}$): $1(-5)+2\cdot3+0(-1)=-5+6=1$ ✓; prima riga per seconda colonna: $1\cdot4+2(-2)+0=0$ ✓. $\blacksquare$` },

{ id: 'G2.4', sez: 2, tema: 'Invertibilità', d: 2,
  t: r`Per quali $t\in\R$ la matrice $$A=\begin{bmatrix}1&t\\t&4\end{bmatrix}$$ è invertibile? Per tali $t$, scrivere $A^{-1}$.`,
  hints: [ r`Per una matrice $2\times2$ l'invertibilità equivale a $\det A\ne0$.`,
           r`$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$.`,
           r`Formula: $A^{-1}=\dfrac{1}{\det A}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$ — si scambiano gli elementi diagonali e si cambia segno agli altri.` ],
  sol: r`<strong>Determinante.</strong>
$$\det A=1\cdot4-t\cdot t=4-t^{2}=(2-t)(2+t)$$
<strong>Condizione di invertibilità.</strong>
$$\det A\ne0\iff t\ne2\ \text{ e }\ t\ne-2$$
$$\boxed{A\ \text{è invertibile}\iff t\in\R\setminus\{-2,\,2\}}$$
<strong>Inversa.</strong> Per tali $t$:
$$A^{-1}=\frac{1}{4-t^{2}}\begin{bmatrix}4&-t\\-t&1\end{bmatrix}$$
<strong>Che cosa succede nei casi esclusi.</strong> Per $t=2$: $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$, la seconda riga è il doppio della prima, quindi $\rg A=1<2$. Il sistema omogeneo $A\vx=\vzero$ ha soluzioni non banali (per esempio $(2,-1)$), coerentemente con le condizioni di invertibilità. Analogamente per $t=-2$. $\blacksquare$` },

{ id: 'G2.5', sez: 2, tema: 'Cramer', d: 2,
  t: r`Risolvere con la regola di Cramer (Sezione 8) $$\begin{cases}2x+y-z=3\\ x-y+2z=0\\ 3x+2y+z=7\end{cases}$$ calcolando la sola incognita $y$.`,
  hints: [ r`Cramer dà $x_j=\dfrac{\det A_j}{\det A}$, dove $A_j$ ha la colonna $j$ sostituita da $\vb$.`,
           r`Per $y$ serve $j=2$: sostituisci la <strong>seconda</strong> colonna.`,
           r`Calcola prima $\det A$: se fosse $0$, Cramer non sarebbe applicabile.` ],
  sol: r`<strong>Matrice dei coefficienti e determinante.</strong>
$$A=\begin{bmatrix}2&1&-1\\1&-1&2\\3&2&1\end{bmatrix}$$
Sviluppo lungo la prima riga:
$$\det A=2\begin{vmatrix}-1&2\\2&1\end{vmatrix}-1\begin{vmatrix}1&2\\3&1\end{vmatrix}+(-1)\begin{vmatrix}1&-1\\3&2\end{vmatrix}$$
$$=2(-1-4)-1(1-6)-1(2+3)=-10+5-5=-10$$
Poiché $\det A=-10\ne0$, Cramer è applicabile e la soluzione è unica.<br><br>
<strong>Matrice $A_2$</strong> — si sostituisce la <em>seconda</em> colonna con $\vb=(3,0,7)^{T}$:
$$A_2=\begin{bmatrix}2&3&-1\\1&0&2\\3&7&1\end{bmatrix}$$
Sviluppo lungo la seconda riga (contiene uno zero, conviene):
$$\det A_2=-1\begin{vmatrix}3&-1\\7&1\end{vmatrix}+0-2\begin{vmatrix}2&3\\3&7\end{vmatrix}=-1(3+7)-2(14-9)=-10-10=-20$$
<strong>Conclusione.</strong>
$$y=\frac{\det A_2}{\det A}=\frac{-20}{-10}=2$$
$$\boxed{y=2}$$
<em>Perché Cramer qui è sensato:</em> serviva una sola incognita. Per averle tutte e tre, il MEG sarebbe stato più rapido di quattro determinanti $3\times3$. $\blacksquare$` },

{ id: 'G2.6', sez: 2, tema: 'Struttura delle soluzioni', d: 3,
  t: r`Sia $A$ di tipo $3\times5$ con $\rg A=2$. Sapendo che $\vx_0=(1,0,1,0,2)^{T}$ è soluzione di $A\vx=\vb$, rispondere motivando:
<ol><li>quante soluzioni ha il sistema?</li>
<li>da quanti parametri dipendono?</li>
<li>il sistema $A\vx=\vzero$ ha soluzioni non banali?</li>
<li>se $\vx_1=(0,1,1,1,0)^{T}$ è un'altra soluzione di $A\vx=\vb$, che cosa si può dire di $\vx_1-\vx_0$?</li></ol>`,
  hints: [ r`Non serve conoscere $A$: bastano $m$, $n$, $r$ e i teoremi.`,
           r`Il numero di parametri liberi è $n-r$, dove $n$ è il numero di <em>incognite</em>.`,
           r`Per l'ultimo punto usa il teorema sulla struttura delle soluzioni.` ],
  sol: r`Qui $m=3$ (equazioni), $n=5$ (incognite), $r=2$.<br><br>
<strong>1. Quante soluzioni.</strong> Il sistema è compatibile per ipotesi (ci è data una soluzione $\vx_0$). Poiché $r=2<5=n$, per Rouché-Capelli le soluzioni sono <strong>infinite</strong>.<br><br>
<strong>2. Quanti parametri.</strong>
$$n-r=5-2=3$$
Le soluzioni dipendono da <strong>3 parametri liberi</strong>: ci sono $2$ incognite di base e $3$ libere.<br><br>
<strong>3. L'omogeneo.</strong> Sì. $A\vx=\vzero$ è sempre compatibile, e ha soluzioni non banali $\iff r\lt n$; qui $2<5$. Anzi, le sue soluzioni sono $$S_0=\{t_1\vv_1+t_2\vv_2+t_3\vv_3\ :\ t_i\in\K\}$$ con $\vv_1,\vv_2,\vv_3$ dipendenti solo da $A$.<br><br>
<strong>4. La differenza.</strong> Per il teorema sulla struttura,
$$A(\vx_1-\vx_0)=A\vx_1-A\vx_0=\vb-\vb=\vzero,$$
quindi $\vx_1-\vx_0=(-1,1,0,1,-2)^{T}$ è una <strong>soluzione del sistema omogeneo</strong> associato — ed è non banale, coerentemente con il punto 3.<br><br>
<em>Morale:</em> con $m$, $n$, $r$ e i teoremi si risponde a tutto senza fare un solo conto su $A$. È il tipo di domanda che distingue chi ha capito la teoria da chi sa solo eseguire il MEG. $\blacksquare$` },

{ id: 'G2.7', sez: 2, tema: 'Prodotto di matrici', d: 3,
  t: r`Siano $A,B$ quadrate di ordine $n$. Dire se le seguenti affermazioni sono vere o false, con dimostrazione o controesempio.
<ol><li>Se $AB=O$ allora $A=O$ oppure $B=O$.</li>
<li>Se $A$ e $B$ sono invertibili, anche $A+B$ lo è.</li>
<li>$(A+B)^{2}=A^{2}+2AB+B^{2}$.</li>
<li>Se $A$ è invertibile e $AB=AC$, allora $B=C$.</li></ol>`,
  hints: [ r`Tre sono false: cerca controesempi $2\times2$ piccoli, con $0$ e $1$.`,
           r`Per la (3), sviluppa $(A+B)(A+B)$ senza dare per scontata la commutatività.`,
           r`Per la (4), che cosa puoi moltiplicare a sinistra?` ],
  sol: r`<strong>1. FALSA.</strong> Controesempio:
$$A=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix}\ \Longrightarrow\ AB=\begin{bmatrix}0&0\\0&0\end{bmatrix}=O$$
con $A\ne O$ e $B\ne O$. Le matrici hanno <em>divisori dello zero</em>.<br><br>
<strong>2. FALSA.</strong> Prendi $B=-A$ con $A$ invertibile: entrambe sono invertibili ma $A+B=O$, che non lo è. Più semplice ancora: $A=I_2$, $B=-I_2$.<br><br>
<strong>3. FALSA in generale.</strong> Sviluppando con cura:
$$(A+B)^{2}=(A+B)(A+B)=A^{2}+AB+BA+B^{2}$$
che vale $A^{2}+2AB+B^{2}$ <strong>se e solo se</strong> $AB=BA$. Controesempio con le matrici dell'esercizio G2.7.1 modificate: $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$ danno $AB=\begin{bmatrix}1&0\\0&0\end{bmatrix}\ne\begin{bmatrix}0&0\\0&1\end{bmatrix}=BA$.<br><br>
<strong>4. VERA.</strong> Moltiplicando a sinistra per $A^{-1}$:
$$AB=AC\ \Longrightarrow\ A^{-1}(AB)=A^{-1}(AC)\ \Longrightarrow\ (A^{-1}A)B=(A^{-1}A)C\ \Longrightarrow\ I_nB=I_nC\ \Longrightarrow\ B=C$$
<em>Attenzione all'ordine:</em> si moltiplica <strong>a sinistra</strong>, perché $A$ sta a sinistra in entrambi i membri. Da $BA=CA$ si concluderebbe moltiplicando a destra. $\blacksquare$` },

/* ====== SEZIONE 2: aggiunte (MEG-J e equazioni di matrici) ====== */
{ id: 'G2.8', sez: 2, tema: 'Gauss-Jordan', d: 2,
  t: r`Trovare con il MEG-J la <strong>totalmente ridotta</strong> della matrice $$A=\begin{bmatrix}1&2&-1&3\\2&4&1&9\\1&2&3&7\end{bmatrix}$$ e indicare rango, incognite dipendenti e libere del sistema omogeneo associato.`,
  hints: [ r`Parte 1 (MEG): annulla sotto i pivot.`,
           r`Parte 2: normalizza ogni pivot a $1$. Parte 3: annulla anche <em>sopra</em> i pivot, dall'ultimo al primo.`,
           r`Le colonne <em>senza</em> pivot corrispondono alle incognite libere.` ],
  sol: r`<strong>Parte 1 · MEG.</strong>
$$\begin{bmatrix}1&2&-1&3\\2&4&1&9\\1&2&3&7\end{bmatrix}
\xrightarrow[R_3-R_1]{R_2-2R_1}
\begin{bmatrix}1&2&-1&3\\0&0&3&3\\0&0&4&4\end{bmatrix}
\xrightarrow{R_3-\frac43R_2}
\begin{bmatrix}1&2&-1&3\\0&0&3&3\\0&0&0&0\end{bmatrix}$$
<strong>Parte 2 · normalizzazione e Parte 3 · seconda eliminazione</strong> (è ciò che distingue il MEG-J dal MEG). Normalizzo il pivot della riga 2 e annullo sopra:
$$\xrightarrow{\frac13R_2}\begin{bmatrix}1&2&-1&3\\0&0&1&1\\0&0&0&0\end{bmatrix}
\xrightarrow{R_1+R_2}\begin{bmatrix}1&2&0&4\\0&0&1&1\\0&0&0&0\end{bmatrix}$$
Questa è la <strong>totalmente ridotta</strong> di $A$: ogni pivot vale $1$ ed è l'unico elemento non nullo della sua colonna. È unica: qualunque sequenza di operazioni si usi, si arriva qui.<br><br>
<strong>Lettura.</strong> Pivot nelle colonne 1 e 3 ⟹ $\rg A=2$.
<ul><li>incognite dipendenti: $x_1,x_3$;</li>
<li>incognite libere: $x_2,x_4$, cioè $n-r=4-2=2$.</li></ul>
Dal sistema omogeneo: $x_3=-x_4$ e $x_1=-2x_2-4x_4$, da cui
$$\vx=t\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+s\begin{bmatrix}-4\\0\\-1\\1\end{bmatrix}$$
<em>Perché conviene la totalmente ridotta:</em> le soluzioni si leggono <strong>senza</strong> sostituzione all'indietro. È lo stesso motivo per cui il MEG-J è il metodo per calcolare l'inversa. $\blacksquare$` },

{ id: 'G2.9', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`Risolvere l'equazione matriciale $AX=B$, dove $$A=\begin{bmatrix}1&2\\1&3\end{bmatrix},\qquad B=\begin{bmatrix}3&1\\5&0\end{bmatrix}.$$`,
  hints: [ r`Se $A$ è invertibile puoi moltiplicare <strong>a sinistra</strong> per $A^{-1}$: da che lato sta $A$?`,
           r`Controlla $\det A$ prima di tutto.`,
           r`In alternativa, e spesso più rapido: riduci $[A\,|\,B]$ con il MEG-J fino a $[I\,|\,X]$.` ],
  sol: r`<strong>Esiste ed è unica?</strong> $\det A=1\cdot3-2\cdot1=1\ne0$, quindi $A$ è invertibile e la soluzione esiste ed è unica.<br><br>
<strong>Attenzione al lato.</strong> $A$ moltiplica $X$ <em>da sinistra</em>, quindi si moltiplica a sinistra per $A^{-1}$:
$$AX=B\ \Longrightarrow\ A^{-1}(AX)=A^{-1}B\ \Longrightarrow\ (A^{-1}A)X=A^{-1}B\ \Longrightarrow\ X=A^{-1}B.$$
<em>Non</em> $X=BA^{-1}$: il prodotto non è commutativo.<br><br>
<strong>Metodo 1 — calcolo l'inversa.</strong>
$$A^{-1}=\frac{1}{\det A}\begin{bmatrix}3&-2\\-1&1\end{bmatrix}=\begin{bmatrix}3&-2\\-1&1\end{bmatrix}$$
$$X=A^{-1}B=\begin{bmatrix}3&-2\\-1&1\end{bmatrix}\begin{bmatrix}3&1\\5&0\end{bmatrix}=\begin{bmatrix}9-10&3-0\\-3+5&-1+0\end{bmatrix}=\begin{bmatrix}-1&3\\2&-1\end{bmatrix}$$
<strong>Metodo 2 — MEG-J sulla matrice affiancata</strong> (più rapido, e diagnostica insieme):
$$[A\,|\,B]=\left[\begin{array}{cc|cc}1&2&3&1\\1&3&5&0\end{array}\right]
\xrightarrow{R_2-R_1}\left[\begin{array}{cc|cc}1&2&3&1\\0&1&2&-1\end{array}\right]
\xrightarrow{R_1-2R_2}\left[\begin{array}{cc|cc}1&0&-1&3\\0&1&2&-1\end{array}\right]$$
$$\boxed{X=\begin{bmatrix}-1&3\\2&-1\end{bmatrix}}$$
<strong>Verifica:</strong> $AX=\begin{bmatrix}1&2\\1&3\end{bmatrix}\begin{bmatrix}-1&3\\2&-1\end{bmatrix}=\begin{bmatrix}-1+4&3-2\\-1+6&3-3\end{bmatrix}=\begin{bmatrix}3&1\\5&0\end{bmatrix}=B$ ✓<br><br>
<em>Nota:</em> per $XA=B$ si moltiplica <strong>a destra</strong>: $X=BA^{-1}$. Sbagliare il lato è l'errore più frequente in questi esercizi. $\blacksquare$` },

{ id: 'G2.10', sez: 2, tema: 'Gauss-Jordan', d: 2,
  t: r`Stabilire se $A=\begin{bmatrix}1&1&0\\0&1&1\\1&0&2\end{bmatrix}$ è invertibile e, in caso affermativo, calcolare $A^{-1}$ con il MEG-J.`,
  hints: [ r`Riduci $[A\,|\,I_3]$. Dopo la Parte 1 sai già se $A$ è invertibile: conta i pivot nella parte sinistra.`,
           r`Parte 2: l'unico pivot da normalizzare è quello della terza riga.`,
           r`Parte 3: parti dal pivot della riga 3 e risali.` ],
  sol: r`<strong>Parte 1 · MEG.</strong>
$$\left[\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&0&1&0\\1&0&2&0&0&1\end{array}\right]
\xrightarrow{R_3\to R_3-R_1}
\left[\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&0&1&0\\0&-1&2&-1&0&1\end{array}\right]
\xrightarrow{R_3\to R_3+R_2}
\left[\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&0&1&0\\0&0&3&-1&1&1\end{array}\right]$$
Tre pivot a sinistra: $\rg A=3$, quindi <strong>$A$ è invertibile</strong>.<br><br>
<strong>Parte 2 · normalizzazione.</strong>
$$\xrightarrow{R_3\to\frac13R_3}\left[\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&1&0&1&0\\0&0&1&-\frac13&\frac13&\frac13\end{array}\right]$$
<strong>Parte 3 · seconda eliminazione.</strong>
$$\xrightarrow{R_2\to R_2-R_3}\left[\begin{array}{ccc|ccc}1&1&0&1&0&0\\0&1&0&\frac13&\frac23&-\frac13\\0&0&1&-\frac13&\frac13&\frac13\end{array}\right]
\xrightarrow{R_1\to R_1-R_2}\left[\begin{array}{ccc|ccc}1&0&0&\frac23&-\frac23&\frac13\\0&1&0&\frac13&\frac23&-\frac13\\0&0&1&-\frac13&\frac13&\frac13\end{array}\right]$$
$$\boxed{A^{-1}=\frac13\begin{bmatrix}2&-2&1\\1&2&-1\\-1&1&1\end{bmatrix}}$$
<strong>Controllo:</strong> $A\cdot\begin{bmatrix}2&-2&1\\1&2&-1\\-1&1&1\end{bmatrix}=\begin{bmatrix}3&0&0\\0&3&0\\0&0&3\end{bmatrix}$, e diviso per $3$ dà $I_3$ ✓ $\blacksquare$` },

{ id: 'G2.11', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`Sia $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Risolvere $AX=B$ nei due casi
<ol><li>$B=\begin{bmatrix}3&1\\6&3\end{bmatrix}$</li><li>$B=\begin{bmatrix}3&1\\6&2\end{bmatrix}$</li></ol>`,
  hints: [ r`$\det A=4-4=0$: $A$ è singolare, quindi $X=A^{-1}B$ non si può usare.`,
           r`Riduci $[A\,|\,B]$: ogni colonna di $B$ è un sistema con la stessa $A$.`,
           r`Se anche una sola colonna è incompatibile, l'equazione di matrici non ha soluzioni.` ],
  sol: r`$A$ è $2\times2$ e $B$ è $2\times2$, quindi $X\in\M_{\K}(2,2)$. $\det A=0$: $A$ è <strong>singolare</strong>, si usa il MEG su $[A\,|\,B]$.<br><br>
<strong>1.</strong> $$\left[\begin{array}{cc|cc}1&2&3&1\\2&4&6&3\end{array}\right]\xrightarrow{R_2\to R_2-2R_1}\left[\begin{array}{cc|cc}1&2&3&1\\0&0&0&1\end{array}\right]$$
La seconda colonna di $B$ dà uno <strong>0-pivot</strong>: la seconda riga dice $0=1$ per il sistema $A\vx'=\begin{bmatrix}1\\3\end{bmatrix}$. La prima colonna sarebbe risolubile, ma non basta: <strong>l'equazione non ha soluzioni</strong>.<br><br>
<strong>2.</strong> $$\left[\begin{array}{cc|cc}1&2&3&1\\2&4&6&2\end{array}\right]\xrightarrow{R_2\to R_2-2R_1}\left[\begin{array}{cc|cc}1&2&3&1\\0&0&0&0\end{array}\right]$$
È già totalmente ridotta. Per ogni colonna $x_2$ è libera: $x_1=3-2t$, $x_2=t$ e $x_1'=1-2t'$, $x_2'=t'$.
$$X=\begin{bmatrix}3-2t&1-2t'\\t&t'\end{bmatrix},\qquad t,t'\in\K .$$
<em>Morale:</em> con $A$ singolare la soluzione non è mai unica. O non c'è, o ce ne sono infinite. $\blacksquare$` },

{ id: 'G2.12', sez: 2, tema: 'Equazioni di matrici', d: 3,
  t: r`Sia $A=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}$. Trovare tutte le matrici $C$ tali che $CA=I$, e stabilire se esiste $B$ tale che $AB=I$.`,
  hints: [ r`Tipi: perché $CA$ sia definita e quadrata, $C$ deve essere $2\times3$ e $CA=I_2$.`,
           r`L'incognita sta a sinistra: trasponi. $(CA)^T=A^TC^T$, quindi $A^TX=I_2$ con $X=C^T$.`,
           r`Per $AB=I_3$: il sistema omogeneo $B\vx=\vzero$ ha $2$ equazioni e $3$ incognite.` ],
  sol: r`<strong>$CA=I_2$.</strong> $C\in\M_{\K}(2,3)$. Trasponendo: $A^TX=I_2$ con $X=C^T\in\M_{\K}(3,2)$, e
$$[A^T\,|\,I_2]=\left[\begin{array}{ccc|cc}1&0&1&1&0\\0&1&1&0&1\end{array}\right]$$
è <strong>già totalmente ridotta</strong>. $x_3$ è libera in entrambe le colonne:
$$x_1=1-t,\ x_2=-t,\ x_3=t;\qquad x_1'=-t',\ x_2'=1-t',\ x_3'=t'.$$
$$X=\begin{bmatrix}1-t&-t'\\-t&1-t'\\t&t'\end{bmatrix}\quad\Longrightarrow\quad C=X^T=\begin{bmatrix}1-t&-t&t\\-t'&1-t'&t'\end{bmatrix},\qquad t,t'\in\K .$$
<strong>Controllo:</strong> prima riga di $C$ per le colonne di $A$: $(1-t)+t=1$ e $-t+t=0$; seconda riga: $-t'+t'=0$ e $(1-t')+t'=1$ ✓<br><br>
<strong>$AB=I_3$: impossibile.</strong> $B$ sarebbe $2\times3$. Il sistema $B\vx=\vzero$ ha $2$ equazioni in $3$ incognite, quindi ha una soluzione $\vx\ne\vzero$. Allora
$$\vx=I_3\vx=(AB)\vx=A(B\vx)=A\vzero=\vzero,$$
assurdo.<br><br>
<em>Morale:</em> per una matrice non quadrata possono esserci infinite «inverse da un lato» e nessuna dall'altro. È il motivo per cui l'inversa si definisce solo per le quadrate (Esempio 3 degli appunti). $\blacksquare$` },

{ id: 'G2.13', sez: 2, tema: 'Rouché-Capelli', d: 2,
  t: r`(Esercitazione del 23 settembre.) Risolvere con il MEG, commentando secondo Rouché-Capelli:
$$\text{(a)}\ \begin{cases}x_1+3x_2+2x_3=5\\2x_1+5x_2+4x_3+x_4=5\\x_1+5x_2+4x_3-x_4=10\\3x_1+10x_2+8x_3+x_4=12\end{cases}\qquad\text{(b)}\ \begin{cases}x_1+2x_3+x_4=3\\2x_1+2x_2+5x_3+x_4=7\\3x_1-2x_2+5x_3+6x_4=10\\-x_1+6x_2+x_3=3\end{cases}$$`,
  hints: [ r`Prima di risolvere, chiediti che cosa dice Rouché-Capelli su esistenza e numero di soluzioni: servono $\rg A$ e $\rg[A|\vb]$.`,
           r`(a) Primo passo: $R_2-2R_1$, $R_3-R_1$, $R_4-3R_1$.`,
           r`(b) Dopo due passi le ultime due righe hanno solo l'ultima incognita: confrontale.` ],
  sol: r`<strong>(a)</strong>
$$\left[\begin{array}{cccc|c}1&3&2&0&5\\2&5&4&1&5\\1&5&4&-1&10\\3&10&8&1&12\end{array}\right]\longrightarrow\left[\begin{array}{cccc|c}1&3&2&0&5\\0&-1&0&1&-5\\0&2&2&-1&5\\0&1&2&1&-3\end{array}\right]\xrightarrow[R_4+R_2]{R_3+2R_2}\ \xrightarrow{R_4-R_3}\left[\begin{array}{cccc|c}1&3&2&0&5\\0&-1&0&1&-5\\0&0&2&1&-5\\0&0&0&1&-3\end{array}\right]$$
Niente 0-pivot e quattro pivot: $\rg A=\rg[A|\vb]=4=n$, quindi per Rouché-Capelli una <strong>sola</strong> soluzione ($\infty^{n-r}=\infty^{0}$). All'indietro: $x_4=-3$, $x_3=\frac{-5-x_4}2=-1$, $x_2=x_4+5=2$, $x_1=5-3x_2-2x_3=1$:
$$\boxed{(x_1,x_2,x_3,x_4)=(1,2,-1,-3)}$$
Controllo: seconda equazione $2+10-4-3=5$ ✓, terza $1+10-4+3=10$ ✓, quarta $3+20-8-3=12$ ✓.<br><br>
<strong>(b)</strong> Con $R_2-2R_1$, $R_3-3R_1$, $R_4+R_1$, poi $R_3+R_2$, $R_4-3R_2$ e infine $R_4-2R_3$:
$$\left[\begin{array}{cccc|c}1&0&2&1&3\\0&2&1&-1&1\\0&0&0&2&2\\0&0&0&0&-1\end{array}\right]$$
L'ultima riga è $0=-1$. $\rg A=3$ (pivot $a_{11},a_{22},a_{34}$) mentre $\rg[A|\vb]=4$: per Rouché-Capelli il sistema è <strong>impossibile</strong>. $\blacksquare$` },

{ id: 'G2.14', sez: 2, tema: 'Discussione con parametro', d: 3,
  t: r`(Esercitazione del 23 settembre.) Determinare al variare di $\alpha\in\R$ le soluzioni del sistema
$$\begin{cases}x-y+\alpha z=-1\\\alpha x+2z=-2\\y+z=-1\end{cases}$$
e darne un'interpretazione geometrica.`,
  hints: [ r`Per non dividere per espressioni con il parametro, dopo $R_2-\alpha R_1$ conviene scambiare la seconda e la terza riga.`,
           r`Si arriva al pivot $-\alpha^{2}-\alpha+2=-(\alpha+2)(\alpha-1)$: i casi speciali sono $\alpha=1$ e $\alpha=-2$.`,
           r`Ogni equazione è un piano di $\R^{3}$: quando non hanno punti comuni, controlla se due di essi sono paralleli guardando i vettori dei coefficienti.` ],
  sol: r`<strong>Riduzione.</strong>
$$\left[\begin{array}{ccc|c}1&-1&\alpha&-1\\\alpha&0&2&-2\\0&1&1&-1\end{array}\right]\xrightarrow{R_2-\alpha R_1}\left[\begin{array}{ccc|c}1&-1&\alpha&-1\\0&\alpha&2-\alpha^{2}&\alpha-2\\0&1&1&-1\end{array}\right]\xrightarrow{R_2\leftrightarrow R_3}\ \xrightarrow{R_3-\alpha R_2}\left[\begin{array}{ccc|c}1&-1&\alpha&-1\\0&1&1&-1\\0&0&-\alpha^{2}-\alpha+2&2\alpha-2\end{array}\right]$$
Il terzo pivot è $-\alpha^{2}-\alpha+2=-(\alpha+2)(\alpha-1)$, nullo per $\alpha=-2$ e $\alpha=1$.<br><br>
<strong>Caso $\alpha\ne1,-2$.</strong> $\rg A=\rg[A|\vb]=3$: soluzione unica. Dall'ultima riga $-(\alpha+2)(\alpha-1)z=2(\alpha-1)$, quindi $z=-\frac2{\alpha+2}$; poi $y=-1-z=-\frac{\alpha}{\alpha+2}$ e $x=-1+y-\alpha z=-\frac2{\alpha+2}$:
$$\boxed{(x,y,z)=\left(-\tfrac{2}{\alpha+2},\ -\tfrac{\alpha}{\alpha+2},\ -\tfrac{2}{\alpha+2}\right)}$$
Controllo nella seconda equazione: $\alpha x+2z=\frac{-2\alpha-4}{\alpha+2}=-2$ ✓. Tre piani che si incontrano in un punto.<br><br>
<strong>Caso $\alpha=1$.</strong> L'ultima riga diventa $(0\ 0\ 0\,|\,0)$: $\rg A=\rg[A|\vb]=2$, $\infty^{1}$ soluzioni. Con $z=t$: $y=-1-t$, $x=-2-2t$,
$$\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}-2\\-1\\0\end{bmatrix}+t\begin{bmatrix}-2\\-1\\1\end{bmatrix},$$
una retta: i tre piani appartengono a un fascio e hanno una retta in comune.<br><br>
<strong>Caso $\alpha=-2$.</strong> L'ultima riga è $(0\ 0\ 0\,|\,-6)$: $\rg A=2\ne3=\rg[A|\vb]$, nessuna soluzione. I vettori dei coefficienti $(1,-1,-2)$, $(-2,0,2)$, $(0,1,1)$ sono a due a due non proporzionali, quindi nessuna coppia di piani è parallela: i piani si tagliano a due a due in tre rette parallele (tutte di direzione $(1,-1,1)$), senza un punto comune, come le facce laterali di un prisma.<br>
<span class="small muted">Negli appunti del tutor, per $\alpha=-2$, c'è scritto «2 piani sono paralleli»: con questi coefficienti non succede, perché nessuna coppia di vettori $(a,b,c)$ è proporzionale.</span> $\blacksquare$` },

{ id: 'G2.15', sez: 2, tema: 'Struttura delle soluzioni', d: 1,
  t: r`(Esercitazione del 23 settembre.) Siano $S_1:\ A\vx=\vb_1$, $S_2:\ A\vx=\vb_2$ e $S_3:\ A\vx=\vb_1+\vb_2$. Dimostrare che se $\vv_1$ risolve $S_1$ e $\vv_2$ risolve $S_2$, allora $\vv_1+\vv_2$ risolve $S_3$.`,
  hints: [ r`Traduci le ipotesi in formule: che cosa vuol dire che $\vv_1$ risolve $S_1$?`,
           r`Quale proprietà del prodotto di matrici lega $A(\vv_1+\vv_2)$ ad $A\vv_1$ e $A\vv_2$?`,
           r`Con $A\vv_1=\vb_1$ e $A\vv_2=\vb_2$, la distributività dà $A(\vv_1+\vv_2)=A\vv_1+A\vv_2$: resta da sostituire.` ],
  sol: r`Per ipotesi $A\vv_1=\vb_1$ e $A\vv_2=\vb_2$. Per la <strong>distributività</strong> del prodotto rispetto alla somma:
$$A(\vv_1+\vv_2)=A\vv_1+A\vv_2=\vb_1+\vb_2,$$
quindi $\vv_1+\vv_2$ è soluzione di $S_3$. $\blacksquare$<br><br>
<strong>Collegamento:</strong> è la linearità di $L_A(\vx)=A\vx$ (Sezione 5). Con $\vb_2=\vzero$ dice che sommando a una soluzione di $A\vx=\vb_1$ una soluzione dell'omogeneo si ottiene ancora una soluzione: metà della <a href="sezioni/2-matrici.html#struttura">struttura delle soluzioni</a>.` },

{ id: 'G2.16', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ1.) Sia $A=\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}3&1&2\\6&2&4\\2&1&1\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}2&3&4\\1&2&3\\1&1&1\end{bmatrix}$.`,
  hints: [ r`Prima di tutto: $A$ è invertibile? Le prime due righe sono proporzionali.`,
           r`Per (a) riduci $[A\,|\,B]$: ogni colonna di $B$ è un sistema, con le sue incognite.`,
           r`Per (b) trasponi: $YA=C$ diventa $A^{T}Y^{T}=C^{T}$, e alla fine ritrasponi.` ],
  sol: r`$\det A=0$ perché le prime due righe sono proporzionali, e il MEG dà $r(A)=2$: $A^{-1}$ non esiste.<br><br>
<strong>(a)</strong>
$$\left[\begin{array}{ccc|ccc}1&2&3&3&1&2\\2&4&6&6&2&4\\1&1&1&2&1&1\end{array}\right]\to\left[\begin{array}{ccc|ccc}1&2&3&3&1&2\\0&-1&-2&-1&0&-1\\0&0&0&0&0&0\end{array}\right].$$
Tre sistemi, uno per colonna di $B$, ciascuno con un parametro:
$$X=\begin{bmatrix}r+1&s+1&t\\1-2r&-2s&1-2t\\r&s&t\end{bmatrix},\qquad r,s,t\in\R.$$
<strong>(b)</strong> Da $A^{T}Y^{T}=C^{T}$:
$$\left[\begin{array}{ccc|ccc}1&2&1&2&1&1\\2&4&1&3&2&1\\3&6&1&4&3&1\end{array}\right]\to\left[\begin{array}{ccc|ccc}1&2&1&2&1&1\\0&0&-1&-1&0&-1\\0&0&0&0&0&0\end{array}\right].$$
Con $x_2$ libera nei tre sistemi:
$$Y^{T}=\begin{bmatrix}1-2r&1-2s&-2t\\r&s&t\\1&0&1\end{bmatrix}\ \Rightarrow\ Y=\begin{bmatrix}1-2r&r&1\\1-2s&s&0\\-2t&t&1\end{bmatrix}.$$
<strong>Controllo:</strong> la prima riga di $AX$ è $(r+1)+2(1-2r)+3r=3$, $(s+1)-4s+3s=1$, $t+2-4t+3t=2$ ✓; la prima riga di $YA$ è $(1-2r)+2r+1=2$, $2(1-2r)+4r+1=3$, $3(1-2r)+6r+1=4$ ✓. $\blacksquare$` },

{ id: 'G2.17', sez: 2, tema: 'Equazioni di matrici', d: 1,
  t: r`(Esercitazione sulle equazioni matriciali, EQ2.) Sia $A=\begin{bmatrix}2&1\\1&1\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}3&5\\4&6\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}1&2\\3&4\end{bmatrix}$.`,
  hints: [ r`Qui $\det A=1\ne0$: $A$ è invertibile e c'è una sola soluzione.`,
           r`$X=A^{-1}B$, ma $Y=CA^{-1}$: il lato in cui si moltiplica conta.` ],
  sol: r`$\det A=2-1=1$, e $A^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}$, con il <a href="sezioni/2-matrici.html#inversa-megj">MEG-J</a> o con la <a href="sezioni/8-determinanti.html#inversa">formula di Laplace</a>.
$$X=A^{-1}B=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}\begin{bmatrix}3&5\\4&6\end{bmatrix}=\begin{bmatrix}-1&-1\\5&7\end{bmatrix},$$
$$Y=CA^{-1}=\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}1&-1\\-1&2\end{bmatrix}=\begin{bmatrix}-1&3\\-1&5\end{bmatrix}.$$
<strong>Controllo:</strong> $AX$ ha prima riga $(-2+5,\,-2+7)=(3,5)$ ✓; $YA$ ha prima riga $(-2+3,\,-1+3)=(1,2)$ ✓. $\blacksquare$` },

{ id: 'G2.18', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ3.) Sia $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}1&3\\2&6\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}1&2\\3&6\end{bmatrix}$.`,
  hints: [ r`$\det A=0$: niente inversa.`,
           r`In (a) resta una sola equazione per ciascuna colonna di $B$.`,
           r`In (b) nota che $A^{T}=A$.` ],
  sol: r`$\det A=0$, quindi $A$ è singolare.<br><br>
<strong>(a)</strong> $\left[\begin{array}{cc|cc}1&2&1&3\\2&4&2&6\end{array}\right]\to\left[\begin{array}{cc|cc}1&2&1&3\\0&0&0&0\end{array}\right]$. Quindi
$$X=\begin{bmatrix}1-2t&3-2s\\t&s\end{bmatrix},\qquad t,s\in\R.$$
<strong>(b)</strong> $A^{T}=A$ e $C^{T}=\begin{bmatrix}1&3\\2&6\end{bmatrix}$: è lo stesso sistema di (a). Trasponendo la soluzione:
$$Y=\begin{bmatrix}1-2t&t\\3-2s&s\end{bmatrix},\qquad t,s\in\R.$$
<strong>Controllo:</strong> la prima riga di $AX$ è $(1-2t+2t,\ 3-2s+2s)=(1,3)$ ✓; la seconda riga di $YA$ è $(3-2s+2s,\ 6-4s+4s)=(3,6)$ ✓. $\blacksquare$` },

{ id: 'G2.19', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ4: caso $(2,3)$, rango $2$.) Sia $A=\begin{bmatrix}1&2&1\\0&1&1\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}3&5\\1&2\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}1&2&1\\1&3&2\end{bmatrix}$.`,
  hints: [ r`Primo passo sempre: il tipo. $(2,3)(p,q)=(2,2)$ dà $X\in\M_{\R}(3,2)$.`,
           r`$[A\,|\,B]$ è già a scala, con una variabile libera per sistema.`,
           r`In (b) si ha $Y\in\M_{\R}(2,2)$, e $A^{T}$ ha rango massimo per colonne.` ],
  sol: r`<strong>(a)</strong> $X$ è di tipo $3\times2$. $\left[\begin{array}{ccc|cc}1&2&1&3&5\\0&1&1&1&2\end{array}\right]$ è già a scala, e con $x_3=s$, $x_3'=t$:
$$X=\begin{bmatrix}1+s&1+t\\1-s&2-t\\s&t\end{bmatrix},\qquad s,t\in\R.$$
<strong>(b)</strong> $Y$ è di tipo $2\times2$. Da $A^{T}Y^{T}=C^{T}$:
$$\left[\begin{array}{cc|cc}1&0&1&1\\2&1&2&3\\1&1&1&2\end{array}\right]\to\left[\begin{array}{cc|cc}1&0&1&1\\0&1&0&1\\0&0&0&0\end{array}\right]\ \Rightarrow\ Y^{T}=\begin{bmatrix}1&1\\0&1\end{bmatrix},\quad Y=\begin{bmatrix}1&0\\1&1\end{bmatrix}.$$
<strong>Controllo:</strong> $AX$ ha prima riga $(1+s+2-2s+s,\ 1+t+4-2t+t)=(3,5)$ ✓; $YA=\begin{bmatrix}1&2&1\\1&3&2\end{bmatrix}=C$ ✓. $\blacksquare$` },

{ id: 'G2.20', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ5: caso $(2,3)$, rango $1$.) Sia $A=\begin{bmatrix}1&2&3\\2&4&6\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}1&2\\2&4\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}3&6&9\\2&4&6\end{bmatrix}$.`,
  hints: [ r`Rango $1$: una sola equazione per sistema.`,
           r`In (a) ogni sistema ha tre incognite e un'equazione: due parametri a colonna.`,
           r`In (b) $Y$ è $2\times2$.` ],
  sol: r`<strong>(a)</strong> $X$ è $3\times2$, e $R_2-2R_1$ annulla la seconda riga di $[A\,|\,B]$. Restano $x_1+2x_2+3x_3=1$ e $x_1'+2x_2'+3x_3'=2$, quindi
$$X=\begin{bmatrix}1-2r-3s&2-2r'-3s'\\r&r'\\s&s'\end{bmatrix},\qquad r,s,r',s'\in\R.$$
<strong>(b)</strong> $Y$ è $2\times2$. In $[A^{T}\,|\,C^{T}]$ resta una riga, $[1\ 2\ |\ 3\ 2]$:
$$Y^{T}=\begin{bmatrix}3-2s&2-2t\\s&t\end{bmatrix}\ \Rightarrow\ Y=\begin{bmatrix}3-2s&s\\2-2t&t\end{bmatrix},\qquad s,t\in\R.$$
<strong>Controllo:</strong> la prima riga di $AX$ è $(1-2r-3s+2r+3s,\ \dots)=(1,2)$ ✓; la prima riga di $YA$ è $(3-2s+2s,\ 6-4s+4s,\ 9-6s+6s)=(3,6,9)$ ✓. $\blacksquare$` },

{ id: 'G2.21', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ6: caso $(3,2)$, rango $2$.) Sia $A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}2&1\\5&1\\3&0\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}4&3\\2&6\end{bmatrix}$.`,
  hints: [ r`In (a) $X$ è $2\times2$ e $A$ ha colonne indipendenti: al massimo una soluzione.`,
           r`In (b) $Y$ è $2\times3$: più incognite che equazioni.` ],
  sol: r`<strong>(a)</strong>
$$\left[\begin{array}{cc|cc}1&0&2&1\\1&1&5&1\\0&1&3&0\end{array}\right]\to\left[\begin{array}{cc|cc}1&0&2&1\\0&1&3&0\\0&0&0&0\end{array}\right]\ \Rightarrow\ X=\begin{bmatrix}2&1\\3&0\end{bmatrix}.$$
<strong>(b)</strong> $Y$ è $2\times3$ e $[A^{T}\,|\,C^{T}]=\left[\begin{array}{ccc|cc}1&1&0&4&2\\0&1&1&3&6\end{array}\right]$ è già a scala. Con $x_3=s$, $x_3'=t$:
$$Y^{T}=\begin{bmatrix}1+s&t-4\\3-s&6-t\\s&t\end{bmatrix}\ \Rightarrow\ Y=\begin{bmatrix}1+s&3-s&s\\t-4&6-t&t\end{bmatrix},\qquad s,t\in\R.$$
<strong>Controllo:</strong> $AX=\begin{bmatrix}2&1\\5&1\\3&0\end{bmatrix}=B$ ✓; $YA$ ha righe $(1+s+3-s,\ 3-s+s)=(4,3)$ e $(t-4+6-t,\ 6-t+t)=(2,6)$ ✓. $\blacksquare$` },

{ id: 'G2.22', sez: 2, tema: 'Equazioni di matrici', d: 2,
  t: r`(Esercitazione sulle equazioni matriciali, EQ7: caso $(3,2)$, rango $1$.) Sia $A=\begin{bmatrix}1&2\\2&4\\1&2\end{bmatrix}$. Risolvere (a) $AX=B$ con $B=\begin{bmatrix}3&5\\6&10\\3&5\end{bmatrix}$; (b) $YA=C$ con $C=\begin{bmatrix}4&8\\2&4\end{bmatrix}$. Quanti parametri liberi ci si aspetta in ciascun caso?`,
  hints: [ r`Tutte le righe di $A$ sono multiple della prima.`,
           r`In (a) $X$ è $2\times2$, in (b) $Y$ è $2\times3$.`,
           r`Ogni colonna di $B$ è un sistema con $n-r$ parametri.` ],
  sol: r`<strong>(a)</strong> $R_2-2R_1$ e $R_3-R_1$ annullano due righe di $[A\,|\,B]$. Restano $x_1+2x_2=3$ e $x_1'+2x_2'=5$:
$$X=\begin{bmatrix}3-2r&5-2t\\r&t\end{bmatrix},\qquad r,t\in\R.$$
<strong>(b)</strong> $[A^{T}\,|\,C^{T}]\to\left[\begin{array}{ccc|cc}1&2&1&4&2\\0&0&0&0&0\end{array}\right]$, quindi
$$Y=\begin{bmatrix}4-2r-t&r&t\\2-2r'-t'&r'&t'\end{bmatrix},\qquad r,t,r',t'\in\R.$$
<strong>Controllo:</strong> la prima riga di $AX$ è $(3-2r+2r,\ 5-2t+2t)=(3,5)$ ✓; la prima riga di $YA$ è $(4-2r-t+2r+t,\ 8-4r-2t+4r+2t)=(4,8)$ ✓.<br><br>
<strong>Morale:</strong> se $A\in\M_{\K}(m,n)$ ha rango $r$ e il sistema è compatibile, $AX=B$ ha $(\#\text{colonne di }B)\cdot(n-r)$ parametri e $YA=C$ ne ha $(\#\text{righe di }C)\cdot(m-r)$. Qui $2\cdot1=2$ e $2\cdot2=4$. Vale per tutti i casi EQ1–EQ7. $\blacksquare$` },

/* ====== SEZIONE 3: vettori e spazi vettoriali ====== */
{ id: 'G3.1', sez: 3, tema: 'Spazi vettoriali', d: 2,
  t: r`Stabilire quali dei seguenti sottoinsiemi di $\R^{2}$ sono spazi vettoriali con le operazioni usuali:
<ol><li>$U=\{(x,y)\ :\ y=2x\}$</li>
<li>$W=\{(x,y)\ :\ y=2x+1\}$</li>
<li>$Z=\{(x,y)\ :\ xy=0\}$</li></ol>`,
  hints: [ r`Il primo controllo, sempre: contiene il vettore nullo $(0,0)$?`,
           r`Poi la <strong>chiusura</strong>: sommando due elementi si resta dentro? Moltiplicando per uno scalare?`,
           r`Per $Z$, prova a sommare $(1,0)$ e $(0,1)$.` ],
  sol: r`<strong>1. $U=\{(x,y):y=2x\}$ — SÌ.</strong><br>
Zero: $(0,0)$ ha $0=2\cdot0$ ✓<br>
Somma: se $(x_1,2x_1)$ e $(x_2,2x_2)$ stanno in $U$, la somma è $(x_1+x_2,\ 2x_1+2x_2)=(x_1+x_2,\ 2(x_1+x_2))\in U$ ✓<br>
Scalare: $\lambda(x,2x)=(\lambda x,2\lambda x)\in U$ ✓<br>
Gli otto assiomi si ereditano da $\R^{2}$. È una <strong>retta per l'origine</strong>.<br><br>
<strong>2. $W=\{(x,y):y=2x+1\}$ — NO.</strong><br>
Basta il primo controllo: $(0,0)$ richiederebbe $0=1$, falso. <strong>Non contiene il vettore nullo</strong>, quindi l'assioma (iii) non può valere.<br>
Fallisce anche la chiusura: $(0,1)$ e $(1,3)$ stanno in $W$, ma la loro somma $(1,4)$ no, perché $4\ne2\cdot1+1=3$.<br>
È una retta che <em>non</em> passa per l'origine.<br><br>
<strong>3. $Z=\{(x,y):xy=0\}$ — NO.</strong><br>
Contiene lo zero ✓ ed è chiuso per scalari ✓ (se $xy=0$ allora $(\lambda x)(\lambda y)=\lambda^{2}xy=0$). Ma <strong>non è chiuso per somma</strong>:
$$(1,0)\in Z,\quad (0,1)\in Z,\quad\text{ma}\quad (1,0)+(0,1)=(1,1)\notin Z$$ perché $1\cdot1=1\ne0$.<br>
Geometricamente $Z$ è l'unione dei due assi: due rette per l'origine, ma la loro unione non è uno spazio vettoriale.<br><br>
<div class="box tip" style="margin-bottom:0"><strong>Il metodo, in ordine:</strong> 1) c'è lo zero? 2) chiuso per somma? 3) chiuso per scalare? Se una fallisce, hai finito. Gli otto assiomi non serve verificarli: si ereditano automaticamente dallo spazio più grande.</div> $\blacksquare$` },

{ id: 'G3.2', sez: 3, tema: 'Spazi vettoriali', d: 2,
  t: r`Dimostrare, usando solo gli assiomi, che in ogni spazio vettoriale vale $$0\cdot\vv=\vzero\qquad\text{per ogni }\vv\in V.$$ Indicare quale assioma si usa a ogni passaggio.`,
  hints: [ r`$0$ è lo scalare zero, $\vzero$ è il vettore nullo: sono oggetti diversi, ed è proprio questo il punto.`,
           r`Scrivi $0$ come $0+0$ e usa la distributiva rispetto alla somma di <em>scalari</em>.`,
           r`Alla fine somma a entrambi i membri l'opposto di $0\vv$, che esiste per l'assioma (iv).` ],
  sol: r`<strong>Dimostrazione.</strong>
$$0\vv=(0+0)\vv \overset{\text{(vi)}}{=} 0\vv+0\vv$$
dove si è usata la proprietà distributiva rispetto alla somma di scalari.<br><br>
Per l'assioma <strong>(iv)</strong> esiste l'opposto $-(0\vv)$. Sommandolo a entrambi i membri:
$$0\vv+\bigl(-(0\vv)\bigr)=\bigl(0\vv+0\vv\bigr)+\bigl(-(0\vv)\bigr)$$
A sinistra si ottiene $\vzero$ per (iv). A destra si applica l'associatività <strong>(ii)</strong>:
$$\vzero=0\vv+\Bigl(0\vv+\bigl(-(0\vv)\bigr)\Bigr)\overset{\text{(iv)}}{=}0\vv+\vzero\overset{\text{(iii)}}{=}0\vv$$
$$\boxed{0\cdot\vv=\vzero}$$
<strong>Assiomi usati:</strong> (vi) distributiva sugli scalari, (iv) esistenza dell'opposto, (ii) associatività, (iii) elemento neutro.<br><br>
<div class="box trap" style="margin-bottom:0"><strong>Perché non è ovvio.</strong> Sembra «zero per qualcosa fa zero», ma a sinistra $0$ è uno <em>scalare</em> del campo e a destra $\vzero$ è un <em>vettore</em>: sono oggetti di natura diversa, e nessun assioma li collega direttamente. Il legame va costruito, ed è esattamente quello che fa questa dimostrazione.</div> $\blacksquare$` },

{ id: 'G3.3', sez: 3, tema: 'Applicazioni', d: 1,
  t: r`Sia $f:\R\to\R$ definita da $f(x)=x^{2}$. Calcolare:
<br>(a) $f^{-1}([1,4])$; &nbsp;(b) $f^{-1}((-4,1))$; &nbsp;(c) $f^{-1}(\{0\})$; &nbsp;(d) $f^{-1}((-\infty,0))$.
<br>Dire poi se $f$ è iniettiva e se è suriettiva.`,
  hints: [ r`$f^{-1}(B)=\{x\in\R: f(x)\in B\}$: cerca tutti gli $x$ il cui quadrato cade in $B$.`,
           r`Ricorda che $x^{2}\ge0$ sempre: i valori negativi non hanno controimmagini.`,
           r`Per (b) attenzione: la parte negativa di $(-4,1)$ non contribuisce.` ],
  sol: r`<strong>(a)</strong> $1\le x^{2}\le4\iff 1\le|x|\le2$, quindi
$$f^{-1}([1,4])=[-2,-1]\cup[1,2]$$
<strong>(b)</strong> $-4\lt x^{2}<1$. La condizione $x^{2}>-4$ è sempre vera; resta $x^{2}<1$, cioè $|x|<1$:
$$f^{-1}((-4,1))=(-1,1)$$
<strong>(c)</strong> $x^{2}=0\iff x=0$:
$$f^{-1}(\{0\})=\{0\}$$
<strong>(d)</strong> Nessun reale ha quadrato negativo:
$$f^{-1}((-\infty,0))=\emptyset$$
<strong>Iniettiva?</strong> No: $f(-1)=f(1)=1$, quindi $y=1$ ha <em>due</em> controimmagini, mentre l'iniettività ne richiede al massimo una.<br><br>
<strong>Suriettiva?</strong> No: $f(\R)=[0,+\infty)\ne\R$, e infatti ogni $y<0$ ha zero controimmagini.<br><br>
<em>Osservazione:</em> $f^{-1}$ è perfettamente definita in tutti e quattro i casi, benché $f$ <strong>non</strong> sia invertibile. La controimmagine di un <em>insieme</em> esiste sempre. $\blacksquare$` },

{ id: 'G3.4', sez: 3, tema: 'Vettori geometrici', d: 2,
  t: r`Siano $\vec u=(3,-1)$ e $\vec v=(-1,2)$ vettori del piano. Calcolare $2\vec u-3\vec v$, e stabilire se $\vec w=(7,-5)$ è parallelo a $\vec u$.`,
  hints: [ r`Le operazioni geometriche si traducono componente per componente.`,
           r`Due vettori non nulli sono paralleli se uno è multiplo scalare dell'altro: cerca $\lambda$ con $\vec w=\lambda\vec u$.`,
           r`Il $\lambda$ dev'essere lo <strong>stesso</strong> per entrambe le componenti.` ],
  sol: r`<strong>Combinazione lineare.</strong>
$$2\vec u=(6,-2),\qquad 3\vec v=(-3,6)$$
$$2\vec u-3\vec v=(6-(-3),\ -2-6)=(9,-8)$$
<strong>Parallelismo.</strong> Cerchiamo $\lambda\in\R$ con $\vec w=\lambda\vec u$, cioè
$$(7,-5)=\lambda(3,-1)=(3\lambda,\ -\lambda)$$
Dalla prima componente: $\lambda=\tfrac73$. Dalla seconda: $-\lambda=-5$, cioè $\lambda=5$.<br><br>
I due valori <strong>non coincidono</strong> ($\tfrac73\ne5$), quindi non esiste un tale $\lambda$:
$$\boxed{\vec w\ \text{non è parallelo a}\ \vec u}$$
<em>Controllo rapido:</em> per vettori del piano, $\vec u$ e $\vec w$ sono paralleli se e solo se $$\det\begin{bmatrix}3&7\\-1&-5\end{bmatrix}=3(-5)-7(-1)=-15+7=-8\ne0,$$ e infatti non lo sono. Se il determinante fosse nullo sarebbero paralleli. $\blacksquare$` },

{ id: 'G3.5', sez: 3, tema: 'Applicazioni', d: 1,
  t: r`(Esercizio della Lezione 3, p. 53.) Fissato un vettore $\vv$, sia $\tau_{\vv}(\vx):=\vx+\vv$ la traslazione. È iniettiva? È suriettiva? Se è invertibile, chi è l'inversa?`,
  hints: [ r`Iniettiva: parti da $\tau_{\vv}(\vx_1)=\tau_{\vv}(\vx_2)$ e cerca di arrivare a $\vx_1=\vx_2$.`,
           r`Suriettiva: dato un $\vy$ qualunque, quale $\vx$ va in $\vy$?`,
           r`Prova a comporre $\tau_{\vv}$ con $\tau_{-\vv}$, nei due ordini.` ],
  sol: r`<strong>Iniettiva.</strong> Se $\tau_{\vv}(\vx_1)=\tau_{\vv}(\vx_2)$, cioè $\vx_1+\vv=\vx_2+\vv$, sommando $-\vv$ a entrambi i membri si ottiene $\vx_1=\vx_2$. ✓<br><br>
<strong>Suriettiva.</strong> Dato $\vy$, il vettore $\vx:=\vy-\vv$ verifica $\tau_{\vv}(\vx)=\vy-\vv+\vv=\vy$. ✓<br><br>
<strong>Inversa.</strong> È biunivoca, e l'inversa è la traslazione opposta:
$$\tau_{-\vv}\big(\tau_{\vv}(\vx)\big)=\vx+\vv-\vv=\vx,\qquad \tau_{\vv}\big(\tau_{-\vv}(\vx)\big)=\vx-\vv+\vv=\vx.$$
$$\boxed{\tau_{\vv}\ \text{è biunivoca e}\ (\tau_{\vv})^{-1}=\tau_{-\vv}}$$
<strong>Attenzione:</strong> per $\vv\ne\vzero$ la traslazione <em>non</em> è un'applicazione lineare, perché $\tau_{\vv}(\vzero)=\vv\ne\vzero$. Biunivoca sì, lineare no. $\blacksquare$` },

{ id: 'G3.6', sez: 3, tema: 'Sottospazi', d: 2,
  t: r`Stabilire quali dei seguenti sottoinsiemi di $\R^{3}$ sono sottospazi:
<br>(a) $W_1=\{(x,y,0):x,y\in\R\}$; &nbsp;(b) $W_2=\{x+2y-3z=0\}$; &nbsp;(c) $W_3=\{x+2y-3z=4\}$;
<br>(d) $W_4=\{x^{2}+y^{2}+z^{2}=1\}$; &nbsp;(e) $W_5=\{(x,y,z):xy=0\}$.`,
  hints: [ r`Primo filtro: $\vzero$ sta nell'insieme? Se no, hai già finito.`,
           r`Se $\vzero$ c'è, verifica le due chiusure con vettori <strong>generici</strong>, non con esempi.`,
           r`Per (e): $W_5$ è l'unione di due piani. Prova a sommare un vettore del primo e uno del secondo.` ],
  sol: r`<strong>(a)</strong> Sì. $(x_1,y_1,0)+(x_2,y_2,0)=(x_1+x_2,y_1+y_2,0)$ e $\lambda(x,y,0)=(\lambda x,\lambda y,0)$: la terza componente resta $0$.<br><br>
<strong>(b)</strong> Sì. Se $x_i+2y_i-3z_i=0$ per $i=1,2$, allora
$$(x_1+x_2)+2(y_1+y_2)-3(z_1+z_2)=0+0=0,\qquad \lambda x_1+2\lambda y_1-3\lambda z_1=\lambda\cdot0=0.$$
<strong>(c)</strong> No: $(0,0,0)$ dà $0=4$, falso. $\vzero\notin W_3$. È il piano di (b) traslato.<br><br>
<strong>(d)</strong> No: $\vzero\notin W_4$; e comunque se $\vu\in W_4$ allora $2\vu$ ha norma $2$ e non sta in $W_4$ (Lezione 3).<br><br>
<strong>(e)</strong> No, anche se $\vzero\in W_5$ ed è chiuso per multipli ($(\lambda x)(\lambda y)=\lambda^{2}xy=0$). Non è chiuso per la somma:
$$(1,0,0)+(0,1,0)=(1,1,0),\qquad 1\cdot1=1\ne0.$$
$$\boxed{\text{sottospazi: } W_1,\ W_2}$$
<strong>Morale:</strong> $\vzero\in W$ è necessario ma non sufficiente, come mostra (e). E i piani sono sottospazi solo se passano per l'origine. $\blacksquare$` },

{ id: 'G3.7', sez: 3, tema: 'Combinazioni lineari e span', d: 2,
  t: r`Siano $\vv_1=(1,0,1)$ e $\vv_2=(0,1,1)$. (a) Scrivere $(1,2,3)$ come combinazione lineare di $\vv_1,\vv_2$. (b) Stabilire se $(1,1,1)\in\operatorname{span}\{\vv_1,\vv_2\}$. (c) Trovare un'equazione cartesiana di $\operatorname{span}\{\vv_1,\vv_2\}$.`,
  hints: [ r`$\alpha\vv_1+\beta\vv_2=(\alpha,\ \beta,\ \alpha+\beta)$: scrivi il sistema componente per componente.`,
           r`Le prime due componenti fissano subito $\alpha$ e $\beta$; la terza fa da controllo.`,
           r`Per (c): un vettore generico dello span è $(\alpha,\beta,\alpha+\beta)$. Che relazione c'è fra le tre componenti?` ],
  sol: r`Un elemento generico dello span è $\alpha\vv_1+\beta\vv_2=(\alpha,\ \beta,\ \alpha+\beta)$.<br><br>
<strong>(a)</strong> $(\alpha,\beta,\alpha+\beta)=(1,2,3)$ dà $\alpha=1$, $\beta=2$ e $\alpha+\beta=3$ ✓:
$$(1,2,3)=\vv_1+2\vv_2.$$
<strong>(b)</strong> $(\alpha,\beta,\alpha+\beta)=(1,1,1)$ dà $\alpha=\beta=1$, ma allora la terza componente è $2\ne1$. Il sistema è incompatibile:
$$(1,1,1)\notin\operatorname{span}\{\vv_1,\vv_2\}.$$
<strong>(c)</strong> La terza componente è la somma delle prime due:
$$\boxed{\operatorname{span}\{\vv_1,\vv_2\}=\{(x,y,z):\ x+y-z=0\}}$$
un piano per l'origine. <strong>Controllo:</strong> $\vv_1$ dà $1+0-1=0$ ✓, $\vv_2$ dà $0+1-1=0$ ✓, $(1,2,3)$ dà $0$ ✓, $(1,1,1)$ dà $1\ne0$ ✓, coerente con (a) e (b). $\blacksquare$` },

{ id: 'G3.8', sez: 3, tema: 'Combinazioni lineari e span', d: 2,
  t: r`(Lezione 3.) Nello spazio delle funzioni $\R\to\R$, dimostrare che $x^{3}$ <strong>non</strong> è combinazione lineare di $x^{2}$, $x^{4}$, $\cos x$.`,
  hints: [ r`Che cosa hanno in comune $x^{2}$, $x^{4}$ e $\cos x$ rispetto al cambio $x\mapsto-x$?`,
           r`Una combinazione lineare di funzioni pari è pari. E $x^{3}$?`,
           r`In alternativa, supponi $x^{3}=\alpha x^{2}+\beta x^{4}+\gamma\cos x$ per ogni $x$ e valuta in $x=0$, $x=1$, $x=-1$.` ],
  sol: r`<strong>Metodo 1 (parità, quello della lezione).</strong> $x^{2}$, $x^{4}$, $\cos x$ sono pari, quindi lo è ogni loro combinazione $g(x)=\alpha x^{2}+\beta x^{4}+\gamma\cos x$: $g(-x)=g(x)$. Se fosse $x^{3}=g(x)$ per ogni $x$, allora
$$-x^{3}=(-x)^{3}=g(-x)=g(x)=x^{3}\qquad\forall x,$$
cioè $x^{3}=0$ per ogni $x$: falso per $x=1$.<br><br>
<strong>Metodo 2 (valutando in alcuni punti).</strong> Supponiamo $x^{3}=\alpha x^{2}+\beta x^{4}+\gamma\cos x$ per ogni $x$.
<br>In $x=0$: $0=\gamma$. Resta $x^{3}=\alpha x^{2}+\beta x^{4}$.
<br>In $x=1$: $1=\alpha+\beta$. In $x=-1$: $-1=\alpha+\beta$.
<br>Le ultime due danno $1=-1$: assurdo.
$$\boxed{x^{3}\notin\operatorname{span}\{x^{2},x^{4},\cos x\}}$$
<strong>Attenzione:</strong> un'uguaglianza fra funzioni vale per <em>ogni</em> $x$. Per dimostrare che una combinazione non esiste basta trovare pochi punti che portano a un assurdo; per dimostrare che esiste servirebbe invece un'identità. $\blacksquare$` },

{ id: 'G3.9', sez: 3, tema: 'Sottospazi', d: 2,
  t: r`Siano $A\in\M_{\K}(m,n)$ e $\vb\in\K^{m}$, e sia $S=\{\vx\in\K^{n}: A\vx=\vb\}$. Dimostrare che $S$ è un sottospazio di $\K^{n}$ se e solo se $\vb=\vzero$.`,
  hints: [ r`Un verso è il test del vettore nullo: $\vzero\in S$?`,
           r`Per l'altro verso usa le proprietà del prodotto: $A(\vx+\vy)=A\vx+A\vy$, $A(\lambda\vx)=\lambda A\vx$.`,
           r`Non dimenticare che $S$ deve essere non vuoto.` ],
  sol: r`<strong>($\Rightarrow$)</strong> Se $S$ è un sottospazio, contiene $\vzero$. Allora $A\vzero=\vb$, ma $A\vzero=\vzero$: quindi $\vb=\vzero$.<br><br>
<strong>($\Leftarrow$)</strong> Sia $\vb=\vzero$.
<br>• $S\ne\emptyset$: $A\vzero=\vzero$, quindi $\vzero\in S$.
<br>• Somma: se $A\vx=A\vy=\vzero$, allora $A(\vx+\vy)=A\vx+A\vy=\vzero$.
<br>• Multipli: $A(\lambda\vx)=\lambda A\vx=\lambda\vzero=\vzero$.
$$\boxed{S\ \text{sottospazio}\iff\vb=\vzero}$$
<strong>Controllo con la Lezione 3:</strong> per Rouché-Capelli le soluzioni dell'omogeneo sono $\{\vzero\}$ oppure $\operatorname{span}\{\vv_1,\dots,\vv_{n-r}\}$, entrambi sottospazi. Con $\vb\ne\vzero$ il sistema può anche essere compatibile con infinite soluzioni, ma l'insieme è $\vx_0+$ (sottospazio): un sottospazio <em>traslato</em>, che non passa per $\vzero$. $\blacksquare$` },

{ id: 'G3.10', sez: 3, tema: 'Sottospazi', d: 2,
  t: r`(Esercitazione del 7 ottobre.) Dimostrare che l'insieme $X$ dei polinomi di $\R[x]$ a coefficienti reali con soli esponenti <strong>pari</strong> è un sottospazio di $\R[x]$. E quelli con soli esponenti dispari?`,
  hints: [ r`$\vzero\in X$ è necessario ma non basta: serve la chiusura.`,
           r`Scrivi $p(x)=\sum_{i=0}^{n}a_ix^{2i}$ e $q(x)=\sum_{i=0}^{m}b_ix^{2i}$ con $m\ge n$, e calcola $\alpha p+\beta q$.`,
           r`Per i dispari pensa a $p(-x)=-p(x)$: che cosa succede al polinomio nullo?` ],
  sol: r`<strong>Esponenti pari.</strong> Il polinomio nullo ha solo esponenti pari ($0=0\cdot x^{0}$), quindi $X\ne\emptyset$. Siano $p(x)=\sum_{i=0}^{n}a_ix^{2i}$ e $q(x)=\sum_{i=0}^{m}b_ix^{2i}$ in $X$, con $m\ge n$. Per ogni $\alpha,\beta\in\R$:
$$\alpha p+\beta q=\sum_{i=0}^{n}(\alpha a_i+\beta b_i)x^{2i}+\sum_{i=n+1}^{m}\beta b_ix^{2i}\in X,$$
perché compaiono ancora solo potenze pari. $X$ è chiuso per combinazioni lineari, quindi è un sottospazio di $\R[x]$. $\blacksquare$<br><br>
<strong>Esponenti dispari.</strong> Lo stesso conto funziona con $x^{2i+1}$, e il polinomio nullo si scrive anche $0=0\cdot x$: con la definizione naturale, $D=\{p:\ p(-x)=-p(x)\}=\operatorname{span}\{x,x^{3},x^{5},\dots\}$, è <strong>anch'esso un sottospazio</strong>, come ogni span.<br>
<span class="small muted">Nella soluzione del tutor si conclude il contrario, perché il polinomio nullo non viene considerato «a esponenti dispari». Ma allora l'insieme non sarebbe nemmeno chiuso per la somma ($x+(-x)=0$): la scelta che rende le due situazioni simmetriche è includere $0$ in entrambe. Se all'esame compare, conviene dichiarare la convenzione usata.</span>` },

{ id: 'G3.11', sez: 3, tema: 'Sottospazi', d: 1,
  t: r`(Esercitazione del 7 ottobre, da temi d'esame.) Stabilire se sono sottospazi:
<br>(a) $W=\{(x,y,z)\in\R^{3}:\ x\ge0\}$; &nbsp;(b) $S=\{(a,b,c,d)\in\R^{4}:\ 2a^{2}+b^{2}+c^{2}+d^{2}=1\}$.`,
  hints: [ r`Per (b) basta il test del vettore nullo.`,
           r`Per (a) $\vzero\in W$, quindi serve un'altra strada: prova a moltiplicare per uno scalare negativo.` ],
  sol: r`<strong>(a)</strong> $\vzero\in W$, ma $W$ non è chiuso per il prodotto per scalare: con $\vv=(1,0,0)\in W$ e $\lambda=-1$,
$$\lambda\vv=(-1,0,0)\notin W\quad\text{perché }-1\lt0.$$
$W$ <strong>non</strong> è un sottospazio (è un semispazio). In generale ogni $\vv\in W$ con $x>0$ fa fallire la chiusura con $\lambda=-1$.<br><br>
<strong>(b)</strong> Se $S$ fosse un sottospazio conterrebbe $\vzero=(0,0,0,0)$; ma $2\cdot0+0+0+0=0\ne1$. Quindi $\vzero\notin S$ e $S$ <strong>non</strong> è un sottospazio.<br><br>
<strong>Morale:</strong> in (b) il test di $\vzero$ chiude subito la questione; in (a) no, e serve un controesempio alla chiusura. È lo stesso schema della sfera della Lezione 3. $\blacksquare$` },

{ id: 'G3.12', sez: 3, tema: 'Sottospazi', d: 1,
  t: r`(Esercitazione del 7 ottobre.) Verificare che $V=\left\{\begin{bmatrix}a&b\\b&a\end{bmatrix}:\ a,b\in\R\right\}$ è un sottospazio di $\M_{\R}(2,2)$.`,
  hints: [ r`Servono tre controlli: $V$ non è vuoto (contiene la matrice nulla?), è chiuso rispetto alla somma e rispetto ai multipli.`,
           r`Prendi due elementi generici di $V$ e controlla che somma e multipli abbiano ancora la forma $\begin{bmatrix}\bar a&\bar b\\\bar b&\bar a\end{bmatrix}$.`,
           r`Scorciatoia: ogni elemento di $V$ si scrive $aI_2+b\begin{bmatrix}0&1\\1&0\end{bmatrix}$, quindi $V$ è uno span, e uno span è sempre un sottospazio.` ],
  sol: r`<strong>Non vuoto:</strong> con $a=b=0$ si ha la matrice nulla, quindi $O\in V$.<br>
<strong>Multipli:</strong> per $\lambda\in\R$,
$$\lambda\begin{bmatrix}a&b\\b&a\end{bmatrix}=\begin{bmatrix}\lambda a&\lambda b\\\lambda b&\lambda a\end{bmatrix}\in V,\quad\text{con } a'=\lambda a,\ b'=\lambda b.$$
<strong>Somma:</strong>
$$\begin{bmatrix}a&b\\b&a\end{bmatrix}+\begin{bmatrix}a'&b'\\b'&a'\end{bmatrix}=\begin{bmatrix}a+a'&b+b'\\b+b'&a+a'\end{bmatrix}\in V.$$
Quindi $V$ è un sottospazio. $\blacksquare$<br><br>
<strong>In più:</strong> $V=\operatorname{span}\left\{I_2,\begin{bmatrix}0&1\\1&0\end{bmatrix}\right\}$, e le due matrici sono indipendenti: $\dim V=2$. Scriverlo come span è un modo alternativo, e più veloce, di dimostrare che è un sottospazio.` },

{ id: 'G3.13', sez: 3, tema: 'Combinazioni lineari e span', d: 2,
  t: r`(Esercitazione del 7 ottobre.) Determinare per quali $k\in\R$ il vettore $\vv=(-2,1,k)$ è combinazione lineare di $\vv_1=(0,3,-2)$ e $\vv_2=(-1,2,5)$, e in quel caso trovare i coefficienti.`,
  hints: [ r`Cerca $x_1,x_2$ con $x_1\vv_1+x_2\vv_2=\vv$: è un sistema $3\times2$ con matrice $[\vv_1|\vv_2]$ e termine noto $\vv$.`,
           r`Con il MEG, la condizione è che non compaia uno 0-pivot. In alternativa: $\vv$ è combinazione di $\vv_1,\vv_2$ (indipendenti) se e solo se $\det[\vv_1|\vv_2|\vv]=0$.` ],
  sol: r`<strong>Col MEG.</strong>
$$\left[\begin{array}{cc|c}0&-1&-2\\3&2&1\\-2&5&k\end{array}\right]\xrightarrow{R_1\leftrightarrow R_2}\ \xrightarrow{R_3\to3R_3+2R_1}\left[\begin{array}{cc|c}3&2&1\\0&-1&-2\\0&19&3k+2\end{array}\right]\xrightarrow{R_3+19R_2}\left[\begin{array}{cc|c}3&2&1\\0&-1&-2\\0&0&3k-36\end{array}\right]$$
$\rg A=2$; $\rg[A|\vb]=2$ se $3k-36=0$, altrimenti $3$. Quindi $\vv\in\operatorname{span}\{\vv_1,\vv_2\}\iff k=12$, e in quel caso la soluzione è unica.<br><br>
<strong>Col determinante</strong> (sviluppo lungo la prima riga):
$$\det\begin{bmatrix}0&-1&-2\\3&2&1\\-2&5&k\end{bmatrix}=+1\begin{vmatrix}3&1\\-2&k\end{vmatrix}-2\begin{vmatrix}3&2\\-2&5\end{vmatrix}=3k+2-38=3k-36,$$
nullo se e solo se $k=12$ ✓.<br><br>
<strong>Coefficienti per $k=12$:</strong> $-x_2=-2$ dà $x_2=2$, e $3x_1+2x_2=1$ dà $x_1=-1$:
$$\boxed{\vv=-\vv_1+2\vv_2}$$
<strong>Controllo:</strong> $-(0,3,-2)+2(-1,2,5)=(-2,\,1,\,12)$ ✓.<br>
<span class="small muted">L'operazione $R_3\to3R_3+2R_1$ del tutor unisce due operazioni elementari (moltiplicare per $3\ne0$ e sommare un multiplo di $R_1$): è lecita perché il coefficiente della riga modificata non è zero.</span> $\blacksquare$` },

/* ============ SEZIONE 4: numeri complessi ============ */
{ id: 'G4.1', sez: 4, tema: 'Numeri complessi', d: 2,
  t: r`Risolvere in $\C$ il sistema $$\begin{cases}(1+i)z+w=2\\ z+(1-i)w=0\end{cases}$$`,
  hints: [ r`Il MEG funziona identico su $\C$: le operazioni elementari usano solo somma, prodotto e divisione, tutte disponibili in $\C$.`,
           r`Conviene scambiare le righe per avere il pivot $1$ in alto: risparmia divisioni fra complessi.`,
           r`Ricorda $(1+i)(1-i)=1-i^{2}=2$.` ],
  sol: r`<strong>Scambio delle righe</strong> (pivot più comodo):
$$\left[\begin{array}{cc|c}1+i&1&2\\1&1-i&0\end{array}\right]\xrightarrow{R_1\leftrightarrow R_2}\left[\begin{array}{cc|c}1&1-i&0\\1+i&1&2\end{array}\right]$$
<strong>Eliminazione.</strong> $R_2\to R_2-(1+i)R_1$. Serve
$$(1+i)(1-i)=1-i^{2}=1+1=2,$$
quindi il nuovo elemento in posizione $(2,2)$ è $1-2=-1$:
$$\left[\begin{array}{cc|c}1&1-i&0\\0&-1&2\end{array}\right]$$
<strong>Compatibilità.</strong> Due pivot, nessuno 0-pivot, $n=2$: $r=2=n$, soluzione unica.<br><br>
<strong>Sostituzione all'indietro.</strong>
$$-w=2\ \Longrightarrow\ w=-2$$
$$z+(1-i)w=0\ \Longrightarrow\ z=-(1-i)(-2)=2(1-i)=2-2i$$
$$\boxed{z=2-2i,\qquad w=-2}$$
<strong>Verifica</strong> nella prima equazione originale:
$$(1+i)(2-2i)+(-2)=2(1+i)(1-i)-2=2\cdot2-2=2\ ✓$$
<em>Osservazione:</em> non c'è nulla di speciale nel caso complesso. Rouché-Capelli, rango e struttura delle soluzioni valgono su $\K$ qualunque, e $\C$ è solo una delle due scelte possibili. $\blacksquare$` },

{ id: 'G4.2', sez: 4, tema: 'Numeri complessi', d: 1,
  t: r`Calcolare $\det A$ e stabilire se $A$ è invertibile, dove $$A=\begin{bmatrix}i&1\\-1&i\end{bmatrix}$$`,
  hints: [ r`La formula $\det=ad-bc$ vale su qualunque campo, quindi anche su $\C$.`,
           r`Attenzione al segno: $bc=1\cdot(-1)$.` ],
  sol: r`$$\det A=i\cdot i-1\cdot(-1)=i^{2}+1=-1+1=0$$
$$\boxed{\det A=0\ \Longrightarrow\ A\ \text{non è invertibile}}$$
<strong>Conferma con il rango.</strong> La seconda riga è $(-1,i)=i\cdot(i,1)$... verifichiamo: $i\cdot(i,1)=(i^2,i)=(-1,i)$ ✓. Dunque $R_2=iR_1$: le righe sono proporzionali e $\rg A=1<2$.<br><br>
<strong>Conseguenza.</strong> Il sistema omogeneo $A\vx=\vzero$ ha soluzioni non banali: da $iz+w=0$ si ricava $w=-iz$, quindi
$$\vx=t\begin{bmatrix}1\\-i\end{bmatrix},\qquad t\in\C$$
$n-r=2-1=1$ parametro, come previsto. $\blacksquare$<br><br>
<em>Trappola:</em> su $\C$ una matrice a entrate tutte non nulle può benissimo avere determinante nullo. Non fidarti dell'aspetto «pieno» della matrice.` },

/* ======= SEZIONE 5: applicazioni lineari, basi, dimensione, rango ======= */
{ id: 'G5.1', sez: 5, tema: 'Applicazioni lineari', d: 1,
  t: r`Stabilire quali applicazioni sono lineari:
<br>(a) $f:\R\to\R$, $f(x)=3x$; &nbsp;(b) $g:\R\to\R$, $g(x)=3x+1$;
<br>(c) $L:\R^{2}\to\R^{2}$, $L(x,y)=(x+y,\ 2x)$; &nbsp;(d) $M:\R^{2}\to\R^{2}$, $M(x,y)=(xy,\ x)$;
<br>(e) $D:P_2\to P_2$, $D(p)=p'$.`,
  hints: [ r`Primo test: l'applicazione manda $\vzero$ in $\vzero$?`,
           r`Se una mappa si scrive come $A\vx$ per una matrice $A$, è lineare.`,
           r`Per (d) confronta $M(2\vu)$ con $2M(\vu)$ su un vettore qualsiasi, per esempio $\vu=(1,1)$.` ],
  sol: r`<strong>(a)</strong> Lineare: $3(x+y)=3x+3y$ e $3(\lambda x)=\lambda(3x)$.<br><br>
<strong>(b)</strong> Non lineare: $g(0)=1\ne0$. È affine (Lezione 4, Es. 1 con $b=1\ne0$).<br><br>
<strong>(c)</strong> Lineare: $L(x,y)=\begin{bmatrix}1&1\\2&0\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}$, quindi $L=L_A$.<br><br>
<strong>(d)</strong> Non lineare, anche se $M(0,0)=(0,0)$: con $\vu=(1,1)$
$$M(2\vu)=M(2,2)=(4,\,2),\qquad 2M(\vu)=2(1,1)=(2,\,2).$$
Il prodotto $xy$ è di secondo grado e rompe l'omogeneità.<br><br>
<strong>(e)</strong> Lineare: $(p+q)'=p'+q'$ e $(\lambda p)'=\lambda p'$ (Lezione 4, Es. 2), e la derivata di un polinomio di grado $\le2$ ha grado $\le1\le2$.
$$\boxed{\text{lineari: (a), (c), (e)}}$$
<strong>Morale:</strong> $L(\vzero)=\vzero$ esclude subito (b), ma non basta a promuovere (d). $\blacksquare$` },

{ id: 'G5.2', sez: 5, tema: 'Nucleo e immagine', d: 2,
  t: r`(Lezione 6.) Sia $L:\R^{3}\to\R^{3}$, $L(x,y,z)=(x+y,\ x+y+z,\ x+y-z)$. Trovare la matrice $A$ con $L=L_A$, una base di $\ker L$ e una di $\Imag L$, un'equazione cartesiana di $\Imag L$. $L$ è iniettiva? Suriettiva?`,
  hints: [ r`Le colonne di $A$ sono $L(1,0,0)$, $L(0,1,0)$, $L(0,0,1)$.`,
           r`$\Imag L=\operatorname{Col}(A)$: togli le colonne che sono combinazione delle altre.`,
           r`Per il nucleo risolvi $A\vx=\vzero$. Il conto finale deve rispettare rango + nullità.` ],
  sol: r`<strong>Matrice.</strong> $$A=\begin{bmatrix}1&1&0\\1&1&1\\1&1&-1\end{bmatrix}$$
<strong>Nucleo.</strong> Da $x+y=0$ e $x+y+z=0$ segue $z=0$ e $y=-x$ (la terza equazione è allora automatica):
$$\ker L=\operatorname{span}\{(1,-1,0)\},\qquad\dim\ker L=1.$$
<strong>Immagine.</strong> Le colonne sono $(1,1,1)$, $(1,1,1)$, $(0,1,-1)$: la seconda ripete la prima, la terza non è multipla della prima. Base:
$$\Imag L=\operatorname{span}\{(1,1,1),\,(0,1,-1)\},\qquad r(L)=2.$$
<strong>Equazione cartesiana di $\Imag L$.</strong> Un vettore generico è $a(1,1,1)+b(0,1,-1)=(a,\ a+b,\ a-b)$; vale $Y+Z=2a=2X$, cioè
$$\boxed{\Imag L:\ -2X+Y+Z=0}$$
Controllo: $(1,1,1)$ dà $-2+1+1=0$ ✓, $(0,1,-1)$ dà $0$ ✓.<br><br>
<strong>Conclusioni.</strong> $\ker L\ne\{\vzero\}$: <strong>non iniettiva</strong>. $\Imag L$ è un piano, non tutto $\R^{3}$ (per esempio $(1,0,0)$ dà $-2\ne0$): <strong>non suriettiva</strong>.<br><br>
<strong>Controllo finale:</strong> $r(L)+\dim\ker L=2+1=3=\dim\R^{3}$ ✓. $\blacksquare$` },

{ id: 'G5.3', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Lezione 6.) Mostrare che $\vv_1=(1,2,3)$, $\vv_2=(1,1,1)$, $\vv_3=(3,2,1)$ sono linearmente dipendenti e trovare una relazione esplicita $c_1\vv_1+c_2\vv_2+c_3\vv_3=\vzero$. Verificare poi che sono a due a due indipendenti.`,
  hints: [ r`Metti i vettori come <strong>colonne</strong> di una matrice e riducila a scala: il rango dice se sono dipendenti.`,
           r`Le combinazioni nulle sono le soluzioni di $A\mathbf c=\vzero$: la stessa riduzione dà anche i coefficienti.`,
           r`Due vettori sono dipendenti solo se proporzionali.` ],
  sol: r`<strong>Riduzione.</strong>
$$\begin{bmatrix}1&1&3\\2&1&2\\3&1&1\end{bmatrix}\xrightarrow[R_3-3R_1]{R_2-2R_1}\begin{bmatrix}1&1&3\\0&-1&-4\\0&-2&-8\end{bmatrix}\xrightarrow{R_3-2R_2}\begin{bmatrix}1&1&3\\0&-1&-4\\0&0&0\end{bmatrix}$$
Rango $2\lt3$: i tre vettori sono <strong>dipendenti</strong>.<br><br>
<strong>Relazione.</strong> $c_3=t$ libera; $-c_2-4c_3=0$ dà $c_2=-4t$; $c_1+c_2+3c_3=0$ dà $c_1=4t-3t=t$. Con $t=1$:
$$\boxed{\vv_1-4\vv_2+\vv_3=\vzero}$$
<strong>Controllo:</strong> $(1-4+3,\ 2-4+2,\ 3-4+1)=(0,0,0)$ ✓. Equivalentemente $\vv_3=-\vv_1+4\vv_2$.<br><br>
<strong>A due a due.</strong> $(1,2,3)$ e $(1,1,1)$: $\tfrac11\ne\tfrac21$. $(1,2,3)$ e $(3,2,1)$: $\tfrac31\ne\tfrac22$. $(1,1,1)$ e $(3,2,1)$: $\tfrac31\ne\tfrac21$. Nessuna coppia è proporzionale.<br><br>
<strong>Morale:</strong> con tre o più vettori «nessuno è multiplo di un altro» <em>non</em> implica l'indipendenza. Serve il rango. $\blacksquare$` },

{ id: 'G5.4', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Lezione 6.) In $P_2$ siano $q_1=x^{2}-x+1$, $q_2=x^{2}+x-1$, $q_3=x^{2}+x+1$. (a) Mostrare che sono indipendenti. (b) Dedurre che sono una base di $P_2$. (c) Scrivere $1$ e $x^{2}$ come loro combinazioni lineari.`,
  hints: [ r`Passa alle coordinate rispetto a $(1,x,x^{2})$: $q_1\mapsto(1,-1,1)$, e così via.`,
           r`Per (b) usa il teorema delle condizioni di base: quanto vale $\dim P_2$?`,
           r`Per (c) prova a sottrarre e a sommare $q_2$ e $q_3$, e poi $q_1$ e $q_2$.` ],
  sol: r`<strong>(a)</strong> Coordinate rispetto a $(1,x,x^{2})$: $q_1\mapsto(1,-1,1)$, $q_2\mapsto(-1,1,1)$, $q_3\mapsto(1,1,1)$. Per la Proposizione 2 basta studiare questi vettori:
$$\det\begin{bmatrix}1&-1&1\\-1&1&1\\1&1&1\end{bmatrix}=1(1-1)+1(-1-1)+1(-1-1)=-4\ne0.$$
Rango $3$: $q_1,q_2,q_3$ sono <strong>indipendenti</strong>.<br><br>
<strong>(b)</strong> Sono $3$ vettori indipendenti e $\dim P_2=3$: per la condizione (b) del Teorema 2 sono una <strong>base</strong>.<br><br>
<strong>(c)</strong> $q_3-q_2=(x^{2}+x+1)-(x^{2}+x-1)=2$, quindi
$$1=-\tfrac12q_2+\tfrac12q_3.$$
$q_1+q_2=2x^{2}$, quindi
$$x^{2}=\tfrac12q_1+\tfrac12q_2.$$
<strong>Controllo:</strong> $\tfrac12(x^{2}-x+1)+\tfrac12(x^{2}+x-1)=x^{2}$ ✓. Le coordinate di $x^{2}$ rispetto alla base $(q_1,q_2,q_3)$ sono quindi $\left(\tfrac12,\tfrac12,0\right)$. $\blacksquare$` },

{ id: 'G5.5', sez: 5, tema: 'Dipendenza lineare', d: 3,
  t: r`(Lezione 6.) Dimostrare che $\cos x$, $\cos2x$, $\sin x$ sono linearmente indipendenti, in due modi: (a) con l'applicazione lineare $L(f)=\big(f(0),f'(0),f''(0)\big)$; (b) direttamente dalla definizione, valutando in alcuni punti.`,
  hints: [ r`(a) Calcola $L$ sulle tre funzioni e usa la Proposizione 3 nella forma contronominale.`,
           r`$(\cos2x)''=-4\cos2x$.`,
           r`(b) Se $c_1\cos x+c_2\cos2x+c_3\sin x=0$ per <em>ogni</em> $x$, vale in particolare per $x=0$, $\tfrac\pi2$, $\pi$.` ],
  sol: r`<strong>(a)</strong> Derivate: $(\cos x)'=-\sin x$, $(\cos x)''=-\cos x$; $(\cos2x)'=-2\sin2x$, $(\cos2x)''=-4\cos2x$; $(\sin x)'=\cos x$, $(\sin x)''=-\sin x$. In $0$:
$$L(\cos x)=(1,0,-1),\qquad L(\cos2x)=(1,0,-4),\qquad L(\sin x)=(0,1,0).$$
$$\det\begin{bmatrix}1&1&0\\0&0&1\\-1&-4&0\end{bmatrix}=1\cdot(0+4)-1\cdot(0+1)=3\ne0.$$
Le immagini sono indipendenti; per la Proposizione 3 (le lineari conservano la dipendenza), se le tre funzioni fossero dipendenti lo sarebbero anche le immagini. Quindi sono <strong>indipendenti</strong>.<br><br>
<strong>(b)</strong> Sia $c_1\cos x+c_2\cos2x+c_3\sin x=0$ per ogni $x$.
<br>$x=0$: $c_1+c_2=0$. &nbsp; $x=\tfrac\pi2$: $-c_2+c_3=0$. &nbsp; $x=\pi$: $-c_1+c_2=0$.
<br>Dalla prima e dalla terza $c_1=c_2=0$, e dalla seconda $c_3=0$. ✓
$$\boxed{\cos x,\ \cos2x,\ \sin x\ \text{indipendenti}}$$
<strong>Attenzione:</strong> nel metodo (b) i punti servono a dimostrare l'<em>indipendenza</em> (si trova solo la soluzione banale). Se invece si trovasse una soluzione non banale su pochi punti, questo <em>non</em> proverebbe la dipendenza: l'identità deve valere per ogni $x$. $\blacksquare$` },

{ id: 'G5.6', sez: 5, tema: 'Basi di nucleo e span', d: 2,
  t: r`(Lezione 6.) Sia $A=\begin{bmatrix}1&2&3&4\\2&4&5&9\end{bmatrix}$. Trovare una base di $\ker A$ e una di $\operatorname{Col}(A)$, e verificare il teorema di rango + nullità.`,
  hints: [ r`Riduci a scala: dove cadono i pivot? Quali incognite sono libere?`,
           r`Per il nucleo: un vettore per ogni incognita libera, con $1$ in quella posizione e $0$ nelle altre libere.`,
           r`Per $\operatorname{Col}(A)$ prendi le colonne della matrice <strong>di partenza</strong> nelle posizioni dei pivot.` ],
  sol: r`<strong>Riduzione.</strong> $R_2\to R_2-2R_1$:
$$\begin{bmatrix}1&2&3&4\\0&0&-1&1\end{bmatrix}$$
Pivot nelle colonne $1$ e $3$; libere $x_2=t$, $x_4=s$.<br><br>
<strong>Nucleo.</strong> $-x_3+x_4=0\Rightarrow x_3=s$; $x_1=-2t-3s-4s=-2t-7s$:
$$\vx=t(-2,1,0,0)+s(-7,0,1,1),\qquad \ker A=\operatorname{span}\{(-2,1,0,0),\,(-7,0,1,1)\}.$$
I due vettori sono indipendenti (nelle posizioni $2$ e $4$ hanno $(1,0)$ e $(0,1)$): base, $\dim\ker A=2$.<br>
<strong>Controllo:</strong> $A(-2,1,0,0)^{T}=(-2+2,\ -4+4)=\vzero$ ✓; $A(-7,0,1,1)^{T}=(-7+3+4,\ -14+5+9)=\vzero$ ✓.<br><br>
<strong>Colonne.</strong> Base di $\operatorname{Col}(A)$: le colonne $1$ e $3$ di $A$, cioè $(1,2)$ e $(3,5)$. Sono indipendenti ($\det=5-6=-1\ne0$), quindi $\operatorname{Col}(A)=\R^{2}$ e $r(A)=2$.<br><br>
<strong>Rango + nullità:</strong> $r(A)+\dim\ker A=2+2=4=n$ ✓. $\blacksquare$` },

{ id: 'G5.7', sez: 5, tema: 'Nucleo e immagine', d: 3,
  t: r`(Lezione 6.) Sia $L:P_2\to\R^{3}$, $L(p)=\big(p(0),\ p'(1),\ p''(0)+2p(1)\big)$.
<br>(a) Trovare una base di $\Imag L$. (b) Stabilire se $(-1,1,0)$ e $(1,1,1)$ stanno in $\Imag L$. (c) Trovare una base di $\ker L$. (d) $L$ è iniettiva? Suriettiva?`,
  hints: [ r`Calcola $L(1)$, $L(x)$, $L(x^{2})$: l'immagine è il loro span.`,
           r`Un elemento dell'immagine è $aL(1)+bL(x)+cL(x^{2})$. Che forma ha?`,
           r`Per il nucleo scrivi $p=a+bx+cx^{2}$ e imponi $L(p)=\vzero$.` ],
  sol: r`<strong>(a)</strong> $L(1)=(1,0,2)$, $L(x)=(0,1,2)$, $L(x^{2})=(0,2,4)$ (infatti $(x^{2})'=2x$ vale $2$ in $1$, e $(x^{2})''=2$). Poiché $L(x^{2})=2L(x)$:
$$\Imag L=\operatorname{span}\{(1,0,2),\,(0,1,2)\},\qquad\dim\Imag L=2.$$
<strong>(b)</strong> Gli elementi di $\Imag L$ sono $a(1,0,2)+b(0,1,2)=(a,\ b,\ 2a+2b)$.
<br>$(-1,1,0)$: $a=-1$, $b=1$, $2a+2b=0$ ✓. Sta in $\Imag L$, con coordinate $(-1,1)$.
<br>$(1,1,1)$: $a=b=1$, ma $2a+2b=4\ne1$. <strong>Non</strong> sta in $\Imag L$.<br><br>
<strong>(c)</strong> $L(a+bx+cx^{2})=(a,\ b+2c,\ 2a+2b+4c)=\vzero$ dà $a=0$, $b=-2c$:
$$\ker L=\operatorname{span}\{x^{2}-2x\},\qquad\dim\ker L=1.$$
<strong>Controllo:</strong> $q=x^{2}-2x$: $q(0)=0$, $q'(1)=2-2=0$, $q''(0)+2q(1)=2+2(-1)=0$ ✓.<br><br>
<strong>(d)</strong> $\ker L\ne\{\vzero\}$: non iniettiva. $\dim\Imag L=2\lt3$: non suriettiva.
<br><strong>Controllo finale:</strong> $2+1=3=\dim P_2$ ✓ (rango + nullità). $\blacksquare$` },

{ id: 'G5.8', sez: 5, tema: 'Rango e nullità', d: 2,
  t: r`(Lezione 6.) (a) Sia $A=\begin{bmatrix}1&1&1&1\\1&2&2&2\\1&2&3&3\end{bmatrix}$: calcolare $r(A)$, $\dim\ker A$ e una base del nucleo. (b) Sia $L:P_2\to\R$, $L(p)=\int_0^1p(x)\dd x$: calcolare $r(L)$, $\dim\ker L$ e una base di $\ker L$.`,
  hints: [ r`(a) Riduci a scala e conta i pivot; la nullità viene da $n-r$.`,
           r`(b) Calcola $L(a+bx+cx^{2})$. Un'applicazione lineare non nulla verso $\R$ che rango può avere?`,
           r`(b) Per il nucleo: $a=-\tfrac b2-\tfrac c3$, con $b$ e $c$ liberi.` ],
  sol: r`<strong>(a)</strong>
$$A\xrightarrow[R_3-R_1]{R_2-R_1}\begin{bmatrix}1&1&1&1\\0&1&1&1\\0&1&2&2\end{bmatrix}\xrightarrow{R_3-R_2}\begin{bmatrix}1&1&1&1\\0&1&1&1\\0&0&1&1\end{bmatrix}$$
Tre pivot: $r(A)=3$, quindi $\dim\ker A=4-3=1$. Con $x_4=t$: $x_3=-t$, $x_2=-x_3-x_4=0$, $x_1=-x_2-x_3-x_4=0$:
$$\ker A=\operatorname{span}\{(0,0,-1,1)\}.$$
Controllo: le tre righe di $A$ applicate a $(0,0,-1,1)$ danno $-1+1=0$, $-2+2=0$, $-3+3=0$ ✓.<br><br>
<strong>(b)</strong> $L(a+bx+cx^{2})=a+\tfrac b2+\tfrac c3$. $L(1)=1\ne0$, quindi $\Imag L=\R$ e $r(L)=1$; per rango + nullità $\dim\ker L=3-1=2$. Il nucleo è $a=-\tfrac b2-\tfrac c3$:
$$p=b\left(x-\tfrac12\right)+c\left(x^{2}-\tfrac13\right),\qquad \ker L=\operatorname{span}\left\{-\tfrac12+x,\ -\tfrac13+x^{2}\right\}.$$
<strong>Controllo:</strong> $\int_0^1\left(x-\tfrac12\right)\dd x=\tfrac12-\tfrac12=0$ ✓, $\int_0^1\left(x^{2}-\tfrac13\right)\dd x=\tfrac13-\tfrac13=0$ ✓; i due polinomi hanno gradi diversi, quindi sono indipendenti. $\blacksquare$` },

{ id: 'G5.9', sez: 5, tema: 'Rette e piani', d: 2,
  t: r`(Lezione 6.) Sia $\Pi$ il piano $x=-1+t$, $y=2t+s$, $z=1-s$. (a) Stabilire se $P_1(1,2,3)$ e $P_2(3,2,1)$ stanno in $\Pi$, anche con il criterio del rango. (b) Trovare un'equazione cartesiana di $\Pi$.`,
  hints: [ r`(a) $x$ e $z$ determinano subito $t$ e $s$; la $y$ fa da controllo.`,
           r`Col rango: $P\in\Pi$ se e solo se $A\binom ts=\overrightarrow{OP}-\mathbf r_0$ è compatibile, con le colonne di $A$ uguali ai vettori direzione.`,
           r`(b) Elimina i parametri: $t=x+1$, $s=1-z$, e sostituisci nella $y$.` ],
  sol: r`<strong>(a) Direttamente.</strong> $P_1$: $t=1+1=2$, $s=1-3=-2$, e $y=2\cdot2-2=2$ ✓: $P_1\in\Pi$. $P_2$: $t=4$, $s=0$, ma $y=8\ne2$: $P_2\notin\Pi$.<br><br>
<strong>Col rango.</strong> $\mathbf r_0=(-1,0,1)$, $A=\begin{bmatrix}1&0\\2&1\\0&-1\end{bmatrix}$, $\vb_1=(2,2,2)$, $\vb_2=(4,2,0)$.
$$[A|\vb_1]\to\left[\begin{array}{cc|c}1&0&2\\0&1&-2\\0&0&0\end{array}\right],\qquad [A|\vb_2]\to\left[\begin{array}{cc|c}1&0&4\\0&1&-6\\0&0&-6\end{array}\right]$$
Nel primo caso $r=2=r(A)$: compatibile, con $t=2$, $s=-2$ ✓. Nel secondo compare uno 0-pivot, $r=3\ne2$: incompatibile.<br><br>
<strong>(b)</strong> Da $t=x+1$ e $s=1-z$: $y=2(x+1)+(1-z)$, cioè
$$\boxed{-2x+y+z=3}$$
<strong>Controllo:</strong> $\mathbf r_0$: $2+0+1=3$ ✓; i vettori direzione $(1,2,0)$ e $(0,1,-1)$ danno $0$ ✓; $P_1$: $-2+2+3=3$ ✓; $P_2$: $-6+2+1=-3\ne3$ ✓. $\blacksquare$` },

{ id: 'G5.10', sez: 5, tema: 'Rette e piani', d: 2,
  t: r`(Lezione 5.) (a) Scrivere in forma parametrica la retta $r:\ x+y+z=3,\ x-y+2z=2$. (b) Scrivere in forma cartesiana la retta $s:\ x=-1+t,\ y=2t,\ z=1+3t$.`,
  hints: [ r`(a) Riduci il sistema a scala: una incognita resta libera e fa da parametro.`,
           r`(b) Cerca i vettori $\vu$ ortogonali al vettore direzione $(1,2,3)$: sono le righe della matrice dei coefficienti.`,
           r`(b) Le costanti si calcolano sul punto $(-1,0,1)$ e si controllano su un secondo punto.` ],
  sol: r`<strong>(a)</strong> $R_2\to R_2-R_1$: $\ x+y+z=3,\ -2y+z=-1$. Con $z=t$: $y=\tfrac12+\tfrac t2$, $x=3-y-z=\tfrac52-\tfrac32t$.
$$r:\ (x,y,z)=\left(\tfrac52,\tfrac12,0\right)+t\left(-\tfrac32,\tfrac12,1\right)$$
<strong>Controllo:</strong> il punto soddisfa $3=3$ e $\tfrac52-\tfrac12=2$ ✓; il vettore direzione annulla entrambi i primi membri ✓.<br><br>
<strong>(b)</strong> Vettore direzione $(1,2,3)$. Le $\vu$ con $u_1+2u_2+3u_3=0$ sono $t(-2,1,0)+s(-3,0,1)$. Righe $(-2,1,0)$ e $(-3,0,1)$; costanti sul punto $(-1,0,1)$:
$$s:\ \begin{cases}-2x+y=2\\-3x+z=4\end{cases}$$
<strong>Controllo</strong> su un secondo punto, $t=1$: $(0,2,4)$ dà $0+2=2$ ✓ e $0+4=4$ ✓. Sono le costanti corrette in arancione dal prof negli appunti. $\blacksquare$` },

{ id: 'G5.11', sez: 5, tema: 'Rette e piani', d: 1,
  t: r`(Lezione 5.) Scrivere in forma parametrica il piano $x+2y-3z=4$ e trovarne tre punti non allineati.`,
  hints: [ r`Ricava $x$ in funzione di $y$ e $z$, e chiama $y=t$, $z=s$.`,
           r`Tre punti comodi: $(t,s)=(0,0)$, $(1,0)$, $(0,1)$.` ],
  sol: r`$x=4-2y+3z$; con $y=t$, $z=s$:
$$(x,y,z)=(4-2t+3s,\ t,\ s)=(4,0,0)+t(-2,1,0)+s(3,0,1).$$
Punti: $O_\Pi(4,0,0)$, $A(2,1,0)$, $B(7,0,1)$. Non sono allineati perché $\overrightarrow{O_\Pi A}=(-2,1,0)$ e $\overrightarrow{O_\Pi B}=(3,0,1)$ non sono proporzionali.<br><br>
<strong>Controllo:</strong> $4=4$ ✓, $2+2-0=4$ ✓, $7+0-3=4$ ✓.<br>
<span class="small muted">Negli appunti (p. 61) compare «$4-2t+3t$»: è un refuso per $4-2t+3s$.</span> $\blacksquare$` },

{ id: 'G5.12', sez: 5, tema: 'Cambio di riferimento', d: 3,
  t: r`(Lezione 5.) Si consideri la curva $\Gamma:\ 13x^{2}-10xy+13y^{2}-24x-24y=0$ e il riferimento nuovo con origine $O'\left(\tfrac32,\tfrac32\right)$ e vettori di base $\overrightarrow{O'A'}$, $\overrightarrow{O'B'}$, con $A'(3,3)$, $B'\left(\tfrac12,\tfrac52\right)$.
<br>(a) Scrivere $x,y$ in funzione delle coordinate nuove $x',y'$. (b) Trovare l'equazione di $\Gamma$ nel riferimento nuovo. (c) Dedurre una forma parametrica di $\Gamma$ e i suoi semiassi.`,
  hints: [ r`Le colonne di $S$ sono $\overrightarrow{O'A'}$ e $\overrightarrow{O'B'}$ scritti nelle coordinate vecchie; poi $[x;y]=[x_{O'};y_{O'}]+S[x';y']$.`,
           r`Per sostituire senza fatica usa $s=x+y$ e $d=x-y$: l'equazione diventa $4s^{2}+9d^{2}-24s=0$.`,
           r`Nel riferimento nuovo è una circonferenza: parametrizzala con $\cos t$ e $\sin t$.` ],
  sol: r`<strong>(a)</strong> $\overrightarrow{O'A'}=\left(\tfrac32,\tfrac32\right)$, $\overrightarrow{O'B'}=(-1,1)$, quindi
$$S=\begin{bmatrix}\tfrac32&-1\\[2pt]\tfrac32&1\end{bmatrix},\qquad x=\tfrac32x'-y'+\tfrac32,\qquad y=\tfrac32x'+y'+\tfrac32.$$
<strong>(b)</strong> Con $s=x+y$, $d=x-y$: $x^{2}+y^{2}=\tfrac{s^{2}+d^{2}}2$, $xy=\tfrac{s^{2}-d^{2}}4$, e l'equazione diventa $4s^{2}+9d^{2}-24s=0$. Dalle formule del cambio $s=3x'+3$ e $d=-2y'$:
$$36(x'+1)^{2}+36y'^{2}-72(x'+1)=36\,(x'^{2}+y'^{2}-1)=0\quad\Longrightarrow\quad\boxed{x'^{2}+y'^{2}=1}$$
<strong>(c)</strong> Con $x'=\cos t$, $y'=\sin t$:
$$x=\tfrac32\cos t-\sin t+\tfrac32,\qquad y=\tfrac32\cos t+\sin t+\tfrac32,\qquad t\in[0,2\pi).$$
È un'ellisse di centro $C=O'$; i semiassi sono $CP$ e $CQ$ con $P=A'(3,3)$ e $Q=B'\left(\tfrac12,\tfrac52\right)$, lunghi $\left|\left(\tfrac32,\tfrac32\right)\right|=\tfrac{3\sqrt2}2$ e $|(-1,1)|=\sqrt2$, e ortogonali fra loro ($\tfrac32\cdot(-1)+\tfrac32\cdot1=0$).<br><br>
<strong>Controllo:</strong> $P(3,3)$: $117-90+117-72-72=0$ ✓. $Q\left(\tfrac12,\tfrac52\right)$: $\tfrac{13}4-\tfrac{50}4+\tfrac{325}4-12-60=\tfrac{288}4-72=0$ ✓.<br><br>
<strong>Morale:</strong> $S=R_{\pi/4}\diag\!\left(\tfrac{3\sqrt2}2,\sqrt2\right)$: la circonferenza unitaria viene dilatata lungo gli assi, ruotata di $\tfrac\pi4$ e traslata in $O'$. $\blacksquare$` },

{ id: 'G5.13', sez: 5, tema: 'Applicazioni lineari', d: 1,
  t: r`(Lezione 4.) Sia $L:\R^{2}\to\R^{2}$, $L(x_1,x_2)=(x_2+x_1,\ x_2-x_1)$. Dimostrare che $L$ è biettiva e trovare $L^{-1}$, in due modi: risolvendo $L(\vx)=\vy$ e con la matrice inversa.`,
  hints: [ r`$L(\vx)=\vy$ è un sistema $2\times2$ nelle incognite $x_1,x_2$.`,
           r`Sommando e sottraendo le due equazioni si isola subito $x_2$ e poi $x_1$.`,
           r`Con le matrici: $L=L_A$, e $L_A^{-1}=L_{A^{-1}}$ se $A$ è invertibile.` ],
  sol: r`<strong>Col sistema.</strong> $x_2+x_1=y_1$, $x_2-x_1=y_2$. Sommando: $2x_2=y_1+y_2$; sottraendo: $2x_1=y_1-y_2$. Per ogni $\vy$ c'è una e una sola soluzione, quindi $L$ è biettiva e
$$L^{-1}(y_1,y_2)=\left(\tfrac12(y_1-y_2),\ \tfrac12(y_1+y_2)\right).$$
<strong>Con le matrici.</strong> $A=\begin{bmatrix}1&1\\-1&1\end{bmatrix}$, $\det A=1+1=2\ne0$, quindi $A$ è invertibile e
$$A^{-1}=\frac12\begin{bmatrix}1&-1\\1&1\end{bmatrix},\qquad L^{-1}=L_{A^{-1}}.$$
Le righe di $A^{-1}$ danno proprio $\tfrac12(y_1-y_2)$ e $\tfrac12(y_1+y_2)$ ✓.<br><br>
<strong>Controllo:</strong> $L\big(\tfrac12(y_1-y_2),\tfrac12(y_1+y_2)\big)=\big(\tfrac12(y_1+y_2)+\tfrac12(y_1-y_2),\ \tfrac12(y_1+y_2)-\tfrac12(y_1-y_2)\big)=(y_1,y_2)$ ✓. $\blacksquare$` },

{ id: 'G5.14', sez: 5, tema: 'Matrice rappresentativa', d: 1,
  t: r`(Lezione 4.) Scrivere la matrice rappresentativa (rispetto alle basi canoniche) di:
<br>(a) $L:\R^{2}\to\R^{3}$, $L(x,y)=(x+y,\ x-y,\ 2x)$;
<br>(b) $L:\C^{3}\to\C$, $L(z_1,z_2,z_3)=z_1+i(z_2-z_3)+2z_3$;
<br>(c) l'unica $L:\R^{3}\to\R^{2}$ lineare con $L(\mathbf e_1)=(0,1)$, $L(\mathbf e_2)=(1,1)$, $L(\mathbf e_3)=(3,2)$, e scriverne la formula.`,
  hints: [ r`Le colonne della matrice rappresentativa sono $L(\mathbf e_1),\dots,L(\mathbf e_n)$.`,
           r`Controlla il tipo: con $L:\K^{n}\to\K^{m}$ la matrice è $m\times n$.`,
           r`Per (c) la formula è $L(x,y,z)=A\,(x,y,z)^{T}$.` ],
  sol: r`<strong>(a)</strong> $L(\mathbf e_1)=(1,1,2)$, $L(\mathbf e_2)=(1,-1,0)$:
$$A=\begin{bmatrix}1&1\\1&-1\\2&0\end{bmatrix}\quad(3\times2),\qquad A\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}x+y\\x-y\\2x\end{bmatrix}\ ✓$$
<strong>(b)</strong> $L(\mathbf e_1)=1$, $L(\mathbf e_2)=i$, $L(\mathbf e_3)=-i+2=2-i$:
$$A=\begin{bmatrix}1&i&2-i\end{bmatrix}\quad(1\times3).$$
Controllo: $z_1+iz_2+(2-i)z_3=z_1+i(z_2-z_3)+2z_3$ ✓.<br><br>
<strong>(c)</strong> Le colonne sono le immagini date:
$$A=\begin{bmatrix}0&1&3\\1&1&2\end{bmatrix},\qquad L(x,y,z)=(y+3z,\ x+y+2z).$$
Controllo: $L(0,0,1)=(3,2)$ ✓. $\blacksquare$` },

{ id: 'G5.15', sez: 5, tema: 'Basi e coordinate', d: 2,
  t: r`(Lezione 4.) Verificare che $\vv_1=(1,2)$, $\vv_2=(2,1)$ formano una base $B$ di $\R^{2}$ e trovare le coordinate di un vettore generico $(x,y)$ rispetto a $B$. Quali sono le coordinate di $(3,3)$?`,
  hints: [ r`$B$ è una base di $\R^{2}$ se e solo se $S=[\vv_1|\vv_2]$ è invertibile.`,
           r`Le coordinate sono $\mathbf c=S^{-1}\vx$. Per una $2\times2$: $\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$.` ],
  sol: r`$S=\begin{bmatrix}1&2\\2&1\end{bmatrix}$, $\det S=1-4=-3\ne0$: $S$ è invertibile, quindi $B$ è una base.
$$S^{-1}=-\frac13\begin{bmatrix}1&-2\\-2&1\end{bmatrix}=\frac13\begin{bmatrix}-1&2\\2&-1\end{bmatrix},\qquad \mathbf c=S^{-1}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}\frac{2y-x}3\\[3pt]\frac{2x-y}3\end{bmatrix}.$$
Per $(3,3)$: $\mathbf c=(1,1)$, infatti $(3,3)=\vv_1+\vv_2$ ✓.<br><br>
<strong>Controllo generale:</strong> $\frac{2y-x}3(1,2)+\frac{2x-y}3(2,1)=\left(\frac{2y-x+4x-2y}3,\ \frac{4y-2x+2x-y}3\right)=(x,y)$ ✓. $\blacksquare$` },

{ id: 'G5.16', sez: 5, tema: 'Basi e coordinate', d: 2,
  t: r`(Lezione 4.) (a) $B_1=\{(1,2),(3,6)\}$ è una base di $\R^{2}$? (b) $B_2=\{(1,0,1),(1,2,3),(1,1,1)\}$ è una base di $\R^{3}$? In caso affermativo trovare le coordinate di $\vv=(2,1,4)$ rispetto a $B_2$.`,
  hints: [ r`Metti i vettori in colonna nella matrice $S$: sono una base se e solo se $S$ è invertibile.`,
           r`Per (b) conviene ridurre direttamente la matrice completa $[S\,|\,\vv]$: lo stesso MEG decide l'invertibilità e dà le coordinate.` ],
  sol: r`<strong>(a)</strong> $S=\begin{bmatrix}1&3\\2&6\end{bmatrix}$, $\det S=6-6=0$: non invertibile, $B_1$ <strong>non</strong> è una base. Infatti $(3,6)=3(1,2)$.<br><br>
<strong>(b)</strong>
$$[S|\vv]=\left[\begin{array}{ccc|c}1&1&1&2\\0&2&1&1\\1&3&1&4\end{array}\right]\xrightarrow{R_3-R_1}\left[\begin{array}{ccc|c}1&1&1&2\\0&2&1&1\\0&2&0&2\end{array}\right]\xrightarrow{R_3-R_2}\left[\begin{array}{ccc|c}1&1&1&2\\0&2&1&1\\0&0&-1&1\end{array}\right]$$
Tre pivot: $r(S)=3$, $S$ è invertibile e $B_2$ è una base. Sostituzione all'indietro: $x_3=-1$, $2x_2=1+1$ quindi $x_2=1$, $x_1=2-1+1=2$:
$$\boxed{\mathbf c=(2,1,-1)}$$
<strong>Controllo:</strong> $2(1,0,1)+1(1,2,3)-1(1,1,1)=(2,1,4)$ ✓. $\blacksquare$` },

{ id: 'G5.17', sez: 5, tema: 'Basi e coordinate', d: 2,
  t: r`(Lezione 4.) Stabilire se $q_0=x^{2}$, $q_1=(x+1)^{2}$, $q_2=(x+2)^{2}$ formano una base di $P_2$ e, in caso affermativo, trovare le coordinate di $p=(x-1)^{2}$.`,
  hints: [ r`Traduci tutto in $\R^{3}$ con la mappa delle coordinate rispetto a $\{1,x,x^{2}\}$, che è un isomorfismo.`,
           r`$q_1=1+2x+x^{2}\mapsto(1,2,1)$, $q_2=4+4x+x^{2}\mapsto(4,4,1)$, $p=1-2x+x^{2}\mapsto(1,-2,1)$.`,
           r`Riduci $[\,\tilde q_0|\tilde q_1|\tilde q_2\,|\,\tilde p\,]$.` ],
  sol: r`<strong>Traduzione.</strong> Coordinate rispetto a $\{1,x,x^{2}\}$: $q_0\mapsto(0,0,1)$, $q_1\mapsto(1,2,1)$, $q_2\mapsto(4,4,1)$, $p\mapsto(1,-2,1)$. Poiché la mappa delle coordinate è un isomorfismo, $\{q_0,q_1,q_2\}$ è una base di $P_2$ se e solo se i tre vettori lo sono di $\R^{3}$, e le coordinate di $p$ sono quelle di $(1,-2,1)$.<br><br>
<strong>Riduzione</strong> (scambio $R_1\leftrightarrow R_3$, poi $R_2\leftrightarrow R_3$ e $R_3-2R_2$):
$$\left[\begin{array}{ccc|c}0&1&4&1\\0&2&4&-2\\1&1&1&1\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}1&1&1&1\\0&1&4&1\\0&0&-4&-4\end{array}\right]$$
Tre pivot: è una <strong>base</strong>. Poi $x_3=1$, $x_2=1-4=-3$, $x_1=1+3-1=3$:
$$\boxed{(x-1)^{2}=3q_0-3q_1+q_2}$$
<strong>Controllo:</strong> $3x^{2}-3(x^{2}+2x+1)+(x^{2}+4x+4)=x^{2}-2x+1$ ✓. $\blacksquare$` },

{ id: 'G5.18', sez: 5, tema: 'Matrice rappresentativa', d: 2,
  t: r`(Lezione 4.) Sia $L:P_2\to P_1$, $L(p)=p'$. Scrivere la matrice rappresentativa di $L$ rispetto alle basi $B=\{1,x,x^{2}\}$ e $C=\{1,x\}$, e verificarla su $p=5-3x+7x^{2}$.`,
  hints: [ r`La colonna $j$ contiene le coordinate di $L(\vv_j)$ rispetto a $C$.`,
           r`$L(1)=0$, $L(x)=1$, $L(x^{2})=2x$: scrivile come combinazioni di $1$ e $x$.` ],
  sol: r`$L(1)=0=0\cdot1+0\cdot x$, $L(x)=1=1\cdot1+0\cdot x$, $L(x^{2})=2x=0\cdot1+2\cdot x$:
$$A=M^{B}_{C}(L)=\begin{bmatrix}0&1&0\\0&0&2\end{bmatrix}\quad(2\times3).$$
<strong>Verifica.</strong> $p=5-3x+7x^{2}$ ha coordinate $\mathbf b=(5,-3,7)$, e $A\mathbf b=(-3,\ 14)$. Direttamente: $p'=-3+14x$, con coordinate $(-3,14)$ rispetto a $C$ ✓.<br><br>
<strong>Osservazione:</strong> il tipo è $2\times3$ perché $\dim P_1=2$ e $\dim P_2=3$. $\ker L$ sono le costanti ($\dim1$) e $\Imag L=P_1$ ($\dim2$): $1+2=3$, rango + nullità ✓. $\blacksquare$` },

{ id: 'G5.19', sez: 5, tema: 'Passaggio tra basi', d: 2,
  t: r`(Lezione 5.) Siano $B=\{(1,2),(2,1)\}$ e $\tilde B=\{(1,1),(1,-1)\}$. Se $(c_1,c_2)$ sono le coordinate di $\vx$ rispetto a $B$, quali sono quelle rispetto a $\tilde B$?`,
  hints: [ r`Scrivi $\tilde\vv_1$ e $\tilde\vv_2$ come combinazioni di $\vv_1,\vv_2$: i coefficienti sono le colonne di $S$.`,
           r`$\vv_1+\vv_2=(3,3)$ e $\vv_2-\vv_1=(1,-1)$.`,
           r`Le coordinate nuove sono $\tilde{\mathbf c}=S^{-1}\mathbf c$.` ],
  sol: r`$\tilde\vv_1=(1,1)=\tfrac13(\vv_1+\vv_2)$ e $\tilde\vv_2=(1,-1)=\vv_2-\vv_1$, quindi
$$S=\begin{bmatrix}\tfrac13&-1\\[2pt]\tfrac13&1\end{bmatrix},\qquad\det S=\tfrac13+\tfrac13=\tfrac23,\qquad S^{-1}=\tfrac32\begin{bmatrix}1&1\\-\tfrac13&\tfrac13\end{bmatrix}=\begin{bmatrix}\tfrac32&\tfrac32\\[2pt]-\tfrac12&\tfrac12\end{bmatrix}.$$
$$\boxed{\tilde c_1=\tfrac32(c_1+c_2),\qquad\tilde c_2=\tfrac12(c_2-c_1)}$$
<strong>Controllo diretto:</strong> $\vx=c_1\vv_1+c_2\vv_2=(c_1+2c_2,\ 2c_1+c_2)$. Rispetto a $\tilde B$, $\tilde c_1=\frac{x_1+x_2}2=\frac{3c_1+3c_2}2$ ✓ e $\tilde c_2=\frac{x_1-x_2}2=\frac{c_2-c_1}2$ ✓. $\blacksquare$` },

{ id: 'G5.20', sez: 5, tema: 'Passaggio tra basi', d: 2,
  t: r`(Lezione 5.) $L:\R^{3}\to\R^{2}$ ha matrice $A=\begin{bmatrix}1&3&5\\2&4&6\end{bmatrix}$ rispetto alle basi canoniche. Trovare la matrice rappresentativa rispetto alla base canonica nel codominio e alla base $\vv_1=(-3,3,-1)$, $\vv_2=(2,1,-1)$, $\vv_3=(1,-2,1)$ nel dominio.`,
  hints: [ r`Usa $\tilde A=S_W^{-1}AS_V$: chi sono $S_V$ e $S_W$?`,
           r`Nel codominio la base non cambia, quindi $S_W=I_2$.`,
           r`$S_V=[\vv_1|\vv_2|\vv_3]$; ogni colonna di $AS_V$ è $A\vv_j$.` ],
  sol: r`$S_W=I_2$ e $S_V=\begin{bmatrix}-3&2&1\\3&1&-2\\-1&-1&1\end{bmatrix}$, quindi
$$\tilde A=AS_V=\begin{bmatrix}1&3&5\\2&4&6\end{bmatrix}\begin{bmatrix}-3&2&1\\3&1&-2\\-1&-1&1\end{bmatrix}=\begin{bmatrix}1&0&0\\0&2&0\end{bmatrix}.$$
Conti: $A\vv_1=(-3+9-5,\ -6+12-6)=(1,0)$; $A\vv_2=(2+3-5,\ 4+4-6)=(0,2)$; $A\vv_3=(1-6+5,\ 2-8+6)=(0,0)$.<br><br>
<strong>Lettura:</strong> nelle coordinate $(b_1,b_2,b_3)$ rispetto alla nuova base, $L(\vx)=(b_1,\,2b_2)$; in particolare $\vv_3\in\ker L$.<br>
<strong>Controllo:</strong> $S_V$ è invertibile (rango $3$), quindi $\{\vv_1,\vv_2,\vv_3\}$ è davvero una base. $\blacksquare$` },

{ id: 'G5.21', sez: 5, tema: 'Cambio di riferimento', d: 2,
  t: r`(Lezione 5.) Il riferimento cartesiano $(O,\vec u,\vec v)$ viene ruotato di $\theta=\tfrac\pi4$ in senso antiorario attorno a $O$. Quali sono le coordinate nuove del punto $P$ di coordinate vecchie $(2,0)$? Verificare tornando indietro.`,
  hints: [ r`$[x;y]=S[x';y']$ con $S=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$; quindi $[x';y']=S^{-1}[x;y]$.`,
           r`$S^{-1}$ si ottiene da $S$ sostituendo $-\theta$ a $\theta$.` ],
  sol: r`$S^{-1}=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$, e con $\theta=\tfrac\pi4$ ($\cos=\sin=\tfrac{\sqrt2}2$):
$$\begin{bmatrix}x'\\y'\end{bmatrix}=\frac{\sqrt2}2\begin{bmatrix}1&1\\-1&1\end{bmatrix}\begin{bmatrix}2\\0\end{bmatrix}=\begin{bmatrix}\sqrt2\\-\sqrt2\end{bmatrix}.$$
<strong>Controllo:</strong> $S[\sqrt2;-\sqrt2]=\frac{\sqrt2}2\big(\sqrt2+\sqrt2,\ \sqrt2-\sqrt2\big)=(2,0)$ ✓. Anche la distanza da $O$ si conserva: $\sqrt{2+2}=2$ ✓.<br><br>
<strong>Lettura geometrica:</strong> gli assi ruotano di $45°$ in senso antiorario, quindi il punto, fermo, appare ruotato di $45°$ in senso <em>orario</em> rispetto agli assi nuovi: $y'\lt0$. $\blacksquare$` },

{ id: 'G5.22', sez: 5, tema: 'Passaggio tra basi', d: 3,
  t: r`(Lezione 5.) Sia $A=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$, vista come matrice di $L_{\C}:\C^{2}\to\C^{2}$. Con la base $\{(1,i),(1,-i)\}$ sia nel dominio sia nel codominio, calcolare la nuova matrice rappresentativa.`,
  hints: [ r`$S=\begin{bmatrix}1&1\\i&-i\end{bmatrix}$ e $\tilde A=S^{-1}AS$.`,
           r`$\det S=-i-i=-2i$, quindi $S^{-1}=\frac1{-2i}\begin{bmatrix}-i&-1\\-i&1\end{bmatrix}$.`,
           r`$\cos\theta\mp i\sin\theta=e^{\mp i\theta}$. Conviene calcolare prima $A$ per le colonne di $S$.` ],
  sol: r`$S^{-1}=\frac1{-2i}\begin{bmatrix}-i&-1\\-i&1\end{bmatrix}=\frac12\begin{bmatrix}1&-i\\1&i\end{bmatrix}$ (moltiplica per $\frac{i}{i}$: $\frac{-1}{-2i}=\frac1{2i}=-\frac i2$).<br><br>
<strong>$A$ sulle colonne di $S$:</strong>
$$A\begin{bmatrix}1\\i\end{bmatrix}=\begin{bmatrix}\cos\theta-i\sin\theta\\\sin\theta+i\cos\theta\end{bmatrix}=e^{-i\theta}\begin{bmatrix}1\\i\end{bmatrix},\qquad A\begin{bmatrix}1\\-i\end{bmatrix}=e^{i\theta}\begin{bmatrix}1\\-i\end{bmatrix}$$
(per la seconda componente: $i\,e^{-i\theta}=i\cos\theta+\sin\theta$ ✓). Quindi $AS=S\,\diag(e^{-i\theta},e^{i\theta})$ e
$$\boxed{\tilde A=S^{-1}AS=\begin{bmatrix}e^{-i\theta}&0\\0&e^{i\theta}\end{bmatrix}}$$
<strong>Controllo</strong> con il calcolo del prof: $\frac12\big(e^{-i\theta}(1+(-i)i)\big)=\frac12e^{-i\theta}\cdot2=e^{-i\theta}$ e $\frac12e^{-i\theta}(1+(-i)(-i))=0$ ✓.<br><br>
<strong>Morale:</strong> su $\R$ una rotazione non ha direzioni invarianti, su $\C$ sì: $(1,\pm i)$. È la prima apparizione degli autovettori. $\blacksquare$` },

{ id: 'G5.23', sez: 5, tema: 'Basi e coordinate', d: 1,
  t: r`(Lezione 4.) Mostrare che $q_1=x^{2}-x+1$, $q_2=x^{2}+x+1$ non sono una base di $P_2$, e che nemmeno $1,\ x,\ x^{2},\ q_1$ lo sono. Che cosa va storto nei due casi?`,
  hints: [ r`Per il primo caso cerca un polinomio che non si scrive come $\alpha q_1+\beta q_2$: prova $2x+1$.`,
           r`Per il secondo cerca un polinomio con <em>due</em> scritture diverse: prova $x^{2}+1$.` ],
  sol: r`<strong>Troppo pochi.</strong> $\alpha q_1+\beta q_2=(\alpha+\beta)x^{2}+(\beta-\alpha)x+(\alpha+\beta)$. Per ottenere $2x+1$ servirebbe $\alpha+\beta=0$ (coefficiente di $x^{2}$) e $\alpha+\beta=1$ (termine noto): contraddizione. Manca l'<strong>esistenza</strong> della scrittura.<br><br>
<strong>Troppi.</strong> $x^{2}+1=1\cdot x^{2}+1\cdot1=1\cdot q_1+1\cdot x$: due scritture diverse dello stesso polinomio. Manca l'<strong>unicità</strong>.<br><br>
<strong>Controllo:</strong> $q_1+x=x^{2}-x+1+x=x^{2}+1$ ✓. Coerente con $\dim P_2=3$: due vettori sono pochi, quattro sono troppi. $\blacksquare$` },

{ id: 'G5.24', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Esercitazione del 7 ottobre.) Determinare $k\in\R$ tale che $\vv_1=(0,1,1,2)$, $\vv_2=(-1,0,1,2)$, $\vv_3=(1,2,k,k+1)$ siano linearmente indipendenti. Per i valori esclusi, scrivere una relazione di dipendenza.`,
  hints: [ r`Sono indipendenti se e solo se la matrice che li contiene ha rango $3$ (righe o colonne, per il teorema sul rango è lo stesso).`,
           r`Il tutor li mette come righe e porta in cima $\vv_2$, che ha il primo elemento non nullo.`,
           r`Alla fine resta una riga $(0,0,k-1,k-1)$.` ],
  sol: r`<strong>Col MEG</strong>, vettori come righe ($R_1\leftrightarrow R_2$, poi $R_1\to-R_1$):
$$\begin{bmatrix}1&0&-1&-2\\0&1&1&2\\1&2&k&k+1\end{bmatrix}\xrightarrow{R_3-R_1}\begin{bmatrix}1&0&-1&-2\\0&1&1&2\\0&2&k+1&k+3\end{bmatrix}\xrightarrow{R_3-2R_2}\begin{bmatrix}1&0&-1&-2\\0&1&1&2\\0&0&k-1&k-1\end{bmatrix}$$
Tre pivot $\iff k-1\ne0$:
$$\boxed{\vv_1,\vv_2,\vv_3\ \text{indipendenti}\iff k\ne1}$$
<strong>Per $k=1$:</strong> $\vv_3=(1,2,1,2)$ e cerchiamo $\vv_3=a\vv_1+b\vv_2=(-b,\ a,\ a+b,\ 2a+2b)$: $b=-1$, $a=2$, e le ultime due componenti tornano ($1$ e $2$). Quindi
$$2\vv_1-\vv_2-\vv_3=\vzero.$$
<strong>Controllo:</strong> $2(0,1,1,2)-(-1,0,1,2)=(1,2,1,2)$ ✓.<br><br>
<strong>Il metodo dei minori del tutor.</strong> Nell'esercitazione il rango si calcola anche con il <a href="sezioni/8-determinanti.html#kronecker">teorema di Kronecker</a>, che il prof ha poi trattato nella Lezione 9: il minore $\begin{vmatrix}0&1\\-1&0\end{vmatrix}=1\ne0$ dà rango $\ge2$; orlandolo con la terza riga e la terza colonna si ottiene $k-1$; per $k=1$ anche l'orlato con la quarta colonna vale $0$, quindi il rango è $2$. Stessa conclusione. $\blacksquare$` },

{ id: 'G5.25', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Esercitazione del 14 ottobre, tema del 2021.) In $\M_{\R}(2,2)$ si considerino $A=\begin{bmatrix}h&0\\-2&1\end{bmatrix}$, $B=\begin{bmatrix}h&3h\\1&h\end{bmatrix}$, $C=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, con $h\in\R$. Determinare $h$ in modo che siano linearmente dipendenti.`,
  hints: [ r`Scrivi $xA+yB+zC=O$ entrata per entrata: quattro equazioni in tre incognite.`,
           r`Servono soluzioni non banali (il tutor le chiama <em>autosoluzioni</em>), cioè rango della matrice dei coefficienti minore di $3$.`,
           r`Con Kronecker: il minore di righe 2, 4 e colonne 1, 3 vale $-2$. Orlalo.`,
           r`Con il MEG: dopo le prime operazioni confronta le righe $(0,3h,2)$ e $(0,2h+1,2)$. Basta sottrarle.` ],
  sol: r`$xA+yB+zC=O$ equivale a $H(x,y,z)^{T}=\underline0$ con
$$H=\begin{bmatrix}h&h&1\\0&3h&2\\-2&1&0\\1&h&1\end{bmatrix}.$$
Le matrici sono dipendenti $\iff r(H)\lt3$.<br><br>
<strong>Con Kronecker.</strong> Il minore di righe 2, 4 e colonne 1, 3 vale $\begin{vmatrix}0&2\\1&1\end{vmatrix}=-2\ne0$, quindi $r(H)\ge2$. I suoi due orlati sono
$$\begin{vmatrix}0&3h&2\\-2&1&0\\1&h&1\end{vmatrix}=2h-2,\qquad\begin{vmatrix}h&h&1\\0&3h&2\\1&h&1\end{vmatrix}=h(h-1).$$
Si annullano entrambi solo per $h=1$. Quindi $r(H)=2$ se $h=1$, e $r(H)=3$ altrimenti.<br><br>
<strong>Con il MEG.</strong> Con scambi di righe, $R_3\to2R_3+R_1$ e $R_4\to2R_4+hR_1$ si arriva a righe $(-2,1,0)$, $(0,3h,2)$, $(0,2h+1,2)$, $(0,3h,2)$. Con $R_4-R_2$ l'ultima si annulla, e con $R_3-R_2$ la terza diventa $(0,1-h,0)$: rango $3$ se e solo se $h\ne1$.<br><br>
$$\boxed{A,B,C\ \text{dipendenti}\iff h=1}$$
<strong>Controllo:</strong> per $h=1$ si ha $A+2B-3C=O$: le entrate sono $1+2-3$, $0+6-6$, $-2+2-0$, $1+2-3$ ✓.<br>
<span class="small muted">Nell'esercitazione l'orlato «con la prima riga» è scritto con le righe 1, 3, 4, che non contengono la riga 2 del minore di partenza: l'orlato giusto è quello sopra, con le righe 1, 2, 4. Il risultato non cambia. Il tutor poi lascia il MEG a metà, definendolo «più complicato», perché pensa a dividere per $3h$: con $R_3-R_2$ non serve.</span> $\blacksquare$` },

{ id: 'G5.26', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Esercitazione del 14 ottobre.) Per quali $h\in\R$ i polinomi di $P_2$ dati da $P_1(t)=t^{2}$, $P_2(t)=ht-1$, $P_3(t)=2t^{2}+h-1$ sono linearmente dipendenti?`,
  hints: [ r`Scrivi $aP_1+bP_2+cP_3=0$ e raccogli le potenze di $t$.`,
           r`Un polinomio è nullo se e solo se tutti i suoi coefficienti sono nulli.`,
           r`Il sistema è quadrato: servono soluzioni non banali, cioè determinante nullo.` ],
  sol: r`$aP_1+bP_2+cP_3=(a+2c)t^{2}+hb\,t+\big((h-1)c-b\big)$, quindi il sistema omogeneo ha matrice
$$M=\begin{bmatrix}1&0&2\\0&h&0\\0&-1&h-1\end{bmatrix},\qquad|M|=\begin{vmatrix}h&0\\-1&h-1\end{vmatrix}=h(h-1).$$
$$\boxed{\text{dipendenti}\iff h=0\ \text{oppure}\ h=1}$$
Lo stesso col MEG: $R_2\leftrightarrow R_3$ e $R_3\to R_3+hR_2$ danno il pivot $a_{33}=h(h-1)$.<br><br>
<strong>Controllo:</strong> per $h=0$ si ha $P_3=2P_1+P_2$: $2t^{2}-1$ ✓. Per $h=1$ si ha $P_3=2P_1$ ✓. $\blacksquare$` },

{ id: 'G5.27', sez: 5, tema: 'Basi di nucleo e span', d: 1,
  t: r`(Esercitazione del 14 ottobre.) Determinare una base di $V=\{(x,y,x+y,x-y)\in\R^{4}:\ x,y\in\R\}$.`,
  hints: [ r`Separa il vettore generico nella parte con $x$ e in quella con $y$.`,
           r`Controlla che i due generatori siano indipendenti, con un minore o con il MEG.` ],
  sol: r`$(x,y,x+y,x-y)=x(1,0,1,1)+y(0,1,1,-1)$, quindi $V=\operatorname{span}\{\vv_1,\vv_2\}$ con $\vv_1=(1,0,1,1)$, $\vv_2=(0,1,1,-1)$.<br>
In $H=[\vv_1|\vv_2]$ il minore delle prime due righe vale $\begin{vmatrix}1&0\\0&1\end{vmatrix}=1\ne0$, quindi $r(H)=2$: i vettori sono indipendenti e $\{\vv_1,\vv_2\}$ è una base di $V$.<br><br>
<strong>Controllo col MEG:</strong> $R_3-R_1$, $R_4-R_1$, poi $R_3-R_2$, $R_4+R_2$ lasciano due righe non nulle ✓. $\blacksquare$` },

{ id: 'G5.28', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Esercitazione del 14 ottobre.) Stabilire se $A=\begin{bmatrix}1&2\\-1&0\end{bmatrix}$, $B=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$, $C=\begin{bmatrix}-1&2\\-1&2\end{bmatrix}$ sono linearmente dipendenti, in due modi: con la definizione e passando a $\R^{4}$.`,
  hints: [ r`Definizione: $x_1A+x_2B+x_3C=O$ dà quattro equazioni, due delle quali coincidono a meno di un fattore.`,
           r`Secondo modo: $M\mapsto(a_{11},a_{12},a_{21},a_{22})$ è un isomorfismo.`,
           r`Il minore delle righe 1, 2 e colonne 1, 2 è non nullo: controlla i suoi due orlati.` ],
  sol: r`<strong>Con la definizione.</strong> $x_1A+x_2B+x_3C=O$ equivale a
$$x_1+x_2-x_3=0,\quad x_1+x_3=0,\quad -x_2+2x_3=0,$$
più una quarta equazione multipla della seconda. Dalle ultime due $x_1=-x_3$, $x_2=2x_3$, e la prima diventa $0=0$. Con $x_3=1$: $-A+2B+C=O$. Sono <strong>dipendenti</strong>.<br><br>
<strong>In $\R^{4}$.</strong> $H=\begin{bmatrix}1&1&-1\\2&0&2\\-1&0&-1\\0&-1&2\end{bmatrix}$. Il minore $\begin{vmatrix}1&1\\2&0\end{vmatrix}=-2\ne0$ ha due orlati, entrambi nulli:
$$\begin{vmatrix}1&1&-1\\2&0&2\\-1&0&-1\end{vmatrix}=0,\qquad\begin{vmatrix}1&1&-1\\2&0&2\\0&-1&2\end{vmatrix}=0.$$
Per Kronecker $r(H)=2\lt3$.<br><br>
<strong>Controllo:</strong> le entrate di $-A+2B+C$ sono $-1+2-1$, $-2+0+2$, $1+0-1$, $0-2+2$, tutte nulle ✓. $\blacksquare$` },

{ id: 'G5.29', sez: 5, tema: 'Dipendenza lineare', d: 2,
  t: r`(Esercitazione del 14 ottobre.) Per quali $h\in\R$ i polinomi $P_1(x)=x^{2}+h$, $P_2(x)=x^{2}+x$, $P_3(x)=hx-1$ sono linearmente dipendenti?`,
  hints: [ r`Metti nelle colonne le coordinate rispetto a $\{x^{2},x,1\}$.`,
           r`La matrice è quadrata: serve determinante nullo.` ],
  sol: r`$t_1P_1+t_2P_2+t_3P_3=(t_1+t_2)x^{2}+(t_2+ht_3)x+(ht_1-t_3)$, quindi
$$A=\begin{bmatrix}1&1&0\\0&1&h\\h&0&-1\end{bmatrix},\qquad|A|=h^{2}-1.$$
$$\boxed{\text{dipendenti}\iff h=\pm1}$$
Col MEG, $R_3-hR_1$ e $R_3+hR_2$ danno il pivot $a_{33}=h^{2}-1$. Passando a $\R^{3}$ si ottiene la stessa matrice: le sue colonne sono proprio le coordinate dei polinomi.<br><br>
<strong>Controllo:</strong> per $h=1$ si ha $P_1-P_2=1-x=-P_3$ ✓; per $h=-1$ si ha $P_1-P_2=-1-x=P_3$ ✓. $\blacksquare$` },

/* ==================== SEZIONE 6: POSIZIONE RECIPROCA ==================== */
{ id: 'G6.1', sez: 6, tema: 'Rette nel piano', d: 1,
  t: r`Determinare la posizione reciproca di $l_1:\ \vec r=(1,2)+t(2,-1)$ e $l_2:\ \vec r=(0,4)+s(1,1)$. Se sono incidenti, trovare il punto comune.`,
  hints: [ r`Guarda prima i vettori direzione: sono proporzionali?`,
           r`Scrivi $t\vec v_1-s\vec v_2=\vec r_2-\vec r_1$.`,
           r`Il sistema è $2t-s=-1$, $-t-s=2$.` ],
  sol: r`Le direzioni $(2,-1)$ e $(1,1)$ non sono proporzionali: $r(A)=2$, quindi le rette sono <strong>incidenti</strong>. Da $\vec r_2-\vec r_1=(-1,2)$:
$$\begin{cases}2t-s=-1\\-t-s=2\end{cases}\quad\Rightarrow\quad t=-1,\ s=-1.$$
Sostituendo in $l_1$: $P=(1,2)-(2,-1)=(-1,3)$.<br><br>
<strong>Controllo</strong> su $l_2$: $(0,4)-(1,1)=(-1,3)$ ✓. $\blacksquare$` },

{ id: 'G6.2', sez: 6, tema: 'Rette nello spazio', d: 2,
  t: r`Sia $l:\ \vec r=(1,0,2)+t(1,1,-1)$. Stabilire la posizione reciproca di $l$ con ciascuna delle rette
$$\text{(a) }\vec r=(2,1,1)+s(2,2,-2),\quad\text{(b) }\vec r=(1,1,2)+s(-1,-1,1),$$
$$\text{(c) }\vec r=(0,0,0)+s(1,0,1),\quad\text{(d) }\vec r=(3,1,2)+s(1,0,1).$$`,
  hints: [ r`In (a) e (b) i vettori direzione sono proporzionali: resta da guardare $\vec b=\vec r_2-\vec r_1$.`,
           r`In (c) e (d) sono indipendenti: la domanda è «incidenti o sghembe?».`,
           r`Calcola $\det[\vec u|\vec v|\vec b]$: tre vettori di $\R^{3}$ sono indipendenti se e solo se è non nullo.` ],
  sol: r`Sia $\vec u=(1,1,-1)$.<br>
<strong>(a)</strong> $\vec v=2\vec u$ e $\vec b=(1,1,-1)=\vec u$: tutto multiplo di $\vec u$, le rette <strong>coincidono</strong>.<br>
<strong>(b)</strong> $\vec v=-\vec u$ e $\vec b=(0,1,0)$ non è multiplo di $\vec u$: <strong>parallele distinte</strong>.<br>
<strong>(c)</strong> $\vec v=(1,0,1)$, $\vec b=(-1,0,-2)$ e
$$\det\begin{bmatrix}1&1&-1\\1&0&0\\-1&1&-2\end{bmatrix}=1\ne0:$$
tre vettori indipendenti, rette <strong>sghembe</strong>.<br>
<strong>(d)</strong> $\vec b=(2,1,0)$ e il determinante vale $0$: <strong>incidenti</strong>. Il sistema $t-s=2$, $t=1$, $-t-s=0$ dà $t=1$, $s=-1$ e $P(2,1,1)$.<br><br>
<strong>Controllo</strong> di (d) su entrambe le rette: $(1,0,2)+(1,1,-1)=(2,1,1)$ e $(3,1,2)-(1,0,1)=(2,1,1)$ ✓. $\blacksquare$` },

{ id: 'G6.3', sez: 6, tema: 'Rette nello spazio', d: 2,
  t: r`Date $l_1:\ \begin{cases}x+y=1\\z=2\end{cases}$ e $l_2:\ \begin{cases}x-y=1\\z=k\end{cases}$, stabilire per quali $k\in\R$ sono incidenti, e che cosa succede negli altri casi.`,
  hints: [ r`Scrivi la matrice completa del sistema delle quattro equazioni.`,
           r`Le direzioni si leggono dagli omogenei: $(1,-1,0)$ e $(1,1,0)$. Sono parallele?`,
           r`Il MEG lascia una riga $[0\ 0\ 0\ |\ k-2]$.` ],
  sol: r`$$[A|\underline d]=\left[\begin{array}{ccc|c}1&1&0&1\\0&0&1&2\\1&-1&0&1\\0&0&1&k\end{array}\right]\to\left[\begin{array}{ccc|c}1&1&0&1\\0&-2&0&0\\0&0&1&2\\0&0&0&k-2\end{array}\right].$$
Quindi $r(A)=3$ per ogni $k$.<br>
<strong>$k=2$:</strong> $r([A|\underline d])=3$: <strong>incidenti</strong> in $(1,0,2)$.<br>
<strong>$k\ne2$:</strong> $r([A|\underline d])=4$: nessun punto comune. Le direzioni $(1,-1,0)$ e $(1,1,0)$ sono indipendenti, quindi non sono parallele: sono <strong>sghembe</strong>.<br><br>
<strong>Controllo:</strong> $(1,0,2)$ soddisfa $x+y=1$, $x-y=1$, $z=2$ ✓. $\blacksquare$` },

{ id: 'G6.4', sez: 6, tema: 'Retta e piano', d: 2,
  t: r`Sia $l:\ \vec r=(1,0,1)+t(1,k,1)$ e $\Pi:\ x+y+z=h$. Discutere la posizione reciproca al variare di $k,h\in\R$.`,
  hints: [ r`Sostituisci la forma parametrica nell'equazione del piano.`,
           r`Si ottiene un'equazione di primo grado in $t$: $(k+2)\,t=h-2$.`,
           r`Attenzione a non dividere per $k+2$ senza discutere il caso $k=-2$.` ],
  sol: r`Sostituendo: $(1+t)+kt+(1+t)=h$, cioè
$$(k+2)\,t=h-2.$$
<strong>$k\ne-2$:</strong> una sola soluzione, $l$ e $\Pi$ sono <strong>incidenti</strong>.<br>
<strong>$k=-2$, $h=2$:</strong> $0=0$ per ogni $t$: $l\subset\Pi$.<br>
<strong>$k=-2$, $h\ne2$:</strong> $0=h-2\ne0$: $l$ è <strong>parallela</strong> a $\Pi$ in senso stretto.<br><br>
<strong>Controllo:</strong> per $k=-2$ la direzione $(1,-2,1)$ soddisfa l'omogenea $x+y+z=0$, quindi è davvero parallela al piano ✓. $\blacksquare$` },

{ id: 'G6.5', sez: 6, tema: 'Perpendicolarità', d: 1,
  t: r`Scrivere l'equazione cartesiana del piano per $P(2,-1,3)$ ortogonale alla retta $\vec r=(0,1,1)+t(1,2,-2)$.`,
  hints: [ r`La direzione della retta è un vettore normale al piano.`,
           r`Usa la forma $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.` ],
  sol: r`Il vettore $(1,2,-2)$ è normale al piano, quindi
$$1(x-2)+2(y+1)-2(z-3)=0\iff x+2y-2z=-6.$$
<strong>Controllo:</strong> in $P$ si ha $2-2-6=-6$ ✓. $\blacksquare$` },

{ id: 'G6.6', sez: 6, tema: 'Perpendicolarità', d: 2,
  t: r`Trovare il piede $H$ della perpendicolare condotta da $P(2,3,4)$ al piano $\Pi:\ x+y+z=6$.`,
  hints: [ r`Scrivi la retta per $P$ ortogonale a $\Pi$: la direzione è data dai coefficienti del piano.`,
           r`$H$ è l'intersezione di questa retta con $\Pi$.` ],
  sol: r`La retta è $\vec r=(2,3,4)+t(1,1,1)$. Sostituendo in $\Pi$:
$$(2+t)+(3+t)+(4+t)=6\iff 9+3t=6\iff t=-1.$$
Quindi $H(1,2,3)$.<br><br>
<strong>Controllo:</strong> $1+2+3=6$, quindi $H\in\Pi$, e $\overrightarrow{HP}=(1,1,1)$ è multiplo di $(1,1,1)$ ✓. $\blacksquare$` },

{ id: 'G6.7', sez: 6, tema: 'Fasci', d: 2,
  t: r`Scrivere l'equazione del piano che contiene la retta $l:\ x-y+z=1,\ 2x+y-z=0$ e passa per $P_0(1,2,1)$.`,
  hints: [ r`Fascio per $l$: $p(x-y+z-1)+q(2x+y-z)=0$.`,
           r`Sostituisci $P_0$: si ottiene una relazione fra $p$ e $q$.`,
           r`I parametri sono definiti a meno di un multiplo: basta una soluzione non nulla.` ],
  sol: r`Sostituendo $P_0$ nel fascio: $p(1-2+1-1)+q(2+2-1)=0$, cioè $-p+3q=0$. Con $p=3$, $q=1$:
$$3(x-y+z-1)+(2x+y-z)=0\iff 5x-2y+2z=3.$$
<strong>Controllo:</strong> $P_0$ dà $5-4+2=3$ ✓. Il punto $\left(\tfrac13,-\tfrac23,0\right)$ di $l$ dà $\tfrac53+\tfrac43=3$ ✓. $\blacksquare$` },

{ id: 'G6.8', sez: 6, tema: 'Fasci', d: 2,
  t: r`Nel fascio di piani per la retta $x+y=1,\ y+z=1$ trovare il piano perpendicolare a $\Pi_0:\ x+y+z=0$.`,
  hints: [ r`Due piani sono perpendicolari quando lo sono i loro vettori normali.`,
           r`Il normale del piano generico del fascio è $(p,\,p+q,\,q)$.`,
           r`Imponi $\langle(p,p+q,q),(1,1,1)\rangle=0$.` ],
  sol: r`Il fascio è $p(x+y-1)+q(y+z-1)=0$, con normale $(p,p+q,q)$. La condizione è
$$p+(p+q)+q=2p+2q=0\iff p=-q.$$
Con $p=1$, $q=-1$: $(x+y-1)-(y+z-1)=0$, cioè $\boxed{x-z=0}$.<br><br>
<strong>Controllo:</strong> $\langle(1,0,-1),(1,1,1)\rangle=0$ ✓, e il punto $(1,0,1)$ della retta soddisfa $x-z=0$ ✓. $\blacksquare$` },

{ id: 'G6.9', sez: 6, tema: 'Fasci', d: 3,
  t: r`Trovare il piano parallelo alla retta $l_0:\ x-y=0,\ y-z=1$ e passante per $P(1,0,0)$ e $Q(0,1,0)$. Risolvere con il fascio come nella Lezione 7, oppure con il vettore normale.`,
  hints: [ r`La direzione di $l_0$ si trova risolvendo il sistema omogeneo: $(1,1,1)$.`,
           r`Il normale $(a,b,c)$ deve essere ortogonale a $(1,1,1)$ e a $\overrightarrow{PQ}=(-1,1,0)$.`,
           r`Trovato il piano, controlla che $l_0$ non vi sia contenuta.` ],
  sol: r`La direzione di $l_0$ è $(1,1,1)$ e $\overrightarrow{PQ}=(-1,1,0)$. Il normale soddisfa
$$a+b+c=0,\qquad-a+b=0\quad\Rightarrow\quad(a,b,c)=(1,1,-2).$$
Per $P$: $(x-1)+y-2z=0$, cioè $\boxed{x+y-2z=1}$.<br><br>
<strong>Controllo:</strong> $P$ e $Q$ danno $1$ ✓; $\langle(1,1,1),(1,1,-2)\rangle=0$ ✓. Il punto $(0,0,-1)$ di $l_0$ dà $2\ne1$: il parallelismo è in senso stretto. $\blacksquare$` },

{ id: 'G6.10', sez: 6, tema: 'Rette nello spazio', d: 3,
  t: r`Date $l_1:\ \vec r=(1,1,0)+t(1,0,1)$ e $l_2:\ \vec r=(0,k,1)+s(1,1,0)$, stabilire per quali $k\in\R$ sono incidenti e trovare il punto comune. Negli altri casi, che posizione hanno?`,
  hints: [ r`Le direzioni sono indipendenti per ogni $k$: le rette non sono mai parallele.`,
           r`Incidenti $\iff\vec u,\vec v,\vec b$ dipendenti, con $\vec b=(-1,k-1,1)$.`,
           r`Il determinante vale $k+1$.` ],
  sol: r`Con $\vec u=(1,0,1)$, $\vec v=(1,1,0)$, $\vec b=(-1,k-1,1)$:
$$\det[\vec u|\vec v|\vec b]=\begin{vmatrix}1&1&-1\\0&1&k-1\\1&0&1\end{vmatrix}=k+1.$$
<strong>$k\ne-1$:</strong> vettori indipendenti, rette <strong>sghembe</strong>.<br>
<strong>$k=-1$:</strong> <strong>incidenti</strong>. Il sistema $t-s=-1$, $-s=-2$, $t=1$ dà $t=1$, $s=2$ e $P(2,1,1)$.<br><br>
<strong>Controllo:</strong> $(1,1,0)+(1,0,1)=(2,1,1)$ e $(0,-1,1)+2(1,1,0)=(2,1,1)$ ✓. $\blacksquare$` },

{ id: 'G6.11', sez: 6, tema: 'Due piani', d: 2,
  t: r`Sia $\Pi_1:\ \vec r=(1,0,0)+t(1,1,0)+s(0,1,1)$. Trovarne l'equazione cartesiana e stabilire la sua posizione reciproca con $\Pi_2:\ x-y+z=k$ e con $\Pi_3:\ x+y+z=2$.`,
  hints: [ r`Il normale $(a,b,c)$ è ortogonale ai due vettori direzione: $a+b=0$, $b+c=0$.`,
           r`Per $\Pi_2$ confronta solo i termini noti: i coefficienti sono gli stessi.`,
           r`Per $\Pi_3$: $r(A)=2$, quindi una retta. Sottraendo le equazioni trovi $y$.` ],
  sol: r`Da $a+b=0$, $b+c=0$ si ha il normale $(1,-1,1)$, e passando per $(1,0,0)$: $\Pi_1:\ x-y+z=1$.<br>
<strong>$\Pi_2$:</strong> stessi coefficienti. Se $k=1$, $\Pi_1=\Pi_2$; se $k\ne1$, paralleli distinti.<br>
<strong>$\Pi_3$:</strong> $(1,-1,1)$ e $(1,1,1)$ sono indipendenti: incidenti. Sottraendo, $2y=1$, quindi $y=\tfrac12$ e $x+z=\tfrac32$:
$$\vec r=\left(\tfrac32,\tfrac12,0\right)+t(-1,0,1).$$
<strong>Controllo:</strong> il punto base dà $\tfrac32-\tfrac12=1$ e $\tfrac32+\tfrac12=2$ ✓; la direzione annulla entrambe le omogenee ✓. $\blacksquare$` },

{ id: 'G6.12', sez: 6, tema: 'Perpendicolarità', d: 2,
  t: r`Verificare che $l_1:\ \vec r=(1,0,0)+t(1,2,2)$ e $l_2:\ \vec r=(0,3,2)+s(2,-1,0)$ sono incidenti e ortogonali.`,
  hints: [ r`Scrivi $t\vec u-s\vec v=\vec r_2-\vec r_1=(-1,3,2)$.`,
           r`La terza equazione dà subito $t$.`,
           r`Per l'ortogonalità basta il prodotto scalare dei vettori direzione.` ],
  sol: r`Il sistema è $t-2s=-1$, $2t+s=3$, $2t=2$. Da qui $t=1$ e $s=1$, che soddisfano tutte e tre le equazioni: soluzione unica, rette <strong>incidenti</strong> in $P(2,2,2)$.<br>
Inoltre $\langle(1,2,2),(2,-1,0)\rangle=2-2+0=0$: <strong>ortogonali</strong>.<br><br>
<strong>Controllo:</strong> $(0,3,2)+(2,-1,0)=(2,2,2)$ ✓. $\blacksquare$` },

/* ==================== SEZIONE 7: SOMMA DI SOTTOSPAZI ==================== */
{ id: 'G7.1', sez: 7, tema: 'Completamento', d: 1,
  t: r`Completare $\vv_1=(1,0,1)$, $\vv_2=(0,1,1)$ a una base di $\R^{3}$.`,
  hints: [ r`Controlla che siano indipendenti.`,
           r`Riduci $[\vv_1|\vv_2|\mathbf e_1|\mathbf e_2|\mathbf e_3]$, in quest'ordine.` ],
  sol: r`$\vv_1,\vv_2$ non sono proporzionali. Allora
$$\begin{bmatrix}1&0&1&0&0\\0&1&0&1&0\\1&1&0&0&1\end{bmatrix}\to\begin{bmatrix}1&0&1&0&0\\0&1&0&1&0\\0&0&-1&-1&1\end{bmatrix}.$$
Pivot nelle colonne 1, 2, 3: la base è $\{\vv_1,\vv_2,\mathbf e_1\}$.<br><br>
<strong>Controllo:</strong> $\det[\vv_1|\vv_2|\mathbf e_1]=-1\ne0$ ✓. $\blacksquare$` },

{ id: 'G7.2', sez: 7, tema: 'Completamento', d: 2,
  t: r`Completare $\vv_1=(1,1,0,0)$, $\vv_2=(0,1,1,0)$ a una base di $\R^{4}$.`,
  hints: [ r`Servono due vettori in più, e la matrice ha sei colonne.`,
           r`Dopo il MEG i pivot cadono nelle colonne 1, 2, 3 e 6.` ],
  sol: r`$$\begin{bmatrix}1&0&1&0&0&0\\1&1&0&1&0&0\\0&1&0&0&1&0\\0&0&0&0&0&1\end{bmatrix}\to\begin{bmatrix}1&0&1&0&0&0\\0&1&-1&1&0&0\\0&0&1&-1&1&0\\0&0&0&0&0&1\end{bmatrix}.$$
Pivot nelle colonne 1, 2, 3, 6: si aggiungono $\mathbf e_1$ ed $\mathbf e_4$.<br><br>
<strong>Controllo:</strong> ha senso che serva $\mathbf e_4$, perché la quarta componente di $\vv_1$, $\vv_2$ ed $\mathbf e_1$ è sempre nulla. $\blacksquare$` },

{ id: 'G7.3', sez: 7, tema: 'Completamento', d: 2,
  t: r`Completare $q_1(x)=1+x$, $q_2(x)=x+x^{2}$ a una base di $P_2$.`,
  hints: [ r`Usa l'isomorfismo $P_2\cong\R^{3}$ dato dalla base $\{1,x,x^{2}\}$.`,
           r`Ai polinomi corrispondono $(1,1,0)$ e $(0,1,1)$.` ],
  sol: r`$$\begin{bmatrix}1&0&1&0&0\\1&1&0&1&0\\0&1&0&0&1\end{bmatrix}\to\begin{bmatrix}1&0&1&0&0\\0&1&-1&1&0\\0&0&1&-1&1\end{bmatrix}.$$
Pivot nelle colonne 1, 2, 3: si aggiunge $\mathbf e_1$, cioè il polinomio $1$. La base è $\{1+x,\ x+x^{2},\ 1\}$.<br><br>
<strong>Controllo:</strong> $x=q_1-1$ e $x^{2}=q_2-q_1+1$, quindi tutta la base canonica si ottiene da questi tre polinomi ✓. $\blacksquare$` },

{ id: 'G7.4', sez: 7, tema: 'Grassmann', d: 2,
  t: r`In $\R^{4}$ siano $W_1=\operatorname{span}\{(1,0,1,0),(0,1,0,1)\}$ e $W_2=\operatorname{span}\{(1,1,1,1),(1,0,0,1)\}$. Trovare $\dim(W_1+W_2)$, $\dim(W_1\cap W_2)$ e una base di entrambi.`,
  hints: [ r`Metti i quattro generatori nelle colonne di una matrice e calcola il rango.`,
           r`Il terzo vettore è la somma dei primi due.`,
           r`Grassmann dà $\dim(W_1\cap W_2)$; se vale $1$, basta un vettore comune non nullo.` ],
  sol: r`Con i generatori $\mathbf a,\mathbf b,\mathbf c,\mathbf d$ nelle colonne, il rango è $3$, con pivot nelle colonne 1, 2, 4. Infatti $\mathbf c=\mathbf a+\mathbf b$. Quindi $\{\mathbf a,\mathbf b,\mathbf d\}$ è una base di $W_1+W_2$ e $\dim(W_1+W_2)=3$.<br>
Per Grassmann, $\dim(W_1\cap W_2)=2+2-3=1$. Il vettore $\mathbf c=(1,1,1,1)$ sta in $W_2$ e, essendo $\mathbf a+\mathbf b$, anche in $W_1$: è una base dell'intersezione.<br><br>
<strong>Controllo:</strong> $(1,0,0,1)\notin W_1$, perché gli elementi di $W_1$ hanno la forma $(\alpha,\beta,\alpha,\beta)$: quindi $W_2\ne W_1$ e la dimensione $1$ è coerente ✓. $\blacksquare$` },

{ id: 'G7.5', sez: 7, tema: 'Grassmann', d: 2,
  t: r`In $\R^{4}$ con coordinate $(x,y,z,w)$ siano $U:\ x+y=0,\ z+w=0$ e $V:\ x-z=0,\ y-w=0$. Trovare $U\cap V$ e $\dim(U+V)$.`,
  hints: [ r`L'intersezione è il sistema di tutte e quattro le equazioni.`,
           r`Le quattro equazioni hanno rango $3$.`,
           r`$\dim U=\dim V=2$: Grassmann fa il resto.` ],
  sol: r`Da $x=z$, $y=w$, $y=-x$ si ottiene $(x,y,z,w)=x(1,-1,1,-1)$, e $z+w=0$ è automatica. Quindi
$$U\cap V=\operatorname{span}\{(1,-1,1,-1)\}.$$
$\dim U=\dim V=4-2=2$ per rango + nullità, e per Grassmann $\dim(U+V)=2+2-1=3$.<br><br>
<strong>Controllo:</strong> il vettore soddisfa tutte e quattro le equazioni ✓. $\blacksquare$` },

{ id: 'G7.6', sez: 7, tema: 'Somma diretta', d: 2,
  t: r`In $\R^{3}$ siano $W_1:\ x+y+z=0$ e $W_2=\operatorname{span}\{(1,1,1)\}$. Mostrare che $\R^{3}=W_1\oplus W_2$ e scrivere $(3,0,0)$ come somma di un elemento di $W_1$ e uno di $W_2$.`,
  hints: [ r`Serve $W_1\cap W_2=\{\underline0\}$: quali multipli di $(1,1,1)$ stanno su $W_1$?`,
           r`Poi Grassmann dà la dimensione della somma.`,
           r`Cerca $c$ tale che $(3,0,0)-c(1,1,1)\in W_1$.` ],
  sol: r`$c(1,1,1)\in W_1\iff3c=0\iff c=0$, quindi $W_1\cap W_2=\{\underline0\}$. Per Grassmann $\dim(W_1+W_2)=2+1-0=3$, cioè la somma è tutto $\R^{3}$ ed è diretta.<br>
Per la decomposizione: $(3-c,-c,-c)\in W_1\iff3-3c=0\iff c=1$. Quindi
$$(3,0,0)=(2,-1,-1)+(1,1,1).$$
<strong>Controllo:</strong> $2-1-1=0$ ✓. La scrittura è unica, proprio perché la somma è diretta. $\blacksquare$` },

{ id: 'G7.7', sez: 7, tema: 'Somma diretta', d: 3,
  t: r`In $\M_{\R}(2,2)$ siano $S$ le matrici simmetriche e $T$ quelle antisimmetriche ($A^{T}=-A$). Mostrare che $\M_{\R}(2,2)=S\oplus T$ e decomporre $\begin{bmatrix}1&2\\3&4\end{bmatrix}$.`,
  hints: [ r`Trova le dimensioni: $\dim S=3$, $\dim T=1$.`,
           r`Se $A=A^{T}$ e $A=-A^{T}$, che cosa si può dire di $A$?`,
           r`Ogni matrice si scrive $A=\frac12(A+A^{T})+\frac12(A-A^{T})$.` ],
  sol: r`Una simmetrica ha tre elementi liberi, un'antisimmetrica ha diagonale nulla e un solo elemento libero: $\dim S=3$, $\dim T=1$.<br>
Se $A\in S\cap T$, allora $A=A^{T}=-A$, quindi $A=O$: l'intersezione è banale. Per Grassmann $\dim(S+T)=4=\dim\M_{\R}(2,2)$, e la somma è diretta.<br>
La decomposizione è $A=\frac12(A+A^{T})+\frac12(A-A^{T})$:
$$\begin{bmatrix}1&2\\3&4\end{bmatrix}=\begin{bmatrix}1&\frac52\\\frac52&4\end{bmatrix}+\begin{bmatrix}0&-\frac12\\\frac12&0\end{bmatrix}.$$
<strong>Controllo:</strong> $\frac52-\frac12=2$ e $\frac52+\frac12=3$ ✓. $\blacksquare$` },

{ id: 'G7.8', sez: 7, tema: 'Complementi', d: 2,
  t: r`Trovare il complemento ortogonale di $W=\operatorname{span}\{(1,1,0,0),(0,0,1,1)\}$ in $\R^{4}$.`,
  hints: [ r`$W^{\perp}$ è l'insieme delle soluzioni del sistema $\langle\vx,\vw_i\rangle=0$.`,
           r`La matrice dei coefficienti ha i generatori per righe.` ],
  sol: r`Il sistema è $x+y=0$, $z+w=0$, con due variabili libere:
$$W^{\perp}=\operatorname{span}\{(1,-1,0,0),(0,0,1,-1)\}.$$
<strong>Controllo:</strong> $\dim W+\dim W^{\perp}=2+2=4$ ✓, e i prodotti scalari con i generatori di $W$ sono tutti nulli ✓. $\blacksquare$` },

{ id: 'G7.9', sez: 7, tema: 'Complementi', d: 2,
  t: r`Sia $W:\ x+y+z=0$ in $\R^{3}$. Trovare un complemento di $W$ con il metodo del completamento, e poi il complemento ortogonale. Coincidono?`,
  hints: [ r`Base di $W$: $(-1,1,0)$ e $(-1,0,1)$.`,
           r`Completala con la ricetta: il complemento è lo span del vettore aggiunto.`,
           r`Il complemento ortogonale si legge dai coefficienti dell'equazione.` ],
  sol: r`$$\begin{bmatrix}-1&-1&1&0&0\\1&0&0&1&0\\0&1&0&0&1\end{bmatrix}\to\begin{bmatrix}-1&-1&1&0&0\\0&-1&1&1&0\\0&0&1&1&1\end{bmatrix}.$$
Pivot nelle colonne 1, 2, 3: si aggiunge $\mathbf e_1$, e un complemento è $U=\operatorname{span}\{(1,0,0)\}$.<br>
Il complemento ortogonale è $W^{\perp}=\operatorname{span}\{(1,1,1)\}$.<br>
<strong>Non coincidono:</strong> un sottospazio ha infiniti complementi, e quello ortogonale è uno solo di essi.<br><br>
<strong>Controllo:</strong> $(1,0,0)$ e $(1,1,1)$ non soddisfano $x+y+z=0$, quindi entrambe le rette sono davvero fuori da $W$ ✓. $\blacksquare$` },

{ id: 'G7.10', sez: 7, tema: 'Grassmann', d: 3,
  t: r`Mostrare con la formula di Grassmann che: (a) due sottospazi di dimensione $3$ di $\R^{4}$ hanno in comune almeno un piano; (b) due piani per l'origine di $\R^{3}$ non possono avere in comune solo $\underline0$.`,
  hints: [ r`Riscrivi la formula come $\dim(W_1\cap W_2)=\dim W_1+\dim W_2-\dim(W_1+W_2)$.`,
           r`$W_1+W_2$ è un sottospazio dello spazio ambiente: quanto può valere al massimo la sua dimensione?` ],
  sol: r`Poiché $\dim(W_1+W_2)\le\dim V$:
$$\dim(W_1\cap W_2)\ge\dim W_1+\dim W_2-\dim V.$$
<strong>(a)</strong> $\dim(W_1\cap W_2)\ge3+3-4=2$.<br>
<strong>(b)</strong> $\dim(W_1\cap W_2)\ge2+2-3=1$: l'intersezione contiene almeno una retta.<br><br>
<strong>Morale:</strong> quando le dimensioni sono grandi rispetto allo spazio, i sottospazi sono costretti a incontrarsi. $\blacksquare$` },

{ id: 'G7.11', sez: 7, tema: 'Somma diretta', d: 2,
  t: r`(Esercitazione del 14 ottobre.) In $\R^{4}$ siano $U:\ x_1-x_3=0,\ x_2+x_4=0$ e $V:\ x_1+x_4=0,\ x_2-x_4=0$. (i) Trovare generatori e dimensione di $U$ e $V$. (ii) Stabilire se $U+V$ è una somma diretta, e darne una rappresentazione cartesiana.`,
  hints: [ r`Risolvi ciascun sistema: due equazioni indipendenti in quattro incognite lasciano due parametri.`,
           r`La somma è diretta $\iff U\cap V=\{\underline0\}$: metti insieme le quattro equazioni.`,
           r`In alternativa: se i quattro generatori hanno determinante non nullo, $\dim(U+V)=4$.` ],
  sol: r`<strong>(i)</strong> $U=\operatorname{span}\{(1,0,1,0),(0,-1,0,1)\}$ e $V=\operatorname{span}\{(-1,1,0,1),(0,0,1,0)\}$. In entrambi i casi la matrice dei generatori ha un minore $2\times2$ non nullo, quindi $\dim U=\dim V=2$.<br><br>
<strong>(ii), primo modo.</strong> Da $x_2=-x_4$ e $x_2=x_4$ segue $x_2=x_4=0$, poi $x_1=0$ e $x_3=0$. Quindi $U\cap V=\{\underline0\}$: la somma è <strong>diretta</strong>.<br>
<strong>Secondo modo.</strong> Con la formula di Grassmann basta $\dim(U+V)=4$, cioè
$$|H|=\begin{vmatrix}1&0&-1&0\\0&-1&1&0\\1&0&0&1\\0&1&1&0\end{vmatrix}=-\begin{vmatrix}1&0&-1\\0&-1&1\\0&1&1\end{vmatrix}=2\ne0,$$
sviluppando lungo l'ultima colonna.<br><br>
Quindi $U\oplus V=\R^{4}$, e la sua «equazione cartesiana» è quella banale, $0=0$: non c'è nessun vincolo.<br><br>
<strong>Controllo:</strong> $2+2=4=\dim\R^{4}$ ✓. $\blacksquare$` },

{ id: 'G7.12', sez: 7, tema: 'Grassmann', d: 3,
  t: r`(Esercitazione del 14 ottobre.) In $\R^{4}$ siano $V=\operatorname{span}\{\vv_1,\vv_2\}$ con $\vv_1=(1,1,0,1)$, $\vv_2=(2,0,0,1)$, e $W=\operatorname{span}\{\vw_1,\vw_2\}$ con $\vw_1=(-1,1,0,0)$, $\vw_2=(0,0,0,1)$. Trovare dimensione e base di $V$, $W$, $V\cap W$ e $V+W$.`,
  hints: [ r`Per $V\cap W$ conviene passare alle equazioni cartesiane: $\vx\in V\iff r([\vv_1|\vv_2|\vx])=2$.`,
           r`Si ottiene $V:\ x_3=0,\ x_1+x_2-2x_4=0$ e $W:\ x_3=0,\ x_1+x_2=0$.`,
           r`Per la base di $V+W$ usa Kronecker e prendi le colonne del minore <strong>non nullo</strong>.`,
           r`Attenzione: $\vw_1=\vv_1-\vv_2$.` ],
  sol: r`I generatori di $V$ e quelli di $W$ sono indipendenti, quindi $\dim V=\dim W=2$ con basi $\{\vv_1,\vv_2\}$ e $\{\vw_1,\vw_2\}$.<br><br>
<strong>Equazioni cartesiane.</strong> Orlando in $[\vv_1|\vv_2|\vx]$ il minore $\begin{vmatrix}1&2\\1&0\end{vmatrix}=-2$ si ottiene $V:\ x_3=0,\ x_1+x_2-2x_4=0$. Allo stesso modo $W:\ x_3=0,\ x_1+x_2=0$.<br><br>
<strong>Intersezione.</strong> Mettendo insieme le equazioni: $x_3=0$, $x_4=0$, $x_1=-x_2$. Quindi
$$V\cap W=\operatorname{span}\{(-1,1,0,0)\},\qquad\dim(V\cap W)=1.$$
<strong>Somma.</strong> Sia $H=[\vv_1|\vv_2|\vw_1|\vw_2]$, con terza riga nulla. Il minore $\begin{vmatrix}1&2\\1&0\end{vmatrix}$ ha due orlati:
$$\begin{vmatrix}1&2&-1\\1&0&1\\1&1&0\end{vmatrix}=0,\qquad\begin{vmatrix}1&2&0\\1&0&0\\1&1&1\end{vmatrix}=-2\ne0.$$
Quindi $r(H)=3$, e il minore non nullo usa le colonne 1, 2, 4:
$$\boxed{\{\vv_1,\vv_2,\vw_2\}\ \text{è una base di}\ V+W,\qquad\dim(V+W)=3.}$$
Un'altra base viene dall'equazione $x_3=0$ di $V+W$: $\{\mathbf e_1,\mathbf e_2,\mathbf e_4\}$.<br><br>
<strong>Controllo con Grassmann:</strong> $2+2-1=3$ ✓. E $\vv_1-\vv_2=(-1,1,0,0)=\vw_1$: il vettore comune sta davvero in entrambi ✓.<br>
<span class="small muted">Negli appunti del tutor (p. 11) la base scritta è $\{\vv_1,\vv_2,\vw_1\}$, «col minore $[c_1,c_2,c_3]$». Non è una base: quel minore è proprio l'orlato nullo, e $\vw_1=\vv_1-\vv_2$. La dimensione $3$ è invece corretta. Sulla stessa pagina «$V+W=\operatorname{span}\{(-1,1,0,0)\}$» va letto $V\cap W$.</span> $\blacksquare$` },

/* ==================== SEZIONE 8: DETERMINANTI ==================== */
{ id: 'G8.1', sez: 8, tema: 'Calcolo del determinante', d: 1,
  t: r`Calcolare con il MEG $\begin{vmatrix}2&1&3\\4&1&7\\-2&2&0\end{vmatrix}$.`,
  hints: [ r`Annulla la prima colonna con $R_2-2R_1$ e $R_3+R_1$: queste operazioni non cambiano il determinante.`,
           r`Alla fine hai una triangolare alta.` ],
  sol: r`$$\begin{vmatrix}2&1&3\\4&1&7\\-2&2&0\end{vmatrix}=\begin{vmatrix}2&1&3\\0&-1&1\\0&3&3\end{vmatrix}=\begin{vmatrix}2&1&3\\0&-1&1\\0&0&6\end{vmatrix}=2\cdot(-1)\cdot6=-12.$$
<strong>Controllo con Sarrus:</strong> $0-14+24+6-28-0=-12$ ✓. $\blacksquare$` },

{ id: 'G8.2', sez: 8, tema: 'Calcolo del determinante', d: 1,
  t: r`Calcolare con la regola di Sarrus $\begin{vmatrix}0&2&0\\1&3&4\\5&0&1\end{vmatrix}$.`,
  hints: [ r`Sarrus: ricopia le prime due colonne a destra della matrice; le tre diagonali che scendono vanno col $+$, le tre che salgono col $-$.`,
           r`Con molti zeri, solo pochi dei sei prodotti sopravvivono.`,
           r`Restano solo $2\cdot4\cdot5$ col $+$ e $2\cdot1\cdot1$ col $-$.` ],
  sol: r`I tre prodotti col $+$ sono $0\cdot3\cdot1$, $2\cdot4\cdot5$, $0\cdot1\cdot0$; quelli col $-$ sono $0\cdot3\cdot5$, $0\cdot4\cdot0$, $2\cdot1\cdot1$. Quindi $\det=40-2=38$.<br><br>
<strong>Controllo</strong> lungo la prima riga: $-2\begin{vmatrix}1&4\\5&1\end{vmatrix}=-2(1-20)=38$ ✓. $\blacksquare$` },

{ id: 'G8.3', sez: 8, tema: 'Calcolo del determinante', d: 2,
  t: r`Calcolare con Laplace $\begin{vmatrix}1&0&2&0\\3&1&0&1\\0&0&2&0\\1&2&1&3\end{vmatrix}$.`,
  hints: [ r`Cerca la riga o la colonna con più zeri.`,
           r`La terza riga ha un solo elemento non nullo, in posizione $(3,3)$.` ],
  sol: r`Lungo la terza riga, con segno $(-1)^{3+3}=+$:
$$\det=2\begin{vmatrix}1&0&0\\3&1&1\\1&2&3\end{vmatrix}=2\cdot1\cdot\begin{vmatrix}1&1\\2&3\end{vmatrix}=2\cdot1=2.$$
<strong>Controllo:</strong> il minore $3\times3$ si sviluppa lungo la prima riga, e $3-2=1$ ✓. $\blacksquare$` },

{ id: 'G8.4', sez: 8, tema: 'Calcolo del determinante', d: 2,
  t: r`Per quali $k\in\R$ la matrice $A=\begin{bmatrix}1&1&1\\1&k&1\\1&1&k\end{bmatrix}$ è invertibile?`,
  hints: [ r`Invertibile $\iff\det A\ne0$.`,
           r`Con $R_2-R_1$ e $R_3-R_1$ diventa triangolare, senza dividere per nulla.` ],
  sol: r`$$\det A=\begin{vmatrix}1&1&1\\0&k-1&0\\0&0&k-1\end{vmatrix}=(k-1)^{2}.$$
$A$ è invertibile $\iff k\ne1$.<br><br>
<strong>Controllo:</strong> per $k=1$ le tre righe coincidono, e infatti $r(A)=1$ ✓. $\blacksquare$` },

{ id: 'G8.5', sez: 8, tema: 'Binet', d: 2,
  t: r`Siano $A,B$ di ordine $3$ con $\det A=3$ e $\det B=-2$. Calcolare $\det(2A)$, $\det(A^{T}B^{-1})$, $\det(A^{2}B)$, $\det(B^{-1}AB)$.`,
  hints: [ r`Attenzione al primo: $2A$ moltiplica tutte e tre le righe.`,
           r`$\det(A^{T})=\det A$ e $\det(B^{-1})=1/\det B$.`,
           r`L'ultima matrice è simile ad $A$.` ],
  sol: r`$\det(2A)=2^{3}\cdot3=24$.<br>
$\det(A^{T}B^{-1})=3\cdot\left(-\tfrac12\right)=-\tfrac32$.<br>
$\det(A^{2}B)=3^{2}\cdot(-2)=-18$.<br>
$\det(B^{-1}AB)=\det A=3$, perché le due matrici sono simili.<br><br>
<strong>Attenzione:</strong> la risposta $6$ per $\det(2A)$ è l'errore classico. $\blacksquare$` },

{ id: 'G8.6', sez: 8, tema: 'Inversa', d: 2,
  t: r`Calcolare con la formula di Laplace l'inversa di $A=\begin{bmatrix}2&1&0\\1&1&0\\0&3&1\end{bmatrix}$.`,
  hints: [ r`La terza colonna ha un solo elemento non nullo: $\det A$ si calcola subito.`,
           r`Calcola i nove complementi algebrici, con i segni a scacchiera.`,
           r`Non dimenticare di trasporre.` ],
  sol: r`Lungo la terza colonna $\det A=\begin{vmatrix}2&1\\1&1\end{vmatrix}=1$. I complementi algebrici sono
$$C=\begin{bmatrix}1&-1&3\\-1&2&-6\\0&0&1\end{bmatrix},\qquad A^{-1}=\frac11C^{T}=\begin{bmatrix}1&-1&0\\-1&2&0\\3&-6&1\end{bmatrix}.$$
<strong>Controllo:</strong> $AA^{-1}$ ha righe $(2-1,\,-2+2,\,0)=(1,0,0)$, $(1-1,\,-1+2,\,0)=(0,1,0)$, $(-3+3,\,6-6,\,1)=(0,0,1)$ ✓. $\blacksquare$` },

{ id: 'G8.7', sez: 8, tema: 'Regola di Cramer', d: 2,
  t: r`Risolvere con la regola di Cramer $\begin{cases}x+y=3\\y+z=5\\x+z=4\end{cases}$.`,
  hints: [ r`Calcola $\Delta=\det A$ prima di tutto.`,
           r`Per $\Delta_j$ sostituisci la colonna $j$ con $(3,5,4)$.` ],
  sol: r`$$\Delta=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=2,\ \ \Delta_1=\begin{vmatrix}3&1&0\\5&1&1\\4&0&1\end{vmatrix}=2,\ \ \Delta_2=\begin{vmatrix}1&3&0\\0&5&1\\1&4&1\end{vmatrix}=4,\ \ \Delta_3=\begin{vmatrix}1&1&3\\0&1&5\\1&0&4\end{vmatrix}=6.$$
Quindi $(x,y,z)=(1,2,3)$.<br><br>
<strong>Controllo:</strong> $1+2=3$, $2+3=5$, $1+3=4$ ✓. $\blacksquare$` },

{ id: 'G8.8', sez: 8, tema: 'Kronecker', d: 2,
  t: r`Con il teorema di Kronecker, trovare il rango di $M=\begin{bmatrix}1&2&1&0\\2&4&3&1\\1&2&2&k\end{bmatrix}$ al variare di $k\in\R$, e una base di $\Imag(M)$.`,
  hints: [ r`Parti da un minore non nullo di ordine $2$: per esempio righe 1, 2 e colonne 1, 3.`,
           r`Gli orlati di quel minore sono due: con la colonna 2 e con la colonna 4.`,
           r`La colonna 2 è il doppio della colonna 1, quindi il primo orlato è nullo.` ],
  sol: r`Sia $\delta=\begin{vmatrix}1&1\\2&3\end{vmatrix}=1\ne0$. I due orlati sono
$$\begin{vmatrix}1&2&1\\2&4&3\\1&2&2\end{vmatrix}=0,\qquad\begin{vmatrix}1&1&0\\2&3&1\\1&2&k\end{vmatrix}=k-1.$$
<strong>$k=1$:</strong> entrambi nulli, quindi $r(M)=2$; una base di $\Imag(M)$ è data dalle colonne 1 e 3.<br>
<strong>$k\ne1$:</strong> c'è un minore non nullo di ordine $3$, che è il massimo possibile: $r(M)=3$; una base è data dalle colonne 1, 3, 4.<br><br>
<strong>Controllo col MEG:</strong> per $k=1$ la terza riga è la differenza delle prime due, quindi $r(M)=2$ ✓. $\blacksquare$` },

{ id: 'G8.9', sez: 8, tema: 'Matrici simili', d: 3,
  t: r`(a) Mostrare che $\begin{bmatrix}1&2\\0&3\end{bmatrix}$ e $\begin{bmatrix}1&0\\0&4\end{bmatrix}$ non sono simili. (b) Mostrare che se $A$ è simile a $I$, allora $A=I$. (c) Dedurne che avere lo stesso determinante non basta per essere simili.`,
  hints: [ r`Per (a) confronta i determinanti.`,
           r`Per (b) calcola $S^{-1}IS$.`,
           r`Per (c) prova $\begin{bmatrix}1&1\\0&1\end{bmatrix}$.` ],
  sol: r`<strong>(a)</strong> I determinanti sono $3$ e $4$. Matrici simili hanno lo stesso determinante, quindi non sono simili.<br>
<strong>(b)</strong> $S^{-1}IS=S^{-1}S=I$, per ogni $S$ invertibile.<br>
<strong>(c)</strong> $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ ha determinante $1=\det I$, ma è diversa da $I$: per (b) non è simile a $I$.<br><br>
<strong>Morale:</strong> il determinante è un test solo in una direzione. Se è diverso, le matrici non sono simili; se è uguale, non si conclude nulla. $\blacksquare$` },

{ id: 'G8.10', sez: 8, tema: 'Potenze', d: 3,
  t: r`Sia $A=\begin{bmatrix}1&1\\1&0\end{bmatrix}$. (a) Calcolare $A^{5}$ e ricavare $F_6$ e $F_5$. (b) Mostrare per induzione che $A^{n}=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}$ per $n\ge1$. (c) Usando il determinante, dedurre l'identità $F_{n+1}F_{n-1}-F_n^{2}=(-1)^{n}$.`,
  hints: [ r`$A^{2}=\begin{bmatrix}2&1\\1&1\end{bmatrix}$.`,
           r`Per l'induzione calcola $A^{n}\cdot A$ e usa la relazione di ricorrenza.`,
           r`$\det(A^{n})=(\det A)^{n}$ e $\det A=-1$.` ],
  sol: r`<strong>(a)</strong> $A^{5}=\begin{bmatrix}8&5\\5&3\end{bmatrix}$, e $\vu_6=A^{5}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}8\\5\end{bmatrix}$: $F_6=8$, $F_5=5$.<br>
<strong>(b)</strong> Per $n=1$: $A=\begin{bmatrix}F_2&F_1\\F_1&F_0\end{bmatrix}$ ✓. Poi
$$A^{n+1}=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}\begin{bmatrix}1&1\\1&0\end{bmatrix}=\begin{bmatrix}F_{n+1}+F_n&F_{n+1}\\F_n+F_{n-1}&F_n\end{bmatrix}=\begin{bmatrix}F_{n+2}&F_{n+1}\\F_{n+1}&F_n\end{bmatrix}.$$
<strong>(c)</strong> $\det(A^{n})=(-1)^{n}$, e il determinante della matrice in (b) è $F_{n+1}F_{n-1}-F_n^{2}$.<br><br>
<strong>Controllo</strong> per $n=5$: $8\cdot3-25=-1$ ✓. $\blacksquare$` },

{ id: 'G8.11', sez: 8, tema: 'Area e volume', d: 1,
  t: r`Calcolare l'area del triangolo di vertici $A(1,1)$, $B(4,2)$, $C(2,5)$.`,
  hints: [ r`Il triangolo è metà del parallelogramma formato da $\overrightarrow{AB}$ e $\overrightarrow{AC}$.`,
           r`Non dimenticare il valore assoluto.` ],
  sol: r`$\overrightarrow{AB}=(3,1)$, $\overrightarrow{AC}=(1,4)$:
$$\operatorname{area}=\frac12\left|\,\begin{vmatrix}3&1\\1&4\end{vmatrix}\,\right|=\frac{11}{2}.$$
Il determinante è positivo: da $\overrightarrow{AB}$ a $\overrightarrow{AC}$ si gira in senso antiorario.<br><br>
<strong>Controllo</strong> partendo da $B$: $\overrightarrow{BA}=(-3,-1)$, $\overrightarrow{BC}=(-2,3)$ e $\tfrac12|-9-2|=\tfrac{11}{2}$ ✓. $\blacksquare$` },

{ id: 'G8.12', sez: 8, tema: 'Area e volume', d: 2,
  t: r`(a) Sia $L:\R^{2}\to\R^{2}$ rappresentata da $\begin{bmatrix}3&1\\1&1\end{bmatrix}$. Quanto vale l'area dell'immagine del disco di raggio $2$? (b) Quanto vale il volume dell'ellissoide di semiassi $1,2,3$?`,
  hints: [ r`Usa $\operatorname{Vol}_n(L(K))=|\det L|\operatorname{Vol}_n(K)$.`,
           r`Il disco di raggio $2$ ha area $4\pi$.`,
           r`L'ellissoide è l'immagine della palla unitaria, di volume $\tfrac43\pi$.` ],
  sol: r`<strong>(a)</strong> $\det L=3-1=2$, quindi l'area è $2\cdot4\pi=8\pi$.<br>
<strong>(b)</strong> $\operatorname{diag}(1,2,3)$ ha determinante $6$: il volume è $6\cdot\tfrac43\pi=8\pi$.<br><br>
<strong>Controllo:</strong> (b) coincide con la formula $\tfrac43\pi abc$ ✓. $\blacksquare$` },

{ id: 'G8.13', sez: 8, tema: 'Calcolo del determinante', d: 2,
  t: r`Per quali $k$ i vettori $(1,k,0)$, $(0,1,k)$, $(k,0,1)$ formano una base di $\R^{3}$? E di $\C^{3}$, se $k\in\C$?`,
  hints: [ r`Sono tre vettori in dimensione tre: basta $\det\ne0$.`,
           r`Il determinante vale $1+k^{3}$.`,
           r`Su $\C$ l'equazione $k^{3}=-1$ ha tre soluzioni.` ],
  sol: r`Mettendo i vettori per colonne, lungo la prima riga:
$$\begin{vmatrix}1&0&k\\k&1&0\\0&k&1\end{vmatrix}=1\cdot1+k\cdot k^{2}=1+k^{3}.$$
<strong>Su $\R$:</strong> base $\iff k\ne-1$.<br>
<strong>Su $\C$:</strong> base $\iff k\notin\left\{-1,\ \tfrac12+\tfrac{\sqrt3}{2}i,\ \tfrac12-\tfrac{\sqrt3}{2}i\right\}$, le tre radici cubiche di $-1$.<br><br>
<strong>Controllo:</strong> per $k=-1$ i tre vettori sommano a $\underline0$, quindi sono dipendenti ✓. $\blacksquare$` },

{ id: 'G8.14', sez: 8, tema: 'Area e volume', d: 2,
  t: r`Sia $L:P_2\to P_2$, $L(p):=p+p'$. Calcolare $\det(L)$ usando la base $\{1,x,x^{2}\}$ e poi la base $\{1,\,x+1,\,x^{2}\}$. Che cosa si osserva?`,
  hints: [ r`Nella matrice rappresentativa, nelle colonne vanno le coordinate delle immagini dei vettori di base.`,
           r`$L(x^{2})=x^{2}+2x$.`,
           r`Nella seconda base: $x^{2}+2x=-2\cdot1+2(x+1)+x^{2}$.` ],
  sol: r`<strong>Prima base.</strong> $L(1)=1$, $L(x)=1+x$, $L(x^{2})=2x+x^{2}$:
$$A=\begin{bmatrix}1&1&0\\0&1&2\\0&0&1\end{bmatrix},\qquad\det A=1.$$
<strong>Seconda base.</strong> $L(1)=1$, $L(x+1)=x+2=1+(x+1)$, $L(x^{2})=-2+2(x+1)+x^{2}$:
$$\tilde A=\begin{bmatrix}1&1&-2\\0&1&2\\0&0&1\end{bmatrix},\qquad\det\tilde A=1.$$
Le matrici sono diverse, ma i determinanti coincidono: $\det(L)=1$ non dipende dalla base, perché $A$ e $\tilde A$ sono simili.<br><br>
<strong>Controllo:</strong> $L$ è invertibile, coerente con $\det(L)\ne0$: $p+p'=0$ con $p$ polinomio implica $p=0$ ✓. $\blacksquare$` },

/* ---------- Sezione 9 · Diagonalizzazione ---------- */
{ id: 'G9.1', sez: 9, tema: 'Autovalori e autospazi', d: 1,
  t: r`Sia $A=\begin{bmatrix}4&2\\-1&1\end{bmatrix}$. Trovare autovalori e autospazi di $A$, e matrici $S$ invertibile e $D$ diagonale con $A=SDS^{-1}$.`,
  hints: [ r`Per una $2\times2$: $p(\lambda)=\lambda^2-\tr(A)\lambda+\det A$.`,
           r`$\tr A=5$ e $\det A=6$: gli autovalori sono $2$ e $3$.`,
           r`$A-2I=\begin{bmatrix}2&2\\-1&-1\end{bmatrix}$ dà $x+y=0$.` ],
  sol: r`<strong>Autovalori.</strong> $p(\lambda)=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)$: $\lambda_1=2$, $\lambda_2=3$, distinti, quindi $A$ è diagonalizzabile su $\R$.<br><br>
<strong>$\lambda_1=2$.</strong> $A-2I=\begin{bmatrix}2&2\\-1&-1\end{bmatrix}$: una sola equazione, $x+y=0$. $W_2=\operatorname{span}\{(1,-1)\}$.<br>
<strong>$\lambda_2=3$.</strong> $A-3I=\begin{bmatrix}1&2\\-1&-2\end{bmatrix}$: $x+2y=0$. $W_3=\operatorname{span}\{(2,-1)\}$.<br><br>
$$S=\begin{bmatrix}1&2\\-1&-1\end{bmatrix},\qquad D=\diag(2,3).$$
<strong>Controllo:</strong> $A(1,-1)=(2,-2)=2(1,-1)$ ✓ e $A(2,-1)=(6,-3)=3(2,-1)$ ✓. Anche $2+3=5=\tr A$ e $2\cdot3=6=\det A$ ✓. $\blacksquare$` },

{ id: 'G9.2', sez: 9, tema: 'Diagonalizzare', d: 2,
  t: r`Stabilire se $A=\begin{bmatrix}1&0&0\\1&2&0\\-1&0&2\end{bmatrix}$ è diagonalizzabile su $\R$ e, in caso affermativo, trovare $S$ e $D$ con $A=SDS^{-1}$.`,
  hints: [ r`$A$ è triangolare bassa: gli autovalori si leggono sulla diagonale.`,
           r`$2$ è doppio: basta calcolare $r(A-2I)$.`,
           r`$A-2I$ ha la seconda e la terza colonna nulle.` ],
  sol: r`<strong>Autovalori.</strong> $A$ è triangolare: $\lambda_1=1$ semplice e $\lambda_{2,3}=2$ doppio. L'autovalore semplice è regolare; resta $\lambda=2$.<br><br>
<strong>$\lambda=2$.</strong> $A-2I=\begin{bmatrix}-1&0&0\\1&0&0\\-1&0&0\end{bmatrix}$ ha rango $1$, quindi $m_g(2)=3-1=2=m_a(2)$: regolare. $A$ è diagonalizzabile su $\R$.<br>
L'unica equazione è $x=0$, con $y,z$ libere: $W_2=\operatorname{span}\{(0,1,0),(0,0,1)\}$.<br><br>
<strong>$\lambda=1$.</strong> $A-I=\begin{bmatrix}0&0&0\\1&1&0\\-1&0&1\end{bmatrix}$: $x+y=0$ e $-x+z=0$, cioè $y=-x$, $z=x$. $W_1=\operatorname{span}\{(1,-1,1)\}$.<br><br>
$$S=\begin{bmatrix}1&0&0\\-1&1&0\\1&0&1\end{bmatrix},\qquad D=\diag(1,2,2).$$
<strong>Controllo:</strong> $A(1,-1,1)=(1,\,1-2,\,-1+2)=(1,-1,1)$ ✓; $A(0,1,0)=(0,2,0)$ ✓; $A(0,0,1)=(0,0,2)$ ✓. Quindi $AS=SD$. $\blacksquare$` },

{ id: 'G9.3', sez: 9, tema: 'Diagonalizzabilità con parametro', d: 2,
  t: r`Per quali $k\in\R$ la matrice $A_k=\begin{bmatrix}2&0&0\\k&2&0\\1&1&1\end{bmatrix}$ è diagonalizzabile? Per quei valori, trovare una base di $\R^3$ fatta di autovettori.`,
  hints: [ r`Gli autovalori non dipendono da $k$: la matrice è triangolare.`,
           r`L'autovalore da controllare è quello doppio, $2$.`,
           r`$A_k-2I=\begin{bmatrix}0&0&0\\k&0&0\\1&1&-1\end{bmatrix}$: quando ha rango $1$?` ],
  sol: r`<strong>Autovalori.</strong> $A_k$ è triangolare bassa: $2$ (doppio) e $1$ (semplice, quindi regolare).<br><br>
<strong>$\lambda=2$.</strong> $A_k-2I=\begin{bmatrix}0&0&0\\k&0&0\\1&1&-1\end{bmatrix}$.
<ul><li>Se $k\ne0$ le righe $(k,0,0)$ e $(1,1,-1)$ sono indipendenti: rango $2$, $m_g(2)=1\lt2$. Non diagonalizzabile.</li>
<li>Se $k=0$ resta la sola riga $(1,1,-1)$: rango $1$, $m_g(2)=2=m_a(2)$. Diagonalizzabile.</li></ul>
<strong>Base per $k=0$.</strong> $W_2$: $x+y-z=0$, con $x,y$ libere: $(1,0,1)$ e $(0,1,1)$. $W_1$: $A_0-I=\begin{bmatrix}1&0&0\\0&1&0\\1&1&0\end{bmatrix}$ dà $x=y=0$: $(0,0,1)$.<br>
La base è $\{(1,0,1),(0,1,1),(0,0,1)\}$.<br><br>
<strong>Controllo:</strong> $A_0(1,0,1)=(2,0,2)$ ✓, $A_0(0,1,1)=(0,2,2)$ ✓, $A_0(0,0,1)=(0,0,1)$ ✓.<br>
<strong>Morale:</strong> il parametro non sposta gli autovalori, ma cambia la dimensione dell'autospazio. È il caso tipico dei quiz. $\blacksquare$` },

{ id: 'G9.4', sez: 9, tema: 'Diagonalizzabilità con parametro', d: 1,
  t: r`Per quali $k\in\R$ la matrice $\begin{bmatrix}2&1\\0&k\end{bmatrix}$ è diagonalizzabile su $\R$?`,
  hints: [ r`Gli autovalori sono $2$ e $k$.`,
           r`Se $k\ne2$ sono distinti. E se $k=2$?` ],
  sol: r`La matrice è triangolare: autovalori $2$ e $k$.
<ul><li>$k\ne2$: due autovalori reali distinti, quindi diagonalizzabile su $\R$ (Corollario).</li>
<li>$k=2$: autovalore doppio $2$, e $A-2I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ ha rango $1$, quindi $m_g(2)=1\lt2$. Non diagonalizzabile.</li></ul>
<strong>Risposta:</strong> diagonalizzabile se e solo se $k\ne2$.<br>
<strong>Controllo</strong> per $k=0$: autovalori $2,0$; $A(1,0)=(2,0)=2(1,0)$ ✓ e $A(1,-2)=(0,0)=0\cdot(1,-2)$ ✓. $\blacksquare$` },

{ id: 'G9.5', sez: 9, tema: 'Su R o su C', d: 2,
  t: r`Sia $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Mostrare che $A$ è diagonalizzabile su $\C$ ma non su $\R$, e trovare $S\in\M_{\C}(2,2)$ e $D$ diagonale con $A=SDS^{-1}$. (È l'esempio chiesto nella Parte C di gennaio 2026.)`,
  hints: [ r`$P_A(\lambda)=\lambda^2+1$.`,
           r`Per $\lambda=i$: $A-iI=\begin{bmatrix}-i&-1\\1&-i\end{bmatrix}$, e la prima riga dà $y=-ix$.` ],
  sol: r`<strong>Autovalori.</strong> $P_A(\lambda)=\begin{vmatrix}-\lambda&-1\\1&-\lambda\end{vmatrix}=\lambda^2+1$, con radici $i$ e $-i$.
<ul><li>Su $\C$: due autovalori distinti in una $2\times2$, quindi diagonalizzabile.</li>
<li>Su $\R$: gli autovalori non sono reali, quindi non diagonalizzabile (Teorema 1a).</li></ul>
<strong>Autovettori.</strong> $\lambda=i$: $-ix-y=0$, cioè $y=-ix$: $(1,-i)$. $\lambda=-i$: $ix-y=0$: $(1,i)$.
$$S=\begin{bmatrix}1&1\\-i&i\end{bmatrix},\qquad D=\diag(i,-i).$$
<strong>Controllo:</strong> $A(1,-i)=(i,1)$ e $i\cdot(1,-i)=(i,-i^2)=(i,1)$ ✓; $A(1,i)=(-i,1)$ e $-i\cdot(1,i)=(-i,1)$ ✓.<br>
<strong>Attenzione:</strong> all'esame la risposta va giustificata, come qui. Non basta scrivere la matrice. $\blacksquare$` },

{ id: 'G9.6', sez: 9, tema: 'Matrici simili', d: 2,
  t: r`Le matrici $A=\begin{bmatrix}3&1\\0&3\end{bmatrix}$ e $B=\begin{bmatrix}3&0\\1&3\end{bmatrix}$ hanno lo stesso polinomio caratteristico? Sono simili? E $A$ è simile a $3I$?`,
  hints: [ r`Entrambe sono triangolari.`,
           r`Matrici simili hanno le stesse molteplicità geometriche.`,
           r`Per $3I$: quanto vale $S^{-1}(3I)S$?` ],
  sol: r`<strong>Polinomio.</strong> Entrambe sono triangolari con diagonale $3,3$: $P_A=P_B=(3-\lambda)^2$.<br><br>
<strong>$A$ e $B$.</strong> $A^{T}=B$, ed entrambe hanno $m_g(3)=1$ ($A-3I$ e $B-3I$ hanno rango $1$). Infatti sono simili: con $S=\begin{bmatrix}0&1\\1&0\end{bmatrix}$, che scambia i due vettori della base, $S^{-1}AS=\begin{bmatrix}3&0\\1&3\end{bmatrix}=B$.<br>
<strong>Controllo:</strong> $AS=\begin{bmatrix}1&3\\3&0\end{bmatrix}$ e $SB=\begin{bmatrix}1&3\\3&0\end{bmatrix}$ ✓.<br><br>
<strong>$A$ e $3I$.</strong> Stesso polinomio, ma non simili: $S^{-1}(3I)S=3I$ per ogni $S$, quindi l'unica matrice simile a $3I$ è $3I$ stessa. Lo si vede anche dalle molteplicità: $m_g(3)=2$ per $3I$ e $1$ per $A$.<br>
<strong>Morale:</strong> lo stesso polinomio caratteristico è necessario, non sufficiente. $\blacksquare$` },

{ id: 'G9.7', sez: 9, tema: 'Potenze', d: 3,
  t: r`Sia $A=\begin{bmatrix}4&2\\-1&1\end{bmatrix}$ (esercizio G9.1). Calcolare $A^k$ per ogni $k\in\N$.`,
  hints: [ r`Da G9.1: $A=SDS^{-1}$ con $S=\begin{bmatrix}1&2\\-1&-1\end{bmatrix}$, $D=\diag(2,3)$.`,
           r`$\det S=1$, quindi $S^{-1}=\begin{bmatrix}-1&-2\\1&1\end{bmatrix}$.`,
           r`$A^k=S\,\diag(2^k,3^k)\,S^{-1}$.` ],
  sol: r`$\det S=-1+2=1$, quindi $S^{-1}=\begin{bmatrix}-1&-2\\1&1\end{bmatrix}$. Allora
$$A^k=\begin{bmatrix}1&2\\-1&-1\end{bmatrix}\begin{bmatrix}2^k&0\\0&3^k\end{bmatrix}\begin{bmatrix}-1&-2\\1&1\end{bmatrix}=\begin{bmatrix}1&2\\-1&-1\end{bmatrix}\begin{bmatrix}-2^k&-2^{k+1}\\3^k&3^k\end{bmatrix}$$
$$=\begin{bmatrix}2\cdot3^k-2^k&2\cdot3^k-2^{k+1}\\2^k-3^k&2^{k+1}-3^k\end{bmatrix}.$$
<strong>Controllo:</strong> $k=0$ dà $I$ ✓; $k=1$ dà $\begin{bmatrix}6-2&6-4\\2-3&4-3\end{bmatrix}=A$ ✓; $k=2$ dà $\begin{bmatrix}14&10\\-5&-1\end{bmatrix}$, che è $A\cdot A$ ✓. $\blacksquare$` },

{ id: 'G9.8', sez: 9, tema: 'Endomorfismi', d: 3,
  t: r`Sia $L:P_2\to P_2$, $L(p)(x):=x\,p'(x)+p'(x)$. Scrivere la matrice di $L$ nella base $\{1,x,x^{2}\}$, stabilire se $L$ è diagonalizzabile e trovare una base di $P_2$ fatta di autovettori di $L$.`,
  hints: [ r`$L(1)=0$, $L(x)=x+1$, $L(x^{2})=2x^{2}+2x$.`,
           r`La matrice è triangolare alta.`,
           r`Gli autovettori di $L$ sono i polinomi che hanno come coordinate gli autovettori della matrice.` ],
  sol: r`<strong>Matrice.</strong> $L(1)=0$, $L(x)=1+x$, $L(x^{2})=2x+2x^{2}$. Le coordinate vanno in colonna:
$$A=\begin{bmatrix}0&1&0\\0&1&2\\0&0&2\end{bmatrix}.$$
<strong>Diagonalizzabilità.</strong> Triangolare: autovalori $0,1,2$, distinti. Quindi $A$, e con lei $L$, è diagonalizzabile.<br><br>
<strong>Autovettori.</strong>
<ul><li>$\lambda=0$: $A\vx=\vzero$ dà $y=0$, $z=0$: $(1,0,0)$, cioè il polinomio $1$.</li>
<li>$\lambda=1$: $A-I$ dà $z=0$ e $x=y$: $(1,1,0)$, cioè $1+x$.</li>
<li>$\lambda=2$: $A-2I=\begin{bmatrix}-2&1&0\\0&-1&2\\0&0&0\end{bmatrix}$ dà $y=2z$, $x=z$: $(1,2,1)$, cioè $1+2x+x^{2}=(1+x)^{2}$.</li></ul>
Base di autovettori: $\{1,\ 1+x,\ (1+x)^{2}\}$.<br><br>
<strong>Controllo sui polinomi:</strong> $L(1)=0$ ✓; $L(1+x)=x+1$ ✓; $L((1+x)^{2})=x\cdot2(1+x)+2(1+x)=2(1+x)^{2}$ ✓.<br>
<strong>Morale:</strong> si lavora sulla matrice e alla fine si torna ai polinomi, come nell'esercizio 2 di gennaio 2025. $\blacksquare$` },

/* ---------- Temi d'esame (usati dalla pagina «Come si risolve») ---------- */
{ id: 'G5.30', sez: 5, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di settembre 2025, esercizio 1.)</em> Sia $T:\M_{\R}(2,2)\to\M_{\R}(2,2)$, $T(A):=CAC^{-1}$, con $C:=\begin{bmatrix}1&2\\0&-1\end{bmatrix}$.<br>(a) Dimostrare che $T$ è lineare. (b) Stabilire se $T$ è iniettiva. (c) Esiste una matrice $A$ con $r(A)\ne r(T(A))$?`,
  hints: [ r`Prima di tutto: $C$ è invertibile? Calcola $\det C$.`,
           r`(b) Se $T(A)=0$, moltiplica a sinistra per $C^{-1}$ e a destra per $C$.`,
           r`(c) $L_{CAC^{-1}}=L_C\circ L_A\circ L_{C^{-1}}$, e $L_C$, $L_{C^{-1}}$ sono biiettive.` ],
  sol: r`<strong>Prima:</strong> $\det C=-1\ne0$, quindi $C$ è invertibile (anzi $C^{2}=I$, cioè $C^{-1}=C$).<br><br>
<strong>(a)</strong> Per le proprietà del prodotto: $T(\lambda A+\mu B)=C(\lambda A+\mu B)C^{-1}=\lambda\,CAC^{-1}+\mu\,CBC^{-1}=\lambda T(A)+\mu T(B)$.<br>
<strong>(b)</strong> Se $T(A)=0$, allora $A=C^{-1}(CAC^{-1})C=C^{-1}\,0\,C=0$. Quindi $\ker T=\{0\}$ e $T$ è iniettiva. Essendo un endomorfismo di uno spazio di dimensione $4$, è anche suriettiva.<br>
<strong>(c)</strong> No. $L_{C^{-1}}(\R^{2})=\R^{2}$, quindi $\operatorname{im}L_{CAC^{-1}}=L_C\bigl(L_A(\R^{2})\bigr)$, e $L_C$ è un isomorfismo, che non cambia la dimensione dei sottospazi: $r(T(A))=\dim L_A(\R^{2})=r(A)$ per ogni $A$.<br><br>
<strong>Controllo</strong> su un caso: $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ dà $T(A)=\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}1&2\\0&-1\end{bmatrix}=\begin{bmatrix}1&2\\0&0\end{bmatrix}$, rango $1$ come $A$ ✓.<br>
<strong>Morale:</strong> con matrici invertibili si ragiona sulla definizione: i conti elemento per elemento non servono. $\blacksquare$` },

{ id: 'G5.31', sez: 5, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Prova in itinere dell'11/11/2025, punti a–c.)</em> Sia $L:\R^{3}\to\R[t]_{\le2}$, $L(a,b,c):=(a+c)+bt+(a+c)t^{2}$.<br>(a) Trovare una base dell'immagine e la dimensione del nucleo di $L$.<br>(b) Data $F(a,b,c):=b+(a+c)t+ct^{2}$, trovare una base di $H:=\{(a,b,c)\in\R^{3}:\ L(a,b,c)=F(a,b,c)\}$.<br>(c) Dato $K:=\operatorname{span}\{(2,2,3),(2,0,1)\}$, trovare una base di $H\cap K$.`,
  hints: [ r`(a) Le immagini di $\mathbf e_1,\mathbf e_2,\mathbf e_3$ generano l'immagine.`,
           r`(b) Due polinomi sono uguali se hanno gli stessi coefficienti di $1$, $t$, $t^{2}$.`,
           r`(c) Prima di risolvere sistemi, guarda se $H$ sta già dentro $K$.` ],
  sol: r`<strong>(a)</strong> $L(\mathbf e_1)=1+t^{2}$, $L(\mathbf e_2)=t$, $L(\mathbf e_3)=1+t^{2}$. Quindi $\operatorname{im}L=\operatorname{span}\{1+t^{2},\,t\}$, e i due polinomi sono indipendenti: base $\{1+t^{2},t\}$, dimensione $2$. Per rango + nullità $\dim\ker L=3-2=1$ (infatti $\ker L$: $a+c=0$, $b=0$, cioè $\operatorname{span}\{(1,0,-1)\}$).<br><br>
<strong>(b)</strong> $L=F$ vuol dire $a+c=b$, $b=a+c$, $a+c=c$, cioè $a=0$ e $b=c$. Quindi $H=\operatorname{span}\{(0,1,1)\}$.<br><br>
<strong>(c)</strong> $(0,1,1)=\frac12(2,2,3)-\frac12(2,0,1)$, quindi $H\subseteq K$ e $H\cap K=H=\operatorname{span}\{(0,1,1)\}$.<br>
Alla lavagna del 27 ottobre il tutor risolve (c) con le equazioni cartesiane. $H$ è $x=0$, $y=z$. Un vettore sta in $K$ se e solo se $\det\begin{bmatrix}2&2&x\\2&0&y\\3&1&z\end{bmatrix}=2x+4y-4z=0$. Il sistema delle tre equazioni dà di nuovo $\operatorname{span}\{(0,1,1)\}$, perché con $x=0$ e $y=z$ la terza è già soddisfatta. Funziona sempre, ma qui accorgersi che $H\subseteq K$ fa prima.<br><br>
<strong>Controllo:</strong> $L(0,1,1)=1+t+t^{2}=F(0,1,1)$ ✓. Il punto (d) di questa prova è l'esercizio G6.14. $\blacksquare$` },

{ id: 'G5.32', sez: 5, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di gennaio 2026, esercizio 3.)</em> Sia $B:=\{B_1,B_2,B_3,B_4\}=\left\{\begin{bmatrix}0&0\\0&1\end{bmatrix},\begin{bmatrix}0&1\\1&0\end{bmatrix},\begin{bmatrix}1&0\\0&0\end{bmatrix},\begin{bmatrix}0&1\\-1&0\end{bmatrix}\right\}$.<br>(a) Verificare che $B$ è una base di $\M_{\R}(2,2)$.<br>(b) Determinare nucleo e spazio delle colonne di $A:=\begin{bmatrix}1&1&0&1\\0&1&1&1\\1&2&1&2\\0&1&1&1\end{bmatrix}$.<br>(c) Sia $L$ l'endomorfismo di $\M_{\R}(2,2)$ che ha matrice $A$ rispetto alla base $B$. Determinare nucleo e immagine di $L$.`,
  hints: [ r`(a) Quattro elementi in uno spazio di dimensione $4$: basta un determinante delle coordinate rispetto alla base canonica.`,
           r`(b) MEG: $R_3\to R_3-R_1$, poi $R_3\to R_3-R_2$ e $R_4\to R_4-R_2$.`,
           r`(c) I vettori trovati in (b) sono <strong>coordinate rispetto a $B$</strong>: ricostruisci le matrici.` ],
  sol: r`<strong>(a)</strong> Le coordinate rispetto alla base canonica, in colonna, danno
$$\begin{vmatrix}0&0&1&0\\0&1&0&1\\0&1&0&-1\\1&0&0&0\end{vmatrix}=-2\ne0,$$
quindi i quattro elementi sono indipendenti e formano una base.<br><br>
<strong>(b)</strong> $A\to\begin{bmatrix}1&1&0&1\\0&1&1&1\\0&0&0&0\\0&0&0&0\end{bmatrix}$. Pivot nelle colonne 1 e 2: $\operatorname{Col}(A)=\operatorname{span}\{(1,0,1,0),(1,1,2,1)\}$. Nucleo: $x_1+x_2+x_4=0$, $x_2+x_3+x_4=0$ con $x_3,x_4$ libere: $\ker A=\operatorname{span}\{(1,-1,1,0),(0,-1,0,1)\}$.<br><br>
<strong>(c)</strong> Si leggono i vettori come coordinate rispetto a $B$:
<ul><li>$(1,0,1,0)\mapsto B_1+B_3=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ e $(1,1,2,1)\mapsto B_1+B_2+2B_3+B_4=\begin{bmatrix}2&2\\0&1\end{bmatrix}$: questi generano $\operatorname{im}L$;</li>
<li>$(1,-1,1,0)\mapsto B_1-B_2+B_3=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ e $(0,-1,0,1)\mapsto -B_2+B_4=\begin{bmatrix}0&0\\-2&0\end{bmatrix}$: questi generano $\ker L$.</li></ul>
<strong>Controllo:</strong> $\dim\ker L+\dim\operatorname{im}L=2+2=4$ ✓.<br>
<strong>Attenzione:</strong> la risposta sono matrici, non vettori di $\R^{4}$. $\blacksquare$` },

{ id: 'G5.33', sez: 5, tema: 'Tema d\'esame', d: 3,
  t: r`<em>(Appello di febbraio 2026, esercizio 2.)</em> Sia $V:=\M_{\R}(2,2)$ con la base canonica $B:=\{B_1,B_2,B_3,B_4\}$ ($B_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $B_2=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $B_3=\begin{bmatrix}0&0\\1&0\end{bmatrix}$, $B_4=\begin{bmatrix}0&0\\0&1\end{bmatrix}$) e sia $W:=\operatorname{span}\{B_1,B_2,B_3\}$.<br>(a) Verificare che $C:=\{B_1+B_2,\ B_2+B_3,\ B_3-B_2\}$ è una base di $W$.<br>(b) Verificare che $L:W\to V$, $L(X):=AX+X^{T}A$ con $A:=\begin{bmatrix}1&2\\-2&3\end{bmatrix}$, è lineare.<br>(c) Scrivere la matrice rappresentativa di $L$ rispetto alla base $C$ di $W$ e alla base $B$ di $V$.<br>(d) Trovare una base dell'immagine di $L$ e la dimensione del nucleo.`,
  hints: [ r`(a) Una combinazione nulla dei tre: guarda i coefficienti di $B_1$, $B_2$, $B_3$.`,
           r`(c) Calcola $L$ sui tre elementi di $C$. Ogni colonna ha $4$ elementi, perché il codominio ha dimensione $4$.`,
           r`(d) Confronta le colonne: una è multipla di un'altra.` ],
  sol: r`<strong>(a)</strong> $\alpha(B_1+B_2)+\beta(B_2+B_3)+\gamma(B_3-B_2)=\alpha B_1+(\alpha+\beta-\gamma)B_2+(\beta+\gamma)B_3=0$ dà $\alpha=0$, $\beta+\gamma=0$, $\beta-\gamma=0$, cioè tutti nulli. Tre elementi indipendenti in $W$, che ha dimensione $3$: una base.<br>
<strong>(b)</strong> $L(\lambda X+\mu Y)=A(\lambda X+\mu Y)+(\lambda X+\mu Y)^{T}A=\lambda(AX+X^{T}A)+\mu(AY+Y^{T}A)$, perché $(\lambda X+\mu Y)^{T}=\lambda X^{T}+\mu Y^{T}$.<br>
<strong>(c)</strong> $L(B_1+B_2)=\begin{bmatrix}2&3\\-1&0\end{bmatrix}$, $L(B_2+B_3)=\begin{bmatrix}0&4\\4&0\end{bmatrix}$, $L(B_3-B_2)=\begin{bmatrix}0&2\\2&0\end{bmatrix}$. Le coordinate rispetto a $B$ vanno in colonna:
$$M=\begin{bmatrix}2&0&0\\3&4&2\\-1&4&2\\0&0&0\end{bmatrix}.$$
<strong>(d)</strong> La seconda colonna è il doppio della terza, la prima e la terza sono indipendenti: $r(M)=2$. Quindi $\operatorname{im}L=\operatorname{span}\left\{\begin{bmatrix}2&3\\-1&0\end{bmatrix},\begin{bmatrix}0&2\\2&0\end{bmatrix}\right\}$ e $\dim\ker L=3-2=1$.<br><br>
<strong>Controllo:</strong> il nucleo è generato da $(B_2+B_3)-2(B_3-B_2)=\begin{bmatrix}0&3\\-1&0\end{bmatrix}$, e infatti $L\left(\begin{bmatrix}0&3\\-1&0\end{bmatrix}\right)=\begin{bmatrix}0&4\\4&0\end{bmatrix}-2\begin{bmatrix}0&2\\2&0\end{bmatrix}=0$ ✓. $\blacksquare$` },

{ id: 'G6.13', sez: 6, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di giugno 2026, esercizio 1.)</em> In $\R^{4}$ siano $\mathcal A:=P_0+U$ e $\mathcal B:=Q_0+W$, con $P_0:=(1,0,0,1)$, $U:=\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}$, $Q_0:=(0,1,0,1)$, $W:=\operatorname{span}\{(1,0,-1,0),(0,1,1,0)\}$.<br>(a) Trovare equazioni cartesiane di $\mathcal A$ e di $\mathcal B$. (b) Stabilire se $\mathcal A\cap\mathcal B$ è vuoto. (c) Determinare $\mathcal A+\mathcal B:=\{P+Q:\ P\in\mathcal A,\ Q\in\mathcal B\}$ in forma parametrica, con la dimensione.`,
  hints: [ r`(a) Prima le equazioni della giacitura $U$: in $\R^{4}$ un sottospazio di dimensione $2$ ne vuole $4-2=2$. Poi i termini noti si calcolano nel punto $P_0$.`,
           r`(a) Guarda bene $W$: $(1,0,-1,0)=(1,1,0,0)-(0,1,1,0)$.`,
           r`(c) $\mathcal A+\mathcal B=(P_0+Q_0)+(U+W)$.` ],
  sol: r`<strong>(a)</strong> $U^{\perp}$: $x+y=0$, $y+z=0$, con $z,w$ libere, dà la base $\{(1,-1,1,0),(0,0,0,1)\}$. Quindi $U:\ x-y+z=0,\ w=0$, e con i termini noti calcolati in $P_0$:
$$\mathcal A:\ x-y+z=1,\quad w=1.$$
Poiché $(1,0,-1,0)=(1,1,0,0)-(0,1,1,0)$, $W=U$: stesse equazioni, con i termini noti calcolati in $Q_0$:
$$\mathcal B:\ x-y+z=-1,\quad w=1.$$
<strong>(b)</strong> Mettendo insieme le equazioni, $x-y+z=1$ e $x-y+z=-1$ si contraddicono: $\mathcal A\cap\mathcal B=\emptyset$. Sono due «piani» paralleli e distinti di $\R^{4}$.<br>
<strong>(c)</strong> $\mathcal A+\mathcal B=(1,1,0,2)+\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}$, perché $U+W=U$. Dimensione $2$.<br><br>
<strong>Controllo:</strong> $P_0$ dà $1-0+0=1$ e $w=1$ ✓; $Q_0$ dà $0-1+0=-1$ e $w=1$ ✓; i due vettori di $U$ soddisfano $x-y+z=0$ ✓. $\blacksquare$` },

{ id: 'G6.14', sez: 6, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Prova in itinere dell'11/11/2025, punto d.)</em> Con $L(a,b,c):=(a+c)+bt+(a+c)t^{2}$ (esercizio G5.31), verificare che $\ell_1:=\{(a,b,c)\in\R^{3}:\ L(a,b,c)=1+t^{2}\}$ è una retta e determinare la posizione reciproca di $\ell_1$ e della retta $\ell_2:\ \mathbf r=(0,0,2)+t(1,0,0)$.`,
  hints: [ r`Uguaglia i coefficienti: quante equazioni indipendenti restano?`,
           r`Scrivi $\ell_1$ in forma parametrica e confronta le direzioni.`,
           r`Direzioni non parallele: incidenti o sghembe? Cerca un punto comune.` ],
  sol: r`<strong>È una retta.</strong> $L(a,b,c)=1+t^{2}$ vuol dire $a+c=1$, $b=0$ (la terza equazione ripete la prima): due equazioni indipendenti in $\R^{3}$, quindi $3-2=1$ parametro. Con $a=s$: $\ell_1:\ (s,0,1-s)=(0,0,1)+s(1,0,-1)$.<br><br>
<strong>Posizione.</strong> Le direzioni $(1,0,-1)$ e $(1,0,0)$ non sono parallele. Punto comune: $(s,0,1-s)=(t,0,2)$ dà $s=t$ e $1-s=2$, cioè $s=t=-1$. Le rette sono <strong>incidenti</strong> in $(-1,0,2)$.<br><br>
<strong>Controllo:</strong> $L(-1,0,2)=1+0\,t+1\,t^{2}$ ✓ e $(-1,0,2)=(0,0,2)-1\cdot(1,0,0)$ ✓.<br>
Alla lavagna del 27 ottobre il tutor parametrizza $\ell_1$ con $z=t$, cioè $(1-t,0,t)$, e trova lo stesso punto per $t=2$; che le rette non siano parallele lo legge dal rango della matrice delle direzioni, $r\begin{bmatrix}-1&0&1\\1&0&0\end{bmatrix}=2$.<br>
<strong>Attenzione:</strong> «non parallele» non vuol dire «sghembe»: il punto comune va cercato. $\blacksquare$` },

{ id: 'G7.13', sez: 7, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di febbraio 2026, esercizio 1.)</em> Siano $U:=\operatorname{span}\{(1,0,0,-2),(0,1,1,0),(1,-1,0,0)\}$ e $W:=\{(x_1,x_2,x_3,x_4)\in\R^{4}:\ x_1+x_2+x_3+x_4=0\}$.<br>(a) Scrivere un'equazione cartesiana di $U$. (b) Scrivere $U^{\perp}$ in forma parametrica. (c) Trovare una base di $U\cap W$ e una di $U+W$.`,
  hints: [ r`(a) Riduci a scala $[\vv_1|\vv_2|\vv_3|\vx]$ con $\vx=(x,y,z,w)$ e imponi che l'ultima colonna non abbia pivot.`,
           r`(b) $\dim U^{\perp}=4-3=1$, e i coefficienti dell'equazione di $U$ formano un vettore ortogonale a $U$.`,
           r`(c) $U\cap W$: metti a sistema l'equazione di $U$ e quella di $W$. $U+W$: Grassmann.` ],
  sol: r`<strong>(a)</strong> Righe di $[\vv_1|\vv_2|\vv_3|\vx]$: $(1,0,1\,|\,x)$, $(0,1,-1\,|\,y)$, $(0,1,0\,|\,z)$, $(-2,0,0\,|\,w)$. Con $R_3\to R_3-R_2$, $R_4\to R_4+2R_1$ e poi $R_4\to R_4-2R_3$ l'ultima riga diventa $(0,0,0\,|\,2x+2y-2z+w)$. I tre vettori sono indipendenti, $\dim U=3$, e
$$U:\ 2x+2y-2z+w=0.$$
<strong>(b)</strong> $U^{\perp}=\operatorname{span}\{(2,2,-2,1)\}$: $(x,y,z,w)=t(2,2,-2,1)$, $t\in\R$.<br>
<strong>(c)</strong> Il sistema $2x+2y-2z+w=0$, $x+y+z+w=0$, sottraendo dalla prima il doppio della seconda, dà $-4z-w=0$: quindi $w=-4z$ e, dalla seconda, $x=-y+3z$. Con $y,z$ libere:
$$U\cap W=\operatorname{span}\{(-1,1,0,0),\,(3,0,1,-4)\},\qquad\dim(U\cap W)=2.$$
Per Grassmann $\dim(U+W)=3+3-2=4$: $U+W=\R^{4}$, con la base canonica.<br><br>
<strong>Controllo:</strong> $(3,0,1,-4)$: $6+0-2-4=0$ ✓ e $3+0+1-4=0$ ✓. Il prof trova la base $\{(1,-1,0,0),(2,1,1,-4)\}$, che genera lo stesso piano: $(2,1,1,-4)=(3,0,1,-4)+(-1,1,0,0)$. $\blacksquare$` },

{ id: 'G7.14', sez: 7, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(La tua prova in itinere, 30/10/2026.)</em> Siano $A:=\begin{bmatrix}1&0&1&0\\0&1&1&0\\1&1&2&0\\0&0&0&1\end{bmatrix}$, $U:=\operatorname{Col}(A)$ e $W:=\operatorname{span}\{\mathbf e_1,\mathbf e_2\}$ in $\R^{4}$.<br>(a) Una base di $U$ e una di $U+W$, con le dimensioni. (b) Una base di $U\cap W$. (c) Una base di $\ker L_A$; $L_A$ è iniettiva? Suriettiva? (d) Tutti gli $\vx$ con $A\vx=(1,1,2,0)$.`,
  hints: [ r`(a) Riduci $[A\,|\,\mathbf e_1\,\mathbf e_2]$: i pivot dicono quali colonne tenere.`,
           r`(b) Grassmann dà la dimensione. Per la base: $U$ in parametrica e le equazioni $z=w=0$ di $W$.`,
           r`(d) Guarda il vettore: è una colonna di $A$.` ],
  sol: r`<strong>(a)</strong> Con $R_3\to R_3-R_1$, $R_3\to R_3-R_2$, $R_3\leftrightarrow R_4$ i pivot cadono nelle colonne 1, 2, 4, 5. Base di $U$: $\{(1,0,1,0),(0,1,1,0),(0,0,0,1)\}$, $\dim U=3$ (la terza colonna è la somma delle prime due). Base di $U+W$: quei tre vettori più $\mathbf e_1$, $\dim(U+W)=4$.<br><br>
<strong>(b)</strong> $\dim(U\cap W)=3+2-4=1$. $U$: $x=t_1$, $y=t_2$, $z=t_1+t_2$, $w=t_3$; le equazioni di $W$ sono $z=w=0$, quindi $t_3=0$, $t_1=-t_2$: $U\cap W=\operatorname{span}\{(-1,1,0,0)\}$.<br><br>
<strong>(c)</strong> Il sistema ridotto è $x+z=0$, $y+z=0$, $w=0$: $\ker L_A=\operatorname{span}\{(1,1,-1,0)\}$. Non iniettiva. $\dim\operatorname{im}L_A=4-1=3\lt4$: non suriettiva.<br><br>
<strong>(d)</strong> $(1,1,2,0)$ è la terza colonna di $A$, quindi $\vx_0=(0,0,1,0)$ è una soluzione. Tutte: $\vx=(0,0,1,0)+t(1,1,-1,0)=(t,\,t,\,1-t,\,0)$, $t\in\R$.<br><br>
<strong>Controllo:</strong> $A(1,1,-1,0)=(1-1,\,1-1,\,1+1-2,\,0)=\vzero$ ✓. $\blacksquare$` },

{ id: 'G9.9', sez: 9, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di giugno 2026, esercizio 2.)</em> Sia $V:=\M_{\R}(3,3)$ e $\tau:V\to V$, $\tau(M):=M^{T}$. Siano $S:=\{M:\ M^{T}=M\}$ e $A:=\{M:\ M^{T}=-M\}$.<br>(a) Verificare che $\tau$ è un endomorfismo. (b) Verificare che $S$ e $A$ sono sottospazi. (c) Trovare una base e la dimensione di $S$ e di $A$. (d) Determinare gli autospazi di $\tau$ e stabilire se $\tau$ è diagonalizzabile.`,
  hints: [ r`(c) Scrivi $M$ con nove incognite: quante equazioni impone $M^{T}=M$?`,
           r`(d) Che cosa vuol dire $\tau(M)=\lambda M$ per $\lambda=1$? E per $\lambda=-1$?`,
           r`(d) Somma le molteplicità geometriche e confrontala con $\dim V=9$.` ],
  sol: r`<strong>(a)</strong> $(\lambda M+\mu N)^{T}=\lambda M^{T}+\mu N^{T}$, e $\tau$ va da $V$ in $V$: è un endomorfismo.<br>
<strong>(b)</strong> La matrice nulla sta in $S$; se $M,N\in S$, allora $(\lambda M+\mu N)^{T}=\lambda M+\mu N$. Per $A$ allo stesso modo, con il segno meno.<br>
<strong>(c)</strong> $M\in S$ se e solo se $m_{12}=m_{21}$, $m_{13}=m_{31}$, $m_{23}=m_{32}$: tre equazioni, sei variabili libere, $\dim S=6$. Base: $E_{11},E_{22},E_{33},E_{12}+E_{21},E_{13}+E_{31},E_{23}+E_{32}$, dove $E_{ij}$ ha $1$ al posto $(i,j)$ e zero altrove.<br>
$M\in A$ se e solo se la diagonale è nulla e $m_{ji}=-m_{ij}$: $\dim A=3$, base $E_{12}-E_{21},\ E_{13}-E_{31},\ E_{23}-E_{32}$.<br>
<strong>(d)</strong> $\tau(M)=M$ vuol dire $M\in S$, e $\tau(M)=-M$ vuol dire $M\in A$: sono gli autospazi degli autovalori $1$ e $-1$, con $m_g(1)=6$ e $m_g(-1)=3$. Poiché $6+3=9=\dim V$, le due basi insieme sono una base di $V$ fatta di autovettori: $\tau$ è diagonalizzabile, e non ci sono altri autovalori.<br><br>
<strong>Controllo:</strong> ogni matrice si scrive $M=\frac12(M+M^{T})+\frac12(M-M^{T})$, simmetrica più antisimmetrica ✓.<br>
<strong>Morale:</strong> con un endomorfismo dato a parole si ragiona sulla definizione; la matrice $9\times9$ non serve.` + '<p class="small muted mb0">' + r`Nella soluzione del prof, subito dopo «altre 6 variabili sono libere», c'è scritto $\dim(S)=9$: è $6$.` + '</p>' },

{ id: 'G9.10', sez: 9, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di febbraio 2026, esercizio 3, punti i–iii.)</em> Sia $A\in\M_{\R}(3,3)$ simmetrica.<br>(i) Verificare che $A^{2}$ è simmetrica. (ii) Se $\vv$ è un autovettore di $A$ relativo a $\lambda$, verificare che è un autovettore di $A^{2}$: con quale autovalore? (iii) Detti $\lambda_1,\lambda_2,\lambda_3$ gli autovalori di $A$, quali sono quelli di $A^{2}$?`,
  hints: [ r`(i) $(AB)^{T}=B^{T}A^{T}$.`,
           r`(ii) Applica $A$ due volte a $\vv$.`,
           r`(iii) Se $A=SDS^{-1}$, quanto vale $A^{2}$?` ],
  sol: r`<strong>(i)</strong> $(A^{2})^{T}=(AA)^{T}=A^{T}A^{T}=AA=A^{2}$.<br>
<strong>(ii)</strong> $A^{2}\vv=A(A\vv)=A(\lambda\vv)=\lambda A\vv=\lambda^{2}\vv$, e $\vv\ne\vzero$: autovettore di $A^{2}$ relativo a $\lambda^{2}$.<br>
<strong>(iii)</strong> $\lambda_1^{2},\lambda_2^{2},\lambda_3^{2}$. Se $A=SDS^{-1}$ con $D=\diag(\lambda_1,\lambda_2,\lambda_3)$, allora $A^{2}=SD^{2}S^{-1}$ e $D^{2}=\diag(\lambda_1^{2},\lambda_2^{2},\lambda_3^{2})$ ✓.<br><br>
<strong>Attenzione:</strong> il punto (iii) usa che una matrice simmetrica reale è <strong>diagonalizzabile</strong>, il <a href="sezioni/10-euclidei.html#spettrale">teorema spettrale</a> della Lezione 12. Il punto (iv) del tema, «$A^{2}$ è definita positiva», usa le forme quadratiche: è l'esercizio G11.4.<br>
<strong>Controllo</strong> su un caso: $A=\diag(2,-1,3)$ è simmetrica, $A^{2}=\diag(4,1,9)$ ✓. $\blacksquare$` },

/* ---------- Esercitazioni del tutor dal 21 ottobre al 2 dicembre ---------- */
{ id: 'G2.23', sez: 2, tema: 'Rouché-Capelli', d: 1,
  t: r`(Esercitazione dell'11 novembre.) Discutere e risolvere il sistema
$$\begin{cases}x_1-x_3+2x_5=1\\x_2+x_4=2\\2x_1-x_2+x_6=3\end{cases}$$`,
  hints: [ r`Tre equazioni in sei incognite: il rango è al più $3$. Se $r(A)=r([A|\vb])=3$ le soluzioni sono $\infty^{6-3}$.`,
           r`MEG: $R_2\leftrightarrow R_3$, poi $R_2\to R_2-2R_1$ e $R_3\to R_3+R_2$. Oppure Kronecker, con il minore delle colonne $1,2,6$.`,
           r`Per risolvere, ricava le incognite che compaiono in una sola equazione.` ],
  sol: r`<strong>Rango.</strong> Con il MEG ($R_2\leftrightarrow R_3$, $R_2\to R_2-2R_1$, $R_3\to R_3+R_2$):
$$\left[\begin{array}{cccccc|c}1&0&-1&0&2&0&1\\0&1&0&1&0&0&2\\2&-1&0&0&0&1&3\end{array}\right]\longrightarrow\left[\begin{array}{cccccc|c}1&0&-1&0&2&0&1\\0&-1&2&0&-4&1&1\\0&0&2&1&-4&1&3\end{array}\right]$$
Tre pivot, tutti in $A$: $r(A)=r([A|\vb])=3$. Per Rouché-Capelli il sistema è compatibile, con $\infty^{6-3}=\infty^{3}$ soluzioni.<br>
Con Kronecker basta un minore, quello delle colonne $1,2,6$ di $A$:
$$\begin{vmatrix}1&0&0\\0&1&0\\2&-1&1\end{vmatrix}=1\ne0,$$
che è anche un minore di $[A|\vb]$: entrambi i ranghi valgono $3$.<br><br>
<strong>Soluzioni.</strong> Il tutor sceglie come libere $x_3=a$, $x_5=b$, $x_6=c$. Dalla prima $x_1=a-2b+1$, dalla terza $x_2=2x_1+x_6-3=2a-4b+c-1$, dalla seconda $x_4=2-x_2$:
$$\vx=\begin{bmatrix}1\\-1\\0\\3\\0\\0\end{bmatrix}+a\begin{bmatrix}1\\2\\1\\-2\\0\\0\end{bmatrix}+b\begin{bmatrix}-2\\-4\\0\\4\\1\\0\end{bmatrix}+c\begin{bmatrix}0\\1\\0\\-1\\0\\1\end{bmatrix},\qquad a,b,c\in\R.$$
<strong>Controllo</strong> con $a=b=c=0$, cioè $(1,-1,0,3,0,0)$: $1-0+0=1$, $-1+3=2$, $2+1+0=3$ ✓. I tre vettori di direzione risolvono l'omogeneo: per esempio $(-2,-4,0,4,1,0)$ dà $-2-0+2=0$, $-4+4=0$, $-4+4+0=0$ ✓.<br>
<strong>Morale:</strong> si fa ancora prima con le incognite che stanno in una sola equazione: $x_5$ nella prima, $x_4$ nella seconda, $x_6$ nella terza. Con $x_1,x_2,x_3$ libere il sistema è già risolto. $\blacksquare$` },

{ id: 'G3.14', sez: 3, tema: 'Combinazioni lineari e span', d: 1,
  t: r`(Esercitazione dell'11 novembre.) Scrivere $\vv=(1,-2,5)$ come combinazione lineare di $\vv_1=(1,1,1)$, $\vv_2=(1,2,3)$, $\vv_3=(2,-1,1)$.`,
  hints: [ r`Cerca $\lambda_1,\lambda_2,\lambda_3$ con $\lambda_1\vv_1+\lambda_2\vv_2+\lambda_3\vv_3=\vv$: è un sistema con i $\vv_i$ nelle colonne.`,
           r`MEG: $R_2-R_1$, $R_3-R_1$, poi $R_3-2R_2$.`,
           r`Si arriva a $5\lambda_3=10$: risali.` ],
  sol: r`Il sistema ha matrice completa
$$\left[\begin{array}{ccc|c}1&1&2&1\\1&2&-1&-2\\1&3&1&5\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}1&1&2&1\\0&1&-3&-3\\0&2&-1&4\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}1&1&2&1\\0&1&-3&-3\\0&0&5&10\end{array}\right]$$
($R_2-R_1$, $R_3-R_1$, poi $R_3-2R_2$). Tre pivot: $r(A)=r([A|\vb])=3$, soluzione unica. Risalendo: $\lambda_3=2$, $\lambda_2=-3+3\cdot2=3$, $\lambda_1=1-3-4=-6$.
$$\boxed{\vv=-6\vv_1+3\vv_2+2\vv_3}$$
<strong>Controllo:</strong> $-6(1,1,1)+3(1,2,3)+2(2,-1,1)=(-6+3+4,\ -6+6-2,\ -6+9+2)=(1,-2,5)$ ✓.<br>
Il tutor chiude con «provare con Cramer»: il MEG senza scambi non cambia il determinante, quindi $\det A=1\cdot1\cdot5=5$, e per esempio $\lambda_3=\frac15\begin{vmatrix}1&1&1\\1&2&-2\\1&3&5\end{vmatrix}=\frac{10}5=2$ ✓. $\blacksquare$` },

{ id: 'G5.34', sez: 5, tema: 'Matrice rappresentativa', d: 1,
  t: r`(Esercitazione del 21 ottobre.) Sia $f:\R^{2}\to\R^{3}$ lineare con $f(\mathbf e_1)=\mathbf e_1+\mathbf e_2+\mathbf e_3$ e $f(\mathbf e_2)=-\mathbf e_1+2\mathbf e_3$. Scrivere la matrice $A_f$ di $f$ rispetto alle basi canoniche e stabilire se $f$ è iniettiva.`,
  hints: [ r`$A_f\mathbf e_1$ è la prima colonna di $A_f$: le colonne sono le immagini dei vettori della base.`,
           r`$f$ è iniettiva se e solo se $\ker f=\{\vzero\}$. Usa rango più nullità.` ],
  sol: r`Le colonne di $A_f$ sono le coordinate di $f(\mathbf e_1)$ e di $f(\mathbf e_2)$:
$$A_f=\begin{bmatrix}1&-1\\1&0\\1&2\end{bmatrix}.$$
Il minore delle prime due righe vale $\begin{vmatrix}1&-1\\1&0\end{vmatrix}=1\ne0$, quindi $r(A_f)=2=\dim\operatorname{Im}f$. Per rango più nullità
$$2=\dim\operatorname{Im}f+\dim\ker f=2+\dim\ker f\quad\Longrightarrow\quad\ker f=\{\vzero\},$$
e $f$ è <strong>iniettiva</strong>.<br><br>
<strong>Controllo:</strong> $f(x,y)=(x-y,\ x,\ x+2y)=\vzero$ dà $x=0$ dalla seconda coordinata, e poi $y=0$ ✓. $\blacksquare$` },

{ id: 'G5.35', sez: 5, tema: 'Nucleo e immagine', d: 1,
  t: r`(Esercitazione del 21 ottobre, tema del 2021.) Per quali $t\in\R$ l'applicazione lineare $f:\R^{2}\to\R^{2}$, $f(x,y)=\bigl(x+ty,\ (t-1)x+2y\bigr)$, è iniettiva?`,
  hints: [ r`$f$ iniettiva $\iff\ker f=\{\vzero\}\iff$ il sistema omogeneo $f(x,y)=\vzero$ ha solo la soluzione nulla.`,
           r`La matrice del sistema è quadrata: serve rango $2$, cioè determinante non nullo.` ],
  sol: r`$\ker f$ è l'insieme delle soluzioni di
$$\begin{cases}x+ty=0\\(t-1)x+2y=0\end{cases}$$
e $f$ è iniettiva se e solo se il sistema non ha soluzioni non banali (il tutor le chiama <em>autosoluzioni</em>), cioè se la matrice dei coefficienti ha rango $2$:
$$\begin{vmatrix}1&t\\t-1&2\end{vmatrix}=2-t(t-1)=-(t^{2}-t-2)=-(t-2)(t+1)\ne0.$$
$$\boxed{f\ \text{iniettiva}\iff t\ne2\ \text{e}\ t\ne-1}$$
Secondo modo, con rango più nullità: $2=\dim\operatorname{Im}f+\dim\ker f$, e $\dim\ker f=0\iff\dim\operatorname{Im}f=r(A_f)=2$. È lo stesso determinante.<br><br>
<strong>Controllo</strong> sui due valori esclusi: per $t=2$, $f(x,y)=(x+2y,\ x+2y)$ e $f(2,-1)=(0,0)$; per $t=-1$, $f(x,y)=(x-y,\ -2x+2y)$ e $f(1,1)=(0,0)$ ✓. $\blacksquare$` },

{ id: 'G5.36', sez: 5, tema: 'Applicazioni lineari', d: 1,
  t: r`(Esercitazione del 21 ottobre.) Stabilire se sono lineari le applicazioni $f,g:\M_{\R}(n,n)\to\M_{\R}(n,n)$ definite da $f(A)=2A$ e $g(A)=A+2I_n$.`,
  hints: [ r`Per $f$ verifica $f(aA+bB)=af(A)+bf(B)$ per ogni $a,b\in\R$ e ogni $A,B$.`,
           r`Per $g$ confronta $g(A+B)$ con $g(A)+g(B)$: quante volte compare $2I_n$?`,
           r`Scorciatoia: dove va la matrice nulla?` ],
  sol: r`<strong>$f$ è lineare.</strong> Per ogni $a,b\in\R$ e $A,B\in\M_{\R}(n,n)$:
$$f(aA+bB)=2(aA+bB)=a(2A)+b(2B)=af(A)+bf(B).$$
<strong>$g$ non è lineare.</strong> Già la somma non si conserva:
$$g(A+B)=A+B+2I_n,\qquad g(A)+g(B)=A+B+4I_n,$$
e $2I_n\ne4I_n$. Non si conserva nemmeno il prodotto per scalari: $g(aA)=aA+2I_n$, mentre $ag(A)=aA+2aI_n$, diversi per $a\ne1$.<br><br>
<strong>Controllo</strong> con la scorciatoia: un'applicazione lineare manda la matrice nulla nella matrice nulla, perché $f(O)=f(0\cdot O)=0\cdot f(O)=O$. Qui $f(O)=O$, mentre $g(O)=2I_n\ne O$ ✓. $\blacksquare$` },

{ id: 'G5.37', sez: 5, tema: 'Nucleo e immagine', d: 2,
  t: r`(Esercitazione del 27 ottobre.) Sia $f:\M_{\R}(2,2)\to\R[x]_{\le3}$ definita da
$$f\left(\begin{bmatrix}a&b\\c&d\end{bmatrix}\right)=(a-c+2d)x^{3}+(-b+2d)x^{2}+(a+b-c)x+(a+b-2c+2d).$$
(i) Trovare la dimensione di $\operatorname{Im}f$ e una sua base. (ii) Trovare la dimensione di $\ker f$ e una sua base.`,
  hints: [ r`Passa a $\R^{4}$ con le coordinate: $\begin{bmatrix}a&b\\c&d\end{bmatrix}\mapsto(a,b,c,d)$ e $a_0+a_1x+a_2x^{2}+a_3x^{3}\mapsto(a_0,a_1,a_2,a_3)$.`,
           r`La riga $i$ di $A_f$ contiene i coefficienti di $x^{i-1}$: la prima, quella del termine noto, è $(1,1,-2,2)$.`,
           r`Il minore delle righe e colonne $1,2,3$ vale $1$, e $\det A_f=0$.`,
           r`Le colonne trovate sono <strong>coordinate</strong>: alla fine vanno ritradotte in polinomi e in matrici.` ],
  sol: r`Con le basi canoniche $\{E_{11},E_{12},E_{21},E_{22}\}$ e $\{1,x,x^{2},x^{3}\}$ i due spazi diventano $\R^{4}$, e $f$ diventa
$$A_f=\begin{bmatrix}1&1&-2&2\\1&1&-1&0\\0&-1&0&2\\1&0&-1&2\end{bmatrix}$$
(una riga per ogni coefficiente: termine noto, $x$, $x^{2}$, $x^{3}$).<br><br>
<strong>(i)</strong> Il minore delle prime tre righe e colonne vale $\begin{vmatrix}1&1&-2\\1&1&-1\\0&-1&0\end{vmatrix}=1\ne0$, quindi $r(A_f)\ge3$. Con $R_2-R_1$ e $R_4-R_1$, e poi sviluppando lungo la prima colonna,
$$\det A_f=\begin{vmatrix}0&1&-2\\-1&0&2\\-1&1&0\end{vmatrix}=0,$$
quindi $r(A_f)=3=\dim\operatorname{Im}f$. Le colonne $1,2,3$ sono una base dello spazio delle colonne; tornando ai polinomi,
$$\operatorname{Im}f=\operatorname{span}\{\,1+x+x^{3},\ 1+x-x^{2},\ -2-x-x^{3}\,\}.$$
<strong>(ii)</strong> Rango più nullità: $\dim\ker f=4-3=1$. Bastano le prime tre righe di $A_f\vx=\vzero$, quelle del minore:
$$\begin{cases}a+b-2c+2d=0\\a+b-c=0\\-b+2d=0\end{cases}$$
La terza dà $b=2d$, la seconda $c=a+2d$, e la prima diventa $-a=0$. Quindi $(a,b,c,d)=d(0,2,2,1)$:
$$\ker f=\operatorname{span}\left\{\begin{bmatrix}0&2\\2&1\end{bmatrix}\right\}.$$
<strong>Controllo:</strong> con $a=0$, $b=2$, $c=2$, $d=1$ i quattro coefficienti valgono $0-2+2$, $-2+2$, $0+2-2$, $0+2-4+2$: tutti $0$ ✓. $\blacksquare$` },

{ id: 'G5.38', sez: 5, tema: 'Nucleo e immagine', d: 2,
  t: r`(Esercitazione del 27 ottobre.) Sia $f:\R[t]_{\le3}\to\M_{\R}(2,2)$ definita da
$$f(at^{3}+bt^{2}+ct+d)=\begin{bmatrix}a+b-c&2a+b-3c-d\\a-2c-d&3a+2b-4c-d\end{bmatrix}.$$
Trovare base e dimensione di $\operatorname{Im}f$ e di $\ker f$.`,
  hints: [ r`Coordinate: $at^{3}+bt^{2}+ct+d\mapsto(a,b,c,d)$ e $\begin{bmatrix}p&q\\r&s\end{bmatrix}\mapsto(p,q,r,s)$. Attento all'ordine delle potenze.`,
           r`Nella matrice $4\times4$ guarda le righe: la terza e la quarta si ottengono dalle prime due.`,
           r`$r(A_f)=2$: per il nucleo bastano le prime due equazioni.` ],
  sol: r`Con le coordinate dei suggerimenti $f$ diventa
$$A_f=\begin{bmatrix}1&1&-1&0\\2&1&-3&-1\\1&0&-2&-1\\3&2&-4&-1\end{bmatrix}.$$
<strong>Rango.</strong> $\begin{vmatrix}1&1\\2&1\end{vmatrix}=-1\ne0$, e il tutor controlla che i suoi quattro orlati (righe $1,2,3$ o $1,2,4$; colonne $1,2,3$ o $1,2,4$) siano tutti nulli: $r(A_f)=2$. Si vede anche a occhio: $R_3=R_2-R_1$ e $R_4=R_1+R_2$.<br><br>
<strong>Immagine.</strong> Le colonne $1$ e $2$ sono una base dello spazio delle colonne; tornando alle matrici,
$$\operatorname{Im}f=\operatorname{span}\left\{\begin{bmatrix}1&2\\1&3\end{bmatrix},\begin{bmatrix}1&1\\0&2\end{bmatrix}\right\},\qquad\dim\operatorname{Im}f=2.$$
<strong>Nucleo.</strong> $\dim\ker f=4-2=2$. Dalle prime due equazioni, $a+b-c=0$ e $2a+b-3c-d=0$: $a=c-b$, poi $-b-c-d=0$, cioè $b=-c-d$ e $a=2c+d$:
$$(a,b,c,d)=c(2,-1,1,0)+d(1,-1,0,1),\qquad\ker f=\operatorname{span}\{\,2t^{3}-t^{2}+t,\ t^{3}-t^{2}+1\,\}.$$
<strong>Controllo:</strong> per $2t^{3}-t^{2}+t$ ($a=2$, $b=-1$, $c=1$, $d=0$) le quattro entrate valgono $2-1-1$, $4-1-3$, $2-2$, $6-2-4$: tutte $0$ ✓. Per $t^{3}-t^{2}+1$: $1-1$, $2-1-1$, $1-1$, $3-2-1$ ✓. $\blacksquare$` },

{ id: 'G5.39', sez: 5, tema: 'Nucleo e immagine', d: 1,
  t: r`(Esercitazione del 27 ottobre.) Sia $f:\R^{4}\to\R^{3}$ di matrice $A_f=\begin{bmatrix}1&2&1&0\\2&-1&1&1\\5&0&3&2\end{bmatrix}$. Trovare una base di $\operatorname{Im}f$ e una di $\ker f$.`,
  hints: [ r`Kronecker: il minore $\begin{vmatrix}1&2\\2&-1\end{vmatrix}=-5$ si può orlare in due modi.`,
           r`Il rango è $2$: per il nucleo bastano le prime due equazioni, con $x_2$ e $x_3$ libere.` ],
  sol: r`$\begin{vmatrix}1&2\\2&-1\end{vmatrix}=-5\ne0$, e i due orlati (colonne $1,2,3$ e $1,2,4$) sono nulli. Sviluppando lungo la terza riga:
$$\begin{vmatrix}1&2&1\\2&-1&1\\5&0&3\end{vmatrix}=15-15=0,\qquad\begin{vmatrix}1&2&0\\2&-1&1\\5&0&2\end{vmatrix}=10-10=0.$$
Quindi $r(A_f)=2$ e
$$\operatorname{Im}f=\operatorname{span}\{(1,2,5),(2,-1,0)\}.$$
Per il nucleo $\dim\ker f=4-2=2$, e dalle prime due righe $x_1=-2x_2-x_3$, $x_4=-2x_1+x_2-x_3=5x_2+x_3$:
$$\ker f=\operatorname{span}\{(-2,1,0,5),(-1,0,1,1)\}.$$
<strong>Controllo:</strong> $A_f(-2,1,0,5)=(-2+2,\ -4-1+5,\ -10+10)=\vzero$ ✓ e $A_f(-1,0,1,1)=(-1+1,\ -2+1+1,\ -5+3+2)=\vzero$ ✓. La terza riga è $R_1+2R_2$: ecco perché il rango è $2$. $\blacksquare$` },

{ id: 'G5.40', sez: 5, tema: 'Passaggio tra basi', d: 3,
  t: r`(Esercitazione del 27 ottobre.) Sia $f:\R^{3}\to\R^{2}$, $f(x,y,z)=\bigl(x+y-3z,\ ax+(2-a)y+(a-4)z\bigr)$, con $a\in\R$.<br>(i) Al variare di $a$ determinare $\ker f$ e $\operatorname{Im}f$, con dimensioni e basi.<br>(ii) Per $a=1$ scrivere $M^{B_1}_{B_2}(f)$, con $B_1=\{(1,0,1),(0,1,0),(2,-1,4)\}$ e $B_2=\{(3,5),(2,6)\}$.`,
  hints: [ r`La matrice rispetto alle basi canoniche è $2\times3$: il rango è al più $2$. Guarda il minore delle prime due colonne.`,
           r`Per $a\ne1$ il nucleo ha dimensione $1$: porta $z$ a destra e risolvi con Cramer.`,
           r`(ii) $M^{B_1}_{B_2}(f)=[B_2]^{-1}A[B_1]$, dove $[B_i]$ ha nelle colonne i vettori di $B_i$.`,
           r`Per $a=1$ tutte le immagini sono multipli di $(1,1)$: il risultato deve avere rango $1$.` ],
  sol: r`<strong>(i)</strong> $A=\begin{bmatrix}1&1&-3\\a&2-a&a-4\end{bmatrix}$ e $\begin{vmatrix}1&1\\a&2-a\end{vmatrix}=2-2a$.
<ul><li>$a\ne1$: $r(A)=2$, quindi $\operatorname{Im}f=\R^{2}$ (base $\{(1,a),(1,2-a)\}$, o quella canonica) e $\dim\ker f=3-2=1$. Con $z$ a destra il sistema è $x+y=3z$, $ax+(2-a)y=(4-a)z$, e Cramer dà
$$x=\frac{\begin{vmatrix}3z&1\\(4-a)z&2-a\end{vmatrix}}{2-2a}=\frac{2z(1-a)}{2(1-a)}=z,\qquad y=\frac{\begin{vmatrix}1&3z\\a&(4-a)z\end{vmatrix}}{2-2a}=\frac{4z(1-a)}{2(1-a)}=2z.$$
Quindi $\ker f=\operatorname{span}\{(1,2,1)\}$, lo stesso per ogni $a\ne1$.</li>
<li>$a=1$: le due righe coincidono, $(1,1,-3)$. $r(A)=1$, $\operatorname{Im}f=\operatorname{span}\{(1,1)\}$, e $\ker f$ è il piano $x+y-3z=0$, con base $\{(-1,1,0),(3,0,1)\}$.</li></ul>
<strong>(ii)</strong> Per $a=1$, con $[B_1]=\begin{bmatrix}1&0&2\\0&1&-1\\1&0&4\end{bmatrix}$ e $[B_2]=\begin{bmatrix}3&2\\5&6\end{bmatrix}$, si ha $\det[B_2]=8$ e $[B_2]^{-1}=\frac18\begin{bmatrix}6&-2\\-5&3\end{bmatrix}$:
$$M^{B_1}_{B_2}(f)=\frac18\begin{bmatrix}6&-2\\-5&3\end{bmatrix}\begin{bmatrix}1&1&-3\\1&1&-3\end{bmatrix}\begin{bmatrix}1&0&2\\0&1&-1\\1&0&4\end{bmatrix}=\frac18\begin{bmatrix}6&-2\\-5&3\end{bmatrix}\begin{bmatrix}-2&1&-11\\-2&1&-11\end{bmatrix}=\begin{bmatrix}-1&\frac12&-\frac{11}2\\[2pt]\frac12&-\frac14&\frac{11}4\end{bmatrix}.$$
<strong>Controllo:</strong> la prima colonna sono le coordinate di $f(1,0,1)=(-2,-2)$ rispetto a $B_2$: $-1\cdot(3,5)+\frac12(2,6)=(-2,-2)$ ✓. E il risultato ha rango $1$, come $f$ per $a=1$ ✓.<br>
<span class="small muted">Nell'esercitazione (p. 14) la prima riga è giusta, ma la seconda è scritta $\bigl(-\frac{13}8,\ 1,\ -\frac{19}2\bigr)$: non può essere, perché quella matrice ha rango $2$, mentre $f$ per $a=1$ ha rango $1$. Il tutor scrive anche $M^{B_2}_{B_1}(f)$, con gli indici scambiati rispetto alla notazione del prof.</span> $\blacksquare$` },

{ id: 'G5.41', sez: 5, tema: 'Matrice rappresentativa', d: 3,
  t: r`(Esercitazione dell'11 novembre.) Siano $\vv_1=(4,-2,6)$, $\vv_2=(0,4,4)$, $\vv_3=(-1,2,0)$ in $\R^{3}$, e sia $f:\R^{4}\to\R^{3}$ l'applicazione lineare con
$$f(1,0,1,0)=\vv_1,\qquad f(0,1,0,0)=\vv_3,\qquad f(1,0,-1,0)=\vv_2,\qquad f(2,0,-1,-3)=\vv_3.$$
(i) Scrivere la matrice di $f$ rispetto alle basi canoniche e trovare basi di $\ker f$ e di $\operatorname{Im}f$.<br>(ii) Sia $W\subseteq\R^{4}$ il sottospazio di equazione $x_1+3x_3+x_4=0$. Trovare una base di $W$, una di $f(W)$ e una di $\ker f\cap W$.`,
  hints: [ r`Prima di tutto: i quattro vettori su cui è assegnata $f$ sono una base di $\R^{4}$? Solo allora una tale $f$ esiste ed è unica.`,
           r`Sommando e sottraendo le prime due condizioni trovi $f(\mathbf e_1)$ e $f(\mathbf e_3)$; $f(\mathbf e_2)=\vv_3$; $f(\mathbf e_4)$ esce dall'ultima.`,
           r`$f(W)$ è generato dalle immagini di una base di $W$.`,
           r`Per $\ker f\cap W$ metti insieme le equazioni di $\ker f$ e quella di $W$. Rango più nullità, applicato a $f$ ristretta a $W$, ti dice già la dimensione.` ],
  sol: r`<strong>Preliminare.</strong> Con $\vw_1=(1,0,1,0)$, $\vw_2=(1,0,-1,0)$, $\vw_3=(0,1,0,0)$, $\vw_4=(2,0,-1,-3)$ si ha $\det[\vw_1|\vw_2|\vw_3|\vw_4]=-6\ne0$: è una base di $\R^{4}$, e un'applicazione lineare è determinata, in modo unico, dai valori su una base.<br><br>
<strong>(i) La matrice.</strong> Per linearità $f(\mathbf e_1)+f(\mathbf e_3)=\vv_1$ e $f(\mathbf e_1)-f(\mathbf e_3)=\vv_2$, quindi
$$f(\mathbf e_1)=\tfrac12(\vv_1+\vv_2)=(2,1,5),\qquad f(\mathbf e_3)=\tfrac12(\vv_1-\vv_2)=(2,-3,1),\qquad f(\mathbf e_2)=\vv_3=(-1,2,0).$$
Dall'ultima condizione $3f(\mathbf e_4)=2f(\mathbf e_1)-f(\mathbf e_3)-\vv_3=(4,2,10)-(2,-3,1)-(-1,2,0)=(3,3,9)$, cioè $f(\mathbf e_4)=(1,1,3)$:
$$A_f=\begin{bmatrix}2&-1&2&1\\1&2&-3&1\\5&0&1&3\end{bmatrix}.$$
<strong>Immagine.</strong> Il minore delle righe $2,3$ e colonne $1,2$ vale $\begin{vmatrix}1&2\\5&0\end{vmatrix}=-10\ne0$; i suoi orlati con la riga $1$ e la colonna $3$ o la $4$ sono
$$\begin{vmatrix}2&-1&2\\1&2&-3\\5&0&1\end{vmatrix}=0,\qquad\begin{vmatrix}2&-1&1\\1&2&1\\5&0&3\end{vmatrix}=0.$$
Quindi $r(A_f)=2$ e $\operatorname{Im}f=\operatorname{span}\{(2,1,5),(-1,2,0)\}$. Altro modo: $\operatorname{Im}f=\operatorname{span}\{\vv_1,\vv_2,\vv_3\}$, con $\det[\vv_1|\vv_2|\vv_3]=0$ e $\vv_1,\vv_2$ indipendenti.<br>
<strong>Nucleo.</strong> $\dim\ker f=4-2=2$. Bastano le righe $2$ e $3$, quelle del minore:
$$\begin{cases}x_1+2x_2-3x_3+x_4=0\\5x_1+x_3+3x_4=0\end{cases}\Longrightarrow x_4=-5x_2+8x_3,\quad x_1=3x_2-5x_3,$$
quindi $\ker f=\operatorname{span}\{(3,1,0,-5),(-5,0,1,8)\}$.<br><br>
<strong>(ii)</strong> Da $x_1=-3x_3-x_4$: $W=\operatorname{span}\{\vb_1,\vb_2,\vb_3\}$ con $\vb_1=(0,1,0,0)$, $\vb_2=(-3,0,1,0)$, $\vb_3=(-1,0,0,1)$, indipendenti (nelle ultime tre coordinate formano $I_3$): $\dim W=3$.<br>
$f(\vb_1)=(-1,2,0)$, $f(\vb_2)=(-4,-6,-14)$, $f(\vb_3)=(-1,0,-2)$. Il determinante di queste tre colonne è $0$ e $\begin{vmatrix}-1&-1\\2&0\end{vmatrix}=2\ne0$, quindi
$$f(W)=\operatorname{span}\{(-1,2,0),(-1,0,-2)\},\qquad\dim f(W)=2.$$
Siccome $f(W)\subseteq\operatorname{Im}f$ e le dimensioni sono uguali, in realtà $f(W)=\operatorname{Im}f$.<br>
Rango più nullità per $f$ ristretta a $W$: $\dim(\ker f\cap W)=3-2=1$. Mettendo insieme le tre equazioni, la differenza fra quella di $W$ e la prima di $\ker f$ dà $-2x_2+6x_3=0$, cioè $x_2=3x_3$; poi $x_4=-7x_3$ e $x_1=4x_3$:
$$\ker f\cap W=\operatorname{span}\{(4,3,1,-7)\}.$$
<strong>Controllo:</strong> $A_f(4,3,1,-7)=(8-3+2-7,\ 4+6-3-7,\ 20+1-21)=(0,0,0)$ ✓ e $4+3-7=0$ ✓. Anche la matrice torna sui dati: $A_f\vw_4=(4-2-3,\ 2+3-3,\ 10-1-9)=(-1,2,0)=\vv_3$ ✓. $\blacksquare$` },

{ id: 'G5.42', sez: 5, tema: 'Nucleo e immagine', d: 2,
  t: r`(Esercitazione dell'11 novembre.) Sia $f:\R^{4}\to\R^{3}$ di matrice $A_f=\begin{bmatrix}1&-2&1&0\\1&0&2&-1\\1&-6&-1&2\end{bmatrix}$.<br>(i) Trovare basi di $\ker f$ e di $\operatorname{Im}f$.<br>(ii) Per quali $t\in\R$ il vettore $\vu_t=(7,2,t,1)$ sta in $\ker f$?<br>(iii) Per quali $t\in\R$ il vettore $\vw_t=(2,t,0)$ sta in $\operatorname{Im}f$?<br>(iv) Dato $U=\operatorname{span}\{(3,-1,2,2),(1,1,1,3)\}$, trovare una base di $f(U)$.`,
  hints: [ r`Il minore $\begin{vmatrix}1&-2\\1&0\end{vmatrix}=2$ ha due orlati: se sono nulli, $r(A_f)=2$.`,
           r`(ii) Basta sostituire $\vu_t$ nelle due equazioni indipendenti di $\ker f$.`,
           r`(iii) $\vw_t\in\operatorname{Im}f$ se e solo se, aggiunto alla base di $\operatorname{Im}f$, non fa salire il rango: un determinante $3\times3$ nullo.`,
           r`(iv) Calcola $f$ sui due generatori di $U$: uno dei due finisce in $\ker f$.` ],
  sol: r`<strong>(i)</strong> $\begin{vmatrix}1&-2\\1&0\end{vmatrix}=2\ne0$, e i due orlati sono nulli:
$$\begin{vmatrix}1&-2&1\\1&0&2\\1&-6&-1\end{vmatrix}=0,\qquad\begin{vmatrix}1&-2&0\\1&0&-1\\1&-6&2\end{vmatrix}=0.$$
Quindi $r(A_f)=2$ e $\operatorname{Im}f=\operatorname{span}\{(1,1,1),(-2,0,-6)\}$. Per $\ker f$ bastano le prime due righe:
$$\begin{cases}x_1-2x_2+x_3=0\\x_1+2x_3-x_4=0\end{cases}\Longrightarrow x_1=2x_2-x_3,\quad x_4=x_1+2x_3=2x_2+x_3,$$
e $\ker f=\operatorname{span}\{(2,1,0,2),(-1,0,1,1)\}$, di dimensione $4-2=2$ come vuole rango più nullità.<br><br>
<strong>(ii)</strong> $7-4+t=0$ e $7+2t-1=0$: entrambe danno $\boxed{t=-3}$.<br>
<strong>(iii)</strong> Sviluppando lungo la prima riga,
$$\begin{vmatrix}1&-2&2\\1&0&t\\1&-6&0\end{vmatrix}=6t-2t-12=4t-12=0\iff\boxed{t=3}.$$
<strong>(iv)</strong> $f(3,-1,2,2)=(7,5,11)$ e $f(1,1,1,3)=(0,0,0)$: il secondo generatore sta nel nucleo. Quindi $f(U)=\operatorname{span}\{(7,5,11)\}$, di dimensione $1$.<br><br>
<strong>Controllo:</strong> $A_f(7,2,-3,1)=(7-4-3,\ 7-6-1,\ 7-12+3+2)=(0,0,0)$ ✓; per $t=3$, $(2,3,0)=3(1,1,1)+\frac12(-2,0,-6)$ ✓; e $(7,5,11)=5(1,1,1)-(-2,0,-6)$ sta in $\operatorname{Im}f$, come deve ✓. $\blacksquare$` },

{ id: 'G5.43', sez: 5, tema: 'Passaggio tra basi', d: 2,
  t: r`(Esercitazione dell'11 novembre.) Sia $f:\R^{2}\to\R^{3}$, $f(x,y)=(x-y,\ 2x-2y,\ 3x-3y)$.<br>(i) Scrivere la matrice $M^{B_1}_{B_2}(f)$ di $f$ rispetto alle basi $B_1=\{(3,1),(0,2)\}$ di $\R^{2}$ e $B_2=\{(1,0,1),(0,1,0),(2,-1,3)\}$ di $\R^{3}$.<br>(ii) Il vettore $\vv$ ha coordinate $(1,2)$ rispetto a $B_1$: trovare le coordinate di $f(\vv)$ rispetto a $B_2$.`,
  hints: [ r`Rispetto alle basi canoniche la matrice è $A=\begin{bmatrix}1&-1\\2&-2\\3&-3\end{bmatrix}$.`,
           r`$M^{B_1}_{B_2}(f)=T^{-1}AP$, dove $P$ e $T$ hanno nelle colonne i vettori di $B_1$ e di $B_2$.`,
           r`$\det T=1$: l'inversa ha entrate intere.`,
           r`(ii) Basta moltiplicare $M^{B_1}_{B_2}(f)$ per $(1,2)$.` ],
  sol: r`<strong>(i)</strong> Siano $P=\begin{bmatrix}3&0\\1&2\end{bmatrix}$ e $T=\begin{bmatrix}1&0&2\\0&1&-1\\1&0&3\end{bmatrix}$ le matrici di passaggio da $B_1$ e da $B_2$ alle basi canoniche. Il percorso
$$(\R^{2},B_1)\xrightarrow{\ P\ }(\R^{2},\mathcal E)\xrightarrow{\ A\ }(\R^{3},\mathcal E)\xrightarrow{\ T^{-1}\ }(\R^{3},B_2)$$
dà $M^{B_1}_{B_2}(f)=T^{-1}AP$. Sviluppando lungo la seconda colonna $\det T=\begin{vmatrix}1&2\\1&3\end{vmatrix}=1$, e con i complementi algebrici
$$T^{-1}=\begin{bmatrix}3&0&-2\\-1&1&1\\-1&0&1\end{bmatrix}.$$
Quindi
$$M^{B_1}_{B_2}(f)=T^{-1}\begin{bmatrix}1&-1\\2&-2\\3&-3\end{bmatrix}\begin{bmatrix}3&0\\1&2\end{bmatrix}=\begin{bmatrix}-3&3\\4&-4\\2&-2\end{bmatrix}\begin{bmatrix}3&0\\1&2\end{bmatrix}=\begin{bmatrix}-6&6\\8&-8\\4&-4\end{bmatrix}.$$
<strong>(ii)</strong> $$M^{B_1}_{B_2}(f)\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}6\\-8\\-4\end{bmatrix}.$$
<strong>Controllo</strong> per altra via: $\vv=1\cdot(3,1)+2\cdot(0,2)=(3,5)$, $f(\vv)=(-2,-4,-6)$, e $6(1,0,1)-8(0,1,0)-4(2,-1,3)=(-2,-4,-6)$ ✓. Inoltre $M^{B_1}_{B_2}(f)$ ha rango $1$, come $A$: il rango non dipende dalle basi ✓.<br>
<span class="small muted">Il tutor scrive $A^{B_2}_{B_1}(f)$, con gli indici scambiati rispetto agli appunti del prof, dove $M^{B}_{C}(L)$ ha in alto la base del dominio.</span> $\blacksquare$` },

{ id: 'G6.15', sez: 6, tema: 'Rette nello spazio', d: 2,
  t: r`(Esercitazione del 21 ottobre.) In $\R^{3}$ siano $r_1:\ \vec r=(0,0,1)+t(1,1,1)$ e $r_2:\ \vec r=(1,1,1)+s(1,0,-1)$. (i) Stabilire la posizione reciproca di $r_1$ e $r_2$. (ii) Trovare l'equazione cartesiana del piano che contiene $r_1$ ed è parallelo a $r_2$.`,
  hints: [ r`Le direzioni $(1,1,1)$ e $(1,0,-1)$ sono proporzionali? Se no, resta da decidere fra incidenti e sghembe.`,
           r`Uguaglia i punti generici: $(t,t,1+t)=(1+s,1,1-s)$.`,
           r`(ii) Il fascio di piani per $r_1$ è $x-z+1+\lambda(x-y)=0$: imponi che la normale sia ortogonale a $(1,0,-1)$.`,
           r`Altro modo: la normale è ortogonale a entrambe le direzioni.` ],
  sol: r`<strong>(i)</strong> $\vec u=(1,1,1)$ e $\vec v=(1,0,-1)$ non sono proporzionali ($\begin{vmatrix}1&1\\1&0\end{vmatrix}=-1\ne0$): le rette non sono parallele. Un punto comune richiede
$$\begin{cases}t=1+s\\t=1\\1+t=1-s\end{cases}$$
Le prime due danno $t=1$, $s=0$, e la terza diventa $2=1$: impossibile. Le rette sono <strong>sghembe</strong>.<br>
<strong>Controllo</strong> col determinante: $\vec b=(1,1,1)-(0,0,1)=(1,1,0)$ e $\det[\vec u|\vec v|\vec b]=1\ne0$ ✓.<br><br>
<strong>(ii)</strong> Eliminando $t$ da $x=t$, $y=t$, $z=1+t$: $r_1:\ x-y=0,\ x-z+1=0$. Il fascio di piani per $r_1$ è
$$x-z+1+\lambda(x-y)=0,\quad\text{cioè}\quad(1+\lambda)x-\lambda y-z+1=0,$$
con normale $(1+\lambda,-\lambda,-1)$. Il piano è parallelo a $r_2$ se la normale è ortogonale a $\vec v$: $(1+\lambda)+0+1=0$, $\lambda=-2$:
$$\boxed{x-2y+z-1=0}$$
(Il piano $x-y=0$, l'unico del fascio che questa scrittura lascia fuori, ha normale $(1,-1,0)$, non ortogonale a $\vec v$.)<br>
<strong>Secondo modo.</strong> La normale $(a,b,c)$ deve essere ortogonale a $\vec u$ e a $\vec v$: $a+b+c=0$ e $a-c=0$, quindi $(1,-2,1)$. Il piano $x-2y+z+d=0$ passa per $(0,0,1)\in r_1$ se $d=-1$.<br><br>
<strong>Controllo:</strong> $(0,0,1)$ dà $0-0+1-1=0$ ✓, $\vec u$ dà $1-2+1=0$ ✓, $\vec v$ dà $1-0-1=0$ ✓. Il punto $(1,1,1)\in r_2$ dà invece $1-2+1-1=-1\ne0$: $r_2$ è parallela al piano senza starci, come deve essere per due rette sghembe ✓. $\blacksquare$` },

{ id: 'G6.16', sez: 6, tema: 'Fasci', d: 2,
  t: r`(Esercitazione del 27 ottobre.) Siano $r:\ x=1-t,\ y=-1+2t,\ z=3$ e $\pi:\ x+y-2z=0$. (i) Dimostrare che $r\cap\pi\ne\emptyset$. (ii) Trovare $P=r\cap\pi$. (iii) Scrivere l'equazione del piano che contiene $P$ e la retta $s:\ x=y-1=\frac{z+2}2$.`,
  hints: [ r`Sostituisci il punto generico di $r$ nell'equazione di $\pi$.`,
           r`(iii) Scrivi $s$ in forma cartesiana: $x-y+1=0$ e $2x-z-2=0$.`,
           r`Fascio di piani per $s$: $x-y+1+\lambda(2x-z-2)=0$. Imponi il passaggio per $P$.` ],
  sol: r`<strong>(i)</strong> La direzione di $r$ è $(-1,2,0)$, la normale di $\pi$ è $(1,1,-2)$, e $\langle(-1,2,0),(1,1,-2)\rangle=1\ne0$: $r$ non è parallela a $\pi$, quindi lo incontra in un punto. Il conto lo conferma: sostituendo $(1-t,\ -1+2t,\ 3)$,
$$(1-t)+(-1+2t)-6=t-6=0\iff t=6.$$
<strong>(ii)</strong> $t=6$ dà $P=(-5,11,3)$. <strong>Controllo:</strong> $-5+11-6=0$ ✓.<br><br>
<strong>(iii)</strong> Da $x=y-1$ e $x=\frac{z+2}2$: $s:\ x-y+1=0,\ 2x-z-2=0$. Il fascio di piani per $s$ è $x-y+1+\lambda(2x-z-2)=0$, e il passaggio per $P$ dà
$$(-5-11+1)+\lambda(-10-3-2)=-15-15\lambda=0\iff\lambda=-1.$$
Il piano è $x-y+1-(2x-z-2)=0$, cioè
$$\boxed{x+y-z-3=0}$$
(Il piano $2x-z-2=0$, escluso da questa scrittura del fascio, non passa per $P$: dà $-15\ne0$.)<br>
<strong>Controllo:</strong> $P$ dà $-5+11-3-3=0$ ✓; il punto $(0,1,-2)\in s$ dà $0+1+2-3=0$ ✓; la direzione $(1,1,2)$ di $s$ dà $1+1-2=0$ ✓. Il piano è unico perché $P\notin s$: per $x=-5$ la retta $s$ ha $y=-4$. $\blacksquare$` },

{ id: 'G6.17', sez: 6, tema: 'Retta e piano', d: 1,
  t: r`(Esercitazione del 27 ottobre.) Scrivere le equazioni della retta $r$ passante per $P(-1,2,-4)$ e parallela ai piani $\pi_1:\ x-y-3z+1=0$ e $\pi_2:\ 2x+y-z-2=0$.`,
  hints: [ r`Una retta è parallela a un piano se la sua direzione è ortogonale alla normale del piano.`,
           r`Cerca $(a,b,c)$ con $a-b-3c=0$ e $2a+b-c=0$.`,
           r`Si trova $(4,-5,3)$, a meno di multipli.` ],
  sol: r`Le normali sono $\mathbf n_1=(1,-1,-3)$ e $\mathbf n_2=(2,1,-1)$. La direzione $(a,b,c)$ di $r$ deve essere ortogonale a entrambe:
$$\begin{cases}a-b-3c=0\\2a+b-c=0\end{cases}\Longrightarrow a=b+3c,\quad 3b+5c=0,$$
cioè $b=-\frac53c$ e $a=\frac43c$. Con $c=3$ la direzione è $(4,-5,3)$, e
$$r:\ \begin{cases}x=-1+4t\\y=2-5t\\z=-4+3t\end{cases}$$
<strong>Controllo:</strong> $\langle(4,-5,3),\mathbf n_1\rangle=4+5-9=0$ ✓ e $\langle(4,-5,3),\mathbf n_2\rangle=8-5-3=0$ ✓.<br>
<strong>Altri due modi.</strong> La direzione è $\mathbf n_1\times\mathbf n_2=(4,-5,3)$, con il <a href="sezioni/10-euclidei.html#vettoriale">prodotto vettoriale</a>. Oppure, in forma cartesiana: $r$ è l'intersezione dei piani per $P$ paralleli a $\pi_1$ e a $\pi_2$,
$$r:\ \begin{cases}x-y-3z-9=0\\2x+y-z-4=0\end{cases}$$
($P$ dà $-1-2+12-9=0$ e $-2+2+4-4=0$ ✓). $\blacksquare$` },

{ id: 'G6.18', sez: 6, tema: 'Rette nello spazio', d: 1,
  t: r`(Esercitazione del 27 ottobre.) Determinare la posizione reciproca delle rette $r:\ (x,y,z)=(2+3t,\ t,\ -1+4t)$ e $s:\ (x,y,z)=(1-\tau,\ -1+2\tau,\ 3+\tau)$.`,
  hints: [ r`Le direzioni $(3,1,4)$ e $(-1,2,1)$ sono proporzionali?`,
           r`Cerca $t$ e $\tau$ che diano lo stesso punto: dalla seconda equazione $t=-1+2\tau$, sostituisci nelle altre.`,
           r`Oppure: $r$ e $s$ sono complanari se e solo se $\det[\vec b|\vec u|\vec v]=0$, con $\vec b$ che congiunge un punto di $s$ a uno di $r$.` ],
  sol: r`Le direzioni $(3,1,4)$ e $(-1,2,1)$ non sono proporzionali ($\begin{vmatrix}3&1\\-1&2\end{vmatrix}=7\ne0$): le rette non sono parallele. Un punto comune richiede
$$\begin{cases}2+3t=1-\tau\\t=-1+2\tau\\-1+4t=3+\tau\end{cases}\Longrightarrow\begin{cases}-1+6\tau=1-\tau\\-5+8\tau=3+\tau\end{cases}\Longrightarrow\begin{cases}\tau=\frac27\\[2pt]\tau=\frac87\end{cases}$$
impossibile: le rette non sono incidenti, quindi sono <strong>sghembe</strong>.<br><br>
<strong>Secondo modo.</strong> Con $R=(2,0,-1)\in r$ e $S=(1,-1,3)\in s$, nelle righe $R-S$ e le due direzioni:
$$\begin{vmatrix}1&1&-4\\3&1&4\\-1&2&1\end{vmatrix}=1\cdot(1-8)-1\cdot(3+4)-4\cdot(6+1)=-42\ne0:$$
i tre vettori sono indipendenti, quindi le rette non sono complanari ✓.<br>
<span class="small muted">Nell'esercitazione la prima equazione diventa $5\tau=2$: è $7\tau=2$, cioè $\tau=\frac27$. La conclusione non cambia, perché la terza dà comunque $\tau=\frac87$.</span> $\blacksquare$` },

{ id: 'G7.15', sez: 7, tema: 'Grassmann', d: 2,
  t: r`(Esercitazione del 21 ottobre.) In $\R^{4}$, con coordinate $(x,y,z,w)$, siano
$$U:\ \begin{cases}x+y+3w=0\\x+2y+z+2w=0\\y+z-w=0\end{cases}\qquad V=\operatorname{span}\{(-3,0,1,1),(1,0,0,0),(0,1,0,0)\}.$$
(i) Trovare una base e la dimensione di $U$. (ii) Trovare la dimensione di $V$ e completare una sua base a una base di $\R^{4}$. (iii) Trovare base e dimensione di $U+V$. La somma è diretta?`,
  hints: [ r`(i) Il minore $\begin{vmatrix}1&1\\1&2\end{vmatrix}=1$ ha due orlati, entrambi nulli. Col MEG: $R_2-R_1$ coincide con $R_3$.`,
           r`Restano due equazioni indipendenti: $\dim U=4-2=2$. Ricava $x$ dalla prima e $z$ dalla terza.`,
           r`(ii) $V$ contiene già $\mathbf e_1$ ed $\mathbf e_2$: prova ad aggiungere $\mathbf e_3$.`,
           r`(iii) Confronta i vettori di base di $U$ con i generatori di $V$: uno compare in tutti e due.` ],
  sol: r`<strong>(i)</strong> $A=\begin{bmatrix}1&1&0&3\\1&2&1&2\\0&1&1&-1\end{bmatrix}$. Il minore $\begin{vmatrix}1&1\\1&2\end{vmatrix}=1$ ha due orlati, $\begin{vmatrix}1&1&0\\1&2&1\\0&1&1\end{vmatrix}=0$ e $\begin{vmatrix}1&1&3\\1&2&2\\0&1&-1\end{vmatrix}=0$: $r(A)=2$. Col MEG è lo stesso: $R_2-R_1=(0,1,1,-1)=R_3$.<br>
Il sistema si riduce a $x+y+3w=0$, $y+z-w=0$. Con $y=a$ e $w=b$ si ha $x=-a-3b$, $z=-a+b$, cioè
$$U=\operatorname{span}\{\vu_1,\vu_2\},\qquad\vu_1=(-1,1,-1,0),\quad\vu_2=(-3,0,1,1).$$
Sono indipendenti (nelle coordinate $y,w$ danno $I_2$): $\dim U=2$.<br>
<strong>Controllo:</strong> $\vu_1$ nelle tre equazioni dà $-1+1+0$, $-1+2-1+0$, $1-1-0$; $\vu_2$ dà $-3+0+3$, $-3+0+1+2$, $0+1-1$: tutti $0$ ✓.<br><br>
<strong>(ii)</strong> $\vv_1=(-3,0,1,1)$, $\vv_2=\mathbf e_1$, $\vv_3=\mathbf e_2$. Le prime tre righe di $[\vv_1|\vv_2|\vv_3]$ danno $\begin{vmatrix}-3&1&0\\0&0&1\\1&0&0\end{vmatrix}=1\ne0$: $\dim V=3$, con base $\{\vv_1,\vv_2,\vv_3\}$. Basta un vettore in più: $\det[\vv_1|\vv_2|\vv_3|\mathbf e_3]=-1\ne0$, quindi $\{\vv_1,\mathbf e_1,\mathbf e_2,\mathbf e_3\}$ è una base di $\R^{4}$.<br><br>
<strong>(iii)</strong> $U+V$ è generato da $\vu_1,\vu_2,\vv_1,\vv_2,\vv_3$, ma $\vu_2=\vv_1$: basta $\{\vu_1,\vu_2,\mathbf e_1,\mathbf e_2\}$. Accanto a $\mathbf e_1,\mathbf e_2$ conta solo che $\vu_1,\vu_2$ siano indipendenti nelle ultime due coordinate: $\begin{vmatrix}-1&1\\0&1\end{vmatrix}=-1\ne0$. Quindi
$$\dim(U+V)=4,\qquad U+V=\R^{4},$$
con base $\{\vu_1,\vu_2,\mathbf e_1,\mathbf e_2\}$, o quella canonica.<br>
<strong>Non è una somma diretta:</strong> per Grassmann $\dim(U\cap V)=2+3-4=1$, e infatti $U\cap V=\operatorname{span}\{\vu_2\}$.<br><br>
<strong>Controllo:</strong> $\vu_2=\vv_1$ sta in $V$ e risolve le equazioni di $U$ ✓; $2+3-1=4$ ✓.<br>
<span class="small muted">Nell'esercitazione (pp. 3–4) le equazioni di $U$ sono ricopiate come $x+y+3z=0$ e $x-2y+z+2w=0$: da lì viene $z=3y+w$ e il vettore $(-1,1,3,0)$, che non sta in $U$ (nella seconda equazione dà $4$). Con le equazioni giuste $z=-y+w$, e il vettore è $\vu_1=(-1,1,-1,0)$. Le dimensioni e la conclusione $U+V=\R^{4}$ non cambiano. Il minore $3\times3$ di $V$ vale $1$, non $-1$ (non cambia nulla, conta solo che non sia nullo). La domanda finale, «la somma è diretta?», nell'esercitazione resta senza risposta: la risposta è no.</span> $\blacksquare$` },

{ id: 'G7.16', sez: 7, tema: 'Grassmann', d: 2,
  t: r`(Esercitazione del 21 ottobre.) Sia $f:\R^{3}\to\R^{3}$ l'applicazione lineare di matrice $A=\begin{bmatrix}-2&1&0\\-2&1&0\\4&-2&3\end{bmatrix}$. (i) Trovare una base di $\operatorname{Im}f$. (ii) Verificare che $W=\{(x,y,0):\ x,y\in\R\}$ è un sottospazio di $\R^{3}$ e trovare una base di $W+\operatorname{Im}f$.`,
  hints: [ r`Le colonne di $A$ generano $\operatorname{Im}f$. Le prime due righe sono uguali: $r(A)\le2$.`,
           r`Il minore delle righe $2,3$ e colonne $2,3$ vale $3$.`,
           r`$W+\operatorname{Im}f$ è generato dall'unione delle due basi: quattro vettori di $\R^{3}$, quindi al massimo tre indipendenti.` ],
  sol: r`<strong>(i)</strong> $R_1=R_2$, quindi $r(A)\le2$, e $\begin{vmatrix}1&0\\-2&3\end{vmatrix}=3\ne0$: $r(A)=2$. Le colonne $2$ e $3$ sono indipendenti:
$$\operatorname{Im}f=\operatorname{span}\{\vv_1,\vv_2\},\qquad\vv_1=(1,1,-2),\ \vv_2=(0,0,3).$$
(La prima colonna è $-2\vv_1$.)<br><br>
<strong>(ii)</strong> $W\ne\emptyset$ e, per $\vw_1=(x_1,y_1,0)$, $\vw_2=(x_2,y_2,0)$ e $a,b\in\R$, $a\vw_1+b\vw_2=(ax_1+bx_2,\ ay_1+by_2,\ 0)\in W$: è un sottospazio, con base $\{\mathbf e_1,\mathbf e_2\}$.<br>
$W+\operatorname{Im}f$ è generato da $\vv_1,\vv_2,\mathbf e_1,\mathbf e_2$. Nella matrice $H=[\vv_1|\vv_2|\mathbf e_1|\mathbf e_2]$ il minore delle colonne $2,3,4$ vale
$$\begin{vmatrix}0&1&0\\0&0&1\\3&0&0\end{vmatrix}=3\ne0,$$
quindi $\dim(W+\operatorname{Im}f)=3$: $W+\operatorname{Im}f=\R^{3}$, con base $\{(0,0,3),\mathbf e_1,\mathbf e_2\}$.<br><br>
<strong>Controllo con Grassmann:</strong> $\dim(W\cap\operatorname{Im}f)=2+2-3=1$, e infatti $\vv_1+\frac23\vv_2=(1,1,0)$ sta in entrambi ✓. $\blacksquare$` },

{ id: 'G7.17', sez: 7, tema: 'Grassmann', d: 2,
  t: r`(Lavagna del 27 ottobre.) In $\R^{4}$ siano $V=\operatorname{span}\{(1,1,0,1),(2,0,0,1)\}$ e $W=\operatorname{span}\{(1,1,0,0),(0,0,0,1)\}$. (i) Trovare dimensione e base di $V+W$. (ii) Trovare dimensione e base di $V\cap W$. (iii) La somma $V+W$ è diretta?`,
  hints: [ r`I due generatori di $V$ non sono proporzionali, e nemmeno quelli di $W$: $\dim V=\dim W=2$.`,
           r`$V+W$ è generato dai quattro vettori insieme. Guarda la terza coordinata: il rango può arrivare a $4$?`,
           r`Grassmann dà $\dim(V\cap W)$. Per una base scrivi le equazioni cartesiane di $V$ e di $W$ e mettile insieme.` ],
  sol: r`<strong>(i)</strong> $V+W$ è generato dai quattro vettori. Nelle colonne:
$$\begin{bmatrix}1&2&1&0\\1&0&1&0\\0&0&0&0\\1&1&0&1\end{bmatrix}$$
La terza riga è nulla, quindi il rango è al più $3$, e il minore delle righe $1,2,4$ e colonne $2,3,4$ vale $\begin{vmatrix}2&1&0\\0&1&0\\1&0&1\end{vmatrix}=2\ne0$. Quindi $\dim(V+W)=3$, con base $\{(2,0,0,1),(1,1,0,0),(0,0,0,1)\}$: è l'iperpiano $x_3=0$.<br><br>
<strong>(ii)</strong> Per Grassmann $\dim(V\cap W)=\dim V+\dim W-\dim(V+W)=2+2-3=1$. Per una base il tutor scrive le equazioni cartesiane. Per $V$ riduce $[\,\vv_1|\vv_2|\vx\,]$ con $R_2-R_1$ e $R_4-R_1$, poi $R_2\leftrightarrow R_4$ e $R_4-2R_2$:
$$\left[\begin{array}{cc|c}1&2&x_1\\1&0&x_2\\0&0&x_3\\1&1&x_4\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&2&x_1\\0&-1&x_4-x_1\\0&0&x_3\\0&0&x_1+x_2-2x_4\end{array}\right]$$
$\vx\in V$ se e solo se il sistema è compatibile: $V:\ x_3=0,\ x_1+x_2-2x_4=0$. Allo stesso modo ($R_2-R_1$) $W:\ x_3=0,\ x_2-x_1=0$. Insieme danno $x_1=x_2=x_4$ e $x_3=0$:
$$V\cap W=\operatorname{span}\{(1,1,0,1)\}.$$
<strong>(iii)</strong> No: $V\cap W\ne\{\vzero\}$.<br><br>
<strong>Controllo:</strong> $(1,1,0,1)$ è il primo generatore di $V$ ed è $(1,1,0,0)+(0,0,0,1)\in W$ ✓. Il secondo generatore di $V$ soddisfa le equazioni di $V$: $2+0-2\cdot1=0$ ✓.<br>
<strong>Morale:</strong> prima dei conti conviene guardare i generatori: qui il primo di $V$ è la somma dei due di $W$, e l'intersezione si vede subito. $\blacksquare$` },

{ id: 'G8.15', sez: 8, tema: 'Inversa', d: 2,
  t: r`(Esercitazione del 21 ottobre.) Stabilire se l'endomorfismo di $\R^{3}$ definito da $f(x,y,z)=(2x+2y,\ x-y,\ x-y-z)$ è un automorfismo e, in caso affermativo, trovare la matrice di $f^{-1}$.`,
  hints: [ r`Le righe di $A_f$ sono i coefficienti delle tre componenti.`,
           r`$f$ è un automorfismo $\iff A_f$ è invertibile $\iff\det A_f\ne0$. Sviluppa lungo la terza colonna.`,
           r`$A_f^{-1}=\frac1{\det A_f}C^{T}$, con $C$ la matrice dei complementi algebrici. Attento ai segni.` ],
  sol: r`$$A_f=\begin{bmatrix}2&2&0\\1&-1&0\\1&-1&-1\end{bmatrix},\qquad\det A_f=-1\cdot\begin{vmatrix}2&2\\1&-1\end{vmatrix}=-1\cdot(-4)=4\ne0,$$
sviluppando lungo la terza colonna. Quindi $f$ è un <strong>automorfismo</strong>, e $f^{-1}$ ha matrice $A_f^{-1}$.<br><br>
<strong>Complementi algebrici</strong> $C_{ij}=(-1)^{i+j}\det(A_f)_{ij}$:
$$C=\begin{bmatrix}1&1&0\\2&-2&4\\0&0&-4\end{bmatrix},\qquad A_f^{-1}=\frac14C^{T}=\frac14\begin{bmatrix}1&2&0\\1&-2&0\\0&4&-4\end{bmatrix}.$$
Cioè $f^{-1}(x,y,z)=\bigl(\frac14x+\frac12y,\ \frac14x-\frac12y,\ y-z\bigr)$.<br><br>
<strong>Controllo:</strong> $A_f\begin{bmatrix}1&2&0\\1&-2&0\\0&4&-4\end{bmatrix}=\begin{bmatrix}4&0&0\\0&4&0\\0&0&4\end{bmatrix}$ ✓ (per esempio la terza riga: $(1-1,\ 2+2-4,\ 0+0+4)$).<br>
<span class="small muted">Il tutor chiama $A^{*}$ la matrice dei complementi algebrici; negli appunti del prof è $C$, e l'inversa si scrive $\frac1{\det A}C^{T}$.</span> $\blacksquare$` },

{ id: 'G9.11', sez: 9, tema: 'Autovalori e autospazi', d: 1,
  t: r`(Esercitazione del 25 novembre.) Sia $A\in\M_{\R}(2,2)$.<br>(i) Trovare gli autovalori di $A$ sapendo che $\det(A-2I)=\det(A-I)=0$.<br>(ii) Trovare gli autovalori sapendo invece che $\det(I-A)=4$ e $\det(4I-A)=1$.<br>(iii) Stabilire se $A$ è diagonalizzabile sapendo che $\det A=\det(2I-A)=0$.`,
  hints: [ r`$P_A(\lambda)=\det(A-\lambda I)$: le ipotesi sono valori del polinomio caratteristico.`,
           r`Per una $2\times2$, $\det(I-A)=(-1)^{2}\det(A-I)=P_A(1)$, e $P_A(\lambda)=\lambda^{2}+p\lambda+q$.`,
           r`(ii) Due condizioni, due incognite $p$ e $q$.` ],
  sol: r`<strong>(i)</strong> $P_A(2)=P_A(1)=0$, e $P_A$ ha grado $2$: gli autovalori sono esattamente $1$ e $2$. Distinti, quindi $A$ è diagonalizzabile.<br><br>
<strong>(ii)</strong> Per una $2\times2$ $\det(I-A)=(-1)^{2}\det(A-I)$, quindi $P_A(1)=4$ e $P_A(4)=1$. Con $P_A(\lambda)=\lambda^{2}+p\lambda+q$:
$$\begin{cases}1+p+q=4\\16+4p+q=1\end{cases}\Longrightarrow\ 3p=-18,\quad p=-6,\ q=9,$$
e $P_A(\lambda)=\lambda^{2}-6\lambda+9=(\lambda-3)^{2}$: un solo autovalore, $3$, con $m_a(3)=2$. Sulla diagonalizzabilità non si può dire nulla: $3I$ lo è, $\begin{bmatrix}3&1\\0&3\end{bmatrix}$ no, e soddisfano entrambe le ipotesi.<br><br>
<strong>(iii)</strong> $\det A=P_A(0)=0$ e $\det(2I-A)=P_A(2)=0$: gli autovalori sono $0$ e $2$, distinti, quindi $A$ è diagonalizzabile.<br><br>
<strong>Controllo</strong> su $3I$: $\det(-2I)=4$ e $\det(I)=1$ ✓. Su $\begin{bmatrix}3&1\\0&3\end{bmatrix}$: $\det\begin{bmatrix}-2&-1\\0&-2\end{bmatrix}=4$ e $\det\begin{bmatrix}1&-1\\0&1\end{bmatrix}=1$ ✓. $\blacksquare$` },

{ id: 'G9.12', sez: 9, tema: 'Endomorfismi', d: 2,
  t: r`(Esercitazione del 25 novembre.) Sia $f$ un endomorfismo di $V$ con $f^{2}+f=0$, cioè $f(f(\vv))+f(\vv)=\vzero$ per ogni $\vv\in V$. Dimostrare che ogni autovalore di $f$ sta in $\{0,-1\}$.`,
  hints: [ r`Parti da un autovalore $\lambda$ e da un suo autovettore $\vv\ne\vzero$: $f(\vv)=\lambda\vv$.`,
           r`Applica l'ipotesi proprio a $\vv$ e calcola $f(f(\vv))$ con la linearità.`,
           r`Si arriva a $(\lambda^{2}+\lambda)\vv=\vzero$. Perché se ne deduce $\lambda^{2}+\lambda=0$?` ],
  sol: r`Sia $\lambda$ un autovalore e $\vv\ne\vzero$ un suo autovettore: $f(\vv)=\lambda\vv$. Per linearità $f(f(\vv))=f(\lambda\vv)=\lambda f(\vv)=\lambda^{2}\vv$. L'ipotesi applicata a $\vv$ dà
$$\vzero=f(f(\vv))+f(\vv)=\lambda^{2}\vv+\lambda\vv=(\lambda^{2}+\lambda)\vv.$$
Un multiplo di un vettore non nullo è nullo solo se lo scalare è $0$: $\lambda^{2}+\lambda=\lambda(\lambda+1)=0$, cioè $\lambda=0$ oppure $\lambda=-1$.<br><br>
<strong>Attenzione:</strong> si dimostra un'inclusione, non un'uguaglianza. $f=0$ verifica l'ipotesi e ha solo l'autovalore $0$; $f=-\mathrm{id}$ ha solo $-1$.<br>
<strong>Controllo</strong> su un esempio che li ha entrambi: $D=\diag(0,-1)$ dà $D^{2}+D=\diag(0,1)+\diag(0,-1)=O$ ✓. $\blacksquare$` },

{ id: 'G9.13', sez: 9, tema: 'Diagonalizzare', d: 1,
  t: r`(Esercitazione del 25 novembre.) Trovare autovalori e autovettori di $A=\begin{bmatrix}0&6&0\\1&0&1\\1&0&1\end{bmatrix}$ e stabilire se $A$ è diagonalizzabile.`,
  hints: [ r`Sviluppa $\det(A-\lambda I)$ lungo la prima riga: vengono due termini.`,
           r`$P_A(\lambda)=-\lambda(\lambda^{2}-\lambda-6)$.`,
           r`Tre autovalori distinti: la diagonalizzabilità è già decisa. Per gli autospazi risolvi $(A-\lambda I)\vx=\vzero$.` ],
  sol: r`Sviluppando lungo la prima riga,
$$P_A(\lambda)=\begin{vmatrix}-\lambda&6&0\\1&-\lambda&1\\1&0&1-\lambda\end{vmatrix}=-\lambda\bigl(-\lambda(1-\lambda)\bigr)-6\bigl((1-\lambda)-1\bigr)=-\lambda^{3}+\lambda^{2}+6\lambda=-\lambda(\lambda-3)(\lambda+2).$$
Autovalori $0$, $3$, $-2$: distinti, quindi semplici e regolari, e $A$ è <strong>diagonalizzabile</strong>.<br><br>
<strong>$\lambda=0$.</strong> $6y=0$, $x+z=0$: $W_0=\operatorname{span}\{(-1,0,1)\}$.<br>
<strong>$\lambda=3$.</strong> $-3x+6y=0$, $x-3y+z=0$, $x-2z=0$: $x=2z$, $y=z$, e $W_3=\operatorname{span}\{(2,1,1)\}$.<br>
<strong>$\lambda=-2$.</strong> $2x+6y=0$, $x+2y+z=0$, $x+3z=0$: $x=-3z$, $y=z$, e $W_{-2}=\operatorname{span}\{(-3,1,1)\}$.<br><br>
<strong>Controllo:</strong> $A(2,1,1)=(6,3,3)=3(2,1,1)$ ✓, $A(-3,1,1)=(6,-2,-2)=-2(-3,1,1)$ ✓, $A(-1,0,1)=(0,0,0)$ ✓. Anche $0+3-2=1=\tr A$ ✓.<br>
<span class="small muted">Il tutor scrive $\chi_A$ ed $E_\lambda$ per quelli che negli appunti del prof sono $P_A$ e $W_\lambda$.</span> $\blacksquare$` },

{ id: 'G9.14', sez: 9, tema: 'Diagonalizzare', d: 2,
  t: r`(Esercitazione del 25 novembre.) Verificare che $A=\begin{bmatrix}1&0&-2\\3&2&0\\0&2&6\end{bmatrix}$ è diagonalizzabile e trovare $S$ invertibile e $D$ diagonale con $S^{-1}AS=D$.`,
  hints: [ r`Sviluppa $\det(A-\lambda I)$ lungo la terza colonna.`,
           r`$P_A(\lambda)=-12+(1-\lambda)(2-\lambda)(6-\lambda)=-\lambda(\lambda-4)(\lambda-5)$.`,
           r`Le colonne di $S$ sono gli autovettori, nello stesso ordine degli autovalori in $D$.` ],
  sol: r`Lungo la terza colonna:
$$P_A(\lambda)=-2\begin{vmatrix}3&2-\lambda\\0&2\end{vmatrix}+(6-\lambda)\begin{vmatrix}1-\lambda&0\\3&2-\lambda\end{vmatrix}=-12+(6-\lambda)(1-\lambda)(2-\lambda)=-\lambda^{3}+9\lambda^{2}-20\lambda,$$
cioè $P_A(\lambda)=-\lambda(\lambda-4)(\lambda-5)$. Tre autovalori distinti, $0$, $4$, $5$: $A$ è diagonalizzabile.<br><br>
<strong>$\lambda=0$.</strong> $x-2z=0$, $3x+2y=0$, $2y+6z=0$: $x=2z$, $y=-3z$. $W_0=\operatorname{span}\{(2,-3,1)\}=\ker A$.<br>
<strong>$\lambda=4$.</strong> $-3x-2z=0$, $3x-2y=0$, $2y+2z=0$: $y=-z$, $x=-\frac23z$. $W_4=\operatorname{span}\{(-2,-3,3)\}$.<br>
<strong>$\lambda=5$.</strong> $-4x-2z=0$, $3x-3y=0$, $2y+z=0$: $x=y$, $z=-2y$. $W_5=\operatorname{span}\{(1,1,-2)\}$.
$$S=\begin{bmatrix}2&-2&1\\-3&-3&1\\1&3&-2\end{bmatrix},\qquad D=\diag(0,4,5).$$
<strong>Controllo:</strong> $A(-2,-3,3)=(-8,-12,12)=4(-2,-3,3)$ ✓, $A(1,1,-2)=(5,5,-10)=5(1,1,-2)$ ✓, $A(2,-3,1)=(0,0,0)$ ✓. E $0+4+5=9=\tr A$ ✓.<br>
<strong>Attenzione</strong> all'ordine, come ricorda il tutor: la $j$-esima colonna di $S$ è un autovettore del $j$-esimo elemento di $D$. $\blacksquare$` },

{ id: 'G9.15', sez: 9, tema: 'Diagonalizzabilità con parametro', d: 2,
  t: r`(Esercitazione del 25 novembre.) Sia $A=\begin{bmatrix}-5&0&6\\k&1&-3\\-9&0&10\end{bmatrix}$, con $k\in\R$. (i) Trovare gli autovalori di $A$. (ii) Per quali $k$ la matrice $A$ è diagonalizzabile? (iii) Quando è possibile, trovare $S$ con $S^{-1}AS$ diagonale.`,
  hints: [ r`La seconda colonna ha un solo elemento non nullo: sviluppa lungo quella.`,
           r`Gli autovalori non dipendono da $k$: $4$ semplice e $1$ doppio.`,
           r`$m_g(1)=3-r(A-I)$. In $A-I$ la seconda colonna è nulla: guarda il minore $\begin{vmatrix}-6&6\\k&-3\end{vmatrix}$.` ],
  sol: r`<strong>(i)</strong> Lungo la seconda colonna:
$$P_A(\lambda)=(1-\lambda)\begin{vmatrix}-5-\lambda&6\\-9&10-\lambda\end{vmatrix}=(1-\lambda)(\lambda^{2}-5\lambda+4)=(1-\lambda)^{2}(4-\lambda).$$
Autovalori $4$ con $m_a(4)=1$ e $1$ con $m_a(1)=2$, per ogni $k$.<br><br>
<strong>(ii)</strong> $4$ è semplice, quindi regolare. Per $1$:
$$A-I=\begin{bmatrix}-6&0&6\\k&0&-3\\-9&0&9\end{bmatrix},\qquad\begin{vmatrix}-6&6\\k&-3\end{vmatrix}=18-6k.$$
<ul><li>$k\ne3$: $r(A-I)=2$ (non di più, perché c'è una colonna nulla), $m_g(1)=1\lt2$. Non diagonalizzabile.</li>
<li>$k=3$: le righe sono $(-6,0,6)$, $(3,0,-3)$, $(-9,0,9)$, tutte multiple di $(1,0,-1)$: $r(A-I)=1$, $m_g(1)=2=m_a(1)$. Diagonalizzabile.</li></ul>
<strong>(iii)</strong> Per $k=3$. <strong>$\lambda=4$:</strong> $-9x+6z=0$ e $3x-3y-3z=0$ danno $x=\frac23z$, $y=-\frac13z$: $W_4=\operatorname{span}\{(2,-1,3)\}$. <strong>$\lambda=1$:</strong> l'unica equazione è $x=z$, con $y$ libera: $W_1=\operatorname{span}\{(0,1,0),(1,0,1)\}$.
$$S=\begin{bmatrix}2&0&1\\-1&1&0\\3&0&1\end{bmatrix},\qquad S^{-1}AS=\diag(4,1,1).$$
<strong>Controllo:</strong> con $k=3$, $A(2,-1,3)=(8,-4,12)$ ✓, $A(1,0,1)=(1,0,1)$ ✓, $A(0,1,0)=(0,1,0)$ ✓. $\blacksquare$` },

{ id: 'G9.16', sez: 9, tema: 'Endomorfismi', d: 2,
  t: r`(Esercitazione del 25 novembre.) Sia $A=\begin{bmatrix}1&2&1\\0&1&0\\0&-2&0\end{bmatrix}$ e $f_A(\vx)=A\vx$.<br>(i) Trovare una base $B=\{\vb_1,\vb_2,\vb_3\}$ di $\R^{3}$ fatta di autovettori di $A$.<br>(ii) Scrivere la matrice $M^{B}_{B}(f_A)$.<br>(iii) Trovare una base di $\ker f_A$ e una di $\operatorname{Im}f_A$.`,
  hints: [ r`Sviluppa $\det(A-\lambda I)$ lungo la prima colonna.`,
           r`$1$ è doppio: controlla $r(A-I)$.`,
           r`(ii) $f_A(\vb_j)=\lambda_j\vb_j$: le coordinate rispetto a $B$ si leggono subito.`,
           r`(iii) Il nucleo è l'autospazio di $0$.` ],
  sol: r`<strong>(i)</strong> Lungo la prima colonna $P_A(\lambda)=(1-\lambda)\begin{vmatrix}1-\lambda&0\\-2&-\lambda\end{vmatrix}=-\lambda(1-\lambda)^{2}$: autovalori $0$ semplice e $1$ doppio. $A-I=\begin{bmatrix}0&2&1\\0&0&0\\0&-2&-1\end{bmatrix}$ ha rango $1$, quindi $m_g(1)=2=m_a(1)$ e $A$ è diagonalizzabile.<br>
<strong>$\lambda=0$:</strong> $x+2y+z=0$, $y=0$: $W_0=\operatorname{span}\{(1,0,-1)\}$. <strong>$\lambda=1$:</strong> $2y+z=0$, con $x$ libera: $W_1=\operatorname{span}\{(1,0,0),(0,1,-2)\}$.
$$B=\{\vb_1,\vb_2,\vb_3\}=\{(1,0,-1),\,(1,0,0),\,(0,1,-2)\}.$$
<strong>(ii)</strong> $f_A(\vb_1)=0\cdot\vb_1$, $f_A(\vb_2)=\vb_2$, $f_A(\vb_3)=\vb_3$. Le colonne della matrice sono le coordinate di queste immagini rispetto a $B$:
$$M^{B}_{B}(f_A)=\begin{bmatrix}0&0&0\\0&1&0\\0&0&1\end{bmatrix}.$$
Secondo modo: con $S=[\vb_1|\vb_2|\vb_3]$, $\det S=-1$, $S^{-1}=\begin{bmatrix}0&-2&-1\\1&2&1\\0&1&0\end{bmatrix}$ e $M^{B}_{B}(f_A)=S^{-1}AS$, che dà la stessa matrice.<br><br>
<strong>(iii)</strong> $\ker f_A=W_0=\operatorname{span}\{(1,0,-1)\}$. Per l'immagine bastano due colonne indipendenti di $A$: $\operatorname{Im}f_A=\operatorname{span}\{(1,0,0),(2,1,-2)\}$. Oppure $\operatorname{Im}f_A=W_1$: ogni $\vv\in W_1$ è uguale a $f_A(\vv)$, e le dimensioni coincidono.<br><br>
<strong>Controllo:</strong> $A(0,1,-2)=(2-2,\ 1,\ -2)=(0,1,-2)$ ✓, $A(1,0,-1)=(0,0,0)$ ✓; $(2,1,-2)=2(1,0,0)+(0,1,-2)\in W_1$ ✓; rango più nullità, $2+1=3$ ✓. $\blacksquare$` },

{ id: 'G9.17', sez: 9, tema: 'Diagonalizzabilità con parametro', d: 2,
  t: r`(Esercitazione del 25 novembre.) Sia $A=\begin{bmatrix}1&0&5\\k-1&k&-5\\-1&0&7\end{bmatrix}$, con $k\in\R$. (i) Trovare gli autovalori al variare di $k$. (ii) Studiare la diagonalizzabilità al variare di $k$.`,
  hints: [ r`Sviluppa lungo la seconda colonna.`,
           r`Gli autovalori sono $k$, $2$, $6$: i casi da guardare a parte sono $k=2$ e $k=6$.`,
           r`In quei due casi conta il rango di $A-2I$ e di $A-6I$.` ],
  sol: r`<strong>(i)</strong> $P_A(\lambda)=(k-\lambda)\begin{vmatrix}1-\lambda&5\\-1&7-\lambda\end{vmatrix}=(k-\lambda)(\lambda^{2}-8\lambda+12)=(k-\lambda)(\lambda-2)(\lambda-6)$: autovalori $k$, $2$, $6$.<br><br>
<strong>(ii)</strong>
<ul><li>$k\ne2$ e $k\ne6$: tre autovalori distinti, $A$ diagonalizzabile.</li>
<li>$k=2$: $2$ è doppio. $A-2I=\begin{bmatrix}-1&0&5\\1&0&-5\\-1&0&5\end{bmatrix}$ ha rango $1$, quindi $m_g(2)=2=m_a(2)$: diagonalizzabile.</li>
<li>$k=6$: $6$ è doppio. $A-6I=\begin{bmatrix}-5&0&5\\5&0&-5\\-1&0&1\end{bmatrix}$ ha rango $1$, quindi $m_g(6)=2$: diagonalizzabile.</li></ul>
$$\boxed{A\ \text{è diagonalizzabile per ogni}\ k\in\R}$$
<strong>Controllo:</strong> la somma degli autovalori deve essere $\tr A=1+k+7=k+8$, e infatti $k+2+6=k+8$ ✓.<br>
<strong>Morale:</strong> un parametro che fa coincidere due autovalori non rovina per forza la diagonalizzabilità: va controllato il rango, caso per caso. $\blacksquare$` },

{ id: 'G9.18', sez: 9, tema: 'Matrici simili', d: 2,
  t: r`(Esercitazione del 25 novembre.) Date $A=\begin{bmatrix}1&0&-1\\1&-1&h\\0&0&1\end{bmatrix}$ e $B=\begin{bmatrix}h&-1&0\\-1&1&h\\0&0&1\end{bmatrix}$, con $h\in\R$, è possibile che $A$ e $B$ rappresentino lo stesso endomorfismo di $\R^{3}$ rispetto a basi diverse?`,
  hints: [ r`Due matrici rappresentano lo stesso endomorfismo (con la stessa base in partenza e in arrivo) se e solo se sono simili.`,
           r`Matrici simili hanno lo stesso polinomio caratteristico: sviluppa entrambi lungo la terza riga.`,
           r`Scorciatoia: traccia e determinante sono invarianti per similitudine.` ],
  sol: r`$A$ e $B$ rappresentano lo stesso endomorfismo se e solo se sono <a href="sezioni/8-determinanti.html#simili">simili</a>, e matrici simili hanno lo stesso polinomio caratteristico. Lungo la terza riga:
$$P_A(\lambda)=(1-\lambda)\begin{vmatrix}1-\lambda&0\\1&-1-\lambda\end{vmatrix}=(1-\lambda)(\lambda^{2}-1)=-\lambda^{3}+\lambda^{2}+\lambda-1,$$
$$P_B(\lambda)=(1-\lambda)\bigl((h-\lambda)(1-\lambda)-1\bigr)=-\lambda^{3}+(h+2)\lambda^{2}-2h\lambda+h-1.$$
Devono coincidere tutti i coefficienti: quello di $\lambda^{2}$ dà $h+2=1$, cioè $h=-1$, quello di $\lambda$ dà $-2h=1$, cioè $h=-\frac12$. Impossibile: per <strong>nessun</strong> $h$ le due matrici sono simili.<br><br>
<strong>Controllo con traccia e determinante:</strong> $\tr A=1$ e $\tr B=h+2$ impongono $h=-1$; ma allora $\det A=-1$, mentre $\det B=1\cdot\begin{vmatrix}-1&-1\\-1&1\end{vmatrix}=-2$ ✓.<br>
<span class="small muted">Il tutor chiede che i coefficienti siano «proporzionali» (rango $1$ della matrice $2\times4$ dei coefficienti). Qui funziona perché i due coefficienti di $\lambda^{3}$ sono uguali, ma la condizione giusta è che siano <strong>uguali</strong>: due polinomi proporzionali non sono lo stesso polinomio.</span> $\blacksquare$` },

{ id: 'G9.19', sez: 9, tema: 'Potenze', d: 2,
  t: r`(Esercitazione del 2 dicembre.) Calcolare $A^{n}$ per ogni $n\ge1$, con $A=\begin{bmatrix}\frac52&-1\\3&-1\end{bmatrix}$.`,
  hints: [ r`Se $A=SDS^{-1}$, allora $A^{n}=SD^{n}S^{-1}$: i fattori interni $S^{-1}S$ si semplificano.`,
           r`$P_A(\lambda)=\lambda^{2}-\frac32\lambda+\frac12$: autovalori $1$ e $\frac12$.`,
           r`$W_1=\operatorname{span}\{(2,3)\}$ e $W_{1/2}=\operatorname{span}\{(1,2)\}$; $S=\begin{bmatrix}2&1\\3&2\end{bmatrix}$ ha determinante $1$.` ],
  sol: r`<strong>Autovalori.</strong> $\tr A=\frac32$ e $\det A=-\frac52+3=\frac12$, quindi $P_A(\lambda)=\lambda^{2}-\frac32\lambda+\frac12=(\lambda-1)\bigl(\lambda-\frac12\bigr)$. Distinti: $A$ è diagonalizzabile.<br>
<strong>$\lambda=1$:</strong> $\frac32x-y=0$, $W_1=\operatorname{span}\{(2,3)\}$. <strong>$\lambda=\frac12$:</strong> $2x-y=0$, $W_{1/2}=\operatorname{span}\{(1,2)\}$.<br><br>
<strong>Potenze.</strong> Con $S=\begin{bmatrix}2&1\\3&2\end{bmatrix}$, $\det S=1$, $S^{-1}=\begin{bmatrix}2&-1\\-3&2\end{bmatrix}$ e $D=\diag\bigl(1,\frac12\bigr)$:
$$A^{n}=SD^{n}S^{-1}=\begin{bmatrix}2&\frac1{2^{n}}\\[2pt]3&\frac2{2^{n}}\end{bmatrix}\begin{bmatrix}2&-1\\-3&2\end{bmatrix}=\begin{bmatrix}4-\frac3{2^{n}}&-2+\frac2{2^{n}}\\[2pt]6-\frac6{2^{n}}&-3+\frac4{2^{n}}\end{bmatrix}.$$
<strong>Controllo:</strong> per $n=1$ si ritrova $A$: $4-\frac32=\frac52$, $-2+1=-1$, $6-3=3$, $-3+2=-1$ ✓. Per $n=2$ la formula dà $\begin{bmatrix}\frac{13}4&-\frac32\\[2pt]\frac92&-2\end{bmatrix}$, uguale ad $A\cdot A$ ✓. Per $n\to\infty$, $A^{n}\to\begin{bmatrix}4&-2\\6&-3\end{bmatrix}$, che lascia fermo $(2,3)$ e manda $(1,2)$ in $\vzero$.<br>
<span class="small muted">Nell'esercitazione la seconda riga di $SD^{n}$ è scritta $\bigl(3,\ \frac1{2^{n+1}}\bigr)$ invece di $\bigl(3,\ \frac2{2^{n}}\bigr)$: la prima riga di $A^{n}$ è giusta, la seconda no (per $n=1$ darebbe $6-\frac34=\frac{21}4$ al posto di $3$). La matrice di passaggio, che il tutor chiama $P$, negli appunti del prof è $S$.</span> $\blacksquare$` },

{ id: 'G9.20', sez: 9, tema: 'Matrici simili', d: 1,
  t: r`(Esercitazione del 2 dicembre.) Per quali $h\in\R$ le matrici $A=\begin{bmatrix}1&0&0\\0&2&3\\0&3&2\end{bmatrix}$ e $B=\begin{bmatrix}1&3&0\\0&5&0\\0&0&-h\end{bmatrix}$ sono simili?`,
  hints: [ r`Matrici simili hanno gli stessi autovalori: è una condizione necessaria.`,
           r`$B$ è triangolare: gli autovalori si leggono sulla diagonale.`,
           r`Se entrambe hanno tre autovalori distinti, sono entrambe simili alla stessa matrice diagonale.` ],
  sol: r`$P_A(\lambda)=(1-\lambda)\bigl((2-\lambda)^{2}-9\bigr)=(1-\lambda)(\lambda^{2}-4\lambda-5)=(1-\lambda)(\lambda-5)(\lambda+1)$: autovalori $1$, $5$, $-1$. $B$ è triangolare: autovalori $1$, $5$, $-h$.<br>
<strong>Necessario:</strong> stessi autovalori, cioè $-h=-1$, $h=1$.<br>
<strong>Sufficiente:</strong> per $h=1$ entrambe hanno i tre autovalori distinti $1,-1,5$, quindi sono diagonalizzabili e simili a $D=\diag(1,-1,5)$. La similitudine è una relazione di equivalenza: da $A\sim D$ e $B\sim D$ segue $A\sim B$.
$$\boxed{A\sim B\iff h=1}$$
<strong>Controllo</strong> con gli invarianti: $\tr A=5$ e $\tr B=6-h$; $\det A=1\cdot(4-9)=-5$ e $\det B=-5h$. Entrambi danno $h=1$ ✓. $\blacksquare$` },

{ id: 'G9.21', sez: 9, tema: 'Matrici simili', d: 2,
  t: r`(Esercitazione del 2 dicembre.) Mostrare che $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$ e $B=\begin{bmatrix}1&0\\1&1\end{bmatrix}$ sono simili e trovare una matrice di passaggio.`,
  hints: [ r`Nessuna delle due è diagonalizzabile: $m_g(1)=1$ in entrambe. La strada «tutte e due simili alla stessa diagonale» qui è chiusa.`,
           r`Cerca direttamente $S=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ con $B=S^{-1}AS$, cioè $AS=SB$ e $\det S\ne0$.`,
           r`$AS=SB$ è un sistema lineare omogeneo in $a,b,c,d$.` ],
  sol: r`Entrambe sono triangolari con l'autovalore doppio $1$, e $A-I$, $B-I$ hanno rango $1$: $m_g(1)=1\lt2$, nessuna delle due è diagonalizzabile. Si cerca $S$ a mano:
$$AS=\begin{bmatrix}a+2c&b+2d\\c&d\end{bmatrix},\qquad SB=\begin{bmatrix}a+b&b\\c+d&d\end{bmatrix}.$$
$AS=SB$ dà $b=2c$ e $d=0$ (le altre due equazioni ripetono $d=0$ o sono identità): $S=\begin{bmatrix}a&2c\\c&0\end{bmatrix}$, con $\det S=-2c^{2}\ne0\iff c\ne0$. Per esempio, con $a=0$ e $c=1$:
$$S=\begin{bmatrix}0&2\\1&0\end{bmatrix},\qquad S^{-1}=\begin{bmatrix}0&1\\\frac12&0\end{bmatrix}.$$
<strong>Controllo:</strong> $S^{-1}AS=\begin{bmatrix}0&1\\\frac12&0\end{bmatrix}\begin{bmatrix}2&2\\1&0\end{bmatrix}=\begin{bmatrix}1&0\\1&1\end{bmatrix}=B$ ✓.<br>
<strong>Morale:</strong> in generale gli stessi autovalori non bastano ($I$ e $A$ hanno gli stessi, ma $I$ è simile solo a sé stessa). Quando non si può passare per una diagonale, si risolve $AS=SB$.<br>
<span class="small muted">Il tutor cerca $P$ con $PAP^{-1}=B$, cioè $P=S^{-1}$ nella convenzione del prof ($B=S^{-1}AS$), e trova $P=\begin{bmatrix}0&2c\\c&d\end{bmatrix}$ con $c\ne0$: sono le inverse delle $S$ trovate qui.</span> $\blacksquare$` },

/* ---------- Sezione 10 · Spazi euclidei (Lezioni 11, 12, 14) ---------- */

{ id: 'G10.1', sez: 10, tema: 'Prodotto scalare', d: 1,
  t: r`Sia $L(\vx,\vy):=2x_1y_1+x_1y_2+x_2y_1+x_2y_2$ su $\R^2$. (i) Verificare che $L$ è un prodotto scalare. (ii) Calcolare, con questo prodotto scalare, le norme di $\mathbf e_1=(1,0)$ ed $\mathbf e_2=(0,1)$ e l'angolo fra loro.`,
  hints: [ r`Bilinearità e simmetria si vedono dalla formula. Per la definità positiva scrivi $L(\vx,\vx)$ e completa un quadrato.`,
           r`$L(\vx,\vx)=2x_1^2+2x_1x_2+x_2^2=x_1^2+(x_1+x_2)^2$.`,
           r`$\langle\mathbf e_1,\mathbf e_2\rangle=L\bigl((1,0),(0,1)\bigr)=1$.` ],
  sol: r`<strong>(i)</strong> Ogni termine è una coordinata di $\vx$ per una di $\vy$: $L$ è bilineare. Scambiando $\vx$ e $\vy$ i termini $x_1y_2$ e $x_2y_1$ si scambiano: è simmetrica. Infine $L(\vx,\vx)=2x_1^2+2x_1x_2+x_2^2=x_1^2+(x_1+x_2)^2\ge0$, e vale $0$ solo se $x_1=0$ e $x_1+x_2=0$, cioè $\vx=\vzero$: è definita positiva.<br><br>
<strong>(ii)</strong> $\|\mathbf e_1\|^2=L(\mathbf e_1,\mathbf e_1)=2$, $\|\mathbf e_2\|^2=1$, $\langle\mathbf e_1,\mathbf e_2\rangle=1$. Quindi
$$\cos\theta=\frac{1}{\sqrt2\cdot1}=\frac{\sqrt2}2,\qquad\theta=\frac\pi4.$$
<strong>Morale:</strong> con questo prodotto scalare la base canonica <em>non</em> è ortogonale. Lunghezze e angoli dipendono dal prodotto scalare scelto.<br>
<strong>Controllo:</strong> Cauchy-Schwarz, $|1|\le\sqrt2\cdot1$ ✓. $\blacksquare$` },

{ id: 'G10.2', sez: 10, tema: 'Proiezioni', d: 1,
  t: r`In $\R^3$, con il prodotto standard, trovare la proiezione ortogonale di $\vv=(2,1,3)$ sulla retta generata da $\vw=(1,1,1)$, e la distanza di $\vv$ dalla retta.`,
  hints: [ r`$\vv_0=\frac{\langle\vv,\vw\rangle}{\|\vw\|^2}\vw$.`,
           r`$\langle\vv,\vw\rangle=6$, $\|\vw\|^2=3$.`,
           r`La distanza è la norma di $\vv-\vv_0$, il pezzo perpendicolare.` ],
  sol: r`$\vv_0=\frac63(1,1,1)=(2,2,2)$. Il resto è $\vv-\vv_0=(0,-1,1)$.<br>
<strong>Controllo:</strong> $\langle(0,-1,1),(1,1,1)\rangle=0$ ✓: il resto è ortogonale alla retta.<br>
La distanza di $\vv$ dalla retta è la distanza da $\vv_0$, il punto più vicino: $\|(0,-1,1)\|=\sqrt2$. $\blacksquare$` },

{ id: 'G10.3', sez: 10, tema: 'Basi ortonormali', d: 2,
  t: r`Siano $\vu_1=\frac13(1,2,2)$ e $\vu_2=\frac13(2,1,-2)$. (i) Verificare che $\{\vu_1,\vu_2\}$ è un sistema ortonormale. (ii) Completarlo a una base ortonormale di $\R^3$ orientata a mano destra. (iii) Trovare le coordinate di $\vv=(3,0,3)$ in questa base.`,
  hints: [ r`Servono $\|\vu_1\|=\|\vu_2\|=1$ e $\langle\vu_1,\vu_2\rangle=0$.`,
           r`Il terzo vettore: $\vu_3:=\vu_1\times\vu_2$, già di norma $1$ e a mano destra.`,
           r`In una base ortonormale $c_i=\langle\vv,\vu_i\rangle$.` ],
  sol: r`<strong>(i)</strong> $\|\vu_1\|^2=\frac{1+4+4}9=1$, $\|\vu_2\|^2=\frac{4+1+4}9=1$, $\langle\vu_1,\vu_2\rangle=\frac{2+2-4}9=0$ ✓.<br><br>
<strong>(ii)</strong> $\vu_3=\vu_1\times\vu_2=\frac19\bigl(2\cdot(-2)-2\cdot1,\ 2\cdot2-1\cdot(-2),\ 1\cdot1-2\cdot2\bigr)=\frac19(-6,6,-3)=\frac13(-2,2,-1)$. È ortogonale ai primi due, ha norma $\frac13\sqrt{4+4+1}=1$, e $\{\vu_1,\vu_2,\vu_1\times\vu_2\}$ è a mano destra per definizione del prodotto vettoriale.<br><br>
<strong>(iii)</strong> Per il Teorema 4 in una base ortonormale: $c_1=\langle\vv,\vu_1\rangle=\frac{3+0+6}3=3$, $c_2=\frac{6+0-6}3=0$, $c_3=\frac{-6+0-3}3=-3$.<br>
<strong>Controllo:</strong> $3\vu_1-3\vu_3=(1,2,2)-(-2,2,-1)=(3,0,3)$ ✓. $\blacksquare$` },

{ id: 'G10.4', sez: 10, tema: 'Gram-Schmidt', d: 2,
  t: r`Trovare una base ortonormale di $W=\operatorname{span}\{(1,1,0,0),(1,0,1,0),(0,1,1,1)\}\subset\R^4$.`,
  hints: [ r`Gram-Schmidt: $\vw_1=\vv_1$, poi $\vw_2=\vv_2-\frac{\langle\vv_2,\vw_1\rangle}{\|\vw_1\|^2}\vw_1$.`,
           r`$\vw_2=\bigl(\frac12,-\frac12,1,0\bigr)$: puoi usare il multiplo $(1,-1,2,0)$ per evitare le frazioni.`,
           r`Per $\vw_3$ si toglie la proiezione su $\vw_1$ e su $(1,-1,2,0)$: coefficienti $\frac12$ e $\frac16$.` ],
  sol: r`<strong>Primo vettore.</strong> $\vw_1=(1,1,0,0)$, $\|\vw_1\|^2=2$.<br>
<strong>Secondo.</strong> $\langle\vv_2,\vw_1\rangle=1$: $\vw_2=(1,0,1,0)-\frac12(1,1,0,0)=\bigl(\frac12,-\frac12,1,0\bigr)$. Lo sostituisco con il multiplo $(1,-1,2,0)$, di norma al quadrato $6$.<br>
<strong>Terzo.</strong> $\langle\vv_3,\vw_1\rangle=1$ e $\langle\vv_3,(1,-1,2,0)\rangle=-1+2=1$:
$$\vw_3=(0,1,1,1)-\tfrac12(1,1,0,0)-\tfrac16(1,-1,2,0)=\Bigl(-\tfrac23,\tfrac23,\tfrac23,1\Bigr),$$
che sostituisco con $(-2,2,2,3)$, di norma al quadrato $21$.<br>
<strong>Controllo:</strong> $\langle(1,1,0,0),(1,-1,2,0)\rangle=0$, $\langle(1,1,0,0),(-2,2,2,3)\rangle=0$, $\langle(1,-1,2,0),(-2,2,2,3)\rangle=-2-2+4=0$ ✓.<br>
Normalizzando:
$$\Bigl\{\tfrac1{\sqrt2}(1,1,0,0),\ \tfrac1{\sqrt6}(1,-1,2,0),\ \tfrac1{\sqrt{21}}(-2,2,2,3)\Bigr\}.$$
<strong>Morale:</strong> moltiplicare un $\vw_i$ per un numero non nullo non rovina nulla, e i conti successivi diventano più puliti. $\blacksquare$` },

{ id: 'G10.5', sez: 10, tema: 'Proiezioni', d: 2,
  t: r`Sia $W$ il piano $x+y+z=0$ di $\R^3$ e $P:\R^3\to\R^3$ la proiezione ortogonale su $W$. (i) Calcolare $P(1,2,6)$ e la distanza di $(1,2,6)$ da $W$. (ii) Trovare $\ker P$ e $\operatorname{Im}P$.`,
  hints: [ r`Conviene passare da $W^\perp$: è la retta generata dalla normale $\mathbf n=(1,1,1)$.`,
           r`$\vv=\vv_W+\vv_{W^\perp}$: la parte in $W^\perp$ è la proiezione di $\vv$ su $\mathbf n$.`,
           r`$P$ manda in $\vzero$ i vettori di $W^\perp$ e lascia fermi quelli di $W$.` ],
  sol: r`<strong>(i)</strong> $V=W\oplus W^\perp$ con $W^\perp=\operatorname{span}\{(1,1,1)\}$. La componente di $\vv=(1,2,6)$ lungo la normale è $\frac{\langle\vv,\mathbf n\rangle}{\|\mathbf n\|^2}\mathbf n=\frac93(1,1,1)=(3,3,3)$, quindi
$$P(\vv)=\vv-(3,3,3)=(-2,-1,3).$$
<strong>Controllo:</strong> $-2-1+3=0$, quindi $P(\vv)\in W$ ✓; e $(3,3,3)\perp W$ ✓. La distanza da $W$ è $\|(3,3,3)\|=3\sqrt3$.<br><br>
<strong>(ii)</strong> $P(\vv)=\vzero$ se e solo se $\vv$ è tutto lungo la normale: $\ker P=W^\perp=\operatorname{span}\{(1,1,1)\}$. Ogni vettore di $W$ è la proiezione di sé stesso: $\operatorname{Im}P=W$. Rango più nullità: $2+1=3$ ✓.<br>
<strong>Morale:</strong> il nucleo e l'immagine di una proiezione ortogonale sono $W^\perp$ e $W$. Nel gennaio 2026 l'esercizio 2 chiedeva proprio nucleo e immagine di una proiezione. $\blacksquare$` },

{ id: 'G10.6', sez: 10, tema: 'Teorema spettrale', d: 2,
  t: r`Sia $A=\begin{bmatrix}3&1&1\\1&3&1\\1&1&3\end{bmatrix}$. Trovare una matrice ortogonale $Q$ e una diagonale $D$ con $A=QDQ^T$.`,
  hints: [ r`$A=2I+\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$: la seconda ha rango $1$.`,
           r`Autovalori: $5$ con $(1,1,1)$, e $2$ doppio con l'autospazio $x+y+z=0$.`,
           r`Nel piano $x+y+z=0$ prendi $(1,-1,0)$ e ortogonalizza $(1,0,-1)$ con Gram-Schmidt.` ],
  sol: r`<strong>Autovalori.</strong> $A-2I$ ha tutte le righe uguali a $(1,1,1)$: rango $1$, quindi $2$ è autovalore con $m_g=2$, e $W_2$ è il piano $x+y+z=0$. Dalla traccia, $9=2+2+\lambda_3$, il terzo è $\lambda_3=5$, con $A(1,1,1)=(5,5,5)$ ✓. $A$ è simmetrica, quindi $W_5=W_2^\perp=\operatorname{span}\{(1,1,1)\}$.<br><br>
<strong>Base ortonormale di $W_2$.</strong> $(1,-1,0)$ e $(1,0,-1)$ stanno in $W_2$ ma non sono ortogonali. Gram-Schmidt: $(1,0,-1)-\frac12(1,-1,0)=\bigl(\frac12,\frac12,-1\bigr)$, cioè $(1,1,-2)$.<br><br>
$$Q=\begin{bmatrix}1/\sqrt3&1/\sqrt2&1/\sqrt6\\1/\sqrt3&-1/\sqrt2&1/\sqrt6\\1/\sqrt3&0&-2/\sqrt6\end{bmatrix},\qquad D=\diag(5,2,2).$$
<strong>Controllo:</strong> $A(1,-1,0)=(2,-2,0)$ ✓, $A(1,1,-2)=(2,2,-4)$ ✓, e le colonne di $Q$ sono a due a due ortogonali e di norma $1$ ✓.<br>
<strong>Attenzione:</strong> la base $\{(1,-1,0),(1,0,-1)\}$ uscita dal MEG va benissimo per una $S$ qualsiasi, ma non per una $Q$ ortogonale. $\blacksquare$` },

{ id: 'G10.7', sez: 10, tema: 'Completamento ortogonale', d: 2,
  t: r`Sia $W=\{\vx\in\R^4:\ x_1+x_2-x_4=0,\ x_2+x_3=0\}$. Trovare una base di $W^\perp$ e una di $W$, e controllare che $\dim W+\dim W^\perp=4$.`,
  hints: [ r`$W$ è dato con equazioni: $W=\ker A$, quindi $W^\perp=\operatorname{Row}(A)$.`,
           r`Per una base di $W$ risolvi il sistema con due parametri.` ],
  sol: r`<strong>$W^\perp$.</strong> Le righe della matrice dei coefficienti sono già una base: $W^\perp=\operatorname{span}\{(1,1,0,-1),(0,1,1,0)\}$ (indipendenti: non sono proporzionali).<br>
<strong>$W$.</strong> $x_3=-x_2$, $x_4=x_1+x_2$; con $x_1=s$, $x_2=t$: $(s,t,-t,s+t)=s(1,0,0,1)+t(0,1,-1,1)$. Base: $\{(1,0,0,1),(0,1,-1,1)\}$.<br>
<strong>Controllo:</strong> $2+2=4$ ✓, e ogni vettore della base di $W$ è ortogonale a ogni vettore della base di $W^\perp$: per esempio $\langle(0,1,-1,1),(1,1,0,-1)\rangle=1-1=0$ ✓. $\blacksquare$` },

{ id: 'G10.8', sez: 10, tema: 'Prodotto vettoriale', d: 1,
  t: r`Trovare l'equazione cartesiana del piano per $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ e l'area del triangolo $ABC$.`,
  hints: [ r`Un vettore normale è $\overrightarrow{AB}\times\overrightarrow{AC}$.`,
           r`$\overrightarrow{AB}=(-1,2,0)$, $\overrightarrow{AC}=(-1,0,3)$.`,
           r`L'area del triangolo è metà della norma del prodotto vettoriale.` ],
  sol: r`$\overrightarrow{AB}\times\overrightarrow{AC}=(2\cdot3-0\cdot0,\ 0\cdot(-1)-(-1)\cdot3,\ (-1)\cdot0-2\cdot(-1))=(6,3,2)$. Il piano è $6x+3y+2z=d$, e passando per $A$: $d=6$.<br>
<strong>Controllo:</strong> $B$: $6$ ✓, $C$: $6$ ✓.<br>
Area: $\frac12\|(6,3,2)\|=\frac12\sqrt{36+9+4}=\frac72$. $\blacksquare$` },

{ id: 'G10.9', sez: 10, tema: 'Prodotto scalare', d: 3,
  t: r`Su $P_1$ (polinomi di grado $\le1$) si considera $\langle p,q\rangle:=\int_0^1 p(t)\,q(t)\dd t$. (i) Trovare una base ortonormale di $P_1$ partendo da $\{1,t\}$. (ii) Trovare il polinomio di $P_1$ più vicino a $t^2$, cioè la proiezione ortogonale di $t^2$ su $P_1$ dentro $P_2$ con lo stesso prodotto scalare.`,
  hints: [ r`Gram-Schmidt: $\langle t,1\rangle=\frac12$ e $\|1\|^2=1$.`,
           r`$\vw_2=t-\frac12$, con $\|t-\frac12\|^2=\int_0^1(t-\frac12)^2\dd t=\frac1{12}$.`,
           r`Proiezione con la base ortogonale $\{1,\,t-\frac12\}$: servono $\langle t^2,1\rangle=\frac13$ e $\langle t^2,t-\frac12\rangle=\frac1{12}$.` ],
  sol: r`<strong>(i)</strong> $\vw_1=1$, $\|1\|^2=\int_0^1 1\dd t=1$. $\langle t,1\rangle=\int_0^1t\dd t=\frac12$, quindi $\vw_2=t-\frac12\cdot1=t-\frac12$. $\|t-\frac12\|^2=\int_0^1\bigl(t-\frac12\bigr)^2\dd t=\frac1{12}$. Base ortonormale:
$$\Bigl\{1,\ \sqrt{12}\bigl(t-\tfrac12\bigr)\Bigr\}=\Bigl\{1,\ 2\sqrt3\,t-\sqrt3\Bigr\}.$$
<strong>(ii)</strong> Con la base ortogonale $\{1,t-\frac12\}$:
$$\frac{\langle t^2,1\rangle}{\|1\|^2}\cdot1+\frac{\langle t^2,t-\frac12\rangle}{\|t-\frac12\|^2}\Bigl(t-\frac12\Bigr)=\frac13+\frac{1/12}{1/12}\Bigl(t-\frac12\Bigr)=t-\frac16.$$
<strong>Controllo:</strong> il resto $t^2-t+\frac16$ dev'essere ortogonale a $P_1$: $\int_0^1(t^2-t+\frac16)\dd t=\frac13-\frac12+\frac16=0$ ✓ e $\int_0^1(t^3-t^2+\frac t6)\dd t=\frac14-\frac13+\frac1{12}=0$ ✓.<br>
<strong>Morale:</strong> è lo stesso schema di $\R^n$; cambia solo il modo di calcolare i prodotti scalari. Nel febbraio 2025 l'esercizio 3 era su un prodotto scalare di $P_1$. $\blacksquare$` },

/* ---------- Sezione 11 · Forme quadratiche (Lezioni 12bis, 12tres) ---------- */

{ id: 'G11.1', sez: 11, tema: 'Segno di una forma', d: 1,
  t: r`Stabilire il segno delle forme quadratiche su $\R^2$: (a) $x^2+2xy+3y^2$; (b) $x^2+4xy+4y^2$; (c) $2xy+y^2$.`,
  hints: [ r`Scrivi le matrici simmetriche: la metà del coefficiente misto fuori dalla diagonale.`,
           r`Per le $2\times2$ basta il segno di $\det A$, e se è positivo quello di $a_{11}$.` ],
  sol: r`<strong>(a)</strong> $A=\begin{bmatrix}1&1\\1&3\end{bmatrix}$, $\det A=2>0$, $a_{11}=1>0$: <strong>definita positiva</strong>. Infatti $Q=(x+y)^2+2y^2$.<br>
<strong>(b)</strong> $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$, $\det A=0$: <strong>semidefinita positiva</strong>, non definita. Infatti $Q=(x+2y)^2$, nulla in $(2,-1)$.<br>
<strong>(c)</strong> $A=\begin{bmatrix}0&1\\1&1\end{bmatrix}$, $\det A=-1\lt0$: <strong>indefinita</strong>. Controllo: $Q(0,1)=1$ e $Q(1,-1)=-2+1=-1$ ✓. $\blacksquare$` },

{ id: 'G11.2', sez: 11, tema: 'Segno di una forma', d: 2,
  t: r`Stabilire se $Q(x,y,z)=2x^2+y^2+3z^2+2xy+2yz$ è definita positiva.`,
  hints: [ r`La matrice è $\begin{bmatrix}2&1&0\\1&1&1\\0&1&3\end{bmatrix}$.`,
           r`Criterio di Sylvester: calcola $\Delta_1$, $\Delta_2$, $\Delta_3$.` ],
  sol: r`$A=\begin{bmatrix}2&1&0\\1&1&1\\0&1&3\end{bmatrix}$. Minori di testa: $\Delta_1=2$, $\Delta_2=2\cdot1-1\cdot1=1$, $\Delta_3=\det A=2(3-1)-1(3-0)=1$. Tutti positivi: per Sylvester $Q$ è <strong>definita positiva</strong>.<br>
<strong>Controllo:</strong> traccia $6$ e determinante $1$ sono la somma e il prodotto degli autovalori, coerenti con tre autovalori positivi; e su un vettore scelto apposta con segni misti, $Q(1,-2,1)=2+4+3-4-4=1>0$ ✓. $\blacksquare$` },

{ id: 'G11.3', sez: 11, tema: 'Segno di una forma', d: 3,
  t: r`Per quali $k\in\R$ la forma $Q(x,y,z)=x^2+y^2+z^2+2kxy+2yz$ è definita positiva? Che cosa è per gli altri valori?`,
  hints: [ r`$A=\begin{bmatrix}1&k&0\\k&1&1\\0&1&1\end{bmatrix}$.`,
           r`$\Delta_1=1$, $\Delta_2=1-k^2$, $\Delta_3=-k^2$.`,
           r`Se $\Delta_3\lt0$ la forma non può essere definita positiva. Per $k=\pm1$ un minore è nullo: guarda determinante e traccia.` ],
  sol: r`Minori di testa: $\Delta_1=1$, $\Delta_2=1-k^2$, $\Delta_3=\det A=1\cdot(1-1)-k\cdot k=-k^2$.<br><br>
<strong>Definita positiva?</strong> Servirebbe $\Delta_3>0$, ma $-k^2\le0$ sempre: <strong>per nessun $k$</strong>.<br><br>
<strong>Gli altri casi.</strong>
<ul>
<li>$k\ne0$, $k\ne\pm1$: i minori sono tutti non nulli, $\Delta_1>0$ ma $\Delta_3\lt0$, né $+,+,+$ né $-,+,-$: <strong>indefinita</strong> per Sylvester (c).</li>
<li>$k=\pm1$: $\Delta_2=0$ e Sylvester non decide. Però $\det A=-1\lt0$ è il prodotto dei tre autovalori, quindi uno o tre sono negativi; la traccia è $3>0$, quindi non sono tutti negativi. Uno negativo e due positivi: <strong>indefinita</strong>.</li>
<li>$k=0$: $A=\begin{bmatrix}1&0&0\\0&1&1\\0&1&1\end{bmatrix}$, autovalori $1$, $0$, $2$: <strong>semidefinita positiva</strong>. Infatti $Q=x^2+(y+z)^2$.</li>
</ul>
<strong>Morale:</strong> quando un minore di testa si annulla, Sylvester tace, e servono gli autovalori o un argomento con traccia e determinante. $\blacksquare$` },

{ id: 'G11.4', sez: 11, tema: 'Matrici simmetriche', d: 2,
  t: r`Sia $A$ una matrice reale simmetrica di ordine $n$. Dimostrare che la forma $\langle A^2\vx,\vx\rangle$ è semidefinita positiva, e che è definita positiva se $A$ è invertibile. (È il punto (iv) del tema di febbraio 2026 visto in G9.10, qui con la teoria delle forme quadratiche.)`,
  hints: [ r`Usa $\langle A\vx,\vy\rangle=\langle\vx,A^T\vy\rangle$ e $A^T=A$.`,
           r`$\langle A^2\vx,\vx\rangle=\langle A\vx,A\vx\rangle=\|A\vx\|^2$.`,
           r`Oppure: gli autovalori di $A^2$ sono i $\lambda_i^2$.` ],
  sol: r`$A^2$ è simmetrica, quindi definisce una forma quadratica. Per ogni $\vx$:
$$\langle A^2\vx,\vx\rangle=\langle A(A\vx),\vx\rangle=\langle A\vx,A^T\vx\rangle=\langle A\vx,A\vx\rangle=\|A\vx\|^2\ge0:$$
semidefinita positiva. Se $A$ è invertibile e $\vx\ne\vzero$, allora $A\vx\ne\vzero$ e $\|A\vx\|^2>0$: definita positiva.<br><br>
<strong>Seconda via, col Teorema 4.</strong> Gli autovalori di $A$ sono reali (teorema spettrale) e quelli di $A^2$ sono i loro quadrati, quindi tutti $\ge0$. Se $A$ è invertibile nessun $\lambda_i$ è $0$, quindi tutti i $\lambda_i^2>0$.<br>
<strong>Controllo</strong> su un caso: $A=\diag(2,-1)$ ha $A^2=\diag(4,1)$, definita positiva ✓; $A=\diag(1,0)$ ha $A^2=\diag(1,0)$, solo semidefinita ✓. $\blacksquare$` },

{ id: 'G11.5', sez: 11, tema: 'Matrice di una forma', d: 1,
  t: r`Scrivere la matrice simmetrica di $Q(x,y,z)=3x^2-2xz+y^2+4yz$, calcolare $Q(1,-1,1)$ in due modi, e dedurre se $Q$ è definita.`,
  hints: [ r`Fuori dalla diagonale la metà dei coefficienti misti: $-1$ per $xz$, $2$ per $yz$.`,
           r`$Q(\vx)=\langle A\vx,\vx\rangle$: calcola prima $A\vx$.` ],
  sol: r`$A=\begin{bmatrix}3&0&-1\\0&1&2\\-1&2&0\end{bmatrix}$.<br>
Dal polinomio: $Q(1,-1,1)=3-2+1-4=-2$. Dalla matrice: $A(1,-1,1)=(2,1,-3)$ e $\langle(2,1,-3),(1,-1,1)\rangle=2-1-3=-2$ ✓.<br>
Siccome $Q(1,0,0)=3>0$ e $Q(1,-1,1)=-2\lt0$, la forma è <strong>indefinita</strong>, senza bisogno di altri conti. $\blacksquare$` },

/* ---------- Sezione 12 · Coniche e quadriche (Lezione 15) ---------- */

{ id: 'G12.1', sez: 12, tema: 'Coniche', d: 1,
  t: r`Riconoscere le coniche: (a) $x^2+2y^2-4x+4y+4=0$; (b) $x^2-y^2+2x+2y=0$; (c) $y=x^2-2x$.`,
  hints: [ r`Nessuna ha il termine $xy$: basta completare i quadrati.`,
           r`(b): $(x+1)^2-(y-1)^2=0$.` ],
  sol: r`<strong>(a)</strong> $(x-2)^2+2(y+1)^2-2=0$: centro $(2,-1)$, forma $\tilde x^2+2\tilde y^2=2$, cioè $\frac{\tilde x^2}{2}+\tilde y^2=1$: <strong>ellisse</strong> di semiassi $\sqrt2$ e $1$. Controllo: $(2+\sqrt2,-1)$ soddisfa l'equazione ✓.<br>
<strong>(b)</strong> $(x+1)^2-(y-1)^2=0$: $\det A=-1\lt0$ e $\tilde c=0$, quindi <strong>due rette incidenti</strong>, $y-1=\pm(x+1)$, cioè $y=x+2$ e $y=-x$.<br>
<strong>(c)</strong> $y=(x-1)^2-1$: $\det A=0$ e nessun centro, una <strong>parabola</strong> con vertice $(1,-1)$ e asse $x=1$. $\blacksquare$` },

{ id: 'G12.2', sez: 12, tema: 'Forma canonica', d: 2,
  t: r`Trovare la forma canonica metrica dell'ellisse $3x^2+2xy+3y^2=8$ e gli estremi dei suoi semiassi.`,
  hints: [ r`È già centrata. $A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$: traccia $6$, determinante $8$.`,
           r`Autovalori $4$ con $(1,1)$ e $2$ con $(1,-1)$.`,
           r`$2z_1^2+4z_2^2=8$: semiasse $2$ lungo $(1,-1)$ e $\sqrt2$ lungo $(1,1)$.` ],
  sol: r`Non c'è parte lineare, quindi il centro è l'origine. $A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$ ha autovalori $2$ e $4$ (somma $6$, prodotto $8$), con $W_2=\operatorname{span}\{(1,-1)\}$ e $W_4=\operatorname{span}\{(1,1)\}$, ortogonali. Con i versori $\vu_1=\frac1{\sqrt2}(1,-1)$, $\vu_2=\frac1{\sqrt2}(1,1)$:
$$2z_1^2+4z_2^2=8\iff\frac{z_1^2}{4}+\frac{z_2^2}{2}=1.$$
<strong>Assi.</strong> Sono le rette per il centro lungo gli autovettori: $y=-x$ (direzione $\vu_1$) e $y=x$ (direzione $\vu_2$). Non serve nessun conto.<br>
<strong>Semiassi.</strong> Il semiasse è quanto si cammina lungo un asse prima di toccare l'ellisse. Sull'asse di $z_1$ si ha $z_2=0$: $2z_1^2=8$, quindi $z_1=\pm2$. Sull'asse di $z_2$ si ha $z_1=0$: $4z_2^2=8$, quindi $z_2=\pm\sqrt2$. Semiasse $2$ lungo $\vu_1$ e $\sqrt2$ lungo $\vu_2$: l'autovalore più piccolo dà il semiasse più lungo, perché $\lambda z^2=8$.<br>
<strong>Estremi.</strong> Dal centro, semiasse per versore: $\pm2\vu_1=\pm(\sqrt2,-\sqrt2)$ e $\pm\sqrt2\,\vu_2=\pm(1,1)$.<br>
<strong>Attenzione:</strong> il vettore va normalizzato. Con $(1,-1)$ al posto di $\vu_1$ verrebbe $(2,-2)$, che non sta sull'ellisse: $12-8+12=16\ne8$.<br>
<strong>Controllo:</strong> $3+2+3=8$ in $(1,1)$ ✓ e $6-4+6=8$ in $(\sqrt2,-\sqrt2)$ ✓. $\blacksquare$` },

{ id: 'G12.3', sez: 12, tema: 'Coniche', d: 2,
  t: r`Trovare vertice e asse della parabola $(x+y)^2-4x+4y=0$.`,
  hints: [ r`La forma $(x+y)^2$ si annulla sulla retta $y=-x$: lì c'è l'autospazio di $0$.`,
           r`Base ortonormale: $\vu_1=\frac1{\sqrt2}(1,1)$ (autovalore $2$), $\vu_2=\frac1{\sqrt2}(1,-1)$ (autovalore $0$).`,
           r`$x+y=\sqrt2z_1$ e $x-y=\sqrt2z_2$.` ],
  sol: r`$A=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ e $2\langle\vx,\vb\rangle=-4x+4y$, cioè $\vb=(-2,2)$. Autovalori $2$, con $\vu_1=\frac1{\sqrt2}(1,1)$, e $0$, con $\vu_2=\frac1{\sqrt2}(1,-1)$.<br>
<strong>Nessun centro.</strong> $A\vx_0=-\vb$ chiede $x+y=2$ e $x+y=-2$ insieme: impossibile. La parte lineare non si toglie con una traslazione, ed è il caso della parabola.<br>
<strong>Cambio di coordinate.</strong> Il punto si scrive nella base nuova, $\vx=z_1\vu_1+z_2\vu_2$:
$$\begin{bmatrix}x\\y\end{bmatrix}=\frac{z_1}{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}+\frac{z_2}{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix},$$
cioè, componente per componente, $x=\frac{z_1+z_2}{\sqrt2}$ e $y=\frac{z_1-z_2}{\sqrt2}$. Il verso opposto è più comodo: $z_1=\langle\vx,\vu_1\rangle=\frac{x+y}{\sqrt2}$ e $z_2=\langle\vx,\vu_2\rangle=\frac{x-y}{\sqrt2}$. Quindi $x+y=\sqrt2z_1$ e $-4x+4y=-4(x-y)=-4\sqrt2z_2$, e l'equazione diventa
$$2z_1^2-4\sqrt2\,z_2=0\iff z_2=\frac{z_1^2}{2\sqrt2}.$$
<strong>Perché $z_2$ è di primo grado.</strong> $z_2$ è la direzione dell'autovalore $0$: il suo quadrato ha coefficiente $0$ e sparisce, ma la parte lineare punta proprio lungo $\vu_2$ e resta. È la parabola $y=ax^2$ del liceo, con $z_1$ al posto di $x$ e $z_2$ al posto di $y$.<br>
<strong>Vertice e asse.</strong> Come in $y=ax^2$: vertice in $(z_1,z_2)=(0,0)$, cioè $(x,y)=(0,0)$, e asse $z_1=0$. Siccome $z_1=\frac{x+y}{\sqrt2}$, l'asse è la retta $x+y=0$. Ha la direzione $(1,-1)$ dell'autovettore di $0$, come l'asse di ogni parabola. La parabola si apre verso le $z_2$ crescenti, cioè nella direzione $(1,-1)$.<br>
<strong>Controllo:</strong> con $z_1=2$, $z_2=\sqrt2$: $(x,y)=(\sqrt2+1,\sqrt2-1)$, e $(2\sqrt2)^2-4\cdot2=0$ ✓. Anche il simmetrico rispetto all'asse, $(1-\sqrt2,-1-\sqrt2)$, sta sulla parabola ✓. Con il metodo della tabella: $\vb=(-2,2)$ sta tutto in $W_0$, quindi $\vb'=\vzero$ e l'asse è $A\vx=\vzero$, cioè di nuovo $x+y=0$ ✓. $\blacksquare$` },

{ id: 'G12.4', sez: 12, tema: 'Quadriche', d: 2,
  t: r`Classificare la quadrica $x^2+y^2-z^2+2z=0$ di $\R^3$.`,
  hints: [ r`Completa il quadrato in $z$.`,
           r`$x^2+y^2-(z-1)^2+1=0$.` ],
  sol: r`$x^2+y^2-(z-1)^2+1=0$, cioè $x^2+y^2-(z-1)^2=-1$. Centro $(0,0,1)$, autovalori $1,1,-1$: due quadrati con il $+$, uno con il $-$, e il numero a destra è $-1\lt0$: <strong>iperboloide a due falde</strong>. Infatti $(z-1)^2=x^2+y^2+1\ge1$, quindi $|z-1|\ge1$: una falda con $z\ge2$, una con $z\le0$.<br>
Due autovalori uguali: è anche di rotazione, attorno alla retta $x=y=0$ (l'asse $z$).<br>
<strong>Controllo:</strong> i vertici $(0,0,0)$ e $(0,0,2)$ stanno sulla quadrica ✓. $\blacksquare$` },

{ id: 'G12.5', sez: 12, tema: 'Quadriche', d: 3,
  t: r`Classificare la quadrica $x^2+2y^2+z^2+2xz-2y=0$ e trovarne l'asse.`,
  hints: [ r`$A=\begin{bmatrix}1&0&1\\0&2&0\\1&0&1\end{bmatrix}$, $\vb=(0,-1,0)$.`,
           r`Autovalori $0$ con $(1,0,-1)$ e $2$ doppio. È a centro? Controlla se $\vb\perp W_0$.`,
           r`$A\vx=-\vb$: $x+z=0$, $2y=1$.` ],
  sol: r`<strong>Autovalori.</strong> $x^2+2xz+z^2=(x+z)^2$, quindi $A$ ha l'autovalore $0$ con $W_0=\operatorname{span}\{(1,0,-1)\}$ e l'autovalore $2$ doppio, con autospazio $\operatorname{span}\{(1,0,1),(0,1,0)\}$.<br>
<strong>Centro.</strong> $\vb=(0,-1,0)$ è ortogonale a $(1,0,-1)$: la quadrica è a centro (caso II). $A\vx=-\vb$ dà $x+z=0$ e $y=\frac12$: i centri sono la retta per $(0,\frac12,0)$ parallela a $(1,0,-1)$. $\tilde c=c+\langle\vx_0,\vb\rangle=0-\frac12=-\frac12$.<br>
<strong>Forma canonica.</strong> $2z_1^2+2z_2^2-\frac12=0$: un <strong>cilindro circolare</strong> di raggio $\frac12$, con asse la retta dei centri, $x+z=0$, $y=\frac12$.<br>
<strong>Controllo:</strong> $(0,0,0)$ e $(0,1,0)$ stanno sulla quadrica e distano $\frac12$ dall'asse ✓.<br>
<strong>Morale:</strong> due autovalori uguali e non nulli, e un centro: è una superficie di rotazione, e l'asse è la retta dei centri. $\blacksquare$` },

{ id: 'G12.6', sez: 12, tema: 'Quadriche', d: 1,
  t: r`Classificare $z=x^2+y^2+2x$ e trovarne vertice e asse.`,
  hints: [ r`Al quadrato compaiono solo $x$ e $y$, mentre $z$ compare al primo grado: niente centro. Che famiglia di quadriche è?`,
           r`Completa il quadrato in $x$: $z=(x+1)^2+y^2-1$.`,
           r`Con $X=x+1$ e $Z=z+1$ diventa $Z=X^2+y^2$: il vertice è il punto con $X=y=Z=0$.` ],
  sol: r`$z+1=(x+1)^2+y^2$: autovalori $1,1,0$ e nessun centro ($z$ compare al primo grado). È un <strong>paraboloide ellittico</strong>, anzi di rotazione. Vertice $(-1,0,-1)$, asse la retta $x=-1$, $y=0$, parallela all'asse $z$.<br>
<strong>Controllo:</strong> il vertice soddisfa l'equazione: $-1=1+0-2$ ✓. $\blacksquare$` },

{ id: 'G12.7', sez: 12, tema: 'Piani di simmetria', d: 3,
  t: r`Sia $S:\ 2x^2+2y^2+3z^2+2xy=6$. (i) Forma canonica metrica. (ii) È una quadrica di rotazione? Con che asse? (iii) Descrivere i piani di simmetria.`,
  hints: [ r`$A=\begin{bmatrix}2&1&0\\1&2&0\\0&0&3\end{bmatrix}$: autovalori $3$, $1$ e di nuovo $3$.`,
           r`$W_1=\operatorname{span}\{(1,-1,0)\}$, $W_3=\operatorname{span}\{(1,1,0),(0,0,1)\}$.`,
           r`Con un autovalore doppio i piani di simmetria sono infiniti.` ],
  sol: r`<strong>(i)</strong> È centrata nell'origine. Autovalori: $3$ con $(1,1,0)$ e $(0,0,1)$, $1$ con $(1,-1,0)$. Forma canonica: $z_1^2+3z_2^2+3z_3^2=6$, un <strong>ellissoide</strong> di semiassi $\sqrt6$, $\sqrt2$, $\sqrt2$.<br>
<strong>(ii)</strong> Sì: c'è un autovalore doppio non nullo. L'asse di rotazione è la retta per il centro nella direzione dell'autovalore semplice: $\operatorname{span}\{(1,-1,0)\}$, cioè $x+y=0$, $z=0$.<br>
<strong>(iii)</strong> Sono piani di simmetria il piano per l'origine ortogonale all'asse, $x-y=0$, e <strong>tutti</strong> i piani che contengono l'asse: infiniti, come per ogni superficie di rotazione.<br>
<strong>Controllo:</strong> $\sqrt3(1,-1,0)$, a distanza $\sqrt6$ dal centro lungo l'asse, soddisfa $2\cdot3+2\cdot3+0-2\cdot3=6$ ✓. $\blacksquare$` },

{ id: 'G12.8', sez: 12, tema: 'Tema d\'esame', d: 2,
  t: r`<em>(Appello di settembre 2025, esercizio 3.)</em> In $\R^2$ siano $F:=\left(\frac54,\frac54\right)$ e la retta $\ell:=\{(x,y):\ x+y-\frac32=0\}$, e sia $C:=\{\vx\in\R^2:\ d(\vx,F)=d(\vx,\ell)\}$.<br>(a) Dimostrare che $C$ è la conica $(x-y)^2-2(x+y-2)=0$. (b) Trovare la forma canonica metrica e classificare $C$. (c) Trovare l'asse di simmetria e il vertice di $C$.`,
  hints: [ r`(a) Fissa un punto $P_0$ di $\ell$, per esempio $\left(\frac32,0\right)$: la distanza da $\ell$ è la lunghezza della proiezione di $\vx-P_0$ sul vettore normale $(1,1)$.`,
           r`(b) $A=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ ha autovalori $2$ e $0$. Le parentesi dell'equazione suggeriscono già le coordinate nuove.`,
           r`(b) Con $X=\frac{x-y}{\sqrt2}$ e $Y=\frac{x+y}{\sqrt2}$ si ha $x-y=\sqrt2X$ e $x+y=\sqrt2Y$.`,
           r`(c) Nella forma canonica il vertice ha entrambe le coordinate nulle; poi si torna a $x,y$.` ],
  sol: r`<strong>(a)</strong> $d(\vx,F)^2=\left(x-\frac54\right)^2+\left(y-\frac54\right)^2$. Con $P_0=\left(\frac32,0\right)\in\ell$, la distanza da $\ell$ è la lunghezza della proiezione di $\vx-P_0=\left(x-\frac32,y\right)$ su $(1,1)$, cioè $\frac{|x+y-3/2|}{\sqrt2}$. Uguagliando i quadrati e moltiplicando per $2$:
$$\left(x+y-\tfrac32\right)^2=2\left(x-\tfrac54\right)^2+2\left(y-\tfrac54\right)^2.$$
Il primo membro è $x^2+2xy+y^2-3x-3y+\frac94$, il secondo $2x^2+2y^2-5x-5y+\frac{25}4$; la differenza è $x^2-2xy+y^2-2x-2y+4=(x-y)^2-2(x+y-2)$ ✓.<br>
<strong>(b)</strong> $A=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$: autovalori $2$, con $\vu_1=\frac1{\sqrt2}(1,-1)$, e $0$, con $\vu_2=\frac1{\sqrt2}(1,1)$. Nelle coordinate $X=\langle\vx,\vu_1\rangle=\frac{x-y}{\sqrt2}$ e $Y=\langle\vx,\vu_2\rangle=\frac{x+y}{\sqrt2}$ si ha $(x-y)^2=2X^2$ e $x+y=\sqrt2Y$:
$$2X^2-2\sqrt2\,Y+4=0\iff X^2-\sqrt2\,\bigl(Y-\sqrt2\bigr)=0.$$
Con $Y'=Y-\sqrt2$ la forma canonica metrica è $X^2-\sqrt2\,Y'=0$: una <strong>parabola</strong>.<br>
<strong>(c)</strong> Il vertice ha $X=0$ e $Y'=0$, cioè $x-y=0$ e $x+y=2$: è $(1,1)$. L'asse è $X=0$, cioè la retta $x=y$, parallela a $\vu_2$, l'autovettore di $0$, come per ogni parabola.<br>
<strong>Controllo:</strong> $(1,1)$ sta su $C$: $0-2(1+1-2)=0$ ✓. Le sue distanze da $F$ e da $\ell$ sono uguali: $\sqrt{\frac1{16}+\frac1{16}}=\frac{\sqrt2}4$ e $\frac{|2-3/2|}{\sqrt2}=\frac{\sqrt2}4$ ✓. Il fuoco $F$ sta sull'asse $x=y$ ✓.<br>
<strong>Morale:</strong> le parentesi del testo, $(x-y)$ e $(x+y-2)$, sono già le coordinate nuove a meno del fattore $\sqrt2$: lo nota anche il prof alla fine della sua soluzione. $\blacksquare$` },

{ id: 'G12.9', sez: 12, tema: 'Tema d\'esame', d: 3,
  t: r`<em>(Appello di gennaio 2025, esercizio 3.)</em> Si consideri la quadrica $Q\subset\R^3$ di equazione $3x^2+2y^2+z^2+2\sqrt3\,xz-2x+2\sqrt3\,z+2=0$.<br>(a) Trovare una forma canonica metrica di $Q$. (b) Trovare le equazioni cartesiane dei piani di simmetria di $Q$, nelle coordinate $x,y,z$. (c) Scrivere il cambio di coordinate che porta l'equazione di $Q$ nella forma canonica metrica.`,
  hints: [ r`$A=\begin{bmatrix}3&0&\sqrt3\\0&2&0\\\sqrt3&0&1\end{bmatrix}$ e $\vb=(-1,0,\sqrt3)$: la $y$ è separata, il blocco in $x,z$ ha determinante $0$.`,
           r`Autovalori $4$, $2$, $0$. Il sistema $A\vx_0=-\vb$ è impossibile: niente centro.`,
           r`$\vb=2\vu_3$, con $\vu_3=\left(-\frac12,0,\frac{\sqrt3}2\right)$ versore di $W_0$: nella base degli autovettori la parte lineare diventa $4\tilde z$.` ],
  sol: r`<strong>(a)</strong> $A=\begin{bmatrix}3&0&\sqrt3\\0&2&0\\\sqrt3&0&1\end{bmatrix}$, $\vb=(-1,0,\sqrt3)$, $c=2$. La $y$ è separata: autovalore $2$ con $\vu_2=(0,1,0)$. Il blocco $\begin{bmatrix}3&\sqrt3\\\sqrt3&1\end{bmatrix}$ ha traccia $4$ e determinante $0$: autovalori $4$, con $\vu_1=\left(\frac{\sqrt3}2,0,\frac12\right)$, e $0$, con $\vu_3=\left(-\frac12,0,\frac{\sqrt3}2\right)$.
Il centro: $A\vx_0=-\vb$ chiede $3x+\sqrt3z=1$ e $\sqrt3x+z=-\sqrt3$, ma la seconda per $\sqrt3$ dà $3x+\sqrt3z=-3$: impossibile. Senza centro e con $4,2$ concordi è un <strong>paraboloide ellittico</strong>. Inoltre $\vb=2\vu_3$: nelle coordinate $\tilde x,\tilde y,\tilde z$ della base $\vu_1,\vu_2,\vu_3$ (l'origine resta dov'è) l'equazione diventa
$$4\tilde x^2+2\tilde y^2+4\tilde z+2=0,$$
e con $\tilde z=Z-\frac12$ si arriva alla forma canonica metrica $4X^2+2Y^2+4Z=0$ (oppure $-4Z$, scegliendo $-\vu_3$).<br>
<strong>(b)</strong> $4\ne2$: non è di rotazione, i piani di simmetria sono due, ortogonali a $\vu_1$ e $\vu_2$ e contenenti l'asse $\tilde x=\tilde y=0$, che passa per l'origine: $\sqrt3\,x+z=0$ e $y=0$.<br>
<strong>(c)</strong> Da $\vx=\tilde x\vu_1+\tilde y\vu_2+\tilde z\vu_3$ con $\tilde x=X$, $\tilde y=Y$, $\tilde z=Z-\frac12$:
$$x=\tfrac{\sqrt3}2X-\tfrac12Z+\tfrac14,\qquad y=Y,\qquad z=\tfrac12X+\tfrac{\sqrt3}2Z-\tfrac{\sqrt3}4.$$
<strong>Controllo:</strong> il vertice $\left(\frac14,0,-\frac{\sqrt3}4\right)$ soddisfa l'equazione: $\frac3{16}+\frac3{16}-\frac6{16}-\frac12-\frac32+2=0$ ✓. Verificato anche con Node che i punti di $4X^2+2Y^2+4Z=0$, riportati in $x,y,z$, stanno su $Q$ e che le riflessioni nei due piani la conservano.<br>
<strong>Attenzione:</strong> due autovalori positivi non fanno un ellissoide se il terzo è $0$: è lo zero a decidere il nome. $\blacksquare$` }

  ];

  const AM = (window.AM = window.AM || {});
  AM.ESERCIZI_GEO = E;
})();
