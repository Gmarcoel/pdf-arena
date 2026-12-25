#!/usr/bin/env python3
"""Pinta todas las secciones de la web, en los ocho idiomas, y se para si alguna falla o sale vacía.

    python3 medir/test_web.py [carpeta de la web]      (docs/ si no se da)

Con un Chrome sin ventana, sobre una copia temporal. Nace de un número vacío que dejó «Interactividad» sin abrirse
durante un día. Pasarlo antes de publicar cualquier cambio de la web o de los resultados."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

DOCS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
IDIOMAS = ["", "en", "zh", "pt", "fr", "de", "it", "ru"]
RECORRE = """
<script>
addEventListener('load', () => {
  const fallos = [], hechas = [];
  addEventListener('error', e => fallos.push('página: ' + e.message));
  for (const a of [...document.querySelectorAll('#secciones a')].map(a => a.getAttribute('href').slice(1))) {
    try {
      history.replaceState(null, '', '#' + a);
      pintar(true);
      const m = document.querySelector('#contenido');
      if (seccionActual() !== a) fallos.push(a + ': abre ' + seccionActual());
      if (m.textContent.trim().length < 200) fallos.push(a + ': sale vacía');
      const raro = m.innerHTML.match(/.{0,60}([>"(]\\s*undefined\\b|\\bundefined\\s*([<"%)]|ms\\b|s\\b)|\\bNaN\\b|\\[object Object\\]).{0,30}/);
      if (raro) fallos.push(a + ': ' + raro[0]);
      hechas.push(a);
    } catch (e) { fallos.push(a + ': ' + e.message); }
  }
  const p = document.createElement('pre');
  p.id = 'informe-prueba';
  p.textContent = JSON.stringify({ hechas, fallos });
  document.body.append(p);
});
</script>
"""


def main():
    docs = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else DOCS
    mal = 0
    with tempfile.TemporaryDirectory() as tmp:
        web = os.path.join(tmp, "docs")
        shutil.copytree(docs, web, ignore=shutil.ignore_patterns("img"))
        for idioma in IDIOMAS:
            pagina = os.path.join(web, idioma, "index.html")
            with open(pagina, encoding="utf-8") as f:
                html = f.read()
            assert "</body>" in html, pagina
            with open(pagina, "w", encoding="utf-8") as f:
                f.write(html.replace("</body>", RECORRE + "</body>"))
            r = subprocess.run([CHROME, "--headless", "--disable-gpu", "--user-data-dir=" + os.path.join(tmp, "perfil"),
                                "--virtual-time-budget=8000", "--dump-dom", "file://" + pagina],
                               capture_output=True, text=True, timeout=120)
            m = re.search(r'<pre id="informe-prueba">(.*?)</pre>', r.stdout, re.S)
            if not m:
                print("%s: la página no llega a pintarse" % (idioma or "es"))
                mal += 1
                continue
            inf = json.loads(m[1].replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&"))
            print("%s: %d secciones, %d fallos" % (idioma or "es", len(inf["hechas"]), len(inf["fallos"])))
            for f in inf["fallos"]:
                print("   " + f)
            mal += len(inf["fallos"])
    sys.exit(1 if mal else 0)


if __name__ == "__main__":
    main()
