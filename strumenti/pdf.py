"""Stampa in PDF un sorgente HTML degli esercizi e lo rifinisce.

Uso:  python strumenti/pdf.py piano/sorgenti/giorno-zero.html piano/pdf/giorno-zero.pdf

1. Chrome headless stampa l'HTML (le formule sono MathJax in SVG, vedi piano/sorgenti/stile.css);
2. PyMuPDF disegna su ogni pagina la cornice, perché le app del telefono ritagliano il bianco;
3. controlli di CLAUDE.md: nessun `$` o comando LaTeX rimasto nel testo, nessun errore MathJax,
   font incorporati, margini.
"""
import pathlib
import re
import subprocess
import sys
import tempfile

import pymupdf

CHROME = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]
MM = 72 / 25.4


def stampa(html: pathlib.Path, pdf: pathlib.Path) -> None:
    exe = next(p for p in CHROME if pathlib.Path(p).exists())
    with tempfile.TemporaryDirectory() as profilo:
        subprocess.run([
            exe, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
            f"--user-data-dir={profilo}", "--virtual-time-budget=30000",
            f"--print-to-pdf={pdf.resolve()}", html.resolve().as_uri(),
        ], check=True, capture_output=True, timeout=180)


def rifinisci(pdf: pathlib.Path) -> list[str]:
    doc = pymupdf.open(pdf)
    problemi = []
    for i, p in enumerate(doc):
        r = p.rect
        p.draw_rect(pymupdf.Rect(11 * MM, 11 * MM, r.width - 11 * MM, r.height - 11 * MM),
                    color=(0.55, 0.62, 0.72), width=0.8)
        testo = p.get_text()
        if "$" in testo or re.search(r"\\[a-zA-Z]+", testo):
            problemi.append(f"p. {i + 1}: LaTeX rimasto")
        if "Math input error" in testo or "Undefined control sequence" in testo:
            problemi.append(f"p. {i + 1}: errore MathJax")
        blocchi = [b for b in p.get_text("blocks") if b[4].strip()]
        if blocchi:
            x0 = min(b[0] for b in blocchi) / MM
            x1 = (r.width - max(b[2] for b in blocchi)) / MM
            if min(x0, x1) < 16:
                problemi.append(f"p. {i + 1}: margine di {min(x0, x1):.0f} mm")
    tmp = pdf.with_suffix(".tmp.pdf")
    doc.save(tmp, garbage=3, deflate=True)
    doc.close()
    tmp.replace(pdf)
    return problemi


def main() -> None:
    html, pdf = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    pdf.parent.mkdir(parents=True, exist_ok=True)
    stampa(html, pdf)
    problemi = rifinisci(pdf)
    doc = pymupdf.open(pdf)
    font = sorted({f[3] for p in doc for f in p.get_fonts()})
    print(f"{pdf}: {len(doc)} pagine; font: {', '.join(font) or 'nessuno'}")
    print("\n".join(problemi) if problemi else "controlli: tutto a posto")


if __name__ == "__main__":
    main()
