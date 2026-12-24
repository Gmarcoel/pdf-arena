// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-24",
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
   "nombre": "KriptaPDF The Fellowship of the Ring",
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
   "nombre": "Darkline ae0cbc3",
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
   "nombre": "centollo-pdf 1.5.0",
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
   "nombre": "reader-core 0.3.0",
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
   "nombre": "Solstice 0.2.5",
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
   "nombre": "COBOL PDF 0.4.0",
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
   "nombre": "Fiuu-Boom 0.1.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.1",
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
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     126,
     202,
     184
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     96,
     201,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 45.7,
    "medio": [
     148,
     155,
     202
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     194,
     192,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     35,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     88,
     194,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     87,
     195,
     60
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "mal",
    "dif": 21.2,
    "medio": [
     65,
     122,
     0
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 82.7,
    "medio": [
     129,
     203,
     209
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 94.5,
    "medio": [
     75,
     158,
     238
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 78.5,
    "medio": [
     78,
     240,
     160
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 9.4,
    "medio": [
     78,
     240,
     78
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     43,
     43,
     43
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 12.9,
    "medio": [
     130,
     246,
     246
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "mal",
    "dif": 20.5,
    "medio": [
     150,
     65,
     65
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "mal",
    "dif": 20.3,
    "medio": [
     122,
     63,
     63
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 5.7,
    "medio": [
     162,
     76,
     192
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     197,
     197,
     197
    ],
    "objetivo": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     162,
     76,
     192
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 2.2,
    "medio": [
     97,
     201,
     94
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.7,
    "medio": [
     155,
     125,
     0
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 14.6,
    "medio": [
     238,
     75,
     127
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     130,
     210,
     246
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 12.2,
    "medio": [
     111,
     113,
     168
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 4.1,
    "medio": [
     197,
     197,
     197
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "mal",
    "dif": 17.4,
    "medio": [
     206,
     246,
     84
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 5.9,
    "medio": [
     168,
     160,
     77
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 7.9,
    "medio": [
     65,
     65,
     190
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 80.8,
    "medio": [
     158,
     127,
     75
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "mal",
    "dif": 20.8,
    "medio": [
     208,
     160,
     0
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     77,
     240,
     0
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 6.6,
    "medio": [
     160,
     200,
     77
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     0,
     208,
     200
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 19.1,
    "medio": [
     77,
     240,
     160
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 12.3,
    "medio": [
     151,
     94,
     66
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "mal",
    "dif": 21.0,
    "medio": [
     66,
     123,
     66
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "mal",
    "dif": 17.1,
    "medio": [
     231,
     66,
     123
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 9.6,
    "medio": [
     77,
     200,
     77
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 96.7,
    "medio": [
     206,
     75,
     158
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 9.2,
    "medio": [
     60,
     75,
     63
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 9.6,
    "medio": [
     75,
     198,
     75
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 86.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 170.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 179.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 104.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 85.0,
    "medio": [
     203,
     0,
     151
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 88.6,
    "medio": [
     163,
     203,
     169
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 15.0,
    "medio": [
     75,
     158,
     198
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 126.6,
    "medio": [
     230,
     65,
     65
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     75,
     198,
     75
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 11.9,
    "medio": [
     170,
     246,
     130
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 8.5,
    "medio": [
     186,
     185,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 10.3,
    "medio": [
     77,
     200,
     200
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 12.8,
    "medio": [
     203,
     66,
     163
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 11.4,
    "medio": [
     160,
     168,
     200
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 13.1,
    "medio": [
     202,
     0,
     65
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     87,
     195,
     60
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 77.5,
    "medio": [
     52,
     146,
     144
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     71,
     71,
     75
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     56,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     89,
     195,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     73
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.4,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     96,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     66,
     67,
     66
    ],
    "objetivo": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 1.76,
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 45.2,
    "medio": [
     178,
     139,
     187
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     194,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     216,
     96,
     152
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     88,
     194,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 81.8,
    "medio": [
     20,
     28,
     74
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     35,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.0,
    "medio": [
     100,
     72,
     128
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.3,
    "medio": [
     117,
     82,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     71,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     88,
     194,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     53,
     157,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     50,
     230
    ],
    "objetivo": [
     114,
     50,
     230
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     74,
     236
    ],
    "objetivo": [
     165,
     74,
     236
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     150,
     231
    ],
    "objetivo": [
     37,
     150,
     231
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     169,
     207
    ],
    "objetivo": [
     227,
     169,
     207
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     235,
     150
    ],
    "objetivo": [
     208,
     235,
     150
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     193,
     91
    ],
    "objetivo": [
     223,
     193,
     91
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     230,
     218
    ],
    "objetivo": [
     135,
     230,
     218
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     50,
     231
    ],
    "objetivo": [
     236,
     50,
     231
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     81,
     29
    ],
    "objetivo": [
     136,
     81,
     29
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     29,
     109,
     91
    ],
    "objetivo": [
     29,
     109,
     91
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
    "dif": 0.2,
    "medio": [
     29,
     106,
     88
    ],
    "objetivo": [
     29,
     106,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     204,
     204
    ],
    "objetivo": [
     204,
     204,
     204
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     190,
     175
    ],
    "objetivo": [
     94,
     190,
     175
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
    "dif": 0.97,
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
    "dif": 0.32,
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
    "dif": 0.32,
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
     182,
     211,
     24
    ],
    "objetivo": [
     182,
     211,
     24
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     141
    ],
    "objetivo": [
     56,
     56,
     141
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     177,
     93
    ],
    "objetivo": [
     60,
     177,
     93
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     143,
     92
    ],
    "objetivo": [
     80,
     143,
     92
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     74,
     209
    ],
    "objetivo": [
     92,
     74,
     209
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     117
    ],
    "objetivo": [
     157,
     18,
     117
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     216,
     90
    ],
    "objetivo": [
     190,
     216,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     117,
     18
    ],
    "objetivo": [
     47,
     117,
     18
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     20,
     40
    ],
    "objetivo": [
     129,
     20,
     40
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     83,
     174
    ],
    "objetivo": [
     54,
     83,
     174
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     191,
     112
    ],
    "objetivo": [
     230,
     191,
     112
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     147,
     26
    ],
    "objetivo": [
     98,
     147,
     26
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     212,
     63
    ],
    "objetivo": [
     186,
     212,
     63
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     62,
     170
    ],
    "objetivo": [
     84,
     62,
     170
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     85,
     18
    ],
    "objetivo": [
     82,
     85,
     18
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     117,
     219
    ],
    "objetivo": [
     77,
     117,
     219
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     205,
     90
    ],
    "objetivo": [
     228,
     205,
     90
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     156,
     69
    ],
    "objetivo": [
     184,
     156,
     70
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     70,
     69
    ],
    "objetivo": [
     98,
     70,
     69
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     76,
     77
    ],
    "objetivo": [
     82,
     76,
     77
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     177,
     144
    ],
    "objetivo": [
     46,
     177,
     144
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     20,
     83
    ],
    "objetivo": [
     103,
     20,
     83
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     139,
     198,
     184
    ],
    "objetivo": [
     139,
     198,
     184
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     60,
     147
    ],
    "objetivo": [
     190,
     60,
     147
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     182,
     180
    ],
    "objetivo": [
     62,
     182,
     180
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     235,
     195
    ],
    "objetivo": [
     112,
     235,
     195
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     178,
     19
    ],
    "objetivo": [
     63,
     178,
     19
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     147,
     88
    ],
    "objetivo": [
     235,
     147,
     88
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     104,
     25
    ],
    "objetivo": [
     158,
     104,
     25
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     219,
     156
    ],
    "objetivo": [
     172,
     219,
     156
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     46,
     43
    ],
    "objetivo": [
     200,
     46,
     43
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     16,
     235
    ],
    "objetivo": [
     151,
     16,
     235
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     54,
     137,
     184
    ],
    "objetivo": [
     54,
     136,
     184
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     190,
     30
    ],
    "objetivo": [
     128,
     190,
     30
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     216,
     71
    ],
    "objetivo": [
     16,
     216,
     71
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     139,
     40
    ],
    "objetivo": [
     164,
     139,
     40
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     200,
     86
    ],
    "objetivo": [
     55,
     200,
     86
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     236,
     24
    ],
    "objetivo": [
     67,
     236,
     24
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     200,
     49
    ],
    "objetivo": [
     31,
     200,
     49
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     31,
     101,
     197
    ],
    "objetivo": [
     31,
     100,
     197
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     87,
     45
    ],
    "objetivo": [
     150,
     87,
     45
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     219,
     209
    ],
    "objetivo": [
     49,
     219,
     209
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     22,
     132
    ],
    "objetivo": [
     172,
     22,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     32,
     231
    ],
    "objetivo": [
     123,
     32,
     231
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     114,
     166
    ],
    "objetivo": [
     229,
     114,
     166
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     66,
     66
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 1.11,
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     35,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.0,
    "medio": [
     100,
     72,
     128
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     172,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     88,
     194,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     87,
     195,
     60
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     66,
     66,
     66
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     144,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.3,
    "medio": [
     99,
     72,
     128
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.1,
    "medio": [
     195,
     177,
     123
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     172,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     195,
     61
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 49.5,
    "medio": [
     243,
     231,
     181
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 45.6,
    "medio": [
     20,
     20,
     20
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 150.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 109.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 110.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.0,
    "medio": [
     195,
     177,
     123
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     216,
     96,
     152
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     210,
     250,
     243
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 162.2,
    "medio": [
     250,
     247,
     244
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 171.4,
    "medio": [
     246,
     248,
     246
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 99.9,
    "medio": [
     244,
     254,
     252
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 106.9,
    "medio": [
     254,
     248,
     248
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 88.9,
    "medio": [
     161,
     196,
     175
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     63,
     99,
     32
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     222,
     222,
     222
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 152.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "boquitapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     118,
     17
    ],
    "objetivo": [
     185,
     118,
     17
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     50,
     172
    ],
    "objetivo": [
     221,
     50,
     172
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     93,
     34
    ],
    "objetivo": [
     76,
     93,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     141,
     188
    ],
    "objetivo": [
     193,
     141,
     188
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     231,
     76
    ],
    "objetivo": [
     62,
     231,
     76
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     20,
     129
    ],
    "objetivo": [
     77,
     20,
     129
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     60,
     62
    ],
    "objetivo": [
     238,
     60,
     62
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     23,
     41
    ],
    "objetivo": [
     86,
     23,
     41
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     121,
     160
    ],
    "objetivo": [
     25,
     121,
     160
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     216,
     211,
     122
    ],
    "objetivo": [
     216,
     211,
     122
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     210,
     121
    ],
    "objetivo": [
     215,
     210,
     121
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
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
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     92,
     195,
     164
    ],
    "objetivo": [
     92,
     195,
     164
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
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
     224,
     173,
     115
    ],
    "objetivo": [
     224,
     173,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     87,
     227
    ],
    "objetivo": [
     217,
     87,
     227
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     99,
     38
    ],
    "objetivo": [
     16,
     99,
     38
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     95,
     113,
     193
    ],
    "objetivo": [
     95,
     113,
     193
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     75,
     75
    ],
    "objetivo": [
     75,
     75,
     75
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     183,
     46
    ],
    "objetivo": [
     52,
     183,
     46
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     38,
     212
    ],
    "objetivo": [
     177,
     38,
     212
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     52,
     42
    ],
    "objetivo": [
     124,
     52,
     42
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     148,
     45
    ],
    "objetivo": [
     222,
     148,
     45
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     205,
     182
    ],
    "objetivo": [
     149,
     205,
     182
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     64,
     89
    ],
    "objetivo": [
     206,
     64,
     89
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     31,
     143
    ],
    "objetivo": [
     214,
     31,
     143
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     31,
     166
    ],
    "objetivo": [
     42,
     31,
     166
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     141,
     20
    ],
    "objetivo": [
     227,
     141,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     209,
     109
    ],
    "objetivo": [
     54,
     209,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     54,
     88
    ],
    "objetivo": [
     87,
     54,
     88
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     145,
     223
    ],
    "objetivo": [
     171,
     145,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     91,
     45,
     184
    ],
    "objetivo": [
     91,
     45,
     184
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     172,
     109
    ],
    "objetivo": [
     47,
     172,
     109
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     210,
     132
    ],
    "objetivo": [
     222,
     210,
     131
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     69,
     78,
     78
    ],
    "objetivo": [
     69,
     78,
     78
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     162,
     155
    ],
    "objetivo": [
     51,
     162,
     155
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     175,
     56
    ],
    "objetivo": [
     21,
     175,
     56
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     162,
     179,
     71
    ],
    "objetivo": [
     162,
     179,
     71
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     61,
     184
    ],
    "objetivo": [
     174,
     61,
     184
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     184,
     66
    ],
    "objetivo": [
     174,
     184,
     66
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     212,
     29
    ],
    "objetivo": [
     195,
     212,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     233,
     107
    ],
    "objetivo": [
     209,
     233,
     107
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     175,
     66
    ],
    "objetivo": [
     57,
     175,
     66
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     134,
     75
    ],
    "objetivo": [
     238,
     134,
     75
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     73,
     55
    ],
    "objetivo": [
     61,
     73,
     55
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     19,
     133
    ],
    "objetivo": [
     189,
     19,
     133
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     129,
     42
    ],
    "objetivo": [
     234,
     129,
     42
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     62,
     137
    ],
    "objetivo": [
     64,
     62,
     137
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     28,
     214
    ],
    "objetivo": [
     62,
     28,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     75,
     208
    ],
    "objetivo": [
     204,
     75,
     208
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     66,
     182
    ],
    "objetivo": [
     46,
     66,
     182
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     47,
     201
    ],
    "objetivo": [
     23,
     47,
     201
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     206,
     55
    ],
    "objetivo": [
     51,
     206,
     55
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     117
    ],
    "objetivo": [
     29,
     32,
     117
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     30,
     84
    ],
    "objetivo": [
     142,
     30,
     84
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     119,
     236,
     87
    ],
    "objetivo": [
     119,
     236,
     87
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     45,
     218
    ],
    "objetivo": [
     105,
     45,
     218
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     179,
     55
    ],
    "objetivo": [
     148,
     179,
     55
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     138,
     232
    ],
    "objetivo": [
     163,
     138,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     163,
     207
    ],
    "objetivo": [
     220,
     163,
     207
    ]
   }
  },
  "kriptapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     197,
     50
    ],
    "objetivo": [
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ],
    "objetivo": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ],
    "objetivo": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ],
    "objetivo": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ],
    "objetivo": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ],
    "objetivo": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ],
    "objetivo": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     200,
     150,
     86
    ],
    "objetivo": [
     200,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     152,
     88
    ],
    "objetivo": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     181,
     181
    ],
    "objetivo": [
     181,
     181,
     181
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ],
    "objetivo": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ],
    "objetivo": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ],
    "objetivo": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ],
    "objetivo": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ],
    "objetivo": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ],
    "objetivo": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     196,
     36
    ],
    "objetivo": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     202,
     120
    ],
    "objetivo": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ],
    "objetivo": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     172,
     51
    ],
    "objetivo": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     105,
     209
    ],
    "objetivo": [
     164,
     105,
     209
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ],
    "objetivo": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     71,
     183
    ],
    "objetivo": [
     95,
     71,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ],
    "objetivo": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 9.0,
    "medio": [
     85,
     77,
     187
    ],
    "objetivo": [
     78,
     61,
     191
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     142,
     188
    ],
    "objetivo": [
     191,
     142,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ],
    "objetivo": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ],
    "objetivo": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ],
    "objetivo": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ],
    "objetivo": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ],
    "objetivo": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ],
    "objetivo": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ],
    "objetivo": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ],
    "objetivo": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ],
    "objetivo": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     108,
     228,
     84
    ],
    "objetivo": [
     108,
     228,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ],
    "objetivo": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ],
    "objetivo": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ],
    "objetivo": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ],
    "objetivo": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ],
    "objetivo": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     42,
     158
    ],
    "objetivo": [
     161,
     41,
     157
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     41,
     106
    ],
    "objetivo": [
     185,
     41,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ],
    "objetivo": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ],
    "objetivo": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ],
    "objetivo": [
     205,
     131,
     23
    ]
   }
  },
  "quijote": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     87,
     195,
     60
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     63,
     99,
     31
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     53,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.3,
    "medio": [
     68,
     234,
     146
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 51.7,
    "medio": [
     178,
     166,
     98
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     52,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     85,
     186,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     188,
     171
    ],
    "objetivo": [
     78,
     188,
     171
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     108,
     93
    ],
    "objetivo": [
     216,
     108,
     93
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     138,
     25
    ],
    "objetivo": [
     15,
     138,
     25
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     210,
     42
    ],
    "objetivo": [
     232,
     210,
     42
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     65,
     67
    ],
    "objetivo": [
     109,
     65,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     50,
     77
    ],
    "objetivo": [
     192,
     50,
     77
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     96,
     227
    ],
    "objetivo": [
     152,
     96,
     227
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     231,
     21
    ],
    "objetivo": [
     163,
     231,
     21
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     202,
     197
    ],
    "objetivo": [
     197,
     202,
     197
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     201,
     88
    ],
    "objetivo": [
     44,
     201,
     88
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     194,
     194,
     194
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     202,
     88
    ],
    "objetivo": [
     44,
     202,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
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
    "dif": 0.3,
    "medio": [
     101,
     196,
     81
    ],
    "objetivo": [
     101,
     196,
     81
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
     40,
     238,
     115
    ],
    "objetivo": [
     40,
     238,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     185,
     152
    ],
    "objetivo": [
     204,
     185,
     152
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     217,
     114
    ],
    "objetivo": [
     183,
     217,
     114
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     134,
     81,
     174
    ],
    "objetivo": [
     134,
     81,
     174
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     138,
     81
    ],
    "objetivo": [
     225,
     138,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     21,
     156
    ],
    "objetivo": [
     45,
     21,
     156
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     35,
     180
    ],
    "objetivo": [
     79,
     35,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     80,
     59
    ],
    "objetivo": [
     83,
     80,
     59
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     22,
     81
    ],
    "objetivo": [
     106,
     22,
     81
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     21,
     66
    ],
    "objetivo": [
     150,
     21,
     66
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     177,
     24
    ],
    "objetivo": [
     185,
     177,
     24
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     164,
     41
    ],
    "objetivo": [
     192,
     164,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     215
    ],
    "objetivo": [
     217,
     137,
     215
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     177,
     112
    ],
    "objetivo": [
     201,
     177,
     112
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     54,
     44
    ],
    "objetivo": [
     53,
     54,
     44
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     49,
     82
    ],
    "objetivo": [
     110,
     49,
     82
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     63,
     25
    ],
    "objetivo": [
     238,
     63,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     152,
     42
    ],
    "objetivo": [
     159,
     152,
     42
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     213,
     167
    ],
    "objetivo": [
     196,
     213,
     167
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     218,
     94,
     116
    ],
    "objetivo": [
     218,
     94,
     116
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     136,
     97
    ],
    "objetivo": [
     227,
     136,
     97
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     45,
     155
    ],
    "objetivo": [
     40,
     45,
     155
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     98,
     68,
     176
    ],
    "objetivo": [
     98,
     68,
     176
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     227,
     203
    ],
    "objetivo": [
     175,
     226,
     203
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     219,
     162
    ],
    "objetivo": [
     140,
     219,
     162
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     224,
     60
    ],
    "objetivo": [
     213,
     224,
     60
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     217,
     25
    ],
    "objetivo": [
     212,
     217,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     67,
     26
    ],
    "objetivo": [
     87,
     67,
     26
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     16,
     29
    ],
    "objetivo": [
     207,
     16,
     29
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     122,
     79
    ],
    "objetivo": [
     22,
     122,
     79
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     67,
     23
    ],
    "objetivo": [
     163,
     67,
     23
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     224,
     199
    ],
    "objetivo": [
     132,
     224,
     199
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     167,
     102
    ],
    "objetivo": [
     210,
     167,
     102
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     22,
     72
    ],
    "objetivo": [
     83,
     22,
     72
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     200,
     198
    ],
    "objetivo": [
     221,
     200,
     198
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     190,
     231
    ],
    "objetivo": [
     123,
     190,
     231
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     76,
     191
    ],
    "objetivo": [
     186,
     76,
     191
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     234,
     233
    ],
    "objetivo": [
     92,
     234,
     233
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     50
    ],
    "objetivo": [
     109,
     16,
     50
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     45,
     165
    ],
    "objetivo": [
     145,
     45,
     165
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     80,
     62
    ],
    "objetivo": [
     35,
     80,
     62
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     226,
     195
    ],
    "objetivo": [
     29,
     226,
     195
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     75,
     220
    ],
    "objetivo": [
     83,
     75,
     220
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     232
    ],
    "objetivo": [
     43,
     187,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     205,
     89
    ],
    "objetivo": [
     204,
     205,
     89
    ]
   }
  },
  "anacleto": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 80.2,
    "medio": [
     104,
     104,
     104
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "mal",
    "dif": 63.8,
    "medio": [
     157,
     151,
     170
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 66.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 81.8,
    "medio": [
     20,
     28,
     74
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     26,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     42,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.3,
    "medio": [
     99,
     72,
     128
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.3,
    "medio": [
     117,
     83,
     69
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     177,
     167,
     99
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     143,
     124,
     74
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 46.3,
    "medio": [
     128,
     128,
     128
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "pdfinitivo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 56.0,
    "medio": [
     128,
     128,
     128
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 65.9,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     83,
     71
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     143,
     124,
     74
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     53,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "darkline": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     188,
     171
    ],
    "objetivo": [
     78,
     188,
     171
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     108,
     93
    ],
    "objetivo": [
     216,
     108,
     93
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     138,
     25
    ],
    "objetivo": [
     15,
     138,
     25
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     210,
     42
    ],
    "objetivo": [
     232,
     210,
     42
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     65,
     67
    ],
    "objetivo": [
     109,
     65,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     50,
     77
    ],
    "objetivo": [
     192,
     50,
     77
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     96,
     227
    ],
    "objetivo": [
     152,
     96,
     227
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     231,
     21
    ],
    "objetivo": [
     163,
     231,
     21
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     202,
     197
    ],
    "objetivo": [
     197,
     202,
     197
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     201,
     88
    ],
    "objetivo": [
     44,
     201,
     88
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     194,
     194,
     194
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     202,
     88
    ],
    "objetivo": [
     44,
     202,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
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
    "dif": 0.3,
    "medio": [
     101,
     196,
     81
    ],
    "objetivo": [
     101,
     196,
     81
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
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
     40,
     238,
     115
    ],
    "objetivo": [
     40,
     238,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     185,
     152
    ],
    "objetivo": [
     204,
     185,
     152
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     217,
     114
    ],
    "objetivo": [
     183,
     217,
     114
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     134,
     81,
     174
    ],
    "objetivo": [
     134,
     81,
     174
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     138,
     81
    ],
    "objetivo": [
     225,
     138,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     21,
     156
    ],
    "objetivo": [
     45,
     21,
     156
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     35,
     180
    ],
    "objetivo": [
     79,
     35,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     80,
     59
    ],
    "objetivo": [
     83,
     80,
     59
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     22,
     81
    ],
    "objetivo": [
     106,
     22,
     81
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     21,
     66
    ],
    "objetivo": [
     150,
     21,
     66
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     177,
     24
    ],
    "objetivo": [
     185,
     177,
     24
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     164,
     41
    ],
    "objetivo": [
     192,
     164,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     215
    ],
    "objetivo": [
     217,
     137,
     215
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     178,
     112
    ],
    "objetivo": [
     201,
     177,
     112
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     54,
     44
    ],
    "objetivo": [
     53,
     54,
     44
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     49,
     82
    ],
    "objetivo": [
     110,
     49,
     82
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     63,
     25
    ],
    "objetivo": [
     238,
     63,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     159,
     152,
     43
    ],
    "objetivo": [
     159,
     152,
     42
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     197,
     213,
     167
    ],
    "objetivo": [
     196,
     213,
     167
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     218,
     94,
     116
    ],
    "objetivo": [
     218,
     94,
     116
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     136,
     97
    ],
    "objetivo": [
     227,
     136,
     97
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     45,
     155
    ],
    "objetivo": [
     40,
     45,
     155
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     98,
     68,
     176
    ],
    "objetivo": [
     98,
     68,
     176
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     203
    ],
    "objetivo": [
     175,
     226,
     203
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     219,
     162
    ],
    "objetivo": [
     140,
     219,
     162
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     224,
     60
    ],
    "objetivo": [
     213,
     224,
     60
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     217,
     25
    ],
    "objetivo": [
     212,
     217,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     67,
     26
    ],
    "objetivo": [
     87,
     67,
     26
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     16,
     29
    ],
    "objetivo": [
     207,
     16,
     29
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     122,
     79
    ],
    "objetivo": [
     22,
     122,
     79
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     67,
     23
    ],
    "objetivo": [
     163,
     67,
     23
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     224,
     199
    ],
    "objetivo": [
     132,
     224,
     199
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     167,
     102
    ],
    "objetivo": [
     210,
     167,
     102
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     22,
     72
    ],
    "objetivo": [
     83,
     22,
     72
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     200,
     198
    ],
    "objetivo": [
     221,
     200,
     198
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     190,
     231
    ],
    "objetivo": [
     123,
     190,
     231
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     76,
     191
    ],
    "objetivo": [
     186,
     76,
     191
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     234,
     233
    ],
    "objetivo": [
     92,
     234,
     233
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     50
    ],
    "objetivo": [
     109,
     16,
     50
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     45,
     165
    ],
    "objetivo": [
     145,
     45,
     165
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     80,
     62
    ],
    "objetivo": [
     35,
     80,
     62
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     226,
     195
    ],
    "objetivo": [
     29,
     226,
     195
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     75,
     220
    ],
    "objetivo": [
     83,
     75,
     220
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     232
    ],
    "objetivo": [
     43,
     187,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     205,
     89
    ],
    "objetivo": [
     204,
     205,
     89
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     166,
     97,
     198
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 7.3,
    "medio": [
     167,
     97,
     197
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.8,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     95,
     200,
     89
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     66,
     66,
     66
    ],
    "objetivo": [
     66,
     66,
     66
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
    "dif": 1.11,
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     68,
     231,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     147,
     193,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     25,
     211,
     196
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     41,
     224,
     166
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     144,
     94,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     125,
     37
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.1,
    "medio": [
     195,
     177,
     123
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     119,
     83,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     216,
     96,
     152
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     177,
     167,
     98
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     63,
     99,
     32
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "centollo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     29,
     94
    ],
    "objetivo": [
     126,
     29,
     94
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     225,
     191
    ],
    "objetivo": [
     159,
     225,
     191
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     208,
     83
    ],
    "objetivo": [
     191,
     208,
     83
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     199,
     211
    ],
    "objetivo": [
     189,
     199,
     211
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     202,
     56
    ],
    "objetivo": [
     123,
     202,
     56
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     133,
     38,
     48
    ],
    "objetivo": [
     133,
     38,
     48
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     144,
     200
    ],
    "objetivo": [
     193,
     144,
     200
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     43,
     33
    ],
    "objetivo": [
     123,
     43,
     33
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     239,
     41
    ],
    "objetivo": [
     64,
     239,
     41
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     175,
     211,
     153
    ],
    "objetivo": [
     175,
     211,
     153
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     192,
     192
    ],
    "objetivo": [
     192,
     192,
     192
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     211,
     155
    ],
    "objetivo": [
     175,
     211,
     155
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     181,
     181,
     181
    ],
    "objetivo": [
     181,
     181,
     181
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     99,
     197,
     82
    ],
    "objetivo": [
     99,
     197,
     82
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     174,
     174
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
     66,
     38,
     114
    ],
    "objetivo": [
     66,
     38,
     114
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     69,
     221
    ],
    "objetivo": [
     79,
     69,
     221
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     146,
     66
    ],
    "objetivo": [
     187,
     146,
     66
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     148,
     158,
     72
    ],
    "objetivo": [
     148,
     158,
     72
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     210,
     138
    ],
    "objetivo": [
     80,
     210,
     138
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     220,
     141
    ],
    "objetivo": [
     55,
     220,
     141
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     30,
     180
    ],
    "objetivo": [
     56,
     30,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     120,
     218
    ],
    "objetivo": [
     223,
     120,
     218
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     233,
     196
    ],
    "objetivo": [
     59,
     233,
     196
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     28,
     232
    ],
    "objetivo": [
     234,
     28,
     232
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     100,
     193
    ],
    "objetivo": [
     63,
     100,
     193
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     78,
     105
    ],
    "objetivo": [
     36,
     78,
     105
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     210,
     23
    ],
    "objetivo": [
     223,
     210,
     23
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     33,
     66
    ],
    "objetivo": [
     153,
     33,
     66
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     49,
     122
    ],
    "objetivo": [
     30,
     49,
     122
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     66,
     166
    ],
    "objetivo": [
     58,
     66,
     166
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     201,
     169
    ],
    "objetivo": [
     38,
     201,
     169
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     85,
     186
    ],
    "objetivo": [
     71,
     85,
     186
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     42,
     124
    ],
    "objetivo": [
     201,
     42,
     124
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     133,
     198,
     222
    ],
    "objetivo": [
     133,
     198,
     222
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     56,
     135
    ],
    "objetivo": [
     38,
     56,
     136
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     47,
     20
    ],
    "objetivo": [
     68,
     47,
     20
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     114,
     203
    ],
    "objetivo": [
     80,
     114,
     203
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     77,
     59
    ],
    "objetivo": [
     183,
     76,
     59
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     202,
     45
    ],
    "objetivo": [
     74,
     202,
     45
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     174,
     96
    ],
    "objetivo": [
     222,
     174,
     96
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     69,
     198
    ],
    "objetivo": [
     224,
     69,
     198
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     226,
     201
    ],
    "objetivo": [
     148,
     226,
     201
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     84,
     170
    ],
    "objetivo": [
     19,
     84,
     170
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     202,
     146
    ],
    "objetivo": [
     57,
     202,
     146
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     157,
     234
    ],
    "objetivo": [
     57,
     157,
     234
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     28,
     23
    ],
    "objetivo": [
     110,
     28,
     23
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     52,
     162,
     158
    ],
    "objetivo": [
     52,
     162,
     158
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     38,
     107
    ],
    "objetivo": [
     82,
     38,
     107
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     105,
     193
    ],
    "objetivo": [
     44,
     105,
     193
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     117,
     50
    ],
    "objetivo": [
     229,
     117,
     50
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     132,
     219
    ],
    "objetivo": [
     15,
     132,
     219
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     199,
     217
    ],
    "objetivo": [
     16,
     199,
     217
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     117,
     225
    ],
    "objetivo": [
     15,
     117,
     225
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     158,
     202,
     202
    ],
    "objetivo": [
     158,
     202,
     202
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     16,
     55
    ],
    "objetivo": [
     84,
     16,
     55
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     100,
     169
    ],
    "objetivo": [
     35,
     100,
     169
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     38,
     214
    ],
    "objetivo": [
     227,
     38,
     214
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     122,
     53
    ],
    "objetivo": [
     210,
     122,
     53
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     34,
     211
    ],
    "objetivo": [
     138,
     34,
     211
    ]
   }
  },
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ],
    "objetivo": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 107.0,
    "medio": [
     90,
     163,
     161
    ],
    "objetivo": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ],
    "objetivo": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ],
    "objetivo": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ],
    "objetivo": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ],
    "objetivo": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ],
    "objetivo": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     123,
     70,
     203
    ],
    "objetivo": [
     124,
     71,
     204
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     123,
     71,
     203
    ],
    "objetivo": [
     123,
     71,
     204
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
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
    "dif": 12.54,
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
    "dif": 0.7,
    "medio": [
     159,
     110,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     91,
     109
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ],
    "objetivo": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     109,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     119,
     34
    ],
    "objetivo": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     77,
     203,
     236
    ],
    "objetivo": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     51,
     22
    ],
    "objetivo": [
     140,
     52,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     180,
     209
    ],
    "objetivo": [
     226,
     181,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ],
    "objetivo": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ],
    "objetivo": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ],
    "objetivo": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ],
    "objetivo": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ],
    "objetivo": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ],
    "objetivo": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     167,
     173,
     177
    ],
    "objetivo": [
     168,
     174,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     189,
     90
    ],
    "objetivo": [
     88,
     188,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     58,
     103,
     52
    ],
    "objetivo": [
     58,
     104,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     140,
     45,
     71
    ],
    "objetivo": [
     140,
     46,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     105,
     164,
     215
    ],
    "objetivo": [
     106,
     166,
     216
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     37,
     60,
     50
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ],
    "objetivo": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     177,
     167,
     98
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     178,
     24,
     38
    ],
    "objetivo": [
     179,
     24,
     39
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ],
    "objetivo": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     44,
     129,
     218
    ],
    "objetivo": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     172,
     185
    ],
    "objetivo": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     233,
     33
    ],
    "objetivo": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     121,
     32,
     51
    ],
    "objetivo": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     72,
     52
    ],
    "objetivo": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     45,
     187
    ],
    "objetivo": [
     17,
     46,
     188
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     111,
     28,
     172
    ],
    "objetivo": [
     111,
     28,
     174
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ],
    "objetivo": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 72.7,
    "medio": [
     45,
     215,
     182
    ],
    "objetivo": [
     96,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ],
    "objetivo": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ],
    "objetivo": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     163,
     108,
     29
    ],
    "objetivo": [
     19,
     57,
     64
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     73,
     48,
     127
    ],
    "objetivo": [
     72,
     47,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     158,
     177,
     229
    ],
    "objetivo": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ],
    "objetivo": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 94.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 151.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     84,
     173,
     53
    ]
   }
  },
  "teseo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     118,
     17
    ],
    "objetivo": [
     185,
     118,
     17
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     50,
     172
    ],
    "objetivo": [
     221,
     50,
     172
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     93,
     34
    ],
    "objetivo": [
     76,
     93,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     141,
     188
    ],
    "objetivo": [
     193,
     141,
     188
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     231,
     76
    ],
    "objetivo": [
     62,
     231,
     76
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     20,
     129
    ],
    "objetivo": [
     77,
     20,
     129
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     60,
     62
    ],
    "objetivo": [
     238,
     60,
     62
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     23,
     41
    ],
    "objetivo": [
     86,
     23,
     41
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     121,
     160
    ],
    "objetivo": [
     25,
     121,
     160
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     216,
     211,
     122
    ],
    "objetivo": [
     216,
     211,
     122
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     210,
     121
    ],
    "objetivo": [
     215,
     210,
     121
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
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
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     92,
     195,
     164
    ],
    "objetivo": [
     92,
     195,
     164
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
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
     224,
     173,
     115
    ],
    "objetivo": [
     224,
     173,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     87,
     227
    ],
    "objetivo": [
     217,
     87,
     227
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     99,
     38
    ],
    "objetivo": [
     16,
     99,
     38
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     95,
     113,
     193
    ],
    "objetivo": [
     95,
     113,
     193
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     75,
     75
    ],
    "objetivo": [
     75,
     75,
     75
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     183,
     46
    ],
    "objetivo": [
     52,
     183,
     46
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     38,
     212
    ],
    "objetivo": [
     177,
     38,
     212
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     52,
     42
    ],
    "objetivo": [
     124,
     52,
     42
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     148,
     45
    ],
    "objetivo": [
     222,
     148,
     45
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     205,
     182
    ],
    "objetivo": [
     149,
     205,
     182
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     64,
     89
    ],
    "objetivo": [
     206,
     64,
     89
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     31,
     143
    ],
    "objetivo": [
     214,
     31,
     143
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     31,
     166
    ],
    "objetivo": [
     42,
     31,
     166
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     141,
     20
    ],
    "objetivo": [
     227,
     141,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     209,
     109
    ],
    "objetivo": [
     54,
     209,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     54,
     88
    ],
    "objetivo": [
     87,
     54,
     88
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     145,
     223
    ],
    "objetivo": [
     171,
     145,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     91,
     45,
     184
    ],
    "objetivo": [
     91,
     45,
     184
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     172,
     109
    ],
    "objetivo": [
     47,
     172,
     109
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     210,
     131
    ],
    "objetivo": [
     222,
     210,
     131
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     69,
     78,
     78
    ],
    "objetivo": [
     69,
     78,
     78
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     163,
     155
    ],
    "objetivo": [
     51,
     162,
     155
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     175,
     56
    ],
    "objetivo": [
     21,
     175,
     56
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     162,
     179,
     71
    ],
    "objetivo": [
     162,
     179,
     71
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     61,
     184
    ],
    "objetivo": [
     174,
     61,
     184
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     184,
     66
    ],
    "objetivo": [
     174,
     184,
     66
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     212,
     29
    ],
    "objetivo": [
     195,
     212,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     233,
     107
    ],
    "objetivo": [
     209,
     233,
     107
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     175,
     66
    ],
    "objetivo": [
     57,
     175,
     66
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     134,
     75
    ],
    "objetivo": [
     238,
     134,
     75
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     73,
     55
    ],
    "objetivo": [
     61,
     73,
     55
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     19,
     133
    ],
    "objetivo": [
     189,
     19,
     133
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     129,
     42
    ],
    "objetivo": [
     234,
     129,
     42
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     62,
     137
    ],
    "objetivo": [
     64,
     62,
     137
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     28,
     214
    ],
    "objetivo": [
     62,
     28,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     75,
     208
    ],
    "objetivo": [
     204,
     75,
     208
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     66,
     182
    ],
    "objetivo": [
     46,
     66,
     182
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     47,
     201
    ],
    "objetivo": [
     23,
     47,
     201
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     206,
     55
    ],
    "objetivo": [
     51,
     206,
     55
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     117
    ],
    "objetivo": [
     29,
     32,
     117
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     143,
     32,
     85
    ],
    "objetivo": [
     142,
     30,
     84
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     120,
     236,
     88
    ],
    "objetivo": [
     119,
     236,
     87
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     45,
     218
    ],
    "objetivo": [
     105,
     45,
     218
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     179,
     55
    ],
    "objetivo": [
     148,
     179,
     55
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     138,
     232
    ],
    "objetivo": [
     163,
     138,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     163,
     207
    ],
    "objetivo": [
     220,
     163,
     207
    ]
   }
  },
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     188,
     171
    ],
    "objetivo": [
     78,
     188,
     171
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     108,
     93
    ],
    "objetivo": [
     216,
     108,
     93
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     138,
     25
    ],
    "objetivo": [
     15,
     138,
     25
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     210,
     42
    ],
    "objetivo": [
     232,
     210,
     42
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     65,
     67
    ],
    "objetivo": [
     109,
     65,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     50,
     77
    ],
    "objetivo": [
     192,
     50,
     77
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     96,
     227
    ],
    "objetivo": [
     152,
     96,
     227
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     231,
     21
    ],
    "objetivo": [
     163,
     231,
     21
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     202,
     197
    ],
    "objetivo": [
     197,
     202,
     197
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     201,
     88
    ],
    "objetivo": [
     44,
     201,
     88
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     194,
     194,
     194
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     202,
     88
    ],
    "objetivo": [
     44,
     202,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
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
    "dif": 0.3,
    "medio": [
     101,
     196,
     81
    ],
    "objetivo": [
     101,
     196,
     81
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
     40,
     238,
     115
    ],
    "objetivo": [
     40,
     238,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     185,
     152
    ],
    "objetivo": [
     204,
     185,
     152
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     217,
     114
    ],
    "objetivo": [
     183,
     217,
     114
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     134,
     81,
     174
    ],
    "objetivo": [
     134,
     81,
     174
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     138,
     81
    ],
    "objetivo": [
     225,
     138,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     21,
     156
    ],
    "objetivo": [
     45,
     21,
     156
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     35,
     180
    ],
    "objetivo": [
     79,
     35,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     80,
     59
    ],
    "objetivo": [
     83,
     80,
     59
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     22,
     81
    ],
    "objetivo": [
     106,
     22,
     81
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     21,
     66
    ],
    "objetivo": [
     150,
     21,
     66
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     177,
     24
    ],
    "objetivo": [
     185,
     177,
     24
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     164,
     41
    ],
    "objetivo": [
     192,
     164,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     215
    ],
    "objetivo": [
     217,
     137,
     215
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     177,
     112
    ],
    "objetivo": [
     201,
     177,
     112
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     54,
     44
    ],
    "objetivo": [
     53,
     54,
     44
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     49,
     82
    ],
    "objetivo": [
     110,
     49,
     82
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     63,
     25
    ],
    "objetivo": [
     238,
     63,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     152,
     42
    ],
    "objetivo": [
     159,
     152,
     42
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     213,
     167
    ],
    "objetivo": [
     196,
     213,
     167
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     218,
     94,
     116
    ],
    "objetivo": [
     218,
     94,
     116
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     136,
     97
    ],
    "objetivo": [
     227,
     136,
     97
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     45,
     155
    ],
    "objetivo": [
     40,
     45,
     155
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     98,
     68,
     176
    ],
    "objetivo": [
     98,
     68,
     176
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     227,
     203
    ],
    "objetivo": [
     175,
     226,
     203
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     219,
     162
    ],
    "objetivo": [
     140,
     219,
     162
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     224,
     60
    ],
    "objetivo": [
     213,
     224,
     60
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     217,
     25
    ],
    "objetivo": [
     212,
     217,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     67,
     26
    ],
    "objetivo": [
     87,
     67,
     26
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     16,
     29
    ],
    "objetivo": [
     207,
     16,
     29
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     122,
     79
    ],
    "objetivo": [
     22,
     122,
     79
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     67,
     23
    ],
    "objetivo": [
     163,
     67,
     23
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     224,
     199
    ],
    "objetivo": [
     132,
     224,
     199
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     167,
     102
    ],
    "objetivo": [
     210,
     167,
     102
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     22,
     72
    ],
    "objetivo": [
     83,
     22,
     72
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     200,
     198
    ],
    "objetivo": [
     221,
     200,
     198
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     190,
     231
    ],
    "objetivo": [
     123,
     190,
     231
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     76,
     191
    ],
    "objetivo": [
     186,
     76,
     191
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     234,
     233
    ],
    "objetivo": [
     92,
     234,
     233
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     50
    ],
    "objetivo": [
     109,
     16,
     50
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     45,
     165
    ],
    "objetivo": [
     145,
     45,
     165
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     80,
     62
    ],
    "objetivo": [
     35,
     80,
     62
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     226,
     195
    ],
    "objetivo": [
     29,
     226,
     195
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     75,
     220
    ],
    "objetivo": [
     83,
     75,
     220
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     232
    ],
    "objetivo": [
     43,
     187,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     205,
     89
    ],
    "objetivo": [
     204,
     205,
     89
    ]
   }
  },
  "reader-core": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ],
    "objetivo": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     46,
     229
    ],
    "objetivo": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ],
    "objetivo": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ],
    "objetivo": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ],
    "objetivo": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ],
    "objetivo": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ],
    "objetivo": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     124,
     70,
     204
    ],
    "objetivo": [
     124,
     71,
     204
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     123,
     71,
     204
    ],
    "objetivo": [
     123,
     71,
     204
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ],
    "objetivo": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     119,
     35
    ],
    "objetivo": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     203,
     237
    ],
    "objetivo": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     52,
     22
    ],
    "objetivo": [
     140,
     52,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     181,
     209
    ],
    "objetivo": [
     226,
     181,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ],
    "objetivo": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ],
    "objetivo": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ],
    "objetivo": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ],
    "objetivo": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ],
    "objetivo": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ],
    "objetivo": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     174,
     177
    ],
    "objetivo": [
     168,
     174,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     89,
     188,
     91
    ],
    "objetivo": [
     88,
     188,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     59,
     104,
     52
    ],
    "objetivo": [
     58,
     104,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     46,
     71
    ],
    "objetivo": [
     140,
     46,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     107,
     166,
     216
    ],
    "objetivo": [
     106,
     166,
     216
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ],
    "objetivo": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     24,
     39
    ],
    "objetivo": [
     179,
     24,
     39
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ],
    "objetivo": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     130,
     219
    ],
    "objetivo": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     172,
     186
    ],
    "objetivo": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     233,
     34
    ],
    "objetivo": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     33,
     51
    ],
    "objetivo": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     73,
     53
    ],
    "objetivo": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     46,
     188
    ],
    "objetivo": [
     17,
     46,
     188
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     111,
     28,
     174
    ],
    "objetivo": [
     111,
     28,
     174
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ],
    "objetivo": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     182,
     48
    ],
    "objetivo": [
     96,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ],
    "objetivo": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ],
    "objetivo": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     57,
     64
    ],
    "objetivo": [
     19,
     57,
     64
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     48,
     127
    ],
    "objetivo": [
     72,
     47,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     177,
     229
    ],
    "objetivo": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ],
    "objetivo": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     203,
     228
    ],
    "objetivo": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     173,
     53
    ],
    "objetivo": [
     84,
     173,
     53
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ],
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ],
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     84,
     70
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     61,
     51
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     62
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ],
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ],
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     144,
     191,
     29
    ],
    "objetivo": [
     144,
     191,
     29
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     180,
     81
    ],
    "objetivo": [
     24,
     180,
     81
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     133,
     232
    ],
    "objetivo": [
     221,
     133,
     232
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     225,
     195
    ],
    "objetivo": [
     148,
     225,
     195
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     180,
     198
    ],
    "objetivo": [
     82,
     180,
     198
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     50,
     111
    ],
    "objetivo": [
     193,
     50,
     111
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     113,
     23,
     150
    ],
    "objetivo": [
     113,
     23,
     150
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     22,
     90
    ],
    "objetivo": [
     159,
     22,
     90
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     83,
     214
    ],
    "objetivo": [
     132,
     83,
     214
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     105,
     46,
     168
    ],
    "objetivo": [
     105,
     46,
     168
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     103,
     45,
     169
    ],
    "objetivo": [
     103,
     45,
     169
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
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
    "dif": 0.3,
    "medio": [
     96,
     200,
     84
    ],
    "objetivo": [
     96,
     200,
     84
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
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
     59,
     185,
     114
    ],
    "objetivo": [
     59,
     185,
     114
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     16,
     97
    ],
    "objetivo": [
     25,
     16,
     97
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     196,
     236
    ],
    "objetivo": [
     77,
     196,
     236
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     141,
     75,
     82
    ],
    "objetivo": [
     141,
     75,
     82
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     201
    ],
    "objetivo": [
     201,
     201,
     201
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     159,
     209
    ],
    "objetivo": [
     224,
     159,
     209
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     177,
     182
    ],
    "objetivo": [
     227,
     177,
     182
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     27,
     72
    ],
    "objetivo": [
     159,
     27,
     72
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     49,
     185
    ],
    "objetivo": [
     18,
     49,
     185
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     201,
     101
    ],
    "objetivo": [
     237,
     201,
     101
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     202,
     217
    ],
    "objetivo": [
     173,
     202,
     217
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     183,
     181
    ],
    "objetivo": [
     88,
     183,
     181
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     67,
     41
    ],
    "objetivo": [
     184,
     67,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     237,
     169
    ],
    "objetivo": [
     194,
     237,
     169
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     169,
     201
    ],
    "objetivo": [
     204,
     169,
     201
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     21,
     124
    ],
    "objetivo": [
     33,
     21,
     124
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     190,
     144
    ],
    "objetivo": [
     188,
     190,
     144
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     79,
     235
    ],
    "objetivo": [
     217,
     79,
     235
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     176,
     38
    ],
    "objetivo": [
     120,
     176,
     38
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     184,
     188
    ],
    "objetivo": [
     159,
     184,
     188
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     206,
     53,
     119
    ],
    "objetivo": [
     206,
     53,
     119
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     92,
     91,
     67
    ],
    "objetivo": [
     92,
     90,
     67
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     59,
     39
    ],
    "objetivo": [
     214,
     59,
     39
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     38,
     146
    ],
    "objetivo": [
     162,
     38,
     146
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     166,
     83
    ],
    "objetivo": [
     68,
     166,
     83
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     60,
     50
    ],
    "objetivo": [
     200,
     60,
     50
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     130,
     204
    ],
    "objetivo": [
     185,
     130,
     204
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     231,
     223
    ],
    "objetivo": [
     35,
     231,
     223
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     66,
     96
    ],
    "objetivo": [
     205,
     66,
     96
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     121,
     192
    ],
    "objetivo": [
     32,
     121,
     192
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     165,
     80
    ],
    "objetivo": [
     25,
     165,
     80
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     219,
     45
    ],
    "objetivo": [
     132,
     219,
     45
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     151,
     37
    ],
    "objetivo": [
     92,
     151,
     37
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     102,
     70
    ],
    "objetivo": [
     76,
     102,
     70
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     94,
     207
    ],
    "objetivo": [
     63,
     94,
     207
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     223,
     108
    ],
    "objetivo": [
     166,
     223,
     108
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     210,
     50
    ],
    "objetivo": [
     74,
     210,
     50
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     169,
     196
    ],
    "objetivo": [
     27,
     169,
     196
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     113,
     182
    ],
    "objetivo": [
     42,
     113,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     232,
     183
    ],
    "objetivo": [
     128,
     232,
     183
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     139,
     50
    ],
    "objetivo": [
     70,
     139,
     50
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     86,
     197
    ],
    "objetivo": [
     155,
     86,
     197
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     74,
     239
    ],
    "objetivo": [
     79,
     74,
     239
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     48,
     198
    ],
    "objetivo": [
     106,
     48,
     198
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     206,
     226
    ],
    "objetivo": [
     126,
     206,
     226
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     48,
     221
    ],
    "objetivo": [
     84,
     48,
     221
    ]
   }
  },
  "goodhartpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ],
    "objetivo": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 80.7,
    "medio": [
     143,
     208,
     222
    ],
    "objetivo": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ],
    "objetivo": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ],
    "objetivo": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ],
    "objetivo": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ],
    "objetivo": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ],
    "objetivo": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ],
    "objetivo": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ],
    "objetivo": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     87,
     188
    ],
    "objetivo": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     201,
     90
    ],
    "objetivo": [
     96,
     201,
     89
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     66,
     66,
     66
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
     160,
     111,
     19
    ],
    "objetivo": [
     160,
     111,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     92,
     110
    ],
    "objetivo": [
     228,
     92,
     110
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ],
    "objetivo": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ],
    "objetivo": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ],
    "objetivo": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ],
    "objetivo": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ],
    "objetivo": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ],
    "objetivo": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ],
    "objetivo": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ],
    "objetivo": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ],
    "objetivo": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ],
    "objetivo": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ],
    "objetivo": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ],
    "objetivo": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     125,
     36
    ],
    "objetivo": [
     36,
     125,
     36
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ],
    "objetivo": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ],
    "objetivo": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ],
    "objetivo": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 73.3,
    "medio": [
     146,
     185,
     173
    ],
    "objetivo": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ],
    "objetivo": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     83,
     71
    ],
    "objetivo": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     216,
     96,
     152
    ],
    "objetivo": [
     37,
     61,
     51
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ],
    "objetivo": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 51.7,
    "medio": [
     178,
     167,
     99
    ],
    "objetivo": [
     88,
     195,
     62
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ],
    "objetivo": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ],
    "objetivo": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ],
    "objetivo": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ],
    "objetivo": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ],
    "objetivo": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     209,
     22,
     157
    ],
    "objetivo": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ],
    "objetivo": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ],
    "objetivo": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ],
    "objetivo": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ],
    "objetivo": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ],
    "objetivo": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ],
    "objetivo": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ],
    "objetivo": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ],
    "objetivo": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ],
    "objetivo": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ],
    "objetivo": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 35.1,
    "medio": [
     180,
     71,
     123
    ],
    "objetivo": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     19,
     208
    ],
    "objetivo": [
     87,
     19,
     208
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     210,
     25,
     72
    ]
   }
  },
  "zigzagpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     118,
     17
    ],
    "objetivo": [
     185,
     118,
     17
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     50,
     172
    ],
    "objetivo": [
     221,
     50,
     172
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     93,
     34
    ],
    "objetivo": [
     76,
     93,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     141,
     188
    ],
    "objetivo": [
     193,
     141,
     188
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     231,
     76
    ],
    "objetivo": [
     62,
     231,
     76
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     20,
     129
    ],
    "objetivo": [
     77,
     20,
     129
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     60,
     62
    ],
    "objetivo": [
     238,
     60,
     62
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     23,
     41
    ],
    "objetivo": [
     86,
     23,
     41
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     121,
     160
    ],
    "objetivo": [
     25,
     121,
     160
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     216,
     211,
     122
    ],
    "objetivo": [
     216,
     211,
     122
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     210,
     121
    ],
    "objetivo": [
     215,
     210,
     121
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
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
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     92,
     195,
     164
    ],
    "objetivo": [
     92,
     195,
     164
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     71,
     71
    ],
    "objetivo": [
     70,
     70,
     70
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
     224,
     173,
     115
    ],
    "objetivo": [
     224,
     173,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     87,
     227
    ],
    "objetivo": [
     217,
     87,
     227
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     99,
     38
    ],
    "objetivo": [
     16,
     99,
     38
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     95,
     113,
     193
    ],
    "objetivo": [
     95,
     113,
     193
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     75,
     75
    ],
    "objetivo": [
     75,
     75,
     75
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     183,
     46
    ],
    "objetivo": [
     52,
     183,
     46
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     38,
     212
    ],
    "objetivo": [
     177,
     38,
     212
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     52,
     42
    ],
    "objetivo": [
     124,
     52,
     42
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     148,
     45
    ],
    "objetivo": [
     222,
     148,
     45
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     205,
     182
    ],
    "objetivo": [
     149,
     205,
     182
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     64,
     89
    ],
    "objetivo": [
     206,
     64,
     89
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     31,
     143
    ],
    "objetivo": [
     214,
     31,
     143
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     31,
     166
    ],
    "objetivo": [
     42,
     31,
     166
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     141,
     20
    ],
    "objetivo": [
     227,
     141,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     209,
     109
    ],
    "objetivo": [
     54,
     209,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     54,
     88
    ],
    "objetivo": [
     87,
     54,
     88
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     145,
     223
    ],
    "objetivo": [
     171,
     145,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     91,
     45,
     184
    ],
    "objetivo": [
     91,
     45,
     184
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     172,
     109
    ],
    "objetivo": [
     47,
     172,
     109
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     210,
     131
    ],
    "objetivo": [
     222,
     210,
     131
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     69,
     78,
     78
    ],
    "objetivo": [
     69,
     78,
     78
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     162,
     155
    ],
    "objetivo": [
     51,
     162,
     155
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     175,
     56
    ],
    "objetivo": [
     21,
     175,
     56
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     162,
     179,
     71
    ],
    "objetivo": [
     162,
     179,
     71
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     61,
     184
    ],
    "objetivo": [
     174,
     61,
     184
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     184,
     66
    ],
    "objetivo": [
     174,
     184,
     66
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     212,
     29
    ],
    "objetivo": [
     195,
     212,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     233,
     107
    ],
    "objetivo": [
     209,
     233,
     107
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     175,
     66
    ],
    "objetivo": [
     57,
     175,
     66
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     134,
     75
    ],
    "objetivo": [
     238,
     134,
     75
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     73,
     55
    ],
    "objetivo": [
     61,
     73,
     55
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     19,
     133
    ],
    "objetivo": [
     189,
     19,
     133
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     129,
     42
    ],
    "objetivo": [
     234,
     129,
     42
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     62,
     137
    ],
    "objetivo": [
     64,
     62,
     137
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     28,
     214
    ],
    "objetivo": [
     62,
     28,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     75,
     208
    ],
    "objetivo": [
     204,
     75,
     208
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     66,
     182
    ],
    "objetivo": [
     46,
     66,
     182
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     47,
     201
    ],
    "objetivo": [
     23,
     47,
     201
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     206,
     55
    ],
    "objetivo": [
     51,
     206,
     55
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     117
    ],
    "objetivo": [
     29,
     32,
     117
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     31,
     84
    ],
    "objetivo": [
     142,
     30,
     84
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     119,
     236,
     87
    ],
    "objetivo": [
     119,
     236,
     87
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     45,
     218
    ],
    "objetivo": [
     105,
     45,
     218
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     179,
     55
    ],
    "objetivo": [
     148,
     179,
     55
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     138,
     232
    ],
    "objetivo": [
     163,
     138,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     163,
     207
    ],
    "objetivo": [
     220,
     163,
     207
    ]
   }
  },
  "legio": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     238,
     41
    ],
    "objetivo": [
     132,
     238,
     41
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     98,
     233
    ],
    "objetivo": [
     190,
     98,
     233
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     17,
     122
    ],
    "objetivo": [
     199,
     17,
     122
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     97,
     230
    ],
    "objetivo": [
     222,
     97,
     230
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     165,
     187
    ],
    "objetivo": [
     58,
     165,
     187
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     99,
     95
    ],
    "objetivo": [
     28,
     99,
     95
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     33,
     72
    ],
    "objetivo": [
     54,
     33,
     72
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     79,
     136
    ],
    "objetivo": [
     238,
     79,
     136
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     171,
     174
    ],
    "objetivo": [
     24,
     171,
     174
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     166,
     72,
     65
    ],
    "objetivo": [
     166,
     74,
     67
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     176,
     176
    ],
    "objetivo": [
     176,
     176,
     176
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     166,
     72,
     66
    ],
    "objetivo": [
     166,
     74,
     67
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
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
    "dif": 0.3,
    "medio": [
     95,
     211,
     85
    ],
    "objetivo": [
     95,
     211,
     85
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     61,
     61,
     61
    ],
    "objetivo": [
     61,
     61,
     61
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
    "dif": 0.3,
    "medio": [
     68,
     53,
     227
    ],
    "objetivo": [
     68,
     54,
     227
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     48,
     57,
     172
    ],
    "objetivo": [
     48,
     58,
     173
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     78,
     130
    ],
    "objetivo": [
     45,
     78,
     130
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     130,
     159,
     70
    ],
    "objetivo": [
     130,
     159,
     70
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     176,
     176
    ],
    "objetivo": [
     176,
     176,
     176
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     204,
     171
    ],
    "objetivo": [
     48,
     204,
     171
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     41,
     200
    ],
    "objetivo": [
     19,
     41,
     200
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     216,
     74
    ],
    "objetivo": [
     114,
     216,
     74
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     108,
     59,
     234
    ],
    "objetivo": [
     109,
     60,
     234
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     231,
     30
    ],
    "objetivo": [
     138,
     231,
     30
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     206,
     196
    ],
    "objetivo": [
     200,
     206,
     196
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     220
    ],
    "objetivo": [
     43,
     187,
     220
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     226,
     176
    ],
    "objetivo": [
     165,
     226,
     176
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     54,
     118
    ],
    "objetivo": [
     193,
     54,
     118
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     212,
     95
    ],
    "objetivo": [
     174,
     212,
     95
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     65,
     19
    ],
    "objetivo": [
     66,
     65,
     19
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     15,
     108
    ],
    "objetivo": [
     224,
     16,
     109
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     46,
     127,
     65
    ],
    "objetivo": [
     47,
     127,
     66
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     86,
     76
    ],
    "objetivo": [
     74,
     86,
     76
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     48,
     85
    ],
    "objetivo": [
     169,
     49,
     86
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     204,
     66
    ],
    "objetivo": [
     97,
     204,
     66
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 2.0,
    "medio": [
     91,
     27,
     100
    ],
    "objetivo": [
     92,
     28,
     104
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     60,
     41
    ],
    "objetivo": [
     100,
     61,
     41
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     55,
     192,
     150
    ],
    "objetivo": [
     55,
     192,
     150
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     56,
     193,
     96
    ],
    "objetivo": [
     57,
     194,
     97
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     77,
     37,
     64
    ],
    "objetivo": [
     78,
     37,
     65
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     182,
     53
    ],
    "objetivo": [
     22,
     182,
     53
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     228,
     58
    ],
    "objetivo": [
     136,
     228,
     58
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     34,
     145
    ],
    "objetivo": [
     203,
     34,
     145
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     176,
     190
    ],
    "objetivo": [
     80,
     176,
     190
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     209,
     84
    ],
    "objetivo": [
     146,
     209,
     84
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     120,
     219
    ],
    "objetivo": [
     80,
     120,
     219
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     119,
     216
    ],
    "objetivo": [
     54,
     119,
     216
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     17,
     214,
     128
    ],
    "objetivo": [
     18,
     214,
     128
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     49,
     78,
     235
    ],
    "objetivo": [
     49,
     79,
     236
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     166,
     209
    ],
    "objetivo": [
     98,
     167,
     209
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     27,
     212
    ],
    "objetivo": [
     33,
     28,
     213
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     18,
     156
    ],
    "objetivo": [
     41,
     18,
     156
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     107,
     176,
     219
    ],
    "objetivo": [
     107,
     176,
     219
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     58,
     68
    ],
    "objetivo": [
     81,
     59,
     68
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     102,
     88,
     36
    ],
    "objetivo": [
     102,
     88,
     36
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     53,
     166
    ],
    "objetivo": [
     160,
     53,
     166
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     201,
     203
    ],
    "objetivo": [
     70,
     201,
     203
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     75,
     27,
     210
    ],
    "objetivo": [
     75,
     28,
     210
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     210,
     225
    ],
    "objetivo": [
     95,
     210,
     225
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     98,
     21
    ],
    "objetivo": [
     150,
     98,
     21
    ]
   }
  },
  "solstice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     188,
     171
    ],
    "objetivo": [
     78,
     188,
     171
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     108,
     93
    ],
    "objetivo": [
     216,
     108,
     93
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     138,
     25
    ],
    "objetivo": [
     15,
     138,
     25
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     210,
     42
    ],
    "objetivo": [
     232,
     210,
     42
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     65,
     67
    ],
    "objetivo": [
     109,
     65,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     50,
     77
    ],
    "objetivo": [
     192,
     50,
     77
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     96,
     227
    ],
    "objetivo": [
     152,
     96,
     227
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     231,
     21
    ],
    "objetivo": [
     163,
     231,
     21
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     202,
     197
    ],
    "objetivo": [
     197,
     202,
     197
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     201,
     88
    ],
    "objetivo": [
     44,
     201,
     88
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     194,
     194,
     194
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     202,
     88
    ],
    "objetivo": [
     44,
     202,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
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
    "dif": 0.3,
    "medio": [
     101,
     196,
     81
    ],
    "objetivo": [
     101,
     196,
     81
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
     40,
     238,
     115
    ],
    "objetivo": [
     40,
     238,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     185,
     152
    ],
    "objetivo": [
     204,
     185,
     152
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     217,
     114
    ],
    "objetivo": [
     183,
     217,
     114
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     134,
     81,
     174
    ],
    "objetivo": [
     134,
     81,
     174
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     138,
     81
    ],
    "objetivo": [
     225,
     138,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     21,
     156
    ],
    "objetivo": [
     45,
     21,
     156
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     35,
     180
    ],
    "objetivo": [
     79,
     35,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     80,
     59
    ],
    "objetivo": [
     83,
     80,
     59
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     22,
     81
    ],
    "objetivo": [
     106,
     22,
     81
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     21,
     66
    ],
    "objetivo": [
     150,
     21,
     66
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     177,
     24
    ],
    "objetivo": [
     185,
     177,
     24
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     164,
     41
    ],
    "objetivo": [
     192,
     164,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     215
    ],
    "objetivo": [
     217,
     137,
     215
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     177,
     112
    ],
    "objetivo": [
     201,
     177,
     112
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     54,
     44
    ],
    "objetivo": [
     53,
     54,
     44
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     49,
     82
    ],
    "objetivo": [
     110,
     49,
     82
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     63,
     25
    ],
    "objetivo": [
     238,
     63,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     159,
     152,
     43
    ],
    "objetivo": [
     159,
     152,
     42
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     213,
     167
    ],
    "objetivo": [
     196,
     213,
     167
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     218,
     94,
     116
    ],
    "objetivo": [
     218,
     94,
     116
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     136,
     97
    ],
    "objetivo": [
     227,
     136,
     97
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     45,
     155
    ],
    "objetivo": [
     40,
     45,
     155
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     98,
     68,
     176
    ],
    "objetivo": [
     98,
     68,
     176
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     227,
     203
    ],
    "objetivo": [
     175,
     226,
     203
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     219,
     162
    ],
    "objetivo": [
     140,
     219,
     162
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     224,
     60
    ],
    "objetivo": [
     213,
     224,
     60
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     217,
     25
    ],
    "objetivo": [
     212,
     217,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     67,
     26
    ],
    "objetivo": [
     87,
     67,
     26
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     16,
     29
    ],
    "objetivo": [
     207,
     16,
     29
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     122,
     79
    ],
    "objetivo": [
     22,
     122,
     79
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     67,
     23
    ],
    "objetivo": [
     163,
     67,
     23
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     224,
     199
    ],
    "objetivo": [
     132,
     224,
     199
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     167,
     102
    ],
    "objetivo": [
     210,
     167,
     102
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     22,
     72
    ],
    "objetivo": [
     83,
     22,
     72
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     200,
     198
    ],
    "objetivo": [
     221,
     200,
     198
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     190,
     231
    ],
    "objetivo": [
     123,
     190,
     231
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     76,
     191
    ],
    "objetivo": [
     186,
     76,
     191
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     234,
     233
    ],
    "objetivo": [
     92,
     234,
     233
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     50
    ],
    "objetivo": [
     109,
     16,
     50
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     46,
     165
    ],
    "objetivo": [
     145,
     45,
     165
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.4,
    "medio": [
     37,
     81,
     63
    ],
    "objetivo": [
     35,
     80,
     62
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     226,
     195
    ],
    "objetivo": [
     29,
     226,
     195
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     75,
     220
    ],
    "objetivo": [
     83,
     75,
     220
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     232
    ],
    "objetivo": [
     43,
     187,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     205,
     89
    ],
    "objetivo": [
     204,
     205,
     89
    ]
   }
  },
  "corchete": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     123,
     62,
     57
    ],
    "objetivo": [
     123,
     63,
     58
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 70.0,
    "medio": [
     62,
     179,
     36
    ],
    "objetivo": [
     77,
     21,
     73
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 81.2,
    "medio": [
     104,
     74,
     115
    ],
    "objetivo": [
     164,
     206,
     166
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 39.0,
    "medio": [
     88,
     136,
     168
    ],
    "objetivo": [
     120,
     221,
     168
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     128,
     225,
     28
    ],
    "objetivo": [
     128,
     226,
     29
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     115,
     232,
     41
    ],
    "objetivo": [
     117,
     233,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     215,
     222,
     97
    ],
    "objetivo": [
     215,
     224,
     99
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     230,
     69,
     199
    ],
    "objetivo": [
     231,
     71,
     201
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     18,
     153
    ],
    "objetivo": [
     199,
     18,
     153
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     182,
     188,
     168
    ],
    "objetivo": [
     183,
     189,
     168
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     182,
     189,
     169
    ],
    "objetivo": [
     183,
     189,
     169
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 50.5,
    "medio": [
     124,
     124,
     124
    ],
    "objetivo": [
     175,
     175,
     175
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     96,
     196,
     93
    ],
    "objetivo": [
     96,
     196,
     93
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     181,
     181
    ],
    "objetivo": [
     181,
     181,
     181
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.32,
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
    "dif": 0.32,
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
    "dif": 0.32,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 123.3,
    "medio": [
     23,
     255,
     62
    ],
    "objetivo": [
     23,
     62,
     239
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 115.0,
    "medio": [
     255,
     201,
     255
    ],
    "objetivo": [
     31,
     134,
     201
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     67,
     108
    ],
    "objetivo": [
     217,
     67,
     108
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 51.4,
    "medio": [
     25,
     196,
     62
    ],
    "objetivo": [
     74,
     120,
     90
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     233,
     178
    ],
    "objetivo": [
     188,
     233,
     178
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     36,
     29
    ],
    "objetivo": [
     85,
     36,
     29
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     192,
     79
    ],
    "objetivo": [
     18,
     192,
     79
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     92,
     215,
     52
    ],
    "objetivo": [
     214,
     184,
     156
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     217,
     49
    ],
    "objetivo": [
     27,
     217,
     49
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     201,
     46
    ],
    "objetivo": [
     36,
     201,
     46
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     203,
     176
    ],
    "objetivo": [
     73,
     203,
     176
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     30,
     73
    ],
    "objetivo": [
     180,
     30,
     73
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     221,
     151
    ],
    "objetivo": [
     163,
     221,
     151
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     29,
     38,
     114
    ],
    "objetivo": [
     29,
     39,
     115
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     115,
     37,
     48
    ],
    "objetivo": [
     115,
     37,
     49
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 53.7,
    "medio": [
     54,
     74,
     86
    ],
    "objetivo": [
     30,
     161,
     136
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     62,
     171
    ],
    "objetivo": [
     65,
     62,
     171
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     184,
     93,
     76
    ],
    "objetivo": [
     183,
     94,
     78
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 46.0,
    "medio": [
     77,
     47,
     58
    ],
    "objetivo": [
     54,
     28,
     154
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 51.2,
    "medio": [
     136,
     140,
     104
    ],
    "objetivo": [
     74,
     107,
     46
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     176,
     118,
     65
    ],
    "objetivo": [
     220,
     108,
     104
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     44,
     97,
     16
    ],
    "objetivo": [
     46,
     98,
     17
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.7,
    "medio": [
     38,
     26,
     217
    ],
    "objetivo": [
     61,
     82,
     165
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 46.3,
    "medio": [
     218,
     124,
     100
    ],
    "objetivo": [
     209,
     174,
     180
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     67,
     41
    ],
    "objetivo": [
     189,
     67,
     43
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     191,
     31,
     118
    ],
    "objetivo": [
     193,
     31,
     119
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     118,
     99,
     230
    ],
    "objetivo": [
     119,
     101,
     231
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     23,
     159,
     156
    ],
    "objetivo": [
     23,
     159,
     157
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     171,
     194,
     179
    ],
    "objetivo": [
     171,
     196,
     180
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 78.0,
    "medio": [
     176,
     97,
     205
    ],
    "objetivo": [
     191,
     144,
     33
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 177.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     51,
     123,
     58
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 46.5,
    "medio": [
     126,
     131,
     123
    ],
    "objetivo": [
     191,
     171,
     89
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     189,
     46,
     146
    ],
    "objetivo": [
     188,
     48,
     152
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 91.0,
    "medio": [
     97,
     189,
     210
    ],
    "objetivo": [
     190,
     220,
     61
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     199,
     191,
     97
    ],
    "objetivo": [
     201,
     193,
     98
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     92,
     52,
     23
    ],
    "objetivo": [
     92,
     51,
     25
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     177,
     48
    ],
    "objetivo": [
     42,
     177,
     48
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     28,
     237,
     181
    ],
    "objetivo": [
     29,
     239,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 174.7,
    "medio": [
     207,
     36,
     33
    ],
    "objetivo": [
     15,
     213,
     188
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     220,
     144,
     86
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     137,
     222
    ],
    "objetivo": [
     92,
     137,
     222
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     48,
     87,
     235
    ],
    "objetivo": [
     49,
     88,
     237
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     57,
     72,
     41
    ],
    "objetivo": [
     57,
     73,
     43
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 198.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     36,
     114,
     20
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     199,
     38,
     162
    ]
   }
  },
  "thorpedf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     50,
     230
    ],
    "objetivo": [
     114,
     50,
     230
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     74,
     236
    ],
    "objetivo": [
     165,
     74,
     236
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 135.0,
    "medio": [
     229,
     216,
     84
    ],
    "objetivo": [
     37,
     150,
     231
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     240,
     29,
     127
    ],
    "objetivo": [
     227,
     169,
     207
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     235,
     150
    ],
    "objetivo": [
     208,
     235,
     150
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     193,
     91
    ],
    "objetivo": [
     223,
     193,
     91
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     230,
     218
    ],
    "objetivo": [
     135,
     230,
     218
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     50,
     231
    ],
    "objetivo": [
     236,
     50,
     231
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     81,
     29
    ],
    "objetivo": [
     136,
     81,
     29
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     29,
     110,
     91
    ],
    "objetivo": [
     29,
     109,
     91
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
    "dif": 0.2,
    "medio": [
     29,
     106,
     88
    ],
    "objetivo": [
     29,
     106,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 86.0,
    "medio": [
     118,
     118,
     118
    ],
    "objetivo": [
     204,
     204,
     204
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     190,
     175
    ],
    "objetivo": [
     94,
     190,
     175
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
   "jbig2_generica": {
    "clase": "mal",
    "dif": 12.44,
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
    "dif": 12.44,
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
    "dif": 12.44,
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
     182,
     211,
     24
    ],
    "objetivo": [
     182,
     211,
     24
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     141
    ],
    "objetivo": [
     56,
     56,
     141
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     177,
     93
    ],
    "objetivo": [
     60,
     177,
     93
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     80,
     143,
     92
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     74,
     209
    ],
    "objetivo": [
     92,
     74,
     209
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     117
    ],
    "objetivo": [
     157,
     18,
     117
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     216,
     90
    ],
    "objetivo": [
     190,
     216,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     117,
     18
    ],
    "objetivo": [
     47,
     117,
     18
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     20,
     40
    ],
    "objetivo": [
     129,
     20,
     40
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     83,
     174
    ],
    "objetivo": [
     54,
     83,
     174
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     191,
     112
    ],
    "objetivo": [
     230,
     191,
     112
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     147,
     26
    ],
    "objetivo": [
     98,
     147,
     26
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     212,
     63
    ],
    "objetivo": [
     186,
     212,
     63
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     62,
     170
    ],
    "objetivo": [
     84,
     62,
     170
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     85,
     18
    ],
    "objetivo": [
     82,
     85,
     18
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 25.0,
    "medio": [
     25,
     126,
     233
    ],
    "objetivo": [
     77,
     117,
     219
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     205,
     90
    ],
    "objetivo": [
     228,
     205,
     90
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     156,
     70
    ],
    "objetivo": [
     184,
     156,
     70
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     70,
     69
    ],
    "objetivo": [
     98,
     70,
     69
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     76,
     77
    ],
    "objetivo": [
     82,
     76,
     77
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     177,
     144
    ],
    "objetivo": [
     46,
     177,
     144
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     20,
     83
    ],
    "objetivo": [
     103,
     20,
     83
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     139,
     198,
     184
    ],
    "objetivo": [
     139,
     198,
     184
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     60,
     147
    ],
    "objetivo": [
     190,
     60,
     147
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     182,
     180
    ],
    "objetivo": [
     62,
     182,
     180
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     235,
     195
    ],
    "objetivo": [
     112,
     235,
     195
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     178,
     19
    ],
    "objetivo": [
     63,
     178,
     19
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     147,
     88
    ],
    "objetivo": [
     235,
     147,
     88
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     104,
     25
    ],
    "objetivo": [
     158,
     104,
     25
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     219,
     156
    ],
    "objetivo": [
     172,
     219,
     156
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     46,
     43
    ],
    "objetivo": [
     200,
     46,
     43
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     16,
     235
    ],
    "objetivo": [
     151,
     16,
     235
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     54,
     136,
     184
    ],
    "objetivo": [
     54,
     136,
     184
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 59.7,
    "medio": [
     148,
     124,
     122
    ],
    "objetivo": [
     128,
     190,
     30
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     216,
     71
    ],
    "objetivo": [
     16,
     216,
     71
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     139,
     40
    ],
    "objetivo": [
     164,
     139,
     40
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     200,
     86
    ],
    "objetivo": [
     55,
     200,
     86
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     236,
     24
    ],
    "objetivo": [
     67,
     236,
     24
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     200,
     49
    ],
    "objetivo": [
     31,
     200,
     49
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     32,
     101,
     197
    ],
    "objetivo": [
     31,
     100,
     197
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     87,
     45
    ],
    "objetivo": [
     150,
     87,
     45
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     219,
     209
    ],
    "objetivo": [
     49,
     219,
     209
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     22,
     132
    ],
    "objetivo": [
     172,
     22,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     32,
     231
    ],
    "objetivo": [
     123,
     32,
     231
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     114,
     166
    ],
    "objetivo": [
     229,
     114,
     166
    ]
   }
  },
  "bloodpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     104,
     191
    ],
    "objetivo": [
     204,
     104,
     191
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     183,
     45
    ],
    "objetivo": [
     215,
     183,
     45
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     17,
     226
    ],
    "objetivo": [
     199,
     17,
     226
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 170.3,
    "medio": [
     54,
     16,
     239
    ],
    "objetivo": [
     215,
     208,
     81
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     187,
     108
    ],
    "objetivo": [
     44,
     187,
     108
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     48,
     105
    ],
    "objetivo": [
     17,
     48,
     105
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     83,
     92
    ],
    "objetivo": [
     25,
     83,
     92
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     109,
     168
    ],
    "objetivo": [
     15,
     109,
     168
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     218,
     163
    ],
    "objetivo": [
     227,
     218,
     163
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     207,
     56
    ],
    "objetivo": [
     72,
     207,
     56
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     66,
     66
    ],
    "objetivo": [
     66,
     66,
     66
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     209,
     52
    ],
    "objetivo": [
     70,
     209,
     52
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     177,
     177,
     177
    ],
    "objetivo": [
     177,
     177,
     177
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     97,
     196,
     74
    ],
    "objetivo": [
     97,
     197,
     74
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     81,
     81,
     81
    ],
    "objetivo": [
     82,
     82,
     82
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
     105,
     236,
     146
    ],
    "objetivo": [
     105,
     236,
     146
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     196,
     39
    ],
    "objetivo": [
     147,
     196,
     39
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     222,
     236
    ],
    "objetivo": [
     87,
     222,
     236
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     134,
     200,
     68
    ],
    "objetivo": [
     134,
     200,
     68
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     187,
     187
    ],
    "objetivo": [
     187,
     187,
     187
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     118,
     20,
     221
    ],
    "objetivo": [
     118,
     20,
     221
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     119,
     22
    ],
    "objetivo": [
     229,
     119,
     22
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     212,
     127
    ],
    "objetivo": [
     198,
     212,
     127
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     24,
     76
    ],
    "objetivo": [
     179,
     24,
     76
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     214,
     146
    ],
    "objetivo": [
     28,
     214,
     146
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     48,
     91
    ],
    "objetivo": [
     211,
     48,
     91
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     172,
     215
    ],
    "objetivo": [
     172,
     172,
     215
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     49,
     108
    ],
    "objetivo": [
     170,
     49,
     108
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     187,
     212
    ],
    "objetivo": [
     17,
     187,
     212
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     65,
     98
    ],
    "objetivo": [
     170,
     65,
     98
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     10,
     92
    ],
    "objetivo": [
     51,
     10,
     92
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     87,
     124,
     159
    ],
    "objetivo": [
     207,
     137,
     62
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     28,
     97
    ],
    "objetivo": [
     208,
     28,
     97
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     100,
     186
    ],
    "objetivo": [
     70,
     100,
     186
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     79,
     52
    ],
    "objetivo": [
     220,
     79,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     66,
     161
    ],
    "objetivo": [
     63,
     66,
     161
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     119,
     215,
     63
    ],
    "objetivo": [
     120,
     215,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     9,
     20
    ],
    "objetivo": [
     175,
     9,
     20
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     146,
     167
    ],
    "objetivo": [
     207,
     146,
     167
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     91,
     171
    ],
    "objetivo": [
     54,
     91,
     171
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     16,
     184
    ],
    "objetivo": [
     46,
     16,
     184
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     220,
     32
    ],
    "objetivo": [
     90,
     220,
     32
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     208,
     178
    ],
    "objetivo": [
     97,
     208,
     178
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     81,
     41
    ],
    "objetivo": [
     152,
     81,
     41
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     172,
     206
    ],
    "objetivo": [
     40,
     172,
     206
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     238,
     48
    ],
    "objetivo": [
     195,
     238,
     48
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     148,
     35
    ],
    "objetivo": [
     166,
     148,
     35
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     41,
     154
    ],
    "objetivo": [
     22,
     41,
     154
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     62,
     72,
     223
    ],
    "objetivo": [
     62,
     72,
     223
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 49.2,
    "medio": [
     147,
     229,
     140
    ],
    "objetivo": [
     95,
     238,
     226
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     17,
     199
    ],
    "objetivo": [
     18,
     17,
     199
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     34,
     125
    ],
    "objetivo": [
     219,
     34,
     125
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     235,
     55
    ],
    "objetivo": [
     171,
     235,
     55
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     101,
     203
    ],
    "objetivo": [
     33,
     101,
     203
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     38,
     236
    ],
    "objetivo": [
     26,
     38,
     236
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     144,
     205,
     178
    ],
    "objetivo": [
     144,
     205,
     178
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     218,
     190
    ],
    "objetivo": [
     82,
     218,
     190
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     60,
     194
    ],
    "objetivo": [
     21,
     60,
     194
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     18,
     145
    ],
    "objetivo": [
     214,
     18,
     145
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     229,
     89
    ],
    "objetivo": [
     185,
     229,
     89
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     91,
     62
    ],
    "objetivo": [
     18,
     91,
     62
    ]
   }
  },
  "cobolpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     114,
     223
    ],
    "objetivo": [
     155,
     114,
     223
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     105,
     191
    ],
    "objetivo": [
     76,
     105,
     191
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     136,
     228
    ],
    "objetivo": [
     82,
     136,
     228
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     223,
     129
    ],
    "objetivo": [
     194,
     223,
     129
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     205,
     235
    ],
    "objetivo": [
     106,
     205,
     235
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     46,
     56
    ],
    "objetivo": [
     208,
     46,
     56
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     44,
     203
    ],
    "objetivo": [
     42,
     44,
     203
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     34,
     215
    ],
    "objetivo": [
     227,
     34,
     215
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     144,
     157
    ],
    "objetivo": [
     36,
     144,
     157
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     69,
     57
    ],
    "objetivo": [
     178,
     69,
     57
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     204,
     204
    ],
    "objetivo": [
     204,
     204,
     204
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     178,
     69,
     57
    ],
    "objetivo": [
     178,
     69,
     57
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     210,
     210
    ],
    "objetivo": [
     210,
     210,
     210
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     195,
     74
    ],
    "objetivo": [
     90,
     195,
     74
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     68,
     68,
     68
    ],
    "objetivo": [
     68,
     68,
     68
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
     201,
     86,
     104
    ],
    "objetivo": [
     201,
     86,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     174,
     65
    ],
    "objetivo": [
     89,
     174,
     65
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     35,
     24
    ],
    "objetivo": [
     106,
     35,
     24
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     77,
     155
    ],
    "objetivo": [
     85,
     77,
     155
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     82,
     236
    ],
    "objetivo": [
     58,
     82,
     236
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     158,
     44
    ],
    "objetivo": [
     86,
     158,
     44
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     90,
     148
    ],
    "objetivo": [
     43,
     90,
     148
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     230,
     178
    ],
    "objetivo": [
     36,
     230,
     178
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     218,
     166
    ],
    "objetivo": [
     39,
     218,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     154,
     177
    ],
    "objetivo": [
     18,
     154,
     177
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     63,
     239
    ],
    "objetivo": [
     163,
     63,
     239
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     174,
     190
    ],
    "objetivo": [
     205,
     174,
     190
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     192,
     117
    ],
    "objetivo": [
     49,
     192,
     117
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     60,
     117
    ],
    "objetivo": [
     71,
     60,
     117
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     10,
     66,
     86
    ],
    "objetivo": [
     10,
     66,
     86
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     199,
     163
    ],
    "objetivo": [
     182,
     199,
     163
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     225,
     157
    ],
    "objetivo": [
     221,
     225,
     157
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     159,
     171
    ],
    "objetivo": [
     200,
     160,
     171
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     107,
     25
    ],
    "objetivo": [
     198,
     107,
     25
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     53,
     183
    ],
    "objetivo": [
     164,
     53,
     183
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     166,
     175
    ],
    "objetivo": [
     210,
     166,
     175
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     71,
     108
    ],
    "objetivo": [
     23,
     71,
     108
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     192,
     89,
     46
    ],
    "objetivo": [
     192,
     89,
     46
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     174,
     207
    ],
    "objetivo": [
     100,
     174,
     207
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     238,
     91
    ],
    "objetivo": [
     218,
     238,
     91
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     96,
     198
    ],
    "objetivo": [
     44,
     96,
     198
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     238,
     154
    ],
    "objetivo": [
     154,
     238,
     154
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     19,
     223
    ],
    "objetivo": [
     235,
     19,
     223
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     41,
     183
    ],
    "objetivo": [
     128,
     41,
     183
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     27,
     175
    ],
    "objetivo": [
     84,
     27,
     175
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     136,
     60
    ],
    "objetivo": [
     210,
     136,
     60
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     171,
     96
    ],
    "objetivo": [
     62,
     171,
     96
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     46,
     114,
     80
    ],
    "objetivo": [
     46,
     114,
     80
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     212,
     216
    ],
    "objetivo": [
     15,
     212,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     232,
     57
    ],
    "objetivo": [
     154,
     232,
     57
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     214,
     229
    ],
    "objetivo": [
     145,
     214,
     229
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     192,
     29
    ],
    "objetivo": [
     130,
     192,
     29
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     179,
     213
    ],
    "objetivo": [
     15,
     179,
     213
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     179,
     232
    ],
    "objetivo": [
     129,
     179,
     232
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     78,
     80,
     200
    ],
    "objetivo": [
     77,
     79,
     200
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     71,
     42,
     210
    ],
    "objetivo": [
     70,
     41,
     210
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     74,
     105
    ],
    "objetivo": [
     47,
     74,
     105
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     143,
     188
    ],
    "objetivo": [
     229,
     143,
     188
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     230,
     172
    ],
    "objetivo": [
     88,
     230,
     172
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     64,
     28
    ],
    "objetivo": [
     178,
     64,
     28
    ]
   }
  },
  "colibri": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     20,
     200
    ],
    "objetivo": [
     164,
     20,
     200
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     224,
     49
    ],
    "objetivo": [
     212,
     224,
     49
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     154,
     233
    ],
    "objetivo": [
     64,
     154,
     233
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     30,
     240
    ],
    "objetivo": [
     109,
     30,
     240
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     162,
     21
    ],
    "objetivo": [
     111,
     162,
     21
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     67,
     185
    ],
    "objetivo": [
     45,
     67,
     185
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     238,
     70
    ],
    "objetivo": [
     80,
     238,
     70
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     211,
     69
    ],
    "objetivo": [
     33,
     211,
     69
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     236,
     217
    ],
    "objetivo": [
     130,
     236,
     217
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     34,
     199
    ],
    "objetivo": [
     142,
     34,
     199
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     33,
     201
    ],
    "objetivo": [
     141,
     33,
     200
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     199,
     199
    ],
    "objetivo": [
     199,
     199,
     199
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     217,
     132,
     171
    ],
    "objetivo": [
     217,
     133,
     171
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.2,
    "medio": [
     183,
     183,
     184
    ],
    "objetivo": [
     181,
     181,
     181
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
     137,
     47,
     47
    ],
    "objetivo": [
     137,
     47,
     47
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     58,
     197
    ],
    "objetivo": [
     206,
     58,
     197
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     130,
     189
    ],
    "objetivo": [
     29,
     130,
     189
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     104,
     76,
     170
    ],
    "objetivo": [
     104,
     76,
     170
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     82
    ],
    "objetivo": [
     68,
     232,
     82
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     101,
     110
    ],
    "objetivo": [
     35,
     101,
     110
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     66,
     122
    ],
    "objetivo": [
     235,
     66,
     122
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     228,
     43
    ],
    "objetivo": [
     71,
     228,
     43
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     119,
     216
    ],
    "objetivo": [
     205,
     119,
     216
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     72,
     43
    ],
    "objetivo": [
     95,
     72,
     43
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     26,
     184
    ],
    "objetivo": [
     191,
     26,
     184
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     49,
     47,
     212
    ],
    "objetivo": [
     49,
     47,
     212
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     34,
     109
    ],
    "objetivo": [
     194,
     34,
     109
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     214,
     179
    ],
    "objetivo": [
     134,
     214,
     178
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     14,
     66
    ],
    "objetivo": [
     128,
     14,
     66
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     116,
     75
    ],
    "objetivo": [
     204,
     116,
     75
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     166,
     82
    ],
    "objetivo": [
     193,
     166,
     82
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     105,
     178,
     197
    ],
    "objetivo": [
     105,
     177,
     197
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     163,
     49
    ],
    "objetivo": [
     150,
     163,
     49
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     159,
     83,
     26
    ],
    "objetivo": [
     159,
     83,
     26
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     28,
     95
    ],
    "objetivo": [
     150,
     28,
     95
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     89,
     13
    ],
    "objetivo": [
     94,
     89,
     13
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     134,
     192,
     58
    ],
    "objetivo": [
     134,
     192,
     58
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     142,
     190,
     234
    ],
    "objetivo": [
     141,
     189,
     234
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     63,
     89
    ],
    "objetivo": [
     230,
     63,
     89
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     181,
     129
    ],
    "objetivo": [
     224,
     181,
     129
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     20,
     103
    ],
    "objetivo": [
     238,
     20,
     103
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     221,
     195
    ],
    "objetivo": [
     190,
     221,
     195
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     175,
     47
    ],
    "objetivo": [
     219,
     175,
     47
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     30,
     199
    ],
    "objetivo": [
     110,
     30,
     199
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     38,
     39
    ],
    "objetivo": [
     135,
     38,
     39
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     72,
     15
    ],
    "objetivo": [
     60,
     72,
     15
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     91,
     180,
     204
    ],
    "objetivo": [
     91,
     180,
     204
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     214,
     128
    ],
    "objetivo": [
     180,
     214,
     128
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     210,
     139
    ],
    "objetivo": [
     71,
     210,
     139
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     34,
     232
    ],
    "objetivo": [
     22,
     34,
     232
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     91,
     148
    ],
    "objetivo": [
     33,
     91,
     148
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     27,
     180
    ],
    "objetivo": [
     46,
     27,
     180
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     23,
     60
    ],
    "objetivo": [
     214,
     23,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     182,
     192
    ],
    "objetivo": [
     86,
     182,
     192
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     85,
     204
    ],
    "objetivo": [
     177,
     85,
     204
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     229,
     99
    ],
    "objetivo": [
     110,
     229,
     99
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     147,
     211
    ],
    "objetivo": [
     54,
     147,
     211
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     239,
     98
    ],
    "objetivo": [
     125,
     239,
     98
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     100,
     222
    ],
    "objetivo": [
     71,
     100,
     222
    ]
   }
  },
  "fiuuboom": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     144,
     233
    ],
    "objetivo": [
     80,
     144,
     233
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     163,
     230
    ],
    "objetivo": [
     101,
     163,
     230
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     30,
     173
    ],
    "objetivo": [
     83,
     30,
     173
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     36,
     215
    ],
    "objetivo": [
     47,
     36,
     215
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     234,
     161
    ],
    "objetivo": [
     217,
     234,
     161
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     29,
     234
    ],
    "objetivo": [
     240,
     29,
     234
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     121,
     29
    ],
    "objetivo": [
     48,
     121,
     29
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     226,
     36
    ],
    "objetivo": [
     130,
     226,
     36
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     65,
     155
    ],
    "objetivo": [
     192,
     65,
     155
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     179,
     175,
     191
    ],
    "objetivo": [
     179,
     175,
     191
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     188,
     188
    ],
    "objetivo": [
     188,
     188,
     188
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     178,
     176,
     188
    ],
    "objetivo": [
     178,
     176,
     188
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     184,
     184,
     184
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     157,
     135,
     233
    ],
    "objetivo": [
     157,
     135,
     233
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     181,
     181
    ],
    "objetivo": [
     181,
     181,
     181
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
     23,
     30,
     200
    ],
    "objetivo": [
     23,
     30,
     200
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     27,
     49
    ],
    "objetivo": [
     215,
     27,
     49
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     78,
     154
    ],
    "objetivo": [
     227,
     78,
     154
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     150,
     166,
     77
    ],
    "objetivo": [
     150,
     166,
     77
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     24,
     23
    ],
    "objetivo": [
     106,
     24,
     23
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     227,
     211
    ],
    "objetivo": [
     28,
     227,
     211
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     59,
     54
    ],
    "objetivo": [
     75,
     59,
     54
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     215,
     19
    ],
    "objetivo": [
     222,
     215,
     19
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     210,
     227
    ],
    "objetivo": [
     165,
     210,
     227
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     158,
     196
    ],
    "objetivo": [
     68,
     158,
     196
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     78,
     233
    ],
    "objetivo": [
     203,
     78,
     233
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     217,
     185
    ],
    "objetivo": [
     219,
     217,
     185
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     16,
     25
    ],
    "objetivo": [
     123,
     16,
     25
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     178,
     206
    ],
    "objetivo": [
     197,
     178,
     206
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     154,
     92
    ],
    "objetivo": [
     48,
     154,
     92
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     34,
     89,
     123
    ],
    "objetivo": [
     34,
     90,
     123
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     203,
     191
    ],
    "objetivo": [
     151,
     203,
     191
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     178,
     86
    ],
    "objetivo": [
     66,
     178,
     86
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     174,
     108
    ],
    "objetivo": [
     203,
     174,
     108
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     22,
     114,
     210
    ],
    "objetivo": [
     22,
     114,
     210
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     90,
     155
    ],
    "objetivo": [
     225,
     90,
     155
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     87,
     30
    ],
    "objetivo": [
     28,
     87,
     30
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     164,
     47
    ],
    "objetivo": [
     108,
     164,
     47
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     189,
     161
    ],
    "objetivo": [
     66,
     189,
     161
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     239,
     120
    ],
    "objetivo": [
     152,
     239,
     120
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     223,
     83
    ],
    "objetivo": [
     42,
     223,
     83
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     74,
     208
    ],
    "objetivo": [
     51,
     74,
     208
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     220,
     37
    ],
    "objetivo": [
     93,
     220,
     37
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     184,
     70
    ],
    "objetivo": [
     194,
     184,
     70
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     15,
     38
    ],
    "objetivo": [
     87,
     15,
     38
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     206,
     174
    ],
    "objetivo": [
     192,
     206,
     174
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     79,
     228
    ],
    "objetivo": [
     219,
     79,
     228
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     176,
     168,
     176
    ],
    "objetivo": [
     176,
     168,
     176
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     56,
     179
    ],
    "objetivo": [
     231,
     56,
     179
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     181,
     103
    ],
    "objetivo": [
     228,
     181,
     103
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     89,
     27
    ],
    "objetivo": [
     148,
     89,
     27
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     65,
     132
    ],
    "objetivo": [
     51,
     65,
     132
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     222,
     157
    ],
    "objetivo": [
     222,
     222,
     157
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     40,
     237
    ],
    "objetivo": [
     201,
     40,
     237
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     69,
     86,
     89
    ],
    "objetivo": [
     68,
     85,
     88
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     31,
     173,
     166
    ],
    "objetivo": [
     29,
     172,
     165
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     44,
     215
    ],
    "objetivo": [
     97,
     44,
     215
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     169,
     195
    ],
    "objetivo": [
     69,
     169,
     195
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     45,
     212
    ],
    "objetivo": [
     213,
     45,
     212
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     159,
     43
    ],
    "objetivo": [
     62,
     159,
     43
    ]
   }
  },
  "h1st0ry": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     118,
     17
    ],
    "objetivo": [
     185,
     118,
     17
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     50,
     172
    ],
    "objetivo": [
     221,
     50,
     172
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     93,
     34
    ],
    "objetivo": [
     76,
     93,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     141,
     188
    ],
    "objetivo": [
     193,
     141,
     188
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     231,
     76
    ],
    "objetivo": [
     62,
     231,
     76
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     20,
     129
    ],
    "objetivo": [
     77,
     20,
     129
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     60,
     62
    ],
    "objetivo": [
     238,
     60,
     62
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     23,
     41
    ],
    "objetivo": [
     86,
     23,
     41
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     121,
     160
    ],
    "objetivo": [
     25,
     121,
     160
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     216,
     211,
     122
    ],
    "objetivo": [
     216,
     211,
     122
    ]
   },
   "filtro_dct": {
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
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     215,
     210,
     121
    ],
    "objetivo": [
     215,
     210,
     121
    ]
   },
   "jpeg_progresivo": {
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
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     92,
     195,
     164
    ],
    "objetivo": [
     92,
     195,
     164
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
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
     224,
     173,
     115
    ],
    "objetivo": [
     224,
     173,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     87,
     227
    ],
    "objetivo": [
     217,
     87,
     227
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     99,
     38
    ],
    "objetivo": [
     16,
     99,
     38
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     95,
     113,
     193
    ],
    "objetivo": [
     95,
     113,
     193
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     75,
     75,
     75
    ],
    "objetivo": [
     75,
     75,
     75
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     183,
     46
    ],
    "objetivo": [
     52,
     183,
     46
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     38,
     212
    ],
    "objetivo": [
     177,
     38,
     212
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     52,
     42
    ],
    "objetivo": [
     124,
     52,
     42
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     148,
     45
    ],
    "objetivo": [
     222,
     148,
     45
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     205,
     182
    ],
    "objetivo": [
     149,
     205,
     182
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     64,
     89
    ],
    "objetivo": [
     206,
     64,
     89
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     31,
     143
    ],
    "objetivo": [
     214,
     31,
     143
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     31,
     166
    ],
    "objetivo": [
     42,
     31,
     166
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     141,
     20
    ],
    "objetivo": [
     227,
     141,
     20
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     209,
     109
    ],
    "objetivo": [
     54,
     209,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     54,
     88
    ],
    "objetivo": [
     87,
     54,
     88
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     145,
     223
    ],
    "objetivo": [
     171,
     145,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     91,
     45,
     184
    ],
    "objetivo": [
     91,
     45,
     184
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     172,
     109
    ],
    "objetivo": [
     47,
     172,
     109
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     210,
     131
    ],
    "objetivo": [
     222,
     210,
     131
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     69,
     78,
     78
    ],
    "objetivo": [
     69,
     78,
     78
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     163,
     155
    ],
    "objetivo": [
     51,
     162,
     155
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     175,
     56
    ],
    "objetivo": [
     21,
     175,
     56
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     162,
     179,
     71
    ],
    "objetivo": [
     162,
     179,
     71
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     61,
     184
    ],
    "objetivo": [
     174,
     61,
     184
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     184,
     66
    ],
    "objetivo": [
     174,
     184,
     66
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     212,
     29
    ],
    "objetivo": [
     195,
     212,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     233,
     107
    ],
    "objetivo": [
     209,
     233,
     107
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     175,
     66
    ],
    "objetivo": [
     57,
     175,
     66
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     134,
     75
    ],
    "objetivo": [
     238,
     134,
     75
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     73,
     55
    ],
    "objetivo": [
     61,
     73,
     55
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     19,
     133
    ],
    "objetivo": [
     189,
     19,
     133
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     129,
     42
    ],
    "objetivo": [
     234,
     129,
     42
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     64,
     62,
     137
    ],
    "objetivo": [
     64,
     62,
     137
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     28,
     214
    ],
    "objetivo": [
     62,
     28,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     75,
     208
    ],
    "objetivo": [
     204,
     75,
     208
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     66,
     182
    ],
    "objetivo": [
     46,
     66,
     182
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     47,
     201
    ],
    "objetivo": [
     23,
     47,
     201
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     206,
     55
    ],
    "objetivo": [
     51,
     206,
     55
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     117
    ],
    "objetivo": [
     29,
     32,
     117
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     31,
     84
    ],
    "objetivo": [
     142,
     30,
     84
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     119,
     236,
     87
    ],
    "objetivo": [
     119,
     236,
     87
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     45,
     218
    ],
    "objetivo": [
     105,
     45,
     218
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     179,
     55
    ],
    "objetivo": [
     148,
     179,
     55
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     138,
     232
    ],
    "objetivo": [
     163,
     138,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     163,
     207
    ],
    "objetivo": [
     220,
     163,
     207
    ]
   }
  },
  "sangria": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     188,
     171
    ],
    "objetivo": [
     78,
     188,
     171
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     108,
     93
    ],
    "objetivo": [
     216,
     108,
     93
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     138,
     25
    ],
    "objetivo": [
     15,
     138,
     25
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     210,
     42
    ],
    "objetivo": [
     232,
     210,
     42
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     65,
     67
    ],
    "objetivo": [
     109,
     65,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     50,
     77
    ],
    "objetivo": [
     192,
     50,
     77
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     96,
     227
    ],
    "objetivo": [
     152,
     96,
     227
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     231,
     21
    ],
    "objetivo": [
     163,
     231,
     21
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     202,
     197
    ],
    "objetivo": [
     197,
     202,
     197
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     44,
     201,
     88
    ],
    "objetivo": [
     44,
     201,
     88
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     194,
     194
    ],
    "objetivo": [
     194,
     194,
     194
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     44,
     202,
     88
    ],
    "objetivo": [
     44,
     202,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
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
    "dif": 0.3,
    "medio": [
     101,
     196,
     81
    ],
    "objetivo": [
     101,
     196,
     81
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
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
     40,
     238,
     115
    ],
    "objetivo": [
     40,
     238,
     115
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     185,
     152
    ],
    "objetivo": [
     204,
     185,
     152
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     217,
     114
    ],
    "objetivo": [
     183,
     217,
     114
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     134,
     81,
     174
    ],
    "objetivo": [
     134,
     81,
     174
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
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     138,
     81
    ],
    "objetivo": [
     225,
     138,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     21,
     156
    ],
    "objetivo": [
     45,
     21,
     156
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     35,
     180
    ],
    "objetivo": [
     79,
     35,
     180
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     80,
     59
    ],
    "objetivo": [
     83,
     80,
     59
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     22,
     81
    ],
    "objetivo": [
     106,
     22,
     81
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     21,
     66
    ],
    "objetivo": [
     150,
     21,
     66
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     177,
     24
    ],
    "objetivo": [
     185,
     177,
     24
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     164,
     41
    ],
    "objetivo": [
     192,
     164,
     41
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     215
    ],
    "objetivo": [
     217,
     137,
     215
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     177,
     112
    ],
    "objetivo": [
     201,
     177,
     112
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     54,
     44
    ],
    "objetivo": [
     53,
     54,
     44
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     49,
     82
    ],
    "objetivo": [
     110,
     49,
     82
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     63,
     25
    ],
    "objetivo": [
     238,
     63,
     25
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     159,
     152,
     43
    ],
    "objetivo": [
     159,
     152,
     42
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     213,
     167
    ],
    "objetivo": [
     196,
     213,
     167
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     218,
     94,
     116
    ],
    "objetivo": [
     218,
     94,
     116
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     136,
     97
    ],
    "objetivo": [
     227,
     136,
     97
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     45,
     155
    ],
    "objetivo": [
     40,
     45,
     155
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     98,
     68,
     176
    ],
    "objetivo": [
     98,
     68,
     176
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     203
    ],
    "objetivo": [
     175,
     226,
     203
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     219,
     162
    ],
    "objetivo": [
     140,
     219,
     162
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     224,
     60
    ],
    "objetivo": [
     213,
     224,
     60
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     217,
     25
    ],
    "objetivo": [
     212,
     217,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     67,
     26
    ],
    "objetivo": [
     87,
     67,
     26
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     16,
     29
    ],
    "objetivo": [
     207,
     16,
     29
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     122,
     79
    ],
    "objetivo": [
     22,
     122,
     79
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     67,
     23
    ],
    "objetivo": [
     163,
     67,
     23
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     224,
     199
    ],
    "objetivo": [
     132,
     224,
     199
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     167,
     102
    ],
    "objetivo": [
     210,
     167,
     102
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     22,
     72
    ],
    "objetivo": [
     83,
     22,
     72
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     200,
     198
    ],
    "objetivo": [
     221,
     200,
     198
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     123,
     190,
     231
    ],
    "objetivo": [
     123,
     190,
     231
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     76,
     191
    ],
    "objetivo": [
     186,
     76,
     191
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     234,
     233
    ],
    "objetivo": [
     92,
     234,
     233
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     50
    ],
    "objetivo": [
     109,
     16,
     50
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     45,
     165
    ],
    "objetivo": [
     145,
     45,
     165
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     80,
     62
    ],
    "objetivo": [
     35,
     80,
     62
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     226,
     195
    ],
    "objetivo": [
     29,
     226,
     195
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     75,
     220
    ],
    "objetivo": [
     83,
     75,
     220
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     187,
     232
    ],
    "objetivo": [
     43,
     187,
     232
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     205,
     89
    ],
    "objetivo": [
     204,
     205,
     89
    ]
   }
  }
 }
};
