// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-25",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 30,
 "umbral": 16.0,
 "pruebas": [
  {
   "id": "base_devicergb",
   "categoria": "base",
   "desc": "Relleno DeviceRGB liso (prueba de cordura del arnés)."
  },
  {
   "id": "union_inglete",
   "categoria": "base",
   "desc": "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro."
  },
  {
   "id": "inglete_largo",
   "categoria": "base",
   "desc": "Inglete muy largo: sale si cabe en el límite del fichero (M) y se bisela si no."
  },
  {
   "id": "punto_remate",
   "categoria": "base",
   "desc": "Punto suelto (m h S): un disco con remate redondo y nada con los otros dos."
  },
  {
   "id": "puntos_nulos",
   "categoria": "base",
   "desc": "Miles de puntos sueltos con remate plano y unión redonda en un solo path: no pintan nada."
  },
  {
   "id": "filtro_asciihex",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCIIHexDecode."
  },
  {
   "id": "filtro_ascii85",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCII85Decode."
  },
  {
   "id": "filtro_rle",
   "categoria": "filtro",
   "desc": "Contenido comprimido con RunLengthDecode."
  },
  {
   "id": "filtro_lzw",
   "categoria": "filtro",
   "desc": "Contenido comprimido con LZWDecode."
  },
  {
   "id": "filtro_flate_pred",
   "categoria": "filtro",
   "desc": "Imagen Flate con predictor PNG (Predictor 12)."
  },
  {
   "id": "filtro_ccitt",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color."
  },
  {
   "id": "filtro_dct",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode (JPEG baseline, gris)."
  },
  {
   "id": "ccitt_g3",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color."
  },
  {
   "id": "jpeg_progresivo",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode progresiva (SOF2, gris) con barridos de refinamiento."
  },
  {
   "id": "jpeg_color",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio)."
  },
  {
   "id": "jpeg_cmyk",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir."
  },
  {
   "id": "jbig2_generica",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones genéricas (las cuatro plantillas, píxeles adaptativos, TPGD, MMR)."
  },
  {
   "id": "jbig2_pagina",
   "categoria": "JBIG2",
   "desc": "JBIG2: páginas por franjas y operadores para combinar regiones."
  },
  {
   "id": "jbig2_semitonos",
   "categoria": "JBIG2",
   "desc": "JBIG2: semitonos (diccionarios de patrones y rejillas)."
  },
  {
   "id": "jbig2_refinamiento",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones de refinamiento."
  },
  {
   "id": "jbig2_simbolos",
   "categoria": "JBIG2",
   "desc": "JBIG2: diccionarios de símbolos y regiones de texto, con codificación aritmética."
  },
  {
   "id": "jbig2_huffman",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con tablas de Huffman, de serie y propias."
  },
  {
   "id": "jbig2_simbolos_refinados",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con refinamiento."
  },
  {
   "id": "color_separation",
   "categoria": "color",
   "desc": "Espacio /Separation con alternativa DeviceRGB."
  },
  {
   "id": "color_devicen",
   "categoria": "color",
   "desc": "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB."
  },
  {
   "id": "color_indexed",
   "categoria": "color",
   "desc": "Espacio /Indexed sobre DeviceRGB (paleta)."
  },
  {
   "id": "indexed_rango",
   "categoria": "color",
   "desc": "/Indexed con índices fuera de la paleta: vale el más cercano."
  },
  {
   "id": "color_lab",
   "categoria": "color",
   "desc": "Espacio /Lab (CIE), gris neutro (a*=b*=0)."
  },
  {
   "id": "recorte_patron",
   "categoria": "base",
   "desc": "Recortes encadenados, cada uno con la página tapada detrás, y después un degradado o un Form."
  },
  {
   "id": "miniatura",
   "categoria": "estructura",
   "desc": "Una miniatura (/Thumb) de otro color: no es la página."
  },
  {
   "id": "multiply_form",
   "categoria": "transparencia",
   "desc": "Multiply en un Form sin /Group: se funde con lo que hay en la página."
  },
  {
   "id": "sombra_tinta",
   "categoria": "sombreado",
   "desc": "Sombreado axial en un espacio /Separation."
  },
  {
   "id": "forms_pagina",
   "categoria": "estructura",
   "desc": "Seiscientos Forms con el /BBox de la página entera."
  },
  {
   "id": "forms_sellos",
   "categoria": "estructura",
   "desc": "Veinticinco mil usos de un Form: con el color de quien lo usa y recortado por su /BBox."
  },
  {
   "id": "cajas_alfa",
   "categoria": "transparencia",
   "desc": "Miles de rectángulos en un solo path, translúcido: es una sola figura."
  },
  {
   "id": "cajas_trazo",
   "categoria": "transparencia",
   "desc": "Miles de rectángulos en un solo path, con el trazo translúcido."
  },
  {
   "id": "fusion_declarada",
   "categoria": "transparencia",
   "desc": "Un path denso y opaco en una página que declara un modo de fusión y no lo usa."
  },
  {
   "id": "patron_anidado",
   "categoria": "estructura",
   "desc": "Un mosaico relleno con otro que tiene huecos: por ellos se ve lo de debajo."
  },
  {
   "id": "color_inicial",
   "categoria": "color",
   "desc": "Color inicial de cada espacio: rellenar tras `cs` sin `sc` (Separation, Indexed y DeviceCMYK)."
  },
  {
   "id": "bitshift",
   "categoria": "color",
   "desc": "Operador `bitshift` en una función de tipo 4, en los dos sentidos."
  },
  {
   "id": "funcion_grande",
   "categoria": "color",
   "desc": "Función de tipo 4 con cuentas que pasan de 2^31."
  },
  {
   "id": "indexed_decode",
   "categoria": "color",
   "desc": "Imagen con paleta y un /Decode que suma tres a cada índice."
  },
  {
   "id": "costura_larga",
   "categoria": "color",
   "desc": "Función de tipo 3 que cose 1.500 tramos."
  },
  {
   "id": "sombra_axial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 2 (axial)."
  },
  {
   "id": "sombra_radial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 3 (radial)."
  },
  {
   "id": "patron_sombreado",
   "categoria": "sombreado",
   "desc": "Patrón de sombreado (PatternType 2)."
  },
  {
   "id": "fondo_patron",
   "categoria": "sombreado",
   "desc": "/Background de un sombreado axial sin /Extend usado como patrón."
  },
  {
   "id": "sombra_type1",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 1 (basado en función)."
  },
  {
   "id": "sombra_type4",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 4 (malla Gouraud de triángulos)."
  },
  {
   "id": "sombra_type5",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 5 (malla Gouraud reticular)."
  },
  {
   "id": "sombra_type6",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 6 (malla de parches de Coons)."
  },
  {
   "id": "sombra_type7",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 7 (malla de parches tensor)."
  },
  {
   "id": "trans_alpha",
   "categoria": "transparencia",
   "desc": "Alfa constante (ca del ExtGState)."
  },
  {
   "id": "trans_multiply",
   "categoria": "transparencia",
   "desc": "Modo de fusión Multiply."
  },
  {
   "id": "relleno_trazo",
   "categoria": "transparencia",
   "desc": "Rellenar y trazar a la vez (B) con alfa: un solo objeto."
  },
  {
   "id": "trans_grupo",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia (/Group)."
  },
  {
   "id": "trans_softmask",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia (SMask)."
  },
  {
   "id": "imagen_smask",
   "categoria": "transparencia",
   "desc": "Imagen con máscara suave propia (/SMask de imagen)."
  },
  {
   "id": "imagen_mask_color",
   "categoria": "transparencia",
   "desc": "Imagen con máscara por clave de color (/Mask [min max ...])."
  },
  {
   "id": "grupo_knockout",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia aislado con knockout (/K true)."
  },
  {
   "id": "grupo_no_aislado",
   "categoria": "transparencia",
   "desc": "Grupo no aislado con Multiply dentro (se funde con lo de debajo)."
  },
  {
   "id": "smask_bc",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia con fondo /BC blanco."
  },
  {
   "id": "smask_tr",
   "categoria": "transparencia",
   "desc": "Máscara suave con función de transferencia /TR (invierte)."
  },
  {
   "id": "smask_none",
   "categoria": "transparencia",
   "desc": "Máscaras suaves seguidas: cada una sustituye a la anterior y /SMask /None la quita."
  },
  {
   "id": "smask_solape",
   "categoria": "transparencia",
   "desc": "Dos rellenos del mismo color que se pisan bajo una máscara suave: son dos objetos."
  },
  {
   "id": "mascara_fina",
   "categoria": "transparencia",
   "desc": "Imágenes con una máscara (/SMask y /Mask) mucho más fina que ellas."
  },
  {
   "id": "bm_lista",
   "categoria": "transparencia",
   "desc": "/BM con una lista de modos: vale el primero que se conozca."
  },
  {
   "id": "fusion_papel",
   "categoria": "transparencia",
   "desc": "Difference donde no hay nada pintado: el papel no entra en la mezcla."
  },
  {
   "id": "fusion_no_separable",
   "categoria": "transparencia",
   "desc": "Modos de fusión no separables (Hue, Saturation, Color y Luminosity)."
  },
  {
   "id": "fuente_type3",
   "categoria": "fuente",
   "desc": "Fuente Type3 (glifo con procedimiento propio)."
  },
  {
   "id": "fuente_truetype",
   "categoria": "fuente",
   "desc": "Fuente simple /TrueType embebida (FontFile2)."
  },
  {
   "id": "fuente_type0",
   "categoria": "fuente",
   "desc": "Fuente /Type0 CIDFontType2 embebida (Identity-H)."
  },
  {
   "id": "fuente_cff",
   "categoria": "fuente",
   "desc": "Fuente CFF/Type1C embebida (FontFile3)."
  },
  {
   "id": "fuente_type1",
   "categoria": "fuente",
   "desc": "Fuente Type1 embebida (FontFile, eexec)."
  },
  {
   "id": "fuente_estandar",
   "categoria": "fuente",
   "desc": "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios."
  },
  {
   "id": "type0_cmap",
   "categoria": "fuente",
   "desc": "Fuente /Type0 con un CMap embebido (espacio de códigos mixto)."
  },
  {
   "id": "identity_v",
   "categoria": "fuente",
   "desc": "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto)."
  },
  {
   "id": "texto_recorte",
   "categoria": "fuente",
   "desc": "Texto en modo de recorte (7 Tr) con una fuente embebida."
  },
  {
   "id": "recorte_solapado",
   "categoria": "fuente",
   "desc": "Recorte con texto (7 Tr) de dos glifos solapados: un solo path."
  },
  {
   "id": "glifos_opuestos",
   "categoria": "fuente",
   "desc": "Dos glifos solapados, uno en espejo: se pintan los dos, no se restan."
  },
  {
   "id": "glifo_opuesto",
   "categoria": "fuente",
   "desc": "Un glifo con dos contornos que giran en sentidos contrarios, uno al lado del otro."
  },
  {
   "id": "type3_d0",
   "categoria": "fuente",
   "desc": "Fuente Type3 sin recursos propios: un glifo con su color (d0) y otro con el del texto (d1)."
  },
  {
   "id": "post_cambiada",
   "categoria": "fuente",
   "desc": "TrueType con los nombres de la tabla post cambiados: manda la cmap."
  },
  {
   "id": "tounicode_simbolica",
   "categoria": "fuente",
   "desc": "TrueType simbólica con /ToUnicode: no sirve para elegir el glifo."
  },
  {
   "id": "vertical_tj",
   "categoria": "fuente",
   "desc": "Ajustes de TJ en escritura vertical: mueven el texto por la columna."
  },
  {
   "id": "capa_oculta",
   "categoria": "capas",
   "desc": "Contenido opcional (OCG) con una capa marcada OFF."
  },
  {
   "id": "ocmd",
   "categoria": "capas",
   "desc": "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn)."
  },
  {
   "id": "capa_texto",
   "categoria": "capas",
   "desc": "Texto dentro de una capa apagada: no se pinta, pero avanza."
  },
  {
   "id": "capa_xobject",
   "categoria": "capas",
   "desc": "Form XObject e imagen con /OC de una capa apagada."
  },
  {
   "id": "imagen_inline",
   "categoria": "estructura",
   "desc": "Imagen en línea BI/ID/EI."
  },
  {
   "id": "form_xobject",
   "categoria": "estructura",
   "desc": "Form XObject invocado con Do."
  },
  {
   "id": "contenido_trozos",
   "categoria": "estructura",
   "desc": "Una página con 25.000 streams de contenido."
  },
  {
   "id": "anotacion_ap",
   "categoria": "estructura",
   "desc": "Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2)."
  },
  {
   "id": "texto_patron",
   "categoria": "fuente",
   "desc": "Texto (TrueType embebida) rellenado con un patrón de teselado."
  },
  {
   "id": "patron_teselado",
   "categoria": "estructura",
   "desc": "Patrón de teselado (PatternType 1)."
  },
  {
   "id": "cropbox",
   "categoria": "estructura",
   "desc": "Página con /CropBox menor que la /MediaBox y descentrada."
  },
  {
   "id": "bx_ex",
   "categoria": "estructura",
   "desc": "Operadores desconocidos dentro de BX/EX (se ignoran)."
  },
  {
   "id": "cifrado_rc4",
   "categoria": "estructura",
   "desc": "PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía)."
  },
  {
   "id": "cifrado_aes",
   "categoria": "estructura",
   "desc": "PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía)."
  }
 ],
 "lectores": [
  {
   "id": "pdfium",
   "nombre": "PDFium 8206",
   "nota": "Chrome, Edge",
   "autor": null,
   "emoji": null
  },
  {
   "id": "mupdf",
   "nombre": "MuPDF 1.28.7",
   "nota": "zathura",
   "autor": null,
   "emoji": null
  },
  {
   "id": "asscii",
   "nombre": "ASSCII 0.9 / MuPDF 1.28.7",
   "nota": "MuPDF con dispositivo ASCII ANSI 256, hasta 80 × 40",
   "autor": "@LarryWalters_",
   "emoji": null
  },
  {
   "id": "sumatrapdf",
   "nombre": "SumatraPDF 3.6.1",
   "nota": "su motor, compilado en macOS",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfjs",
   "nombre": "pdf.js 6.5.438",
   "nota": "Firefox; medido en Node",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfkit",
   "nombre": "PDFKit macOS 26.6.2",
   "nota": "Vista Previa, Safari",
   "autor": null,
   "emoji": null
  },
  {
   "id": "poppler",
   "nombre": "Poppler 24.04.0",
   "nota": "Evince, Okular",
   "autor": null,
   "emoji": null
  },
  {
   "id": "ghostscript",
   "nombre": "Ghostscript 10.08.1",
   "nota": "",
   "autor": null,
   "emoji": null
  },
  {
   "id": "xpdf",
   "nombre": "Xpdf 4.06",
   "nota": "un proceso nuevo por paso",
   "autor": null,
   "emoji": null
  },
  {
   "id": "puntillista",
   "nombre": "El Puntillista 4 + MuPDF 1.28.7",
   "nota": "hecho a medida para la arena",
   "autor": "felipebasurto",
   "emoji": null
  },
  {
   "id": "laminapdf",
   "nombre": "LaminaPDF 0.5.0",
   "nota": "",
   "autor": "NachE",
   "emoji": null
  },
  {
   "id": "kret-pdf-engine",
   "nombre": "kret-pdf-engine 0.1.0 (arena-5f0974a)",
   "nota": "",
   "autor": "no0bie",
   "emoji": null
  },
  {
   "id": "boquitapdf",
   "nombre": "BoquitaPDF 3.2.1",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF The Two Towers 53b5cea",
   "nota": "derivado de kret-pdf-engine",
   "autor": "Kripta-Studios",
   "emoji": null
  },
  {
   "id": "quijote",
   "nombre": "Quijote 2 + MuPDF 1.28.7",
   "nota": "MuPDF más motores propios contra los molinos de viento",
   "autor": "DVerdeV",
   "emoji": null
  },
  {
   "id": "sioyek",
   "nombre": "Sioyek 2.0.0",
   "nota": "su motor, MuPDF 1.20.0, con sus pasos",
   "autor": null,
   "emoji": null
  },
  {
   "id": "churro",
   "nombre": "Churro (con chocolate) 2.1 (PHP 8.6.0)",
   "nota": "PHP sin extensiones de dibujo: se escribe su propio código máquina",
   "autor": "williamgds",
   "emoji": null
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.3.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.5",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null
  },
  {
   "id": "darkline",
   "nombre": "Darkline 073867b",
   "nota": "su motor, hayro, en Rust",
   "autor": null,
   "emoji": null
  },
  {
   "id": "onlyoffice",
   "nombre": "ONLYOFFICE 10.0.0.169",
   "nota": "Desktop Editors y Docs",
   "autor": null,
   "emoji": null
  },
  {
   "id": "galgo",
   "nombre": "Galgo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "s-counago",
   "emoji": null
  },
  {
   "id": "centollo",
   "nombre": "centollo-pdf 1.6.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.4.0",
   "nota": "visor minimalista en Rust, motor propio y MuPDF",
   "autor": "ivanheral",
   "emoji": null
  },
  {
   "id": "teseo",
   "nombre": "Teseo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "aintoniodev",
   "emoji": null
  },
  {
   "id": "gopdf",
   "nombre": "goPDF 0.1.5",
   "nota": "motor propio en Go puro, sin cgo",
   "autor": "antooro",
   "emoji": null
  },
  {
   "id": "reader-core",
   "nombre": "reader-core 0.5.1",
   "nota": "motor en Rust puro sobre Hayro y Vello CPU",
   "autor": "caviri",
   "emoji": null
  },
  {
   "id": "cotapdf",
   "nombre": "Cota PDF 0.1.9",
   "nota": "motor propio en Rust, sin MuPDF ni PDFium",
   "autor": "robexe7",
   "emoji": null
  },
  {
   "id": "parrocha",
   "nombre": "parrocha 0.1.13",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "jesus-seijas-sp",
   "emoji": null
  },
  {
   "id": "goodhartpdf",
   "nombre": "GoodhartPDF 1.0.0",
   "nota": "motor propio en C11, con una ruta rápida por cada monstruo y un intérprete general de respaldo",
   "autor": "XMihura",
   "emoji": null
  },
  {
   "id": "zigzagpdf",
   "nombre": "ZigZagPdf 0.1.5",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null
  },
  {
   "id": "legio",
   "nombre": "Legio 0.2.1",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "CarlosCaoLopez",
   "emoji": null
  },
  {
   "id": "solstice",
   "nombre": "Solstice 0.2.6",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.14",
   "nota": "lector en Brainfuck con marcas propias, traducido a C",
   "autor": "Gmarcoel",
   "emoji": null
  },
  {
   "id": "thorpedf",
   "nombre": "Thorpedf 1.0.0",
   "nota": "motor propio en C11, desde cero",
   "autor": "imadp7",
   "emoji": null
  },
  {
   "id": "bloodpdf",
   "nombre": "BloodPDF 0.1.0",
   "nota": "motor propio en Blood",
   "autor": "ikurotime",
   "emoji": null
  },
  {
   "id": "cobolpdf",
   "nombre": "COBOL PDF 0.6.2",
   "nota": "motor propio en COBOL",
   "autor": "ddmr2811",
   "emoji": null
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.2.2",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null
  },
  {
   "id": "fiuuboom",
   "nombre": "Fiuu-Boom 0.2.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.5",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "felipe9962",
   "emoji": null
  },
  {
   "id": "sangria",
   "nombre": "Sangría 0.1.1",
   "nota": "motor propio en Blood, sin dependencias",
   "autor": "Nsttt",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     98,
     92,
     124
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 10.4,
    "medio": [
     204,
     83,
     207
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 73.2,
    "medio": [
     150,
     136,
     220
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     187,
     184,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     228,
     195,
     142
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     108,
     199,
     68
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     222,
     195,
     134
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     188,
     33,
     125
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     67,
     71,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     219,
     51,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     205,
     69,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     192,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.0,
    "medio": [
     61,
     141,
     160
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     47,
     90,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     65,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     225,
     38,
     199
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     24,
     114
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     15,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     124,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     108,
     198,
     67
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     222,
     195,
     133
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     201,
     45
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     186,
     32,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.3,
    "medio": [
     150,
     228,
     191
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     219,
     50,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     182,
     48,
     148
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     168,
     198,
     188
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     66,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 41.3,
    "medio": [
     217,
     97,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     103,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     161,
     83
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     148,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     39,
     204
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     205,
     109
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 12.4,
    "medio": [
     165,
     71,
     205
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 79.9,
    "medio": [
     126,
     198,
     75
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 129.0,
    "medio": [
     0,
     155,
     155
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 107.3,
    "medio": [
     0,
     123,
     163
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 13.9,
    "medio": [
     238,
     75,
     206
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "mal",
    "dif": 17.1,
    "medio": [
     65,
     65,
     190
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "mal",
    "dif": 16.4,
    "medio": [
     60,
     60,
     120
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 5.3,
    "medio": [
     163,
     203,
     163
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 9.8,
    "medio": [
     198,
     75,
     198
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 15.6,
    "medio": [
     77,
     240,
     168
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 4.3,
    "medio": [
     169,
     206,
     204
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 1.8,
    "medio": [
     210,
     210,
     210
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 4.2,
    "medio": [
     170,
     207,
     205
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     199,
     199,
     199
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 1.5,
    "medio": [
     214,
     140,
     177
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 15.7,
    "medio": [
     126,
     158,
     238
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 6.8,
    "medio": [
     200,
     128,
     240
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 12.7,
    "medio": [
     52,
     52,
     52
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 8.6,
    "medio": [
     89,
     68,
     111
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     188,
     188,
     188
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     85,
     202,
     186
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 7.7,
    "medio": [
     231,
     0,
     151
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 15.1,
    "medio": [
     65,
     65,
     65
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 2.0,
    "medio": [
     233,
     193,
     142
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 4.5,
    "medio": [
     161,
     160,
     240
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 39.4,
    "medio": [
     39,
     199,
     159
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 9.3,
    "medio": [
     128,
     200,
     77
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 38.3,
    "medio": [
     230,
     165,
     212
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 10.9,
    "medio": [
     128,
     200,
     77
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 3.2,
    "medio": [
     191,
     32,
     129
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 19.1,
    "medio": [
     82,
     92,
     125
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 7.1,
    "medio": [
     198,
     75,
     198
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 17.3,
    "medio": [
     75,
     198,
     198
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 10.7,
    "medio": [
     148,
     0,
     148
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "mal",
    "dif": 22.3,
    "medio": [
     203,
     66,
     66
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 14.5,
    "medio": [
     0,
     208,
     200
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 96.6,
    "medio": [
     75,
     198,
     126
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 14.8,
    "medio": [
     238,
     75,
     207
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 15.2,
    "medio": [
     75,
     198,
     158
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "mal",
    "dif": 18.1,
    "medio": [
     150,
     65,
     122
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 10.7,
    "medio": [
     77,
     240,
     77
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 14.1,
    "medio": [
     78,
     240,
     160
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 13.5,
    "medio": [
     235,
     71,
     125
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "mal",
    "dif": 17.5,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 11.2,
    "medio": [
     211,
     248,
     131
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 5.0,
    "medio": [
     198,
     75,
     158
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 64.5,
    "medio": [
     77,
     200,
     77
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 10.6,
    "medio": [
     191,
     33,
     157
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 8.3,
    "medio": [
     163,
     203,
     203
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 9.7,
    "medio": [
     143,
     178,
     82
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 6.6,
    "medio": [
     52,
     52,
     52
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 43.4,
    "medio": [
     207,
     75,
     75
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     100,
     203,
     37
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 130.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 139.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 73.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 102.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 97.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 67.2,
    "medio": [
     127,
     158,
     0
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 118.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 97.7,
    "medio": [
     122,
     63,
     63
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "mal",
    "dif": 143.1,
    "medio": [
     52,
     52,
     52
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 61.7,
    "medio": [
     150,
     65,
     65
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 54.5,
    "medio": [
     190,
     65,
     65
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 86.0,
    "medio": [
     122,
     63,
     63
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "mal",
    "dif": 94.7,
    "medio": [
     65,
     65,
     202
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 126.9,
    "medio": [
     148,
     63,
     63
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 16.1,
    "medio": [
     198,
     106,
     75
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     238,
     126,
     126
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     66,
     123,
     66
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 15.8,
    "medio": [
     71,
     155,
     0
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "mal",
    "dif": 29.6,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 12.5,
    "medio": [
     235,
     71,
     71
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 16.5,
    "medio": [
     65,
     65,
     202
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 8.1,
    "medio": [
     156,
     72,
     234
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 8.5,
    "medio": [
     96,
     69,
     6
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 18.2,
    "medio": [
     0,
     198,
     126
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 17.7,
    "medio": [
     75,
     198,
     0
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 11.2,
    "medio": [
     122,
     65,
     190
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     225,
     38,
     199
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     24,
     114
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     15,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     124,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     108,
     198,
     67
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     222,
     195,
     133
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     201,
     45
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     186,
     32,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     74,
     50
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     219,
     50,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     182,
     48,
     148
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     168,
     198,
     188
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     66,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 41.3,
    "medio": [
     217,
     97,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     103,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     161,
     83
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     148,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     39,
     204
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     169,
     152,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     205,
     109
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 73.5,
    "medio": [
     122,
     134,
     172
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     53,
     53,
     58
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     177,
     177,
     177
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     109,
     200,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 110.7,
    "medio": [
     162,
     225,
     187
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     51,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     116,
     122,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     193,
     160
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     168,
     120
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     67,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     81,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 76.3,
    "medio": [
     222,
     141,
     178
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     48,
     49,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 1.77,
    "medio": null,
    "objetivo": null,
    "casillas": [
     21,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.42,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.94,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     4,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 49.9,
    "medio": [
     70,
     170,
     75
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     186,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     195,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 1.9,
    "medio": [
     65,
     70,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     44,
     102,
     51
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 53.7,
    "medio": [
     117,
     124,
     118
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     205,
     69,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     193,
     160
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.7,
    "medio": [
     62,
     141,
     161
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 62.3,
    "medio": [
     95,
     212,
     41
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     65,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     223,
     107,
     123
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.95,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.43,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.12,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     23,
     8,
     92
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     228,
     195,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     125,
     215,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     67,
     71,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     51,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     116,
     122,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     205,
     69,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     192,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     61,
     141,
     161
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     47,
     90,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     65,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     140,
     54,
     31
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     170,
     153,
     40
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     61,
     21
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.99,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     227,
     194,
     140
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     200,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     188,
     34,
     125
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     67,
     71,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     67,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     63,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 12.7,
    "medio": null,
    "objetivo": null,
    "casillas": [
     6,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.12,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     177,
     177,
     177
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     188,
     33,
     125
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     67,
     71,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     51,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     116,
     122,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     205,
     69,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     192,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     168,
     120
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     47,
     90,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     65,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     140,
     54,
     31
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     225,
     38,
     199
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     24,
     114
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     15,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     124,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     108,
     198,
     67
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     222,
     195,
     133
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     201,
     45
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     186,
     32,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.3,
    "medio": [
     150,
     228,
     191
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     219,
     50,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     182,
     48,
     148
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     168,
     198,
     188
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     66,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 41.3,
    "medio": [
     217,
     97,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     103,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     161,
     83
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     148,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     39,
     204
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     205,
     109
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 76.3,
    "medio": [
     222,
     141,
     178
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.1,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     137,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.97,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.7,
    "medio": [
     150,
     228,
     192
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     51,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.7,
    "medio": [
     116,
     122,
     116
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     205,
     69,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 5.8,
    "medio": [
     92,
     190,
     186
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     168,
     120
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     65,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 44.3,
    "medio": [
     146,
     108,
     115
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 74.9,
    "medio": [
     156,
     194,
     249
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 35.3,
    "medio": [
     122,
     16,
     233
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 65.8,
    "medio": [
     201,
     43,
     67
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 76.3,
    "medio": [
     222,
     141,
     178
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.1,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     212,
     137,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 207.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "mal",
    "dif": 53.7,
    "medio": [
     176,
     51,
     126
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 111.5,
    "medio": [
     10,
     96,
     76
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 110.7,
    "medio": [
     162,
     225,
     187
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     69,
     190,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 122.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 125.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 109.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.0,
    "medio": [
     117,
     124,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 5.8,
    "medio": [
     92,
     190,
     186
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     61,
     142,
     162
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 62.3,
    "medio": [
     95,
     212,
     41
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 88.0,
    "medio": [
     98,
     141,
     65
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 102.9,
    "medio": [
     211,
     236,
     209
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     251,
     252,
     252
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 97.6,
    "medio": [
     253,
     246,
     252
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 92.5,
    "medio": [
     253,
     253,
     245
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.6,
    "medio": [
     246,
     254,
     249
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 107.5,
    "medio": [
     114,
     35,
     54
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 35.3,
    "medio": [
     122,
     16,
     233
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "mal",
    "dif": 74.4,
    "medio": [
     118,
     118,
     126
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 52.3,
    "medio": [
     166,
     56,
     74
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 69.6,
    "medio": [
     144,
     56,
     97
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     86,
     91,
     175
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 129.4,
    "medio": [
     125,
     32,
     63
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 99.3,
    "medio": [
     236,
     34,
     223
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     223,
     107,
     123
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 61.4,
    "medio": [
     90,
     99,
     67
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 101.6,
    "medio": [
     222,
     222,
     222
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 137.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "boquitapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     215,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     147,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     193,
     160
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     168,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     67,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "kriptapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     184,
     176
    ],
    "objetivo": [
     193,
     184,
     176
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     189,
     51
    ],
    "objetivo": [
     223,
     189,
     51
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     201,
     191
    ],
    "objetivo": [
     45,
     201,
     191
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     235,
     215
    ],
    "objetivo": [
     26,
     235,
     215
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     213,
     148
    ],
    "objetivo": [
     207,
     213,
     148
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     179,
     55
    ],
    "objetivo": [
     89,
     179,
     55
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     56,
     106
    ],
    "objetivo": [
     85,
     56,
     106
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     41,
     238
    ],
    "objetivo": [
     164,
     41,
     238
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     38,
     49
    ],
    "objetivo": [
     183,
     38,
     49
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     232,
     114
    ],
    "objetivo": [
     160,
     232,
     114
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     152,
     103,
     29
    ],
    "objetivo": [
     152,
     103,
     29
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     52,
     52
    ],
    "objetivo": [
     52,
     52,
     52
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     151,
     102,
     29
    ],
    "objetivo": [
     151,
     102,
     29
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.2,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     196,
     196,
     196
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     205,
     79
    ],
    "objetivo": [
     96,
     205,
     80
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     17,
     36
    ],
    "objetivo": [
     156,
     17,
     36
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     122,
     16,
     75
    ],
    "objetivo": [
     122,
     16,
     75
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     231,
     117
    ],
    "objetivo": [
     45,
     231,
     117
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     120,
     53,
     101
    ],
    "objetivo": [
     120,
     53,
     101
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     196,
     196,
     196
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     162,
     47
    ],
    "objetivo": [
     50,
     162,
     47
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     35,
     152
    ],
    "objetivo": [
     236,
     35,
     152
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     41,
     84
    ],
    "objetivo": [
     80,
     41,
     84
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     228,
     216
    ],
    "objetivo": [
     142,
     228,
     216
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     95,
     146
    ],
    "objetivo": [
     225,
     95,
     146
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     190,
     103
    ],
    "objetivo": [
     180,
     190,
     103
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     67,
     155
    ],
    "objetivo": [
     199,
     67,
     155
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     63,
     160,
     212
    ],
    "objetivo": [
     62,
     160,
     212
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     156,
     183
    ],
    "objetivo": [
     234,
     156,
     183
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     141,
     191
    ],
    "objetivo": [
     222,
     142,
     191
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.2,
    "medio": [
     143,
     53,
     78
    ],
    "objetivo": [
     139,
     50,
     75
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     62,
     180
    ],
    "objetivo": [
     160,
     62,
     180
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     187,
     109
    ],
    "objetivo": [
     205,
     187,
     109
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     18,
     124
    ],
    "objetivo": [
     180,
     18,
     124
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     63,
     79
    ],
    "objetivo": [
     29,
     63,
     79
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     113,
     155
    ],
    "objetivo": [
     233,
     113,
     155
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     216,
     224
    ],
    "objetivo": [
     35,
     216,
     224
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     232,
     103
    ],
    "objetivo": [
     227,
     232,
     103
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     232,
     114
    ],
    "objetivo": [
     64,
     232,
     114
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     186,
     42
    ],
    "objetivo": [
     153,
     186,
     42
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     228,
     33
    ],
    "objetivo": [
     206,
     228,
     33
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     61,
     216
    ],
    "objetivo": [
     39,
     61,
     216
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     227,
     140
    ],
    "objetivo": [
     32,
     227,
     140
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     194,
     65
    ],
    "objetivo": [
     73,
     194,
     65
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     107,
     54
    ],
    "objetivo": [
     174,
     107,
     54
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     93,
     23
    ],
    "objetivo": [
     170,
     93,
     23
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     50,
     92
    ],
    "objetivo": [
     64,
     50,
     92
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     82,
     25
    ],
    "objetivo": [
     183,
     82,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     140,
     228
    ],
    "objetivo": [
     195,
     140,
     228
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     209,
     95
    ],
    "objetivo": [
     104,
     209,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     139,
     84
    ],
    "objetivo": [
     215,
     140,
     84
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     161,
     50,
     154
    ],
    "objetivo": [
     161,
     50,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     110,
     95
    ],
    "objetivo": [
     24,
     110,
     95
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     172,
     92,
     212
    ],
    "objetivo": [
     172,
     92,
     212
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     133,
     37,
     87
    ],
    "objetivo": [
     133,
     37,
     88
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     148,
     173
    ],
    "objetivo": [
     200,
     148,
     174
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     164,
     79
    ],
    "objetivo": [
     76,
     164,
     79
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     88,
     75
    ],
    "objetivo": [
     174,
     88,
     75
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     12,
     158,
     102
    ],
    "objetivo": [
     12,
     158,
     102
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     78,
     77
    ],
    "objetivo": [
     94,
     78,
     77
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     198,
     210
    ],
    "objetivo": [
     190,
     198,
     210
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     64,
     110
    ],
    "objetivo": [
     53,
     64,
     110
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     225,
     123
    ],
    "objetivo": [
     213,
     225,
     123
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     96,
     185
    ],
    "objetivo": [
     75,
     96,
     185
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     151,
     17
    ],
    "objetivo": [
     46,
     151,
     17
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     188,
     150
    ],
    "objetivo": [
     204,
     188,
     150
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     240,
     55
    ],
    "objetivo": [
     141,
     240,
     55
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     199,
     114
    ],
    "objetivo": [
     55,
     199,
     114
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     156,
     222,
     87
    ],
    "objetivo": [
     156,
     222,
     87
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     60,
     142
    ],
    "objetivo": [
     19,
     60,
     142
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     161,
     187,
     40
    ],
    "objetivo": [
     161,
     187,
     40
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     77
    ],
    "objetivo": [
     26,
     117,
     77
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     73,
     221
    ],
    "objetivo": [
     177,
     73,
     221
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     116,
     234
    ],
    "objetivo": [
     102,
     116,
     234
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     26,
     184
    ],
    "objetivo": [
     108,
     26,
     184
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     148,
     30
    ],
    "objetivo": [
     204,
     148,
     30
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     109,
     55
    ],
    "objetivo": [
     75,
     109,
     55
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     150,
     17
    ],
    "objetivo": [
     219,
     150,
     17
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     212,
     161
    ],
    "objetivo": [
     20,
     212,
     161
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     59,
     96
    ],
    "objetivo": [
     180,
     59,
     96
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     108,
     53
    ],
    "objetivo": [
     191,
     108,
     53
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     228,
     232
    ],
    "objetivo": [
     48,
     228,
     232
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     78,
     172
    ],
    "objetivo": [
     23,
     78,
     172
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     158,
     22
    ],
    "objetivo": [
     45,
     158,
     22
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     126,
     178,
     228
    ],
    "objetivo": [
     125,
     178,
     228
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     211,
     48
    ],
    "objetivo": [
     169,
     211,
     48
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     197,
     52
    ],
    "objetivo": [
     40,
     197,
     52
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     86,
     213
    ],
    "objetivo": [
     216,
     86,
     213
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     88,
     77
    ],
    "objetivo": [
     67,
     88,
     77
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     109,
     224
    ],
    "objetivo": [
     27,
     109,
     224
    ]
   }
  },
  "quijote": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     225,
     38,
     199
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     24,
     114
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     15,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     124,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     108,
     198,
     67
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     222,
     195,
     133
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     201,
     45
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 89.5,
    "medio": [
     246,
     141,
     226
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.3,
    "medio": [
     150,
     228,
     191
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     219,
     50,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     182,
     48,
     148
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     168,
     198,
     188
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     66,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 41.3,
    "medio": [
     217,
     97,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     103,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     161,
     83
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 99.3,
    "medio": [
     235,
     33,
     223
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     39,
     204
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     205,
     109
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     225,
     38,
     199
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.3,
    "medio": [
     21,
     126,
     166
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     24,
     114
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     15,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     124,
     214,
     175
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     108,
     198,
     67
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     222,
     195,
     133
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     201,
     45
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     186,
     32,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     74,
     50
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     218,
     61,
     217
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     219,
     50,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     182,
     48,
     148
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 23.7,
    "medio": [
     126,
     215,
     178
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     66,
     47,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 41.3,
    "medio": [
     217,
     97,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     103,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     161,
     83
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     148,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     39,
     204
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     97,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     205,
     109
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "anacleto": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 71.3,
    "medio": [
     127,
     127,
     127
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "mal",
    "dif": 28.2,
    "medio": [
     165,
     161,
     163
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 48.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     23,
     8,
     92
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     108,
     198,
     68
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 110.7,
    "medio": [
     162,
     225,
     187
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     69,
     190,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     69,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     51,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     116,
     123,
     116
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     193,
     160
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.7,
    "medio": [
     61,
     142,
     160
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 35.0,
    "medio": [
     141,
     79,
     116
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 23.3,
    "medio": [
     127,
     216,
     179
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "mal",
    "dif": 27.7,
    "medio": [
     96,
     76,
     75
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 29.5,
    "medio": [
     163,
     98,
     132
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 118.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 111.3,
    "medio": [
     117,
     30,
     51
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 42.2,
    "medio": [
     60,
     154,
     66
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "mal",
    "dif": 95.0,
    "medio": [
     86,
     48,
     205
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     223,
     107,
     123
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 51.7,
    "medio": [
     128,
     128,
     128
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "pdfinitivo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 70.0,
    "medio": [
     128,
     128,
     128
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     212,
     137,
     177
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 47.9,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     60,
     65,
     108
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     69,
     190,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     117,
     123,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 59.2,
    "medio": [
     156,
     113,
     167
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     62,
     142,
     161
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 44.0,
    "medio": [
     147,
     109,
     116
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 111.3,
    "medio": [
     117,
     30,
     51
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 42.2,
    "medio": [
     60,
     154,
     66
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 94.0,
    "medio": [
     122,
     38,
     64
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "darkline": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     212,
     54
    ],
    "objetivo": [
     175,
     212,
     54
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     198
    ],
    "objetivo": [
     34,
     206,
     198
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     178,
     53
    ],
    "objetivo": [
     25,
     178,
     53
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     77,
     201
    ],
    "objetivo": [
     27,
     77,
     201
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     236,
     75
    ],
    "objetivo": [
     70,
     236,
     75
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     46,
     133
    ],
    "objetivo": [
     58,
     46,
     133
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     77,
     58
    ],
    "objetivo": [
     188,
     77,
     58
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     58,
     131
    ],
    "objetivo": [
     195,
     58,
     131
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     221,
     90
    ],
    "objetivo": [
     234,
     221,
     90
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     161,
     165
    ],
    "objetivo": [
     219,
     161,
     165
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     200,
     155,
     69
    ],
    "objetivo": [
     200,
     155,
     69
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     46,
     46
    ],
    "objetivo": [
     46,
     46,
     46
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     155,
     69
    ],
    "objetivo": [
     200,
     155,
     69
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     103,
     200,
     89
    ],
    "objetivo": [
     103,
     200,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     80,
     79,
     79
    ],
    "objetivo": [
     80,
     80,
     80
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     98,
     212
    ],
    "objetivo": [
     158,
     98,
     212
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     212,
     31
    ],
    "objetivo": [
     85,
     212,
     31
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     210,
     154
    ],
    "objetivo": [
     52,
     210,
     154
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     103,
     194,
     153
    ],
    "objetivo": [
     103,
     194,
     153
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     198,
     199
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     65,
     51,
     123
    ],
    "objetivo": [
     66,
     51,
     123
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     238,
     22
    ],
    "objetivo": [
     103,
     238,
     22
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     38,
     18
    ],
    "objetivo": [
     157,
     38,
     18
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     238
    ],
    "objetivo": [
     174,
     162,
     238
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     179,
     231
    ],
    "objetivo": [
     175,
     179,
     231
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     76,
     118
    ],
    "objetivo": [
     202,
     76,
     118
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     65,
     79,
     90
    ],
    "objetivo": [
     64,
     79,
     90
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     75,
     197
    ],
    "objetivo": [
     176,
     76,
     198
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     198,
     28
    ],
    "objetivo": [
     165,
     198,
     28
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     91,
     165,
     199
    ],
    "objetivo": [
     91,
     165,
     199
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     79,
     58,
     58
    ],
    "objetivo": [
     75,
     55,
     55
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     144,
     38,
     184
    ],
    "objetivo": [
     144,
     38,
     184
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     34,
     113
    ],
    "objetivo": [
     200,
     34,
     113
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     55,
     164
    ],
    "objetivo": [
     238,
     55,
     164
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     131,
     85
    ],
    "objetivo": [
     24,
     131,
     85
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     174,
     45
    ],
    "objetivo": [
     60,
     174,
     45
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     73,
     55
    ],
    "objetivo": [
     237,
     73,
     55
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     211,
     208
    ],
    "objetivo": [
     86,
     211,
     208
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     114,
     31
    ],
    "objetivo": [
     239,
     114,
     31
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     223,
     42
    ],
    "objetivo": [
     146,
     223,
     42
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     100,
     87
    ],
    "objetivo": [
     29,
     100,
     87
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     64,
     74
    ],
    "objetivo": [
     51,
     64,
     74
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     39,
     47
    ],
    "objetivo": [
     205,
     39,
     47
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     89,
     20
    ],
    "objetivo": [
     75,
     89,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     183,
     44
    ],
    "objetivo": [
     191,
     183,
     44
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     134,
     165,
     14
    ],
    "objetivo": [
     134,
     165,
     14
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     23,
     163,
     74
    ],
    "objetivo": [
     24,
     163,
     73
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     147,
     215
    ],
    "objetivo": [
     177,
     147,
     215
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     144,
     54
    ],
    "objetivo": [
     60,
     144,
     54
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     172,
     172
    ],
    "objetivo": [
     211,
     172,
     172
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     70,
     52,
     73
    ],
    "objetivo": [
     70,
     52,
     73
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     76,
     78
    ],
    "objetivo": [
     184,
     76,
     78
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     49,
     51
    ],
    "objetivo": [
     114,
     49,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     176,
     77
    ],
    "objetivo": [
     198,
     176,
     77
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     99,
     190,
     182
    ],
    "objetivo": [
     100,
     190,
     182
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     74,
     78
    ],
    "objetivo": [
     88,
     74,
     79
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     176,
     189
    ],
    "objetivo": [
     64,
     176,
     188
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     91,
     198
    ],
    "objetivo": [
     162,
     91,
     198
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 34.0,
    "medio": [
     88,
     66,
     9
    ],
    "objetivo": [
     161,
     90,
     14
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     90,
     64,
     80
    ],
    "objetivo": [
     90,
     64,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     32,
     137
    ],
    "objetivo": [
     31,
     32,
     137
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     228,
     21
    ],
    "objetivo": [
     132,
     228,
     21
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     48,
     188
    ],
    "objetivo": [
     132,
     48,
     188
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     235,
     198
    ],
    "objetivo": [
     32,
     235,
     198
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     238,
     164
    ],
    "objetivo": [
     131,
     238,
     164
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     92,
     68
    ],
    "objetivo": [
     86,
     92,
     68
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     155,
     211
    ],
    "objetivo": [
     23,
     155,
     211
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     122,
     77,
     35
    ],
    "objetivo": [
     122,
     77,
     35
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     182,
     168
    ],
    "objetivo": [
     169,
     182,
     168
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     122,
     199,
     59
    ],
    "objetivo": [
     122,
     199,
     59
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     30,
     223
    ],
    "objetivo": [
     46,
     30,
     223
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     153,
     21
    ],
    "objetivo": [
     124,
     153,
     21
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     107,
     220
    ],
    "objetivo": [
     198,
     107,
     220
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     150,
     27
    ],
    "objetivo": [
     24,
     150,
     27
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     236,
     233
    ],
    "objetivo": [
     135,
     236,
     233
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     198,
     159
    ],
    "objetivo": [
     63,
     198,
     159
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     231,
     194
    ],
    "objetivo": [
     101,
     231,
     194
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     236,
     115
    ],
    "objetivo": [
     222,
     236,
     115
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     198,
     219
    ],
    "objetivo": [
     206,
     198,
     219
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     28,
     88
    ],
    "objetivo": [
     189,
     28,
     88
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     190,
     90
    ],
    "objetivo": [
     83,
     190,
     90
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     195,
     167
    ],
    "objetivo": [
     206,
     195,
     167
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     205,
     55
    ],
    "objetivo": [
     138,
     205,
     55
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     187,
     31
    ],
    "objetivo": [
     34,
     187,
     31
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     97,
     188,
     192
    ],
    "objetivo": [
     97,
     187,
     192
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     137,
     18
    ],
    "objetivo": [
     54,
     137,
     18
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     36,
     35
    ],
    "objetivo": [
     175,
     36,
     35
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     23,
     209
    ],
    "objetivo": [
     70,
     23,
     209
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     56,
     176
    ],
    "objetivo": [
     86,
     56,
     176
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     199,
     61
    ],
    "objetivo": [
     164,
     199,
     61
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.7,
    "medio": [
     21,
     126,
     167
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 9.0,
    "medio": [
     185,
     218,
     217
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 8.9,
    "medio": [
     185,
     218,
     217
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.1,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     212,
     137,
     177
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "cierre",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.1,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     177,
     177,
     177
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     228,
     195,
     142
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     108,
     199,
     68
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     222,
     195,
     134
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     48,
     184,
     163
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     145,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     68,
     228,
     89
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     46,
     230,
     157
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     219,
     51,
     129
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     49,
     19,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     116,
     122,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     205,
     68,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     192,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 5.8,
    "medio": [
     92,
     190,
     186
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.7,
    "medio": [
     61,
     142,
     160
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 62.3,
    "medio": [
     95,
     212,
     41
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 35.0,
    "medio": [
     141,
     79,
     116
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 23.3,
    "medio": [
     127,
     215,
     178
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "mal",
    "dif": 63.3,
    "medio": [
     231,
     46,
     42
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 76.3,
    "medio": [
     222,
     141,
     178
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     117,
     123,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 99.3,
    "medio": [
     236,
     34,
     223
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     223,
     107,
     123
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "centollo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     113,
     191,
     41
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.7,
    "medio": [
     21,
     126,
     167
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     205,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.46,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     170,
     161,
     236
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     231,
     238,
     200
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     200,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     186,
     32,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     74,
     50
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     17,
     134
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     210,
     38,
     34
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     117,
     123,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 23.3,
    "medio": [
     127,
     216,
     179
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     183,
     78
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     57,
     179
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     211,
     45
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     70,
     65
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     224,
     127
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     199,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     231,
     58,
     161
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     84,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     223,
     107,
     122
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     31,
     204,
     213
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 137.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "teseo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.7,
    "medio": [
     150,
     228,
     192
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     170,
     153,
     40
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.4,
    "medio": [
     99,
     61,
     22
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     213,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     66,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "reader-core": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     48,
     240
    ],
    "objetivo": [
     50,
     48,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     62,
     166
    ],
    "objetivo": [
     188,
     62,
     166
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     26,
     212
    ],
    "objetivo": [
     28,
     26,
     212
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     213,
     20
    ],
    "objetivo": [
     37,
     213,
     20
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     98,
     16
    ],
    "objetivo": [
     176,
     98,
     16
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     53,
     33
    ],
    "objetivo": [
     196,
     53,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     203,
     190
    ],
    "objetivo": [
     166,
     203,
     190
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     98,
     173
    ],
    "objetivo": [
     50,
     98,
     173
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     180,
     55
    ],
    "objetivo": [
     209,
     180,
     55
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     182,
     140
    ],
    "objetivo": [
     204,
     182,
     140
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     114,
     44
    ],
    "objetivo": [
     165,
     113,
     44
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     164,
     112,
     44
    ],
    "objetivo": [
     164,
     112,
     44
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     190,
     190
    ],
    "objetivo": [
     190,
     190,
     190
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     91,
     205,
     78
    ],
    "objetivo": [
     91,
     205,
     78
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     183,
     182,
     182
    ],
    "objetivo": [
     183,
     183,
     183
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     116,
     33,
     83
    ],
    "objetivo": [
     116,
     33,
     83
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     35,
     219
    ],
    "objetivo": [
     26,
     35,
     219
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     53,
     174
    ],
    "objetivo": [
     61,
     53,
     174
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     75,
     187,
     114
    ],
    "objetivo": [
     75,
     187,
     114
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     71,
     71
    ],
    "objetivo": [
     71,
     71,
     71
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     66,
     197,
     91
    ],
    "objetivo": [
     66,
     197,
     92
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     80,
     21
    ],
    "objetivo": [
     198,
     80,
     21
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     43,
     27,
     111
    ],
    "objetivo": [
     42,
     27,
     111
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     192,
     208,
     156
    ],
    "objetivo": [
     192,
     208,
     156
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     28,
     158
    ],
    "objetivo": [
     76,
     28,
     158
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     178,
     105,
     210
    ],
    "objetivo": [
     178,
     105,
     210
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     208,
     164
    ],
    "objetivo": [
     146,
     208,
     165
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     52,
     184
    ],
    "objetivo": [
     112,
     51,
     184
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     39,
     186
    ],
    "objetivo": [
     217,
     39,
     186
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     58,
     206,
     122
    ],
    "objetivo": [
     58,
     206,
     122
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     185,
     124,
     57
    ],
    "objetivo": [
     181,
     121,
     53
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     39,
     204
    ],
    "objetivo": [
     192,
     39,
     204
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     17,
     195
    ],
    "objetivo": [
     63,
     17,
     195
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     227,
     59
    ],
    "objetivo": [
     212,
     227,
     59
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     37,
     231
    ],
    "objetivo": [
     36,
     37,
     231
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     174,
     74
    ],
    "objetivo": [
     43,
     174,
     74
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     146,
     233
    ],
    "objetivo": [
     141,
     146,
     233
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     48,
     26
    ],
    "objetivo": [
     156,
     48,
     26
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     73,
     37
    ],
    "objetivo": [
     73,
     73,
     37
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     63,
     103
    ],
    "objetivo": [
     72,
     63,
     103
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     201,
     18
    ],
    "objetivo": [
     219,
     201,
     18
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     226,
     154
    ],
    "objetivo": [
     109,
     226,
     154
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     29,
     207
    ],
    "objetivo": [
     123,
     29,
     207
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     19,
     184
    ],
    "objetivo": [
     52,
     19,
     184
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     179,
     28,
     86
    ],
    "objetivo": [
     179,
     27,
     86
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     29,
     55
    ],
    "objetivo": [
     94,
     29,
     55
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     81,
     85,
     200
    ],
    "objetivo": [
     80,
     85,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     160,
     181
    ],
    "objetivo": [
     36,
     160,
     181
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     86,
     147,
     41
    ],
    "objetivo": [
     85,
     147,
     41
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     75,
     194,
     104
    ],
    "objetivo": [
     75,
     193,
     104
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     134,
     215
    ],
    "objetivo": [
     198,
     134,
     215
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     223,
     159
    ],
    "objetivo": [
     148,
     223,
     159
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     11,
     100
    ],
    "objetivo": [
     29,
     10,
     100
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     176,
     44
    ],
    "objetivo": [
     145,
     176,
     44
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     230,
     80
    ],
    "objetivo": [
     76,
     230,
     80
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     199,
     148,
     72
    ],
    "objetivo": [
     200,
     148,
     72
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     200,
     183
    ],
    "objetivo": [
     215,
     200,
     184
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     177,
     93,
     186
    ],
    "objetivo": [
     177,
     93,
     186
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     14,
     75
    ],
    "objetivo": [
     124,
     14,
     75
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     131,
     81,
     35
    ],
    "objetivo": [
     131,
     81,
     35
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     204,
     236
    ],
    "objetivo": [
     184,
     204,
     236
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     136,
     98
    ],
    "objetivo": [
     238,
     136,
     98
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     118,
     157
    ],
    "objetivo": [
     235,
     118,
     157
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     37,
     98
    ],
    "objetivo": [
     35,
     37,
     98
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     145,
     169
    ],
    "objetivo": [
     42,
     145,
     169
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     213,
     72
    ],
    "objetivo": [
     236,
     213,
     72
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     193,
     69
    ],
    "objetivo": [
     95,
     193,
     69
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     43,
     68
    ],
    "objetivo": [
     177,
     43,
     68
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     92,
     64,
     92
    ],
    "objetivo": [
     92,
     64,
     92
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     107,
     54
    ],
    "objetivo": [
     74,
     107,
     54
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     44,
     160
    ],
    "objetivo": [
     229,
     44,
     160
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     185,
     178
    ],
    "objetivo": [
     218,
     185,
     178
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     102,
     53
    ],
    "objetivo": [
     184,
     102,
     53
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     191,
     210
    ],
    "objetivo": [
     188,
     191,
     210
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     219,
     107
    ],
    "objetivo": [
     49,
     219,
     107
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     218,
     47
    ],
    "objetivo": [
     45,
     218,
     47
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     236,
     35
    ],
    "objetivo": [
     213,
     236,
     35
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     238,
     49
    ],
    "objetivo": [
     212,
     238,
     49
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     153,
     79
    ],
    "objetivo": [
     49,
     153,
     79
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     231,
     16
    ],
    "objetivo": [
     182,
     231,
     16
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     203,
     107
    ],
    "objetivo": [
     48,
     203,
     107
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     198,
     81
    ],
    "objetivo": [
     154,
     198,
     81
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     163,
     52
    ],
    "objetivo": [
     210,
     163,
     52
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     197,
     148
    ],
    "objetivo": [
     35,
     197,
     148
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     93,
     36
    ],
    "objetivo": [
     210,
     93,
     36
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     158,
     167
    ],
    "objetivo": [
     40,
     158,
     167
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     92,
     19
    ],
    "objetivo": [
     93,
     92,
     19
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     75,
     41
    ],
    "objetivo": [
     227,
     75,
     41
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     137,
     77
    ],
    "objetivo": [
     237,
     137,
     77
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     144,
     87,
     48
    ],
    "objetivo": [
     144,
     87,
     48
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 76.3,
    "medio": [
     222,
     141,
     178
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     179
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.86,
    "medio": null,
    "objetivo": null,
    "casillas": [
     13,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 4.07,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 174.3,
    "medio": [
     24,
     255,
     8
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     69,
     190,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     52,
     130
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.3,
    "medio": [
     117,
     123,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     62,
     142,
     161
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 111.3,
    "medio": [
     117,
     30,
     51
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     60,
     65,
     108
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "goodhartpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     113,
     191,
     41
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     24,
     146,
     157
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.7,
    "medio": [
     21,
     126,
     167
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 42.3,
    "medio": [
     229,
     161,
     221
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 80.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 158.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     69,
     190,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.0,
    "medio": [
     117,
     124,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 30.0,
    "medio": [
     202,
     224,
     215
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 59.2,
    "medio": [
     156,
     113,
     166
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     62,
     142,
     161
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 62.3,
    "medio": [
     95,
     212,
     41
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 35.0,
    "medio": [
     141,
     79,
     116
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 23.3,
    "medio": [
     127,
     216,
     179
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     67,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     228,
     55,
     200
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 70.0,
    "medio": [
     104,
     169,
     25
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 118.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 111.3,
    "medio": [
     117,
     30,
     51
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 35.3,
    "medio": [
     122,
     16,
     233
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     223,
     107,
     123
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     82,
     161,
     39
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 43.0,
    "medio": [
     112,
     216,
     73
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 137.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "zigzagpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     48,
     50,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     125
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.2,
    "medio": [
     67,
     71,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 27.0,
    "medio": [
     74,
     135,
     144
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     168,
     120
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "legio": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     172,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     103,
     146,
     223
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     114,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     104,
     195,
     192
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     227,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.0,
    "medio": [
     66,
     71,
     113
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     197,
     206
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     17,
     221,
     186
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     27,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     31,
     144,
     171
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     229,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     193,
     158
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     31,
     167,
     119
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     89,
     21
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     168,
     198,
     188
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "mal",
    "dif": 28.0,
    "medio": [
     96,
     76,
     76
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     60,
     9,
     27
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     185,
     133
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     79,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 70.7,
    "medio": [
     143,
     55,
     43
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     156,
     192,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     185,
     193
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     184,
     34,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     148,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     52,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     57,
     29,
     121
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "solstice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     73,
     125
    ],
    "objetivo": [
     15,
     73,
     125
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     214,
     75
    ],
    "objetivo": [
     208,
     214,
     75
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     232,
     124
    ],
    "objetivo": [
     162,
     232,
     124
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     21,
     219
    ],
    "objetivo": [
     130,
     21,
     219
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     143,
     204
    ],
    "objetivo": [
     179,
     143,
     204
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     207,
     58
    ],
    "objetivo": [
     52,
     207,
     58
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     86,
     31
    ],
    "objetivo": [
     112,
     86,
     31
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     26,
     91
    ],
    "objetivo": [
     44,
     26,
     91
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     176,
     41
    ],
    "objetivo": [
     208,
     176,
     41
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     107,
     34,
     164
    ],
    "objetivo": [
     107,
     34,
     164
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     33,
     167,
     157
    ],
    "objetivo": [
     33,
     167,
     157
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     62,
     62
    ],
    "objetivo": [
     62,
     62,
     62
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     34,
     165,
     156
    ],
    "objetivo": [
     34,
     165,
     156
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     206,
     206,
     206
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     92,
     198,
     97
    ],
    "objetivo": [
     92,
     198,
     96
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     190,
     190,
     190
    ],
    "objetivo": [
     191,
     191,
     191
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     43,
     104
    ],
    "objetivo": [
     164,
     43,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     76,
     31
    ],
    "objetivo": [
     190,
     76,
     31
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     160,
     192
    ],
    "objetivo": [
     232,
     160,
     192
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     164,
     99,
     75
    ],
    "objetivo": [
     164,
     99,
     75
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     71,
     71
    ],
    "objetivo": [
     71,
     71,
     71
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     130,
     214
    ],
    "objetivo": [
     212,
     130,
     214
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     170,
     215
    ],
    "objetivo": [
     89,
     170,
     215
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     107,
     95,
     10
    ],
    "objetivo": [
     107,
     95,
     10
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     168
    ],
    "objetivo": [
     194,
     162,
     168
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     161,
     77,
     65
    ],
    "objetivo": [
     161,
     77,
     65
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     226,
     206,
     144
    ],
    "objetivo": [
     226,
     206,
     144
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     156,
     25,
     121
    ],
    "objetivo": [
     156,
     25,
     122
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     221,
     101
    ],
    "objetivo": [
     85,
     221,
     101
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     94,
     51
    ],
    "objetivo": [
     224,
     94,
     51
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     117,
     50
    ],
    "objetivo": [
     188,
     118,
     50
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     64,
     70,
     102
    ],
    "objetivo": [
     60,
     67,
     99
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     30,
     212
    ],
    "objetivo": [
     96,
     30,
     212
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     174,
     65
    ],
    "objetivo": [
     88,
     174,
     65
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     37,
     152
    ],
    "objetivo": [
     160,
     37,
     152
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     153,
     233
    ],
    "objetivo": [
     181,
     153,
     233
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     191,
     67
    ],
    "objetivo": [
     48,
     191,
     67
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     67,
     94
    ],
    "objetivo": [
     41,
     67,
     94
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     208,
     173
    ],
    "objetivo": [
     89,
     208,
     173
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     23,
     223
    ],
    "objetivo": [
     240,
     23,
     223
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     101,
     221
    ],
    "objetivo": [
     93,
     101,
     221
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     228,
     214
    ],
    "objetivo": [
     57,
     228,
     214
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     32,
     93
    ],
    "objetivo": [
     76,
     32,
     93
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     15,
     30
    ],
    "objetivo": [
     209,
     15,
     30
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     106,
     20
    ],
    "objetivo": [
     136,
     106,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     156,
     84
    ],
    "objetivo": [
     211,
     156,
     84
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     97,
     22
    ],
    "objetivo": [
     19,
     97,
     22
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     224,
     153
    ],
    "objetivo": [
     167,
     224,
     153
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     179,
     181
    ],
    "objetivo": [
     69,
     179,
     181
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     75,
     77,
     160
    ],
    "objetivo": [
     75,
     78,
     160
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     104,
     214
    ],
    "objetivo": [
     90,
     104,
     214
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     58,
     204
    ],
    "objetivo": [
     148,
     58,
     204
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     71,
     37,
     186
    ],
    "objetivo": [
     71,
     36,
     186
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     21,
     110
    ],
    "objetivo": [
     67,
     21,
     110
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     41,
     82,
     188
    ],
    "objetivo": [
     41,
     82,
     188
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     207,
     146
    ],
    "objetivo": [
     84,
     207,
     146
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     72,
     214
    ],
    "objetivo": [
     144,
     71,
     214
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     165,
     63,
     208
    ],
    "objetivo": [
     166,
     62,
     208
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     204,
     162,
     198
    ],
    "objetivo": [
     204,
     162,
     198
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     129,
     40,
     82
    ],
    "objetivo": [
     129,
     40,
     82
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     86,
     63,
     76
    ],
    "objetivo": [
     86,
     63,
     76
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     189,
     236
    ],
    "objetivo": [
     177,
     189,
     236
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     16,
     104
    ],
    "objetivo": [
     183,
     16,
     104
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     71,
     142
    ],
    "objetivo": [
     36,
     71,
     142
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     240,
     106
    ],
    "objetivo": [
     59,
     240,
     106
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     158,
     200
    ],
    "objetivo": [
     228,
     158,
     200
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     215,
     94
    ],
    "objetivo": [
     162,
     215,
     94
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     26,
     176
    ],
    "objetivo": [
     190,
     26,
     176
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     200,
     103
    ],
    "objetivo": [
     190,
     200,
     103
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     210,
     204
    ],
    "objetivo": [
     147,
     210,
     204
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     94,
     235
    ],
    "objetivo": [
     80,
     94,
     235
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     64,
     193
    ],
    "objetivo": [
     16,
     64,
     193
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     64,
     77
    ],
    "objetivo": [
     67,
     64,
     77
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     102,
     24,
     168
    ],
    "objetivo": [
     102,
     24,
     168
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     112,
     228
    ],
    "objetivo": [
     223,
     112,
     228
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     129,
     87
    ],
    "objetivo": [
     16,
     129,
     87
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     92,
     235
    ],
    "objetivo": [
     79,
     92,
     235
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     150,
     59
    ],
    "objetivo": [
     18,
     150,
     59
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     95,
     31
    ],
    "objetivo": [
     86,
     95,
     31
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     23,
     96
    ],
    "objetivo": [
     180,
     23,
     96
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     59,
     53
    ],
    "objetivo": [
     56,
     59,
     53
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     52,
     155
    ],
    "objetivo": [
     191,
     52,
     155
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     240,
     106
    ],
    "objetivo": [
     212,
     240,
     106
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     54,
     160
    ],
    "objetivo": [
     195,
     54,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     204,
     187
    ],
    "objetivo": [
     142,
     204,
     187
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     159,
     195,
     187
    ],
    "objetivo": [
     159,
     195,
     186
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     233,
     36,
     160
    ],
    "objetivo": [
     233,
     34,
     159
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     81,
     211
    ],
    "objetivo": [
     174,
     81,
     211
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     41,
     34
    ],
    "objetivo": [
     238,
     41,
     34
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     158,
     21
    ],
    "objetivo": [
     89,
     158,
     21
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     228,
     69
    ],
    "objetivo": [
     175,
     228,
     69
    ]
   }
  },
  "corchete": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     174,
     46,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     113,
     189,
     41
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 42.9,
    "medio": [
     185,
     93,
     166
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 37.2,
    "medio": [
     144,
     98,
     122
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     87,
     217
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     36,
     82,
     196
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     23,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     156,
     207,
     156
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     205,
     87,
     189
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     171,
     208,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     171,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 87.6,
    "medio": [
     110,
     110,
     110
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 61.7,
    "medio": [
     104,
     255,
     147
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     255,
     234,
     255
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 49.9,
    "medio": [
     70,
     170,
     75
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     186,
     186,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "cuelgue",
    "dif": null,
    "medio": null,
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     16,
     154
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "mal",
    "dif": 60.2,
    "medio": [
     127,
     127,
     127
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "mal",
    "dif": 65.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 50.3,
    "medio": [
     230,
     237,
     199
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "mal",
    "dif": 47.3,
    "medio": [
     166,
     159,
     26
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 43.0,
    "medio": [
     217,
     230,
     46
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "mal",
    "dif": 100.0,
    "medio": [
     59,
     64,
     140
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 99.1,
    "medio": [
     248,
     163,
     232
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 80.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 139.3,
    "medio": [
     0,
     255,
     255
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 74.3,
    "medio": [
     198,
     255,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     44,
     102,
     51
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 68.0,
    "medio": [
     194,
     255,
     69
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 89.3,
    "medio": [
     69,
     189,
     108
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     47,
     17,
     69
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 138.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     222,
     230,
     125
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     206,
     67,
     156
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 30.0,
    "medio": [
     202,
     224,
     215
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 59.2,
    "medio": [
     156,
     113,
     166
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.0,
    "medio": [
     60,
     140,
     160
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     47,
     90,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 35.0,
    "medio": [
     140,
     77,
     115
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 24.0,
    "medio": [
     126,
     215,
     177
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     177,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     65,
     46,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     228,
     55,
     200
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 43.0,
    "medio": [
     61,
     9,
     27
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.8,
    "medio": [
     215,
     100,
     123
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     162,
     82
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     21,
     110,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 114.0,
    "medio": [
     2,
     2,
     2
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 179.3,
    "medio": [
     2,
     2,
     2
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 150.7,
    "medio": [
     2,
     2,
     2
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 156.0,
    "medio": [
     2,
     2,
     2
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 71.0,
    "medio": [
     103,
     169,
     23
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 118.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 51.4,
    "medio": [
     64,
     112,
     96
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 53.6,
    "medio": [
     64,
     9,
     123
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 50.3,
    "medio": [
     2,
     2,
     2
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "mal",
    "dif": 192.0,
    "medio": [
     3,
     3,
     3
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 148.0,
    "medio": [
     3,
     3,
     3
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 40.8,
    "medio": [
     213,
     129,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 165.7,
    "medio": [
     3,
     3,
     3
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "mal",
    "dif": 95.7,
    "medio": [
     84,
     46,
     205
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     128,
     23,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     186,
     103,
     41
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     38,
     87,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     184,
     33,
     92
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     46,
     148,
     18
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     52,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 144.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 127.0,
    "medio": [
     82,
     161,
     38
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 117.3,
    "medio": [
     3,
     3,
     3
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     28,
     205,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     28,
     120
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 137.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "thorpedf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 118.0,
    "medio": [
     26,
     148,
     155
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.7,
    "medio": [
     21,
     126,
     167
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 82.0,
    "medio": [
     116,
     116,
     116
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 12.82,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 12.69,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.69,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 12.82,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 95.3,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "mal",
    "dif": 43.2,
    "medio": [
     40,
     188,
     136
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "mal",
    "dif": 53.7,
    "medio": [
     176,
     51,
     126
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "mal",
    "dif": 67.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 171.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     168,
     160,
     28
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 70.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "mal",
    "dif": 99.7,
    "medio": [
     60,
     66,
     142
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     119,
     14,
     99
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 110.7,
    "medio": [
     162,
     225,
     187
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 158.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 145.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 143.3,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 114.7,
    "medio": [
     150,
     228,
     192
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 138.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     168,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "mal",
    "dif": 26.8,
    "medio": [
     124,
     130,
     49
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     67,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     228,
     55,
     200
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.7,
    "medio": [
     62,
     9,
     27
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 40.7,
    "medio": [
     16,
     234,
     40
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "mal",
    "dif": 63.3,
    "medio": [
     231,
     46,
     42
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 42.2,
    "medio": [
     60,
     154,
     66
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 35.7,
    "medio": [
     229,
     226,
     64
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 72.3,
    "medio": [
     48,
     155,
     230
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 144.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "bloodpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 102.7,
    "medio": [
     21,
     126,
     167
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     49,
     49,
     49
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "cuelgue",
    "dif": null,
    "medio": null,
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     109,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 89.5,
    "medio": [
     246,
     141,
     226
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 104.2,
    "medio": [
     169,
     209,
     176
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 54.0,
    "medio": [
     117,
     124,
     117
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 29.5,
    "medio": [
     163,
     98,
     132
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     218,
     98,
     36
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 42.2,
    "medio": [
     60,
     154,
     66
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 135.7,
    "medio": [
     130,
     25,
     57
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     57,
     121,
     58
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     137,
     148,
     174
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "cobolpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     39,
     210
    ],
    "objetivo": [
     232,
     39,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     30,
     75
    ],
    "objetivo": [
     60,
     30,
     75
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     35,
     213
    ],
    "objetivo": [
     67,
     35,
     213
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     213,
     170
    ],
    "objetivo": [
     234,
     213,
     170
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     150,
     30
    ],
    "objetivo": [
     34,
     150,
     30
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     117,
     201
    ],
    "objetivo": [
     217,
     117,
     201
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     81,
     126
    ],
    "objetivo": [
     221,
     81,
     126
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     98,
     24
    ],
    "objetivo": [
     222,
     98,
     24
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     92,
     40
    ],
    "objetivo": [
     106,
     92,
     40
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     180,
     92
    ],
    "objetivo": [
     199,
     180,
     92
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     86,
     175,
     64
    ],
    "objetivo": [
     86,
     175,
     64
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     58,
     58,
     58
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     86,
     174,
     65
    ],
    "objetivo": [
     86,
     174,
     65
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     195,
     195,
     195
    ],
    "objetivo": [
     195,
     195,
     195
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     211,
     111,
     219
    ],
    "objetivo": [
     211,
     111,
     219
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     173,
     173
    ],
    "objetivo": [
     173,
     173,
     173
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     38,
     37
    ],
    "objetivo": [
     152,
     38,
     37
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     54,
     35
    ],
    "objetivo": [
     109,
     54,
     35
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     46,
     80
    ],
    "objetivo": [
     86,
     46,
     80
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     196,
     154,
     118
    ],
    "objetivo": [
     196,
     154,
     118
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     80,
     80
    ],
    "objetivo": [
     80,
     80,
     80
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     228,
     78,
     152
    ],
    "objetivo": [
     228,
     78,
     152
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     205,
     185
    ],
    "objetivo": [
     49,
     205,
     185
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     38,
     13
    ],
    "objetivo": [
     87,
     38,
     13
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     158,
     166,
     216
    ],
    "objetivo": [
     158,
     166,
     216
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     190,
     79
    ],
    "objetivo": [
     212,
     190,
     79
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     44,
     110,
     65
    ],
    "objetivo": [
     44,
     110,
     65
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     163,
     99,
     53
    ],
    "objetivo": [
     164,
     98,
     53
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     228,
     128
    ],
    "objetivo": [
     186,
     228,
     128
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     227,
     84
    ],
    "objetivo": [
     154,
     227,
     84
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     141,
     49,
     185
    ],
    "objetivo": [
     140,
     49,
     185
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     23,
     109,
     146
    ],
    "objetivo": [
     19,
     106,
     142
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     184
    ],
    "objetivo": [
     88,
     70,
     184
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     53,
     194
    ],
    "objetivo": [
     202,
     53,
     194
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     194,
     194
    ],
    "objetivo": [
     167,
     194,
     194
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     32,
     74,
     207
    ],
    "objetivo": [
     32,
     74,
     207
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     220,
     61
    ],
    "objetivo": [
     90,
     220,
     61
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     158,
     20
    ],
    "objetivo": [
     84,
     158,
     20
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     103,
     229
    ],
    "objetivo": [
     27,
     103,
     229
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     194,
     75
    ],
    "objetivo": [
     55,
     194,
     75
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     29,
     136
    ],
    "objetivo": [
     17,
     29,
     136
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     117,
     235
    ],
    "objetivo": [
     153,
     117,
     235
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     223,
     208
    ],
    "objetivo": [
     99,
     223,
     208
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     235,
     50
    ],
    "objetivo": [
     56,
     235,
     50
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     128,
     180
    ],
    "objetivo": [
     212,
     128,
     180
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     157,
     197
    ],
    "objetivo": [
     65,
     157,
     197
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     29,
     91
    ],
    "objetivo": [
     61,
     29,
     91
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     161,
     78
    ],
    "objetivo": [
     68,
     161,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     145,
     15
    ],
    "objetivo": [
     29,
     145,
     15
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     32,
     184
    ],
    "objetivo": [
     146,
     32,
     184
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     89,
     37,
     104
    ],
    "objetivo": [
     88,
     37,
     105
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     165,
     126
    ],
    "objetivo": [
     228,
     165,
     126
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     51,
     208
    ],
    "objetivo": [
     144,
     50,
     208
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     122,
     9
    ],
    "objetivo": [
     114,
     122,
     9
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     57,
     82,
     94
    ],
    "objetivo": [
     57,
     82,
     94
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     189,
     66,
     183
    ],
    "objetivo": [
     190,
     66,
     183
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     55,
     105,
     178
    ],
    "objetivo": [
     56,
     105,
     178
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     76,
     98
    ],
    "objetivo": [
     202,
     77,
     98
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     160,
     195,
     81
    ],
    "objetivo": [
     160,
     195,
     81
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     76,
     126,
     14
    ],
    "objetivo": [
     76,
     126,
     14
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     77,
     69,
     101
    ],
    "objetivo": [
     77,
     70,
     101
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     45,
     55
    ],
    "objetivo": [
     171,
     45,
     55
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     37,
     111
    ],
    "objetivo": [
     184,
     37,
     111
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     38,
     118
    ],
    "objetivo": [
     234,
     38,
     118
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     228,
     168
    ],
    "objetivo": [
     175,
     228,
     168
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     64,
     180
    ],
    "objetivo": [
     92,
     64,
     180
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     159,
     231
    ],
    "objetivo": [
     42,
     159,
     231
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     208,
     179
    ],
    "objetivo": [
     75,
     208,
     179
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     79,
     30
    ],
    "objetivo": [
     219,
     79,
     30
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     159,
     144,
     26
    ],
    "objetivo": [
     159,
     144,
     26
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     38,
     131
    ],
    "objetivo": [
     18,
     38,
     131
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     202,
     112
    ],
    "objetivo": [
     180,
     202,
     112
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     17,
     35
    ],
    "objetivo": [
     181,
     17,
     35
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     222,
     115,
     70
    ],
    "objetivo": [
     222,
     115,
     70
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     103,
     30
    ],
    "objetivo": [
     226,
     103,
     30
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     214,
     16
    ],
    "objetivo": [
     56,
     214,
     16
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     195,
     157
    ],
    "objetivo": [
     49,
     195,
     157
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     65,
     66
    ],
    "objetivo": [
     182,
     65,
     66
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     59,
     55
    ],
    "objetivo": [
     199,
     59,
     55
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     72,
     58
    ],
    "objetivo": [
     199,
     72,
     58
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     25,
     191
    ],
    "objetivo": [
     27,
     25,
     191
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     47,
     224
    ],
    "objetivo": [
     185,
     47,
     224
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     145,
     194
    ],
    "objetivo": [
     180,
     145,
     194
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     34,
     181
    ],
    "objetivo": [
     193,
     34,
     181
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     17,
     106
    ],
    "objetivo": [
     172,
     17,
     106
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     50,
     156,
     88
    ],
    "objetivo": [
     50,
     156,
     88
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     40,
     190
    ],
    "objetivo": [
     222,
     39,
     190
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     231,
     136
    ],
    "objetivo": [
     222,
     231,
     136
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     31,
     230
    ],
    "objetivo": [
     38,
     31,
     230
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     152,
     32
    ],
    "objetivo": [
     51,
     152,
     32
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     47,
     49
    ],
    "objetivo": [
     92,
     47,
     49
    ]
   }
  },
  "colibri": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     212,
     138,
     179
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 6.6,
    "medio": [
     53,
     53,
     58
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     109,
     200,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     196,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     187,
     33,
     125
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     68,
     75,
     118
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     193,
     160
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     168,
     120
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     67,
     48,
     49
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     169,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "fiuuboom": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 89.5,
    "medio": [
     246,
     141,
     226
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     123,
     77
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     170,
     153,
     40
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     99,
     61,
     22
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  },
  "h1st0ry": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     122,
     237,
     75
    ],
    "objetivo": [
     122,
     237,
     75
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     27,
     94
    ],
    "objetivo": [
     189,
     27,
     94
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     156,
     160
    ],
    "objetivo": [
     208,
     156,
     160
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     225,
     234
    ],
    "objetivo": [
     96,
     225,
     234
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     37,
     74
    ],
    "objetivo": [
     226,
     37,
     74
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     80,
     233
    ],
    "objetivo": [
     43,
     80,
     233
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     71,
     134
    ],
    "objetivo": [
     21,
     71,
     134
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     115,
     235
    ],
    "objetivo": [
     186,
     115,
     235
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     148,
     27
    ],
    "objetivo": [
     97,
     148,
     27
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     77,
     22
    ],
    "objetivo": [
     103,
     77,
     22
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     153,
     203,
     165
    ],
    "objetivo": [
     153,
     203,
     165
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ],
    "objetivo": [
     78,
     78,
     78
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     152,
     203,
     165
    ],
    "objetivo": [
     152,
     203,
     165
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     175,
     175
    ],
    "objetivo": [
     175,
     175,
     175
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     91,
     212,
     97
    ],
    "objetivo": [
     91,
     212,
     97
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     64,
     64,
     64
    ],
    "objetivo": [
     64,
     64,
     64
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     212,
     179
    ],
    "objetivo": [
     15,
     212,
     179
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     47,
     206
    ],
    "objetivo": [
     95,
     47,
     206
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     99,
     53
    ],
    "objetivo": [
     223,
     99,
     53
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     92,
     220,
     122
    ],
    "objetivo": [
     92,
     220,
     122
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     160,
     21
    ],
    "objetivo": [
     128,
     160,
     21
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     197,
     65
    ],
    "objetivo": [
     196,
     197,
     65
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     63,
     71
    ],
    "objetivo": [
     149,
     63,
     71
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     143,
     189,
     192
    ],
    "objetivo": [
     143,
     190,
     192
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     18,
     70
    ],
    "objetivo": [
     221,
     18,
     70
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     119,
     201
    ],
    "objetivo": [
     198,
     119,
     201
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     100,
     217,
     148
    ],
    "objetivo": [
     100,
     218,
     148
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     92,
     154
    ],
    "objetivo": [
     47,
     92,
     154
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     224,
     98
    ],
    "objetivo": [
     189,
     224,
     98
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     122,
     72
    ],
    "objetivo": [
     204,
     122,
     72
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     75,
     106,
     55
    ],
    "objetivo": [
     72,
     103,
     52
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     88,
     208
    ],
    "objetivo": [
     160,
     88,
     208
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     232,
     33
    ],
    "objetivo": [
     177,
     232,
     33
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     49,
     79
    ],
    "objetivo": [
     176,
     49,
     79
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     94,
     39
    ],
    "objetivo": [
     61,
     94,
     39
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     36,
     56
    ],
    "objetivo": [
     97,
     36,
     56
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     40,
     78
    ],
    "objetivo": [
     233,
     40,
     78
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     167,
     120
    ],
    "objetivo": [
     23,
     167,
     120
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     201,
     50
    ],
    "objetivo": [
     95,
     201,
     50
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     236,
     88
    ],
    "objetivo": [
     147,
     236,
     88
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     215,
     115
    ],
    "objetivo": [
     38,
     215,
     115
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     71,
     203
    ],
    "objetivo": [
     64,
     71,
     203
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     186,
     212
    ],
    "objetivo": [
     15,
     186,
     212
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     223,
     44
    ],
    "objetivo": [
     27,
     223,
     44
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     202,
     153
    ],
    "objetivo": [
     168,
     202,
     153
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     74,
     52
    ],
    "objetivo": [
     171,
     74,
     52
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     96,
     190
    ],
    "objetivo": [
     188,
     96,
     190
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     131,
     193
    ],
    "objetivo": [
     211,
     131,
     193
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     58,
     50
    ],
    "objetivo": [
     136,
     58,
     50
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     148,
     98
    ],
    "objetivo": [
     216,
     148,
     98
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     86,
     156,
     55
    ],
    "objetivo": [
     86,
     156,
     55
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     207,
     153
    ],
    "objetivo": [
     74,
     208,
     153
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     36,
     182
    ],
    "objetivo": [
     59,
     36,
     182
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     38,
     124,
     62
    ],
    "objetivo": [
     38,
     124,
     62
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     171,
     221
    ],
    "objetivo": [
     103,
     171,
     221
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     103,
     80
    ],
    "objetivo": [
     215,
     103,
     80
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     53,
     140,
     191
    ],
    "objetivo": [
     54,
     140,
     190
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     166,
     82,
     188
    ],
    "objetivo": [
     166,
     82,
     188
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     100,
     37
    ],
    "objetivo": [
     72,
     100,
     37
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 101.3,
    "medio": [
     215,
     100,
     121
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     181,
     186,
     162
    ],
    "objetivo": [
     181,
     186,
     162
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     208,
     204
    ],
    "objetivo": [
     167,
     208,
     204
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     57,
     70
    ],
    "objetivo": [
     88,
     57,
     70
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     215,
     40
    ],
    "objetivo": [
     140,
     215,
     40
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     21,
     123
    ],
    "objetivo": [
     61,
     21,
     123
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     234,
     64
    ],
    "objetivo": [
     40,
     234,
     64
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     232,
     19
    ],
    "objetivo": [
     125,
     232,
     19
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     235,
     67
    ],
    "objetivo": [
     98,
     235,
     67
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     70,
     227
    ],
    "objetivo": [
     28,
     70,
     227
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     40,
     112
    ],
    "objetivo": [
     168,
     40,
     112
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     237,
     136
    ],
    "objetivo": [
     103,
     237,
     136
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     207,
     154
    ],
    "objetivo": [
     218,
     207,
     154
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     36,
     189
    ],
    "objetivo": [
     30,
     36,
     189
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     108,
     228
    ],
    "objetivo": [
     74,
     108,
     228
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     208,
     183
    ],
    "objetivo": [
     35,
     208,
     183
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     192,
     222
    ],
    "objetivo": [
     26,
     192,
     222
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     213,
     141
    ],
    "objetivo": [
     65,
     213,
     141
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     33,
     122
    ],
    "objetivo": [
     200,
     33,
     122
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     88,
     42
    ],
    "objetivo": [
     64,
     88,
     42
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     187,
     16
    ],
    "objetivo": [
     227,
     187,
     16
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     49,
     97
    ],
    "objetivo": [
     204,
     49,
     97
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     226,
     77
    ],
    "objetivo": [
     166,
     226,
     77
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     212,
     197
    ],
    "objetivo": [
     205,
     212,
     197
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     225,
     37
    ],
    "objetivo": [
     123,
     225,
     37
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     29,
     231
    ],
    "objetivo": [
     208,
     29,
     231
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     119,
     65,
     213
    ],
    "objetivo": [
     118,
     65,
     213
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     19,
     159
    ],
    "objetivo": [
     41,
     19,
     159
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     70,
     109
    ],
    "objetivo": [
     192,
     70,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     173,
     208
    ],
    "objetivo": [
     20,
     173,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     75,
     27
    ],
    "objetivo": [
     176,
     75,
     27
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     180,
     225
    ],
    "objetivo": [
     137,
     180,
     225
    ]
   }
  },
  "sangria": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     48,
     210
    ],
    "objetivo": [
     174,
     48,
     210
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     157,
     182
    ],
    "objetivo": [
     218,
     157,
     182
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     39,
     200
    ],
    "objetivo": [
     226,
     39,
     200
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     57,
     81
    ],
    "objetivo": [
     174,
     57,
     81
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     87,
     218
    ],
    "objetivo": [
     220,
     87,
     218
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     82,
     197
    ],
    "objetivo": [
     38,
     82,
     197
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     25,
     115
    ],
    "objetivo": [
     69,
     25,
     115
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     208,
     158
    ],
    "objetivo": [
     157,
     208,
     158
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     89,
     191
    ],
    "objetivo": [
     206,
     89,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     222,
     173
    ],
    "objetivo": [
     54,
     222,
     173
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     173,
     209,
     211
    ],
    "objetivo": [
     173,
     209,
     211
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ],
    "objetivo": [
     208,
     208,
     208
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     173,
     209,
     212
    ],
    "objetivo": [
     173,
     209,
     212
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     138,
     178
    ],
    "objetivo": [
     212,
     138,
     178
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     48,
     48,
     48
    ],
    "objetivo": [
     48,
     48,
     48
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     147,
     224
    ],
    "objetivo": [
     104,
     147,
     224
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     115,
     234
    ],
    "objetivo": [
     202,
     115,
     234
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     35,
     55
    ],
    "objetivo": [
     70,
     35,
     55
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     81,
     120
    ],
    "objetivo": [
     85,
     81,
     120
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     185,
     185,
     185
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     196,
     193
    ],
    "objetivo": [
     105,
     196,
     193
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     16,
     153
    ],
    "objetivo": [
     226,
     16,
     153
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     41,
     72
    ],
    "objetivo": [
     79,
     41,
     72
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     194,
     141
    ],
    "objetivo": [
     228,
     194,
     141
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     162,
     237
    ],
    "objetivo": [
     170,
     162,
     237
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     125,
     214,
     176
    ],
    "objetivo": [
     125,
     214,
     176
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     199,
     69
    ],
    "objetivo": [
     108,
     200,
     69
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     195,
     135
    ],
    "objetivo": [
     223,
     196,
     135
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     201,
     46
    ],
    "objetivo": [
     128,
     201,
     46
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     33,
     124
    ],
    "objetivo": [
     188,
     33,
     124
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     67,
     72,
     114
    ],
    "objetivo": [
     63,
     68,
     111
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     88,
     196
    ],
    "objetivo": [
     192,
     88,
     196
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     198,
     207
    ],
    "objetivo": [
     32,
     198,
     207
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     44,
     102,
     51
    ],
    "objetivo": [
     230,
     123,
     77
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     75,
     51
    ],
    "objetivo": [
     200,
     75,
     51
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     17,
     135
    ],
    "objetivo": [
     150,
     17,
     135
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     39,
     35
    ],
    "objetivo": [
     211,
     39,
     35
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     221,
     187
    ],
    "objetivo": [
     17,
     221,
     187
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     28,
     95
    ],
    "objetivo": [
     163,
     28,
     95
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     61,
     218
    ],
    "objetivo": [
     219,
     61,
     218
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     185,
     164
    ],
    "objetivo": [
     48,
     185,
     164
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     36,
     101
    ],
    "objetivo": [
     146,
     36,
     101
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     230,
     90
    ],
    "objetivo": [
     68,
     230,
     90
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     232,
     158
    ],
    "objetivo": [
     46,
     232,
     158
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     52,
     131
    ],
    "objetivo": [
     219,
     52,
     131
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     18,
     70
    ],
    "objetivo": [
     49,
     18,
     70
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     146,
     172
    ],
    "objetivo": [
     32,
     146,
     172
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     230,
     127
    ],
    "objetivo": [
     223,
     230,
     127
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     69,
     157
    ],
    "objetivo": [
     206,
     69,
     157
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     193,
     159
    ],
    "objetivo": [
     199,
     193,
     159
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     197,
     194
    ],
    "objetivo": [
     90,
     197,
     194
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     169,
     121
    ],
    "objetivo": [
     32,
     168,
     120
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     91,
     22
    ],
    "objetivo": [
     48,
     91,
     22
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     48,
     149
    ],
    "objetivo": [
     182,
     48,
     149
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     199,
     189
    ],
    "objetivo": [
     170,
     199,
     189
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     148,
     178,
     58
    ],
    "objetivo": [
     148,
     178,
     58
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     48,
     50
    ],
    "objetivo": [
     66,
     48,
     50
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     196,
     76,
     166
    ],
    "objetivo": [
     196,
     76,
     166
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     54,
     32
    ],
    "objetivo": [
     140,
     54,
     32
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     104,
     206,
     34
    ],
    "objetivo": [
     104,
     206,
     34
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     162,
     84
    ],
    "objetivo": [
     199,
     162,
     84
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     240
    ],
    "objetivo": [
     22,
     111,
     240
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     183,
     79
    ],
    "objetivo": [
     86,
     183,
     79
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     191,
     182
    ],
    "objetivo": [
     171,
     191,
     182
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     57,
     180
    ],
    "objetivo": [
     221,
     57,
     180
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     212,
     46
    ],
    "objetivo": [
     216,
     212,
     46
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     70,
     66
    ],
    "objetivo": [
     174,
     70,
     66
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     225,
     128
    ],
    "objetivo": [
     58,
     225,
     128
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     186,
     134
    ],
    "objetivo": [
     22,
     186,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     80,
     62,
     215
    ],
    "objetivo": [
     80,
     62,
     215
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     70,
     68
    ],
    "objetivo": [
     19,
     70,
     68
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     200,
     214
    ],
    "objetivo": [
     171,
     200,
     214
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     59,
     162
    ],
    "objetivo": [
     232,
     59,
     162
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     156,
     194,
     66
    ],
    "objetivo": [
     156,
     194,
     66
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     108,
     190
    ],
    "objetivo": [
     208,
     108,
     190
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     215,
     88
    ],
    "objetivo": [
     85,
     215,
     88
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     186,
     194
    ],
    "objetivo": [
     21,
     186,
     194
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     102,
     42
    ],
    "objetivo": [
     187,
     102,
     42
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     88,
     113
    ],
    "objetivo": [
     40,
     88,
     113
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     35,
     93
    ],
    "objetivo": [
     185,
     35,
     93
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     149,
     19
    ],
    "objetivo": [
     48,
     149,
     19
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     90,
     17
    ],
    "objetivo": [
     42,
     90,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     51,
     74
    ],
    "objetivo": [
     220,
     51,
     74
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     40,
     205
    ],
    "objetivo": [
     87,
     40,
     205
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     233
    ],
    "objetivo": [
     160,
     53,
     233
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     170,
     153,
     39
    ],
    "objetivo": [
     169,
     153,
     39
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     60,
     20
    ],
    "objetivo": [
     98,
     60,
     20
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     206,
     110
    ],
    "objetivo": [
     30,
     206,
     110
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     29,
     122
    ],
    "objetivo": [
     57,
     29,
     122
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     180,
     26
    ],
    "objetivo": [
     84,
     180,
     26
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     46,
     195
    ],
    "objetivo": [
     113,
     46,
     195
    ]
   }
  }
 }
};
