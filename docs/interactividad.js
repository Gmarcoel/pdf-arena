// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-25",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 120,
 "memoria_gb": 24,
 "umbral_dibujo": 8.0,
 "subpruebas": [
  {
   "id": "scroll",
   "desc": "Pasar páginas (mediana por página, pergamino)",
   "bueno": 2.0,
   "malo": 50.0
  },
  {
   "id": "salto",
   "desc": "Saltar a una zona nueva (primera página fría)",
   "bueno": 10.0,
   "malo": 300.0
  },
  {
   "id": "zoom",
   "desc": "Ampliar (pergamino a 4000 px)",
   "bueno": 15.0,
   "malo": 500.0
  },
  {
   "id": "gigante",
   "desc": "Documento gigante (abismo a 1000 px)",
   "bueno": 300.0,
   "malo": 15000.0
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
   "nombre": "reader-core 0.4.0",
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
   "nombre": "COBOL PDF 0.6.0",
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
   "nombre": "H1st0ry 0.1.2",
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
   "inter": 0.5194,
   "ms": {
    "scroll": 3.49,
    "salto": 41.59,
    "zoom": 47.8,
    "gigante": null
   },
   "notas": {
    "scroll": 0.827,
    "salto": 0.5809,
    "zoom": 0.6695,
    "gigante": 0.0
   },
   "abrir": 2.84,
   "zoom1000": 41.59,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.5542,
   "ms": {
    "scroll": 7.79,
    "salto": 11.77,
    "zoom": 44.91,
    "gigante": 16916.86
   },
   "notas": {
    "scroll": 0.5776,
    "salto": 0.9521,
    "zoom": 0.6873,
    "gigante": 0.0
   },
   "abrir": 1.46,
   "zoom1000": 11.65,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "asscii": {
   "inter": 0.0,
   "ms": {
    "scroll": 3.28,
    "salto": 7.39,
    "zoom": 25.8,
    "gigante": 6647.54
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 1.69,
   "zoom1000": 6.62,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": 27.25
    },
    "scroll": {
     "pagina": 2,
     "dif": 27.87
    },
    "zoom": {
     "pagina": 1,
     "dif": 26.61
    },
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 36 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "sumatrapdf": {
   "inter": 0.5516,
   "ms": {
    "scroll": 9.03,
    "salto": 10.0,
    "zoom": 46.92,
    "gigante": 23816.47
   },
   "notas": {
    "scroll": 0.5317,
    "salto": 1.0,
    "zoom": 0.6748,
    "gigante": 0.0
   },
   "abrir": 31.68,
   "zoom1000": 9.99,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.3446,
   "ms": {
    "scroll": 9.83,
    "salto": 77.36,
    "zoom": 94.66,
    "gigante": 105168.69
   },
   "notas": {
    "scroll": 0.5053,
    "salto": 0.3985,
    "zoom": 0.4746,
    "gigante": 0.0
   },
   "abrir": 56.18,
   "zoom1000": 77.36,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.6682,
   "ms": {
    "scroll": 6.04,
    "salto": 9.16,
    "zoom": 23.42,
    "gigante": 8563.35
   },
   "notas": {
    "scroll": 0.6566,
    "salto": 1.0,
    "zoom": 0.8729,
    "gigante": 0.1433
   },
   "abrir": 51.59,
   "zoom1000": 9.16,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.3762,
   "ms": {
    "scroll": 13.58,
    "salto": 24.6,
    "zoom": 139.33,
    "gigante": 24816.23
   },
   "notas": {
    "scroll": 0.4049,
    "salto": 0.7353,
    "zoom": 0.3644,
    "gigante": 0.0
   },
   "abrir": 5.73,
   "zoom1000": 24.1,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.425,
   "ms": {
    "scroll": 11.0,
    "salto": 18.0,
    "zoom": 122.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.4704,
    "salto": 0.8272,
    "zoom": 0.4023,
    "gigante": 0.0
   },
   "abrir": 4.0,
   "zoom1000": 18.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "xpdf": {
   "inter": 0.2787,
   "ms": {
    "scroll": 30.57,
    "salto": 29.91,
    "zoom": 184.69,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1528,
    "salto": 0.6779,
    "zoom": 0.284,
    "gigante": 0.0
   },
   "abrir": 19.86,
   "zoom1000": 29.91,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.5576,
   "ms": {
    "scroll": 7.68,
    "salto": 11.73,
    "zoom": 43.65,
    "gigante": 16316.22
   },
   "notas": {
    "scroll": 0.582,
    "salto": 0.9531,
    "zoom": 0.6954,
    "gigante": 0.0
   },
   "abrir": 1.14,
   "zoom1000": 11.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.8504,
   "ms": {
    "scroll": 1.07,
    "salto": 2.73,
    "zoom": 7.3,
    "gigante": 3119.64
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4014
   },
   "abrir": 3.88,
   "zoom1000": 2.68,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.6175,
   "ms": {
    "scroll": 4.9,
    "salto": 7.61,
    "zoom": 36.27,
    "gigante": 560.2
   },
   "notas": {
    "scroll": 0.7216,
    "salto": 1.0,
    "zoom": 0.7482,
    "gigante": 0.0
   },
   "abrir": 0.65,
   "zoom1000": 7.6,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 46.6 de media): no usa la fuente del PDF"
    }
   }
  },
  "boquitapdf": {
   "inter": 0.906,
   "ms": {
    "scroll": 2.16,
    "salto": 3.86,
    "zoom": 12.23,
    "gigante": 1189.56
   },
   "notas": {
    "scroll": 0.9761,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6479
   },
   "abrir": 0.45,
   "zoom1000": 3.86,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kriptapdf": {
   "inter": 1.0,
   "ms": {
    "scroll": 1.23,
    "salto": 5.43,
    "zoom": 7.1,
    "gigante": 274.76
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.62,
   "zoom1000": 5.43,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.5569,
   "ms": {
    "scroll": 8.57,
    "salto": 9.99,
    "zoom": 46.13,
    "gigante": 16365.63
   },
   "notas": {
    "scroll": 0.5479,
    "salto": 1.0,
    "zoom": 0.6796,
    "gigante": 0.0
   },
   "abrir": 0.62,
   "zoom1000": 9.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.5575,
   "ms": {
    "scroll": 8.23,
    "salto": 10.38,
    "zoom": 45.98,
    "gigante": 17648.21
   },
   "notas": {
    "scroll": 0.5605,
    "salto": 0.989,
    "zoom": 0.6806,
    "gigante": 0.0
   },
   "abrir": 1.58,
   "zoom1000": 10.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.9091,
   "ms": {
    "scroll": 1.57,
    "salto": 5.78,
    "zoom": 9.61,
    "gigante": 1243.76
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6365
   },
   "abrir": 507.37,
   "zoom1000": 5.88,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "anacleto": {
   "inter": 0.6811,
   "ms": {
    "scroll": 7.62,
    "salto": 12.49,
    "zoom": 12.21,
    "gigante": 6719.38
   },
   "notas": {
    "scroll": 0.5844,
    "salto": 0.9346,
    "zoom": 1.0,
    "gigante": 0.2053
   },
   "abrir": 1.68,
   "zoom1000": 12.49,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.8577,
   "ms": {
    "scroll": 2.07,
    "salto": 2.3,
    "zoom": 9.23,
    "gigante": 2666.28
   },
   "notas": {
    "scroll": 0.9893,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4416
   },
   "abrir": 0.67,
   "zoom1000": 2.29,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.37,
    "salto": 2.02,
    "zoom": 5.94,
    "gigante": 2179.41
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 1.64,
   "zoom1000": 1.89,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "onlyoffice": {
   "inter": 0.608,
   "ms": {
    "scroll": 5.37,
    "salto": 7.66,
    "zoom": 37.48,
    "gigante": 21366.56
   },
   "notas": {
    "scroll": 0.6932,
    "salto": 1.0,
    "zoom": 0.7388,
    "gigante": 0.0
   },
   "abrir": 25.88,
   "zoom1000": 7.66,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "galgo": {
   "inter": 0.727,
   "ms": {
    "scroll": 2.69,
    "salto": 2.61,
    "zoom": 8.72,
    "gigante": null
   },
   "notas": {
    "scroll": 0.9079,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.27,
   "zoom1000": 2.61,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.9,
    "salto": 3.25,
    "zoom": 10.67,
    "gigante": 53758.84
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 7.61,
   "zoom1000": 3.25,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.5069,
   "ms": {
    "scroll": 9.18,
    "salto": 14.03,
    "zoom": 60.89,
    "gigante": 18010.38
   },
   "notas": {
    "scroll": 0.5266,
    "salto": 0.9004,
    "zoom": 0.6005,
    "gigante": 0.0
   },
   "abrir": 4.59,
   "zoom1000": 14.03,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.57,
    "salto": 2.16,
    "zoom": 5.55,
    "gigante": 37220.1
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 5.2,
   "zoom1000": 1.9,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.863,
   "ms": {
    "scroll": 2.07,
    "salto": 4.47,
    "zoom": 12.74,
    "gigante": 2456.42
   },
   "notas": {
    "scroll": 0.9893,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4625
   },
   "abrir": 0.45,
   "zoom1000": 4.4,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.7293,
   "ms": {
    "scroll": 2.61,
    "salto": 3.32,
    "zoom": 11.04,
    "gigante": 16398.98
   },
   "notas": {
    "scroll": 0.9173,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 10.77,
   "zoom1000": 3.23,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.8107,
   "ms": {
    "scroll": 1.66,
    "salto": 2.47,
    "zoom": 13.08,
    "gigante": 5801.97
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.2428
   },
   "abrir": 5.01,
   "zoom1000": 2.47,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "parrocha": {
   "inter": 0.9359,
   "ms": {
    "scroll": 2.05,
    "salto": 4.16,
    "zoom": 17.21,
    "gigante": 681.44
   },
   "notas": {
    "scroll": 0.9923,
    "salto": 1.0,
    "zoom": 0.9608,
    "gigante": 0.7903
   },
   "abrir": 0.97,
   "zoom1000": 3.46,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "goodhartpdf": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.58,
    "salto": 1.6,
    "zoom": 4.43,
    "gigante": null
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.4,
   "zoom1000": 1.6,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "zigzagpdf": {
   "inter": 0.9301,
   "ms": {
    "scroll": 2.7,
    "salto": 3.19,
    "zoom": 11.44,
    "gigante": 621.73
   },
   "notas": {
    "scroll": 0.9068,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8137
   },
   "abrir": 0.81,
   "zoom1000": 3.13,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "legio": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.67,
    "salto": 2.98,
    "zoom": 8.56,
    "gigante": 24134.45
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 1.33,
   "zoom1000": 2.98,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "solstice": {
   "inter": 0.9868,
   "ms": {
    "scroll": 2.01,
    "salto": 5.76,
    "zoom": 10.38,
    "gigante": 366.38
   },
   "notas": {
    "scroll": 0.9985,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9489
   },
   "abrir": 0.87,
   "zoom1000": 5.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "corchete": {
   "inter": 0.0,
   "ms": {
    "scroll": 119.28,
    "salto": 121.56,
    "zoom": 1911.91,
    "gigante": null
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 26.68,
   "zoom1000": 120.29,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": null
    },
    "scroll": {
     "pagina": 2,
     "dif": null
    },
    "zoom": {
     "pagina": 1,
     "dif": null
    }
   }
  },
  "thorpedf": {
   "inter": 0.2735,
   "ms": {
    "scroll": 25.17,
    "salto": 26.4,
    "zoom": 279.21,
    "gigante": 756.99
   },
   "notas": {
    "scroll": 0.2132,
    "salto": 0.7146,
    "zoom": 0.1662,
    "gigante": 0.0
   },
   "abrir": 0.59,
   "zoom1000": 26.4,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "bloodpdf": {
   "inter": 0.3323,
   "ms": {
    "scroll": 18.11,
    "salto": 19.49,
    "zoom": 239.34,
    "gigante": 3315.68
   },
   "notas": {
    "scroll": 0.3155,
    "salto": 0.8038,
    "zoom": 0.2101,
    "gigante": 0.0
   },
   "abrir": 1.13,
   "zoom1000": 19.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale (densidad de tinta 0.00 de la correcta): no dibuja el texto pequeño"
    }
   }
  },
  "cobolpdf": {
   "inter": 0.7162,
   "ms": {
    "scroll": 5.58,
    "salto": 5.27,
    "zoom": 15.98,
    "gigante": 6814.16
   },
   "notas": {
    "scroll": 0.6812,
    "salto": 1.0,
    "zoom": 0.982,
    "gigante": 0.2017
   },
   "abrir": 9.63,
   "zoom1000": 5.25,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "colibri": {
   "inter": 0.8346,
   "ms": {
    "scroll": 2.65,
    "salto": 3.59,
    "zoom": 17.82,
    "gigante": 2339.81
   },
   "notas": {
    "scroll": 0.9126,
    "salto": 1.0,
    "zoom": 0.9509,
    "gigante": 0.4749
   },
   "abrir": 1.41,
   "zoom1000": 3.59,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "fiuuboom": {
   "inter": 0.7936,
   "ms": {
    "scroll": 1.5,
    "salto": 2.52,
    "zoom": 7.64,
    "gigante": 7584.97
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.1743
   },
   "abrir": 0.58,
   "zoom1000": 2.39,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "h1st0ry": {
   "inter": 0.7767,
   "ms": {
    "scroll": 1.97,
    "salto": 2.3,
    "zoom": 5.43,
    "gigante": 9882.46
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.1067
   },
   "abrir": 0.6,
   "zoom1000": 2.3,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sangria": {
   "inter": 0.7518,
   "ms": {
    "scroll": 1.41,
    "salto": 2.25,
    "zoom": 5.84,
    "gigante": 14585.31
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0072
   },
   "abrir": 0.32,
   "zoom1000": 2.17,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
