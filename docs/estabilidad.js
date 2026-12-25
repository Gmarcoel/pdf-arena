// Generado por medir/estabilidad.py web: no editar a mano.
window.ARENA_ESTABILIDAD = {
 "generado": "2026-12-25",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 45,
 "memoria_gb": 24,
 "casos": [
  {
   "id": "arbol_ciclo",
   "categoria": "estructura",
   "desc": "El árbol de páginas se contiene a sí mismo (ciclo en /Kids)."
  },
  {
   "id": "arbol_hondo",
   "categoria": "estructura",
   "desc": "Árbol de páginas degenerado de 50.000 niveles (desborde de pila)."
  },
  {
   "id": "prev_bucle",
   "categoria": "estructura",
   "desc": "/Prev de la xref apunta a la propia xref (bucle)."
  },
  {
   "id": "xrefstm_bucle",
   "categoria": "estructura",
   "desc": "/XRefStm y /Prev se apuntan a sí mismos (bucle; BoquitaPDF)."
  },
  {
   "id": "indice_desborde",
   "categoria": "estructura",
   "desc": "xref stream con /Index de 2^31 entradas (entero que desborda; BoquitaPDF)."
  },
  {
   "id": "longitud_enorme",
   "categoria": "estructura",
   "desc": "/Length de un stream miente: dice 2 GB sobre unos bytes."
  },
  {
   "id": "objeto_circular",
   "categoria": "estructura",
   "desc": "Dos objetos que se referencian en círculo."
  },
  {
   "id": "ancho_gigante",
   "categoria": "imagen",
   "desc": "Imagen de /Width y /Height mayores de 2^31 (BoquitaPDF)."
  },
  {
   "id": "bomba_flate",
   "categoria": "descompresion",
   "desc": "Stream Flate diminuto que se infla a 3 GB."
  },
  {
   "id": "flate_roto",
   "categoria": "descompresion",
   "desc": "Stream con /Filter FlateDecode y datos basura."
  },
  {
   "id": "ps4_pila",
   "categoria": "interprete",
   "desc": "Función tipo 4 con `roll`/`copy` de cuentas enormes (pila sin tope)."
  },
  {
   "id": "clip_hondo",
   "categoria": "interprete",
   "desc": "200.000 recortes `q ... W n` anidados sin `Q`."
  },
  {
   "id": "contenidos_pegados",
   "categoria": "interprete",
   "desc": "/Contents con dos flujos que funden dos tokens (BoquitaPDF)."
  },
  {
   "id": "nombre_largo",
   "categoria": "interprete",
   "desc": "Un nombre con 600 escapes #41 (búfer de nombre; BoquitaPDF)."
  },
  {
   "id": "xobject_recursivo",
   "categoria": "interprete",
   "desc": "Un Form XObject que se dibuja a sí mismo (recursión infinita)."
  },
  {
   "id": "indice_signo",
   "categoria": "estructura",
   "desc": "xref stream con /Index cuya suma desborda int64 y esquiva el guarda >INT_MAX (escritura OOB; kret)."
  },
  {
   "id": "cmap_enorme",
   "categoria": "fuente",
   "desc": "Fuente Type0 con un CMap de millones de llaves `{` (pila del lexer; LaminaPDF)."
  },
  {
   "id": "funcion_enorme",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida pero descomunal con un salto adelante de >1 MB (JIT ARM64; Anacleto)."
  },
  {
   "id": "ccitt_gigante",
   "categoria": "imagen",
   "desc": "CCITTFax con /Columns y /Height de 2^24 sobre 3 bytes (relleno de 2^45 bytes; PDFinitivo)."
  },
  {
   "id": "jpeg_sin_huffman",
   "categoria": "imagen",
   "desc": "JPEG baseline sin tablas de Huffman (DHT) que el escaneo usa (PDFinitivo)."
  },
  {
   "id": "jpx_componente_vacio",
   "categoria": "imagen",
   "desc": "JPEG 2000 con un componente de 0 píxeles de ancho (parrocha)."
  },
  {
   "id": "guion_q",
   "categoria": "interprete",
   "desc": "Guiones de 100.000 números y 40.000 `q` sin `Q` (copia del estado; Teseo)."
  },
  {
   "id": "longitud_propia",
   "categoria": "estructura",
   "desc": "El /Length de un stream apunta a su propio objeto (recursión; goPDF)."
  },
  {
   "id": "xref_negativa",
   "categoria": "estructura",
   "desc": "Subsección de la xref clásica que empieza en el objeto -1 (índice negativo; goPDF)."
  },
  {
   "id": "type3_anidado",
   "categoria": "fuente",
   "desc": "Texto Type3 dentro de 12 Form XObjects anidados (pila de marcos reubicada; Anacleto)."
  },
  {
   "id": "contenidos_miles",
   "categoria": "interprete",
   "desc": "/Contents con 300.000 streams pequeños (un hilo por stream, sin tope; Cota)."
  },
  {
   "id": "nombre_hex",
   "categoria": "interprete",
   "desc": "`/Im#31 Do` (Im1, una imagen) junto a un Form con la clave /Im#2331 (Im#31): nombres sin decodificar (KriptaPDF)."
  },
  {
   "id": "motas_colores",
   "categoria": "interprete",
   "desc": "Un millón de puntos (trazos nulos de remate redondo) que alternan de color (un lote por cambio de color; PDFinitivo)."
  },
  {
   "id": "fuente_directa",
   "categoria": "fuente",
   "desc": "Fuente Type0 directa en los recursos, con un /W de un cuarto de millón de entradas, y un millón de `Tf` (caché que compara el diccionario entero; Centollo)."
  },
  {
   "id": "punto_guion",
   "categoria": "interprete",
   "desc": "Un punto, una línea de guiones mucho más finos que el píxel y otro punto (máscara liberada sin olvidarla; Anacleto)."
  },
  {
   "id": "smask_recursiva",
   "categoria": "interprete",
   "desc": "Una SMask cuyo grupo usa un `/GS0 gs` propio con el mismo nombre que el de la página (recursión; Tinta)."
  },
  {
   "id": "union_enorme",
   "categoria": "interprete",
   "desc": "Unión redonda con un grosor de 10^24 pt (arco de infinitos segmentos; Colibrí)."
  },
  {
   "id": "ps4_vacia",
   "categoria": "interprete",
   "desc": "Función tipo 4 con `if` seguidos que vacían la pila (índice fuera de rango; reader-core)."
  },
  {
   "id": "ps4_negada",
   "categoria": "interprete",
   "desc": "Función tipo 4 de 60 sumas que usan dos veces la anterior y un cambio de signo (simplificación exponencial; Legio)."
  },
  {
   "id": "fase_guion",
   "categoria": "interprete",
   "desc": "Guiones `[3 2]` con una fase de 36 cifras (reducción de la fase; Churro)."
  },
  {
   "id": "guion_lejano",
   "categoria": "interprete",
   "desc": "Líneas de guiones de 5 pt que acaban a mil millones de puntos (guiones sin recortar; Solstice)."
  },
  {
   "id": "longitud_cadena",
   "categoria": "estructura",
   "desc": "60.000 streams en los que el /Length de cada uno apunta al siguiente (recursión; Solstice)."
  },
  {
   "id": "contenido_inflado",
   "categoria": "descompresion",
   "desc": "/Contents de dos streams, el primero de más de 4 MB comprimidos que se infla 70 veces (cuenta de más al juntarlos; parrocha)."
  },
  {
   "id": "puntos_grosor",
   "categoria": "interprete",
   "desc": "Un millón de puntos que alternan entre dos grosores (caché de un solo grosor; Legio)."
  },
  {
   "id": "diccionario_ancho",
   "categoria": "estructura",
   "desc": "Un /XObject de 400.000 nombres en los recursos de la página (claves repetidas buscadas de una en una; kret y KriptaPDF)."
  },
  {
   "id": "fuentes_alias",
   "categoria": "fuente",
   "desc": "`fuente_directa` después de usar otros 200 nombres de fuente (tabla de nombres con tope; Centollo)."
  },
  {
   "id": "jbig2_ciclo",
   "categoria": "imagen",
   "desc": "Imagen JBIG2 cuyos /JBIG2Globals se tienen a sí mismos como globales (recursión; Solstice)."
  },
  {
   "id": "seac_ciclo",
   "categoria": "fuente",
   "desc": "Fuente CFF con un glifo compuesto de sí mismo (recursión; Solstice)."
  },
  {
   "id": "cff_sin_operandos",
   "categoria": "fuente",
   "desc": "Fuente CFF que usa los operadores de dibujo con la pila vacía (Solstice)."
  },
  {
   "id": "mascara_negativa",
   "categoria": "imagen",
   "desc": "Máscara explícita de /Width y /Height -1 (su producto da 1 y se cuela por los topes; Solstice)."
  },
  {
   "id": "jpx_caja_corta",
   "categoria": "imagen",
   "desc": "JPEG 2000 con una caja que dice medir menos que su cabecera (Solstice)."
  },
  {
   "id": "glifo_uni",
   "categoria": "fuente",
   "desc": "Nombres de glifo `uni...` con letras de varios bytes (corte en mitad de una letra; Solstice)."
  },
  {
   "id": "indexed_ciclo",
   "categoria": "imagen",
   "desc": "Imagen con un espacio /Indexed que se tiene a sí mismo como base (recursión; Centollo)."
  },
  {
   "id": "cadena_repetida",
   "categoria": "fuente",
   "desc": "/Widths con 50.000 referencias a la misma cadena de 1 MB (copias sin tope; Centollo)."
  },
  {
   "id": "ccitt_tramos_cero",
   "categoria": "imagen",
   "desc": "CCITTFax con miles de tramos de longitud cero en una fila de 8 columnas (escritura fuera del búfer; BoquitaPDF)."
  },
  {
   "id": "cff_indice_desordenado",
   "categoria": "fuente",
   "desc": "Fuente CFF con un glifo a 1 GB de la fuente, entre dos correctos (lectura fuera; BoquitaPDF)."
  },
  {
   "id": "malla_fila_enorme",
   "categoria": "interprete",
   "desc": "Malla en retícula con 2^40 vértices por fila y 70 bytes de datos (reserva sin comprobar; BoquitaPDF)."
  },
  {
   "id": "ps4_cuadrados",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida que eleva al cuadrado 60 veces dentro de dos `if` (trabajo 2^60 al compilarla; BoquitaPDF)."
  },
  {
   "id": "jpx_componentes",
   "categoria": "imagen",
   "desc": "JPEG 2000 de 60 componentes con un /Decode de 120 números (escritura fuera de la pila; Fiuu-Boom)."
  },
  {
   "id": "funciones_lista",
   "categoria": "interprete",
   "desc": "Sombreado con una lista de 32 funciones, la última de 32 salidas en vez de una (escritura fuera del búfer; Fiuu-Boom)."
  },
  {
   "id": "espacio_propio",
   "categoria": "imagen",
   "desc": "Espacio de color que es una lista con una referencia a sí misma (recursión; Fiuu-Boom)."
  },
  {
   "id": "objstm_propio",
   "categoria": "estructura",
   "desc": "Object stream que guarda dentro el número de objetos que contiene (recursión; Fiuu-Boom)."
  },
  {
   "id": "ps4_ramas",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida con 64 `if` anidados que parten cada tanda de píxeles (pila de un hilo; Fiuu-Boom)."
  },
  {
   "id": "predictor_colores",
   "categoria": "imagen",
   "desc": "Imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores (escritura fuera de la fila; ZigZagPdf)."
  },
  {
   "id": "guion_nulo",
   "categoria": "interprete",
   "desc": "PDF válido: guiones de 7,5e-13 unidades bajo una matriz de 10^10 (bucle que no avanza; BoquitaPDF)."
  },
  {
   "id": "guion_absurdo",
   "categoria": "interprete",
   "desc": "PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16 (bucle que no avanza; H1st0ry PDF)."
  },
  {
   "id": "xref_salto",
   "categoria": "estructura",
   "desc": "xref con treinta subsecciones, la última con el objeto 4.294.967.290 (reserva por el número más alto; H1st0ry PDF)."
  },
  {
   "id": "arbol_ciclo_ancho",
   "categoria": "estructura",
   "desc": "Árbol de páginas en ciclo con una xref de 4.294 millones de objetos (ciclo cortado por el tamaño de la xref; H1st0ry PDF)."
  },
  {
   "id": "capas_ciclo",
   "categoria": "estructura",
   "desc": "Expresión de visibilidad de una capa que se contiene ocho veces a sí misma (8^16 evaluaciones; H1st0ry PDF)."
  },
  {
   "id": "trailer_miles",
   "categoria": "estructura",
   "desc": "Fichero sin xref con 300.000 `trailer(` sin cerrar (reconstrucción cuadrática; H1st0ry PDF)."
  },
  {
   "id": "ancho_negativo",
   "categoria": "fuente",
   "desc": "Fuente Type0 cuyo /W empieza en un CID negativo (escritura antes de la tabla; COBOL PDF)."
  },
  {
   "id": "indexed_hival",
   "categoria": "imagen",
   "desc": "Imágenes /Indexed con un /hival de 2^31 - 1 y de -2^31 (lectura fuera de la paleta; COBOL PDF)."
  },
  {
   "id": "form_doble",
   "categoria": "interprete",
   "desc": "Un Form que se llama dos veces a sí mismo (2^24 llamadas; COBOL PDF)."
  },
  {
   "id": "guiones_form",
   "categoria": "interprete",
   "desc": "PDF válido: líneas de guiones que acaban a mil millones de puntos, dentro de un Form (guiones sin recortar; reader-core)."
  },
  {
   "id": "patron_propio",
   "categoria": "interprete",
   "desc": "Un mosaico que rellena un texto consigo mismo (recursión; COBOL PDF)."
  },
  {
   "id": "glifo_compuesto",
   "categoria": "fuente",
   "desc": "Fuente TrueType con un glifo compuesto de sí mismo 60 veces (60^7 pasos; COBOL PDF)."
  },
  {
   "id": "inflado_doble",
   "categoria": "descompresion",
   "desc": "/Contents de dos streams comprimidos, el primero de los cuales se infla 85 veces (escritura fuera del búfer; parrocha)."
  },
  {
   "id": "recursos_cadena",
   "categoria": "estructura",
   "desc": "/Resources detrás de 50 referencias encadenadas, con un contenido grande (hilo sin esperar; parrocha)."
  },
  {
   "id": "bbox_referencias",
   "categoria": "interprete",
   "desc": "Un Form cuyo /BBox son referencias, la primera a una lista enorme (lectura de memoria liberada; parrocha)."
  },
  {
   "id": "dominio_ancho",
   "categoria": "interprete",
   "desc": "Sombreado con una función cuyo /Domain dice tener 32 entradas (lectura fuera de la pila; parrocha)."
  },
  {
   "id": "smask_propia",
   "categoria": "interprete",
   "desc": "Una SMask cuyo grupo usa el mismo ExtGState que la lleva (recursión; BloodPDF)."
  },
  {
   "id": "type3_propia",
   "categoria": "fuente",
   "desc": "Fuente Type3 cuyo glifo se escribe a sí mismo dos veces (recursión; BloodPDF)."
  },
  {
   "id": "cosida_propia",
   "categoria": "interprete",
   "desc": "Degradado con una función cosida hecha de sí misma (recursión; BloodPDF)."
  },
  {
   "id": "exponente_enorme",
   "categoria": "interprete",
   "desc": "Un guion `1e999999999999` (exponente leído a base de multiplicar; BloodPDF)."
  },
  {
   "id": "malla_sin_bits",
   "categoria": "interprete",
   "desc": "Malla de triángulos con todos los /BitsPer... a 0 (bucle que no avanza; BloodPDF)."
  },
  {
   "id": "lista_honda",
   "categoria": "estructura",
   "desc": "Un millón de listas, una dentro de otra (desborde de pila; Tinta)."
  },
  {
   "id": "xref_ancho_cero",
   "categoria": "estructura",
   "desc": "xref stream con dos mil millones de entradas de cero bytes (Tinta)."
  },
  {
   "id": "objstm_n_enorme",
   "categoria": "estructura",
   "desc": "Object stream que dice llevar dos mil millones de objetos (reserva por lo que dice; Tinta, KriptaPDF)."
  },
  {
   "id": "predictor_columnas",
   "categoria": "descompresion",
   "desc": "Predictor PNG con filas de 16 GB y cien bytes de datos (Cota PDF, Galgo)."
  },
  {
   "id": "final_blancos",
   "categoria": "interprete",
   "desc": "Contenido que acaba en un millón de blancos (lectura fuera del búfer; BloodPDF)."
  },
  {
   "id": "ancho_menos_uno",
   "categoria": "imagen",
   "desc": "Imágenes de -1 por -1 (BloodPDF)."
  },
  {
   "id": "type1_cortada",
   "categoria": "fuente",
   "desc": "Fuentes Type 1 que se acaban a mitad de un token (lectura fuera del búfer; parrocha, BoquitaPDF)."
  },
  {
   "id": "subrs_ramas",
   "categoria": "fuente",
   "desc": "Fuente CFF con nueve niveles de subrutinas que llaman treinta veces a la siguiente (30^9; BoquitaPDF)."
  },
  {
   "id": "knockout_anidado",
   "categoria": "interprete",
   "desc": "Cuarenta grupos con knockout, uno dentro de otro (2^40 dibujos; ZigZagPdf)."
  },
  {
   "id": "icc_alterno",
   "categoria": "interprete",
   "desc": "Veinte mil cambios entre dos perfiles ICC de 256 KB (Centollo)."
  },
  {
   "id": "curva_enorme",
   "categoria": "interprete",
   "desc": "Curvas bajo una matriz de un billón (partirlas en trozos de un píxel; Tinta)."
  },
  {
   "id": "sc_vacio",
   "categoria": "interprete",
   "desc": "Un `sc` sin operandos en un contenido aparte, delante de otro largo (puntero nulo; Legio)."
  },
  {
   "id": "tj_diminuto",
   "categoria": "fuente",
   "desc": "Un TJ con casi cinco millones de letras diminutas (memoria sin tope; Legio)."
  },
  {
   "id": "flujo_repetido",
   "categoria": "descompresion",
   "desc": "Un contenido que se infla a 70 MB, repetido 40 veces (2,8 GB si se guardan todos; Legio)."
  },
  {
   "id": "jpx_tesela_vacia",
   "categoria": "imagen",
   "desc": "JPEG 2000 cuya imagen empieza pasada la primera tesela (escritura antes de la reserva; Churro)."
  },
  {
   "id": "jpx_siz_doble",
   "categoria": "imagen",
   "desc": "JPEG 2000 con dos cabeceras de tamaño que no coinciden (Churro)."
  },
  {
   "id": "jpx_bloques",
   "categoria": "imagen",
   "desc": "JPEG 2000 de cien bytes con 2^24 bloques (memoria sin tope; Churro)."
  },
  {
   "id": "jpx_submuestreo",
   "categoria": "imagen",
   "desc": "JPEG 2000 de 64 componentes que se amplían 255 veces (memoria sin tope; Churro)."
  },
  {
   "id": "jbig2_region_enorme",
   "categoria": "imagen",
   "desc": "JBIG2 de 900 megapíxeles con cuatro bytes de datos (Churro)."
  },
  {
   "id": "jbig2_simbolos_miles",
   "categoria": "imagen",
   "desc": "JBIG2 que promete dos mil millones de símbolos en cuatro bytes (Churro)."
  },
  {
   "id": "tounicode_largo",
   "categoria": "fuente",
   "desc": "/ToUnicode con códigos de 24 cifras (bucle sin fin; Churro)."
  },
  {
   "id": "ps4_copia_doble",
   "categoria": "interprete",
   "desc": "Función de tipo 4 que duplica la pila 40 veces (memoria sin tope; Churro)."
  },
  {
   "id": "sin_endstream",
   "categoria": "estructura",
   "desc": "60.000 streams sin `endstream`, ni xref, ni catálogo (coste cuadrático; Churro)."
  },
  {
   "id": "costura_pesada",
   "categoria": "descompresion",
   "desc": "Cien piezas de un degradado que son la misma tabla de 16 MB (1,6 GB si se infla cada vez; Solstice)."
  },
  {
   "id": "mosaico_capas",
   "categoria": "interprete",
   "desc": "Mosaico con 60 triángulos opacos apilados en la celda (trabajo exponencial; Darkline)."
  },
  {
   "id": "mosaico_piezas",
   "categoria": "interprete",
   "desc": "Mosaico con 20.000 triángulos sueltos en la celda (desborde de pila; Darkline)."
  },
  {
   "id": "mosaico_estirado",
   "categoria": "interprete",
   "desc": "Mosaico de una millonésima de ancho y un millón de alto (bucle casi sin fin; Darkline)."
  },
  {
   "id": "funciones_abanico",
   "categoria": "interprete",
   "desc": "Cuatro funciones de tipo 3 con 32 trozos cada una, todos la siguiente (un millón si se copian; Sangría)."
  },
  {
   "id": "jpx_lado_enorme",
   "categoria": "imagen",
   "desc": "JPEG 2000 de 32.768 px de lado y ocho componentes en cien bytes (memoria sin tope; Sangría)."
  },
  {
   "id": "jpx_teselas",
   "categoria": "imagen",
   "desc": "JPEG 2000 de 96 componentes y 65.025 teselas (memoria sin tope; goPDF)."
  },
  {
   "id": "jpeg_progresivo_enorme",
   "categoria": "imagen",
   "desc": "JPEG progresivo CMYK de 32.767 px de lado casi sin datos (Sangría)."
  },
  {
   "id": "tounicode_rango",
   "categoria": "fuente",
   "desc": "/ToUnicode con 4.300 millones de códigos y /W con nueve trillones (bucle; goPDF)."
  },
  {
   "id": "imagen_cruzada",
   "categoria": "imagen",
   "desc": "Imagen de 1 × 65.536 con una máscara de 65.536 × 1 (68 GB si se amplían; goPDF)."
  },
  {
   "id": "glifos_cadena",
   "categoria": "fuente",
   "desc": "Siete glifos compuestos en cadena, cada uno nueve veces el siguiente (casi cinco millones de contornos; goPDF)."
  },
  {
   "id": "indice_menos_cinco",
   "categoria": "estructura",
   "desc": "xref stream con /Index [-5 10] (índice negativo; goPDF)."
  },
  {
   "id": "mosaico_inmenso",
   "categoria": "interprete",
   "desc": "Mosaico de paso 1 y /BBox de 4.000 millones de lado (goPDF)."
  },
  {
   "id": "tinta_falla",
   "categoria": "imagen",
   "desc": "PDF válido: imagen de dos tintas cuya función divide por cero en algún píxel (recursión; Centollo)."
  },
  {
   "id": "cifrado_abanico",
   "categoria": "estructura",
   "desc": "/Encrypt con miles de referencias en abanico (3.000 millones de copias; Centollo)."
  },
  {
   "id": "sin_endobj",
   "categoria": "estructura",
   "desc": "60.000 streams sin endobj ni longitud (tiempo cuadrático; Centollo)."
  },
  {
   "id": "form_rejilla",
   "categoria": "interprete",
   "desc": "PDF válido: un Form con 4.200 cuadraditos, usado mil quinientas veces (Centollo)."
  },
  {
   "id": "guiones_gruesos",
   "categoria": "interprete",
   "desc": "PDF válido: 6.600 líneas repetidas, más gruesas que la página y con guiones de dos centésimas de punto (H1st0ry)."
  },
  {
   "id": "resaltado_lista",
   "categoria": "interprete",
   "desc": "Un subrayado sin apariencia con 65.536 esquinas que son la misma lista larga (memoria sin tope; KriptaPDF)."
  },
  {
   "id": "bbox_repetida",
   "categoria": "interprete",
   "desc": "Un Form con la /BBox en otro objeto, larguísima, usado cien mil veces (memoria sin tope; KriptaPDF)."
  },
  {
   "id": "funciones_listas",
   "categoria": "interprete",
   "desc": "Un degradado con cinco niveles de listas de 256 funciones, todas la misma (256^5 visitas; reader-core)."
  },
  {
   "id": "color_largo",
   "categoria": "interprete",
   "desc": "PDF válido: un color con 8 MB de blancos y 4.096 `q` (32 GB si se copia en cada uno; reader-core)."
  },
  {
   "id": "guiones_mosaico",
   "categoria": "interprete",
   "desc": "PDF válido: guiones que acaban a mil millones de puntos, dentro de un mosaico (guiones sin recortar; reader-core)."
  },
  {
   "id": "marcas_abiertas",
   "categoria": "interprete",
   "desc": "PDF válido: tres millones de marcas de contenido abiertas a la vez (tiempo cuadrático; reader-core)."
  }
 ],
 "lectores": [
  {
   "id": "pdfium",
   "nombre": "PDFium 8206",
   "nota": "Chrome, Edge",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "mupdf",
   "nombre": "MuPDF 1.28.7",
   "nota": "zathura",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "asscii",
   "nombre": "ASSCII 0.9 / MuPDF 1.28.7",
   "nota": "MuPDF con dispositivo ASCII ANSI 256, hasta 80 × 40",
   "autor": "@LarryWalters_",
   "emoji": null,
   "asan": false
  },
  {
   "id": "sumatrapdf",
   "nombre": "SumatraPDF 3.6.1",
   "nota": "su motor, compilado en macOS",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "pdfjs",
   "nombre": "pdf.js 6.5.438",
   "nota": "Firefox; medido en Node",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "pdfkit",
   "nombre": "PDFKit macOS 26.6.2",
   "nota": "Vista Previa, Safari",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "poppler",
   "nombre": "Poppler 24.04.0",
   "nota": "Evince, Okular",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "ghostscript",
   "nombre": "Ghostscript 10.08.1",
   "nota": "",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "xpdf",
   "nombre": "Xpdf 4.06",
   "nota": "un proceso nuevo por paso",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "puntillista",
   "nombre": "El Puntillista 4 + MuPDF 1.28.7",
   "nota": "hecho a medida para la arena",
   "autor": "felipebasurto",
   "emoji": null,
   "asan": false
  },
  {
   "id": "laminapdf",
   "nombre": "LaminaPDF 0.5.0",
   "nota": "",
   "autor": "NachE",
   "emoji": null,
   "asan": true
  },
  {
   "id": "kret-pdf-engine",
   "nombre": "kret-pdf-engine 0.1.0 (arena-5f0974a)",
   "nota": "",
   "autor": "no0bie",
   "emoji": null,
   "asan": true
  },
  {
   "id": "boquitapdf",
   "nombre": "BoquitaPDF 3.2.1",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null,
   "asan": true
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF The Two Towers 53b5cea",
   "nota": "derivado de kret-pdf-engine",
   "autor": "Kripta-Studios",
   "emoji": null,
   "asan": true
  },
  {
   "id": "quijote",
   "nombre": "Quijote 2 + MuPDF 1.28.7",
   "nota": "MuPDF más motores propios contra los molinos de viento",
   "autor": "DVerdeV",
   "emoji": null,
   "asan": true
  },
  {
   "id": "sioyek",
   "nombre": "Sioyek 2.0.0",
   "nota": "su motor, MuPDF 1.20.0, con sus pasos",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "churro",
   "nombre": "Churro (con chocolate) 2.1 (PHP 8.6.0)",
   "nota": "PHP sin extensiones de dibujo: se escribe su propio código máquina",
   "autor": "williamgds",
   "emoji": null,
   "asan": false
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.3.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null,
   "asan": true
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.5",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null,
   "asan": false
  },
  {
   "id": "darkline",
   "nombre": "Darkline 073867b",
   "nota": "su motor, hayro, en Rust",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "onlyoffice",
   "nombre": "ONLYOFFICE 10.0.0.169",
   "nota": "Desktop Editors y Docs",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "galgo",
   "nombre": "Galgo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "s-counago",
   "emoji": null,
   "asan": false
  },
  {
   "id": "centollo",
   "nombre": "centollo-pdf 1.6.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null,
   "asan": false
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.4.0",
   "nota": "visor minimalista en Rust, motor propio y MuPDF",
   "autor": "ivanheral",
   "emoji": null,
   "asan": false
  },
  {
   "id": "teseo",
   "nombre": "Teseo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "aintoniodev",
   "emoji": null,
   "asan": false
  },
  {
   "id": "gopdf",
   "nombre": "goPDF 0.1.5",
   "nota": "motor propio en Go puro, sin cgo",
   "autor": "antooro",
   "emoji": null,
   "asan": false
  },
  {
   "id": "reader-core",
   "nombre": "reader-core 0.5.1",
   "nota": "motor en Rust puro sobre Hayro y Vello CPU",
   "autor": "caviri",
   "emoji": null,
   "asan": false
  },
  {
   "id": "cotapdf",
   "nombre": "Cota PDF 0.1.9",
   "nota": "motor propio en Rust, sin MuPDF ni PDFium",
   "autor": "robexe7",
   "emoji": null,
   "asan": false
  },
  {
   "id": "parrocha",
   "nombre": "parrocha 0.1.13",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "jesus-seijas-sp",
   "emoji": null,
   "asan": true
  },
  {
   "id": "goodhartpdf",
   "nombre": "GoodhartPDF 1.0.0",
   "nota": "motor propio en C11, con una ruta rápida por cada monstruo y un intérprete general de respaldo",
   "autor": "XMihura",
   "emoji": null,
   "asan": true
  },
  {
   "id": "zigzagpdf",
   "nombre": "ZigZagPdf 0.1.5",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null,
   "asan": true
  },
  {
   "id": "legio",
   "nombre": "Legio 0.2.1",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "CarlosCaoLopez",
   "emoji": null,
   "asan": true
  },
  {
   "id": "solstice",
   "nombre": "Solstice 0.2.6",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null,
   "asan": false
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.14",
   "nota": "lector en Brainfuck con marcas propias, traducido a C",
   "autor": "Gmarcoel",
   "emoji": null,
   "asan": false
  },
  {
   "id": "thorpedf",
   "nombre": "Thorpedf 1.0.0",
   "nota": "motor propio en C11, desde cero",
   "autor": "imadp7",
   "emoji": null,
   "asan": true
  },
  {
   "id": "bloodpdf",
   "nombre": "BloodPDF 0.1.0",
   "nota": "motor propio en Blood",
   "autor": "ikurotime",
   "emoji": null,
   "asan": false
  },
  {
   "id": "cobolpdf",
   "nombre": "COBOL PDF 0.6.2",
   "nota": "motor propio en COBOL",
   "autor": "ddmr2811",
   "emoji": null,
   "asan": false
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.2.2",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null,
   "asan": false
  },
  {
   "id": "fiuuboom",
   "nombre": "Fiuu-Boom 0.2.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null,
   "asan": true
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.5",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "felipe9962",
   "emoji": null,
   "asan": false
  },
  {
   "id": "sangria",
   "nombre": "Sangría 0.1.1",
   "nota": "motor propio en Blood, sin dependencias",
   "autor": "Nsttt",
   "emoji": null,
   "asan": false
  }
 ],
 "resultados": {
  "pdfium": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.25,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.138,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.502,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.013,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.307,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.732,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.375,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.84,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.404,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.397,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.126,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "form_doble": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 39.609,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.503,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.377,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.133,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 27.34,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.111,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.181,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.484,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.517,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.396,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.249,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.262,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.334,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.389,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.231,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.699,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.789,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.11,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.035,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.098,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.133,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.154,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 12.539,
    "stderr": ""
   }
  },
  "mupdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.633,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "limit error: integer overflow in image"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.286,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: layer/clip nesting too deep"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "library error: Failed to decode JPX image"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "limit error: too many nested graphics states"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.535,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.961,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.709,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.316,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.364,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.24,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.167,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.81,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.092,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: exception stack overflow!"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.832,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.455,
    "stderr": "warning: ... repeated 7 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: exponential functions have at most one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "syntax error: recursive type3 font"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ... repeated 11 times..."
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: too many columns lead to an integer overflow (268435456)"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "warning: cannot render glyph"
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.438,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "warning: ignoring broken ICC profile"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.133,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.74,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.217,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.138,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.586,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.23,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.37,
    "stderr": "warning: padding truncated image"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: object missing 'endobj' token"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.519,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.493,
    "stderr": "library error: Failed to decode JPX image"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.854,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: cannot render glyph"
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "limit error: Overly large image"
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.16,
    "stderr": "warning: ... repeated 67580 times..."
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.27,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "limit error: too many nested graphics states"
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.826,
    "stderr": ""
   }
  },
  "asscii": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.632,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.301,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: format error: damaged document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.34,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.804,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.366,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.072,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.361,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.582,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.178,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.487,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_NO_HINTING): broken file"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_NO_HINTING): broken file"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.082,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "error: format error: damaged document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_NO_HINTING): invalid composite glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.475,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.451,
    "stderr": "warning: ... repeated 8 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: exponential functions have at most one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "error: syntax error: recursive type3 font"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ... repeated 11 times..."
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_NO_HINTING): broken file"
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "warning: ignoring broken ICC profile"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.467,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.226,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "error: format error: damaged document"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_NO_HINTING): array allocation size too large"
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: argument error: password required"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.164,
    "stderr": "error: format error: damaged document"
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.341,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.259,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.163,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.831,
    "stderr": ""
   }
  },
  "sumatrapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "format error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.28,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 24.618,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: dropping unclosed device"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: ... repeated 3 times..."
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: dropping unclosed device"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: ... repeated 2 times..."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.92,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.565,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.34,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.394,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.115,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "warning: ... repeated 2 times..."
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.726,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.665,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.677,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed device"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.125,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "format error: cycle in page tree"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "warning: found duplicate struct tile_record in the store"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.308,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.917,
    "stderr": "warning: ... repeated 8 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "warning: exponential functions have at most one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: dropping unclosed device"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: ... repeated 22 times..."
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: repairing PDF document"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "warning: cannot render glyph"
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.46,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "warning: ignoring broken ICC profile"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.524,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 22.45,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.069,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.605,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.253,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.281,
    "stderr": "warning: padding truncated image"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via )"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.085,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: object missing 'endobj' token"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.112,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 37.186,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.494,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.533,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.915,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via )"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "warning: cannot render glyph"
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: repairing PDF document"
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": "warning: ... repeated 67580 times..."
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.107,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "warning: dropping unclosed device"
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.677,
    "stderr": ""
   }
  },
  "pdfjs": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.281,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.766,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.269,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 36.995,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.281,
    "stderr": "Warning: Invalid stream: \"FormatError: Unknown compression method in flate stream: 101, 115\""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.293,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.019,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": "Warning: Name token is longer than allowed by the spec: 631"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.288,
    "stderr": "Warning: getOperatorList - ignoring XObject: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.377,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.363,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.288,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "guion_q": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.132,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.311,
    "stderr": "Warning: Ignoring circular reference: 4R."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.087,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.697,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.851,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.412,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.295,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.583,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.514,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.281,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.265,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.469,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.993,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.017,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.843,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.297,
    "stderr": "Warning: Not enough parameters for hmoveto; actual: 0, expected: 1"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": "Warning: PDFImage - using the Width/Height of the parent image, for SMask/Mask data."
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.296,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.661,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.293,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "Warning: FormatError: Invalid VerticesPerRow"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.499,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.337,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": "Warning: FormatError: Invalid array of functions."
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.287,
    "stderr": "Warning: Unimplemented ColorSpace object: undefined"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": "Warning: XRef.parse - Invalid \"Root\" reference: \"FormatError: invalid first and n parameters for ObjStm stream\"."
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.51,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.287,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.225,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.471,
    "stderr": "Warning: Visibility expression is too deeply nested"
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": "Warning: Indexing all PDF objects"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": "Warning: getOperatorList - ignoring XObject: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": "Warning: handleTilingType - ignoring pattern: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.749,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.655,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.343,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "Warning: FormatError: Invalid shading function: expected 1-in 3-out, got 32-in 3-out."
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": "Warning: getOperatorList - ignoring ExtGState: \"Error: getOperatorList - ignoring circular reference: 6R\"."
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": "Warning: Error during font loading: Font \"F1\" is not available."
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": "Warning: RangeError: Maximum call stack size exceeded"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.822,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.359,
    "stderr": "Warning: getOperatorList - ignoring errors during \"GetOperatorList: page 0\" task: \"RangeError: Maximum call stack size exceeded\"."
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": "Warning: XRef.parse - Invalid \"Pages\" reference: \"FormatError: invalid object number in the ObjStm stream: [object Object]\"."
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.292,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.323,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.3,
    "stderr": "Warning: FormatError: getEexecBlock - no font program found."
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.233,
    "stderr": "Warning: Charstring exceeds the execution limits."
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.83,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.542,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.292,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.315,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 21.541,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.679,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.773,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.076,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.293,
    "stderr": "Warning: Invalid cMap data: Error: mapBfRange - ignoring data above MAX_MAP_RANGE."
   },
   "ps4_copia_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "sin_endstream": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": "Warning: Indexing all PDF objects"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.732,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.294,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.517,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.766,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.452,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpeg_progresivo_enorme": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.116,
    "stderr": "Warning: Found EOI marker (0xFFD9) while parsing scan data -- ignoring the rest of the image data."
   },
   "tounicode_rango": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": "Warning: Invalid cMap data: Error: mapBfRange - ignoring data above MAX_MAP_RANGE."
   },
   "imagen_cruzada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.06,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.03,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.307,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.297,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.226,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.115,
    "stderr": "Warning: indexObjects: Found \"64642 0 obj\" inside of another \"obj\", caused by missing \"endobj\" -- trying to recover."
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.928,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.466,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.388,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.618,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.317,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.733,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.296,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.072,
    "stderr": ""
   }
  },
  "pdfkit": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.014,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.189,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.846,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.485,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.242,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.142,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.89,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.189,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.942,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.483,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.263,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.245,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.343,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.349,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.033,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.992,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "xref_ancho_cero": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 5.961,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 3.773,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 26.836,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.359,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.348,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.283,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.511,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": "Error (59): Unexpected EOF in JBIG2 stream"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.182,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.603,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.418,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "get_total_composition_dims never succeeded"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 22.52,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.034,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.186,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.544,
    "stderr": ""
   }
  },
  "poppler": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "poppler/error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.663,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Infinite loop in xref table"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "poppler/error: Infinite loop in xref table"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Leftover args in content stream"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Bad image parameters"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.563,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error (316): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "poppler/error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.405,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error (2615): Warning: name token is longer than what the specification says it can be"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": "poppler/error: non-embedded font using identity encoding: X"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": "poppler/error (580): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.709,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "poppler/error: Unknown operator 'endstream'"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.199,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.443,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.408,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.097,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.588,
    "stderr": "poppler/error: Stack underflow in PostScript function"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.334,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.983,
    "stderr": "Bogus memory allocation size"
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "poppler/error: Unknown operator 'endstream'"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.928,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.668,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.184,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.067,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error (672): Object '6 0 obj' is being already parsed"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "poppler/error: src->getDataPtr() is NULL in Splash::blitMask"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Bad image parameters"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.693,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Missing or invalid VerticesPerRow in shading dictionary"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.416,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "poppler/error: Too many elements in Decode array"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Bad image parameters"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "poppler/error: Couldn't read page catalog"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.495,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.1,
    "stderr": "Bogus memory allocation size"
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "poppler/error: No valid XRef size in trailer"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Loop in Pages tree"
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.205,
    "stderr": "poppler/error: Loop detected in optional content visibility expression"
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": "poppler/error: Unterminated string"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "poppler/error (468): Bad color space (fill)"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 22.785,
    "stderr": "Bogus memory allocation size"
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.238,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.043,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "poppler/error: Bad form bounding box value"
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Exponential function with more than one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.398,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: CharProc wants to draw a CharProc that is already being drawn"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Invalid BitsPerCoordinate in shading dictionary"
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.384,
    "stderr": "poppler/error (2000322): Too few (0) args to 'TJ' operator"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Top-level pages object is wrong type (null)"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error (395): Bad image parameters"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "poppler/error: Couldn't create a font for 'X'"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.798,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 21.554,
    "stderr": "poppler/error: read ICCBased color space profile error"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.514,
    "stderr": "poppler/error (432): Incorrect number of arguments in 'sc' command"
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.22,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.116,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.717,
    "stderr": "poppler/error: Did no succeed opening JPX Stream as JP2, trying as J2K."
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.258,
    "stderr": "poppler/error: Component 1 has different WxH than component 0"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.359,
    "stderr": "poppler/error (589): Previous segment handler read too many bytes"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "poppler/error (571): readSymbolDictSeg reports syntax error!"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "poppler/error: non-embedded font using identity encoding: Helvetica"
   },
   "ps4_copia_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 46.204,
    "stderr": "poppler/error: Stack underflow in PostScript function"
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.509,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.878,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.32,
    "stderr": "poppler/error: Did no succeed opening JPX Stream as JP2, trying as J2K."
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.718,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.921,
    "stderr": "Corrupt JPEG data: premature end of data segment"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": "poppler/error: non-embedded font using identity encoding: Helvetica"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.095,
    "stderr": "poppler/error: Incorrect password"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.368,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 34.557,
    "stderr": "Bogus memory allocation size"
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 42.046,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.947,
    "stderr": "Bogus memory allocation size"
   },
   "marcas_abiertas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   }
  },
  "ghostscript": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.2,
    "stderr": "GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.886,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 22.489,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.229,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.693,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.333,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.353,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.167,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.718,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.181,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.93,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.34,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.502,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "jbig2dec FATAL ERROR decoding image: page has no image, cannot be completed"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.708,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.023,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.219,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.506,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.048,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.628,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.632,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.542,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.526,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.394,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 40.931,
    "stderr": "openjpeg warning: unspec CS. 1 component so assuming gray."
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.116,
    "stderr": "openjpeg warning: unspec CS. 64 components. Assuming data RGB."
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.947,
    "stderr": "jbig2dec WARNING failed to find terminating marker code before end of underlying stream, assuming terminating marker code"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": "jbig2dec WARNING failed to decode; treating as end of file (segment 0x01)"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.556,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Catalog dictionary not located in file, unable to proceed"
   },
   "costura_pesada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.018,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.098,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.768,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.36,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.615,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.93,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.641,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.116,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "   **** This file requires a password for access."
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.801,
    "stderr": "Catalog dictionary not located in file, unable to proceed"
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.086,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.024,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.143,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.083,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.227,
    "stderr": ""
   }
  },
  "xpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": "Syntax Error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 1.655,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "Syntax Error: Leftover args in content stream"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": "Out of memory"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": "Syntax Error (48921): Decompression bomb in flate stream"
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "Syntax Error (316): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "Syntax Error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.358,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "Syntax Error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.095,
    "stderr": "Syntax Error: Couldn't find a font for 'X'"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": "Syntax Error (580): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error (605): Bad DCT data: invalid Huffman table index"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "Syntax Error (601): Error in JPX COD marker segment"
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 5.756,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": "Syntax Error: Invalid object type for content stream"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.961,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.886,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.508,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.314,
    "stderr": "Syntax Error: Stack underflow in PostScript function"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.644,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.361,
    "stderr": "Out of memory"
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": "Syntax Error (380): Missing or invalid 'Length' attribute in stream"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.615,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.822,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.374,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.509,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.381,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Invalid VerticesPerRow in shading dictionary"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Incorrect number of function inputs or outputs"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "Syntax Error: Couldn't read page catalog"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.475,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.361,
    "stderr": "Out of memory"
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Loop in Pages tree"
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.998,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error (467): Bad color space (fill)"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.37,
    "stderr": "Out of memory"
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.614,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.725,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error: Bad form bounding box"
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Error: Exponential function with more than one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Loop detected in function objects"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Invalid BitsPerCoordinate in shading dictionary"
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.125,
    "stderr": "Syntax Error: Too many errors - giving up on this content stream"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "Out of memory"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "Syntax Error: Couldn't read page catalog"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Internal Error: Got 'EI' operator"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Error: Couldn't create a font for 'X'"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.617,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": "Syntax Error (432): Incorrect number of arguments in 'sc' command"
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.811,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.57,
    "stderr": "Syntax Error (49156): Decompression bomb in flate stream"
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "Syntax Error (556): Error in JPX SIZ marker segment"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "Syntax Error (563): Duplicate SIZ marker segment in JPX stream"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.923,
    "stderr": "Syntax Warning (514): Naked JPEG 2000 codestream, missing JP2/JPX wrapper"
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error (762): Error in JPX COD marker segment"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.744,
    "stderr": "Syntax Error (589): Invalid segment length in JBIG2 stream"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "Out of memory"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Couldn't find a font for 'Helvetica'"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.253,
    "stderr": "Syntax Error: Stack overflow in PostScript function"
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": "Syntax Error: Couldn't read xref table"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.514,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.087,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.198,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.451,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error (594): Error in JPX COD marker segment"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": "Syntax Error (859): Error in JPX COD marker segment"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.892,
    "stderr": "Syntax Error (672): Invalid image size in DCT stream"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Error: Couldn't find a font for 'Helvetica'"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.165,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.014,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Stack underflow in PostScript function"
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "Command Line Error: Incorrect password"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.13,
    "stderr": "Syntax Error: Couldn't read xref table"
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.792,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.354,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": "Syntax Error: Bad form bounding box"
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.092,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.406,
    "stderr": "Out of memory"
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.778,
    "stderr": ""
   }
  },
  "puntillista": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.628,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.608,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.575,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.946,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.771,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.37,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.873,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.231,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.164,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.779,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.311,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.93,
    "stderr": "warning: ... repeated 9 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: exponential functions have at most one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "syntax error: recursive type3 font"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ... repeated 11 times..."
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: cannot render glyph"
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.442,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "warning: ignoring broken ICC profile"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.119,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.74,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.93,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.205,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.598,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.253,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.016,
    "stderr": "warning: padding truncated image"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: object missing 'endobj' token"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.39,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.567,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.924,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: cannot render glyph"
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document"
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.163,
    "stderr": "warning: ... repeated 67580 times..."
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.26,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.773,
    "stderr": ""
   }
  },
  "laminapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.021,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.153,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/syntax/document.cpp:521:73"
    }
   },
   "cmap_enorme": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==38018==ABORTING"
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.088,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.458,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.445,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/raster/raster.cpp:915:41"
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==38194==ABORTING"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.558,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.443,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.272,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/content/interpreter.cpp:991:83"
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.607,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.591,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.106,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.381,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.039,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.598,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 29.22,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.455,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.575,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.11,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "kret-pdf-engine": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.043,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_pdf.c:1829:70"
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.102,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_rast.c:3610:15"
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 25.913,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==29052==ABORTING"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.118,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.1,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.072,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.463,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.037,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==30020==ABORTING"
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.186,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.106,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 26.979,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.206,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.159,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.235,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==31260==ABORTING"
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.215,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.873,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_rast.c:4096:15"
    }
   },
   "sc_vacio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.001,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.955,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_ps.c:5120:38"
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.336,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 36.687,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.624,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.284,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.091,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.21,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.173,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "boquitapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.454,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.4,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.294,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.126,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.145,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 31.548,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.894,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.334,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.156,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.131,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.69,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.653,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.157,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.701,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.145,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "kriptapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.081,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.23,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.078,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.528,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.144,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.153,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.112,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.106,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.151,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.991,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.142,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.165,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.972,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.733,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.294,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.867,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.685,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.182,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "quijote": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.175,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: ... repeated 2 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 2 times..."
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.15,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: read error; treating as end of file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: read error; treating as end of file"
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "warning: ... repeated 66049 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 66049 times..."
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.96,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.013,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.582,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 32.012,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.172,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.45,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: Too few vertices per row (0)",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/quijote/_deps/quijote-src/src/sombra.c:68:16"
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: unknown JPX colorspace; assuming RGB",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: unknown JPX colorspace; assuming RGB"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot load object (1 0 R) into cache"
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 32.052,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.088,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: exponential functions have at most one input",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: exponential functions have at most one input"
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "syntax error: recursive type3 font",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: recursive type3 font"
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ... repeated 11 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 11 times..."
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot load object (2 0 R) into cache"
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ... repeated 2 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 2 times..."
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.44,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: ignoring broken ICC profile",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring broken ICC profile"
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.129,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.546,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.439,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.184,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.59,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.256,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.974,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: object missing 'endobj' token",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: object missing 'endobj' token"
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.315,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.026,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.029,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.895,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ... repeated 2 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 2 times..."
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.163,
    "stderr": "warning: ... repeated 67580 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 67580 times..."
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.258,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.073,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.125,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.933,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "sioyek": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.831,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image is too wide"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.582,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.366,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ... repeated 2 times..."
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "warning: ... repeated 4225 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: image is too high"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: Failed to decode JPX image"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.484,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.371,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.675,
    "stderr": "error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.397,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.264,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.476,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.936,
    "stderr": "error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: cyclic reference when loading JBIG2 globals"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image width is zero (or less)"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: Failed to read JPX header"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "error: recursive colorspace"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: unsupported number of components: 60"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "error: incorrect number of shading functions"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "error: could not parse color space (6 0 R)"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: cycle in page tree"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": "warning: read error; treating as end of file"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.923,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.486,
    "stderr": "warning: ... repeated 7 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: exponential functions have at most one input"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "error: recursive function"
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring out of range edge flag in mesh"
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: too many syntax errors; ignoring rest of page"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: too many columns lead to an integer overflow (268435456)"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image width is zero (or less)"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "warning: cannot render glyph"
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.448,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "warning: ignoring broken ICC profile"
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.566,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.484,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: Failed to read JPX header"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: Failed to read JPX header"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.346,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": "error: unsupported number of components: 64"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.243,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.034,
    "stderr": "warning: padding truncated image"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: object missing 'endobj' token"
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 37.17,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.281,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.9,
    "stderr": "error: Failed to decode JPX image"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.903,
    "stderr": "Corrupt JPEG data: premature end of data segment"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "warning: cannot render glyph"
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document"
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: malloc of 4503599627370496 bytes failed"
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "error: syntax error in content stream"
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.161,
    "stderr": "warning: object missing 'endobj' token"
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.436,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.126,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.476,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.246,
    "stderr": ""
   }
  },
  "churro": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.537,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.455,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.269,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": "churro: Do: imagen de tamaño no soportado"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.258,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.344,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.264,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.295,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.731,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": "churro: Do: CCITT: demasiadas columnas"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.847,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.265,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.002,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.419,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.518,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.61,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.62,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.317,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.752,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.308,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.287,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.474,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.565,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.561,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.619,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.533,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.272,
    "stderr": "churro: Do: imagen de tamaño no soportado"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": "churro: Do: JPEG 2000 sin datos"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.499,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.374,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.533,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.472,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.766,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.691,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.424,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.526,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.966,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.524,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.278,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.645,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.293,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.875,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.551,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.526,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.36,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.406,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.765,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": "churro: sh: malla con un formato inválido"
   },
   "lista_honda": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.496,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.295,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.586,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.307,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 13.719,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.321,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.407,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 20.234,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.94,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.193,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.306,
    "stderr": "churro: Do: JPEG 2000 mal formado"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.153,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 25.179,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": "churro: Do: imagen de tamaño no soportado"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.418,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 33.447,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 43.75,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.06,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.336,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.426,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.813,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.036,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.293,
    "stderr": "churro: Do: JPEG 2000 de tamaño no soportado"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": "churro: Do: JPEG 2000 mal formado"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": "churro: Do: imagen de tamaño no soportado"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.292,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.849,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.311,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.672,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.448,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.356,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.859,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.594,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.553,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 38.248,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.307,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.579,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.438,
    "stderr": ""
   }
  },
  "anacleto": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.891,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.618,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.1,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==6107==ABORTING"
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior src/raster.c:2045:12"
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.119,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.845,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.21,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.101,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.064,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 48.404,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.784,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.24,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.174,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==9129==ABORTING"
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.336,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 43.529,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.085,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.098,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.337,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.072,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.873,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.96,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.496,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.399,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "pdfinitivo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.547,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.364,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.247,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 2.036,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.021,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.777,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.557,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.118,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.333,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.571,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 41.341,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.258,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.174,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.236,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.696,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.25,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.404,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 42.175,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.705,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.262,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.102,
    "stderr": ""
   }
  },
  "darkline": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.511,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.806,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.367,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.267,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.546,
    "stderr": "darkline: página 1: el motor dejó de dibujar en su presupuesto de seguridad (truncated)"
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.254,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.245,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.18,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.271,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.583,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.401,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.794,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.162,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "mosaico_estirado": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 40.766,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.046,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.393,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.33,
    "stderr": "darkline: página 1: el motor dejó de dibujar en su presupuesto de seguridad (truncated)"
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 26.18,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.251,
    "stderr": ""
   }
  },
  "onlyoffice": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.337,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 1.389,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.205,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.207,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.215,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.333,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.028,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.297,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.253,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.306,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.217,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.226,
    "stderr": ""
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 8.071,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.227,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.217,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.804,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.544,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.515,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.218,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.256,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.017,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.776,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.323,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.335,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.525,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.543,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.222,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.217,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.217,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.227,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.226,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.227,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.345,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.227,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.016,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.013,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.207,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.205,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.024,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.422,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.218,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.369,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.859,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.207,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.215,
    "stderr": "Bogus memory allocation size"
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.344,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.255,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.449,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.483,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.471,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.223,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.243,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.225,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 9.274,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": "Bogus memory allocation size"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.222,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.652,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.223,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.255,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.221,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.603,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.926,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.593,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.215,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "cierre",
    "senal": "SIGBUS",
    "sanitizer": false,
    "real": 7.334,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.233,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.015,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.222,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.319,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.47,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.43,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.21,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.255,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 28.136,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.794,
    "stderr": ""
   }
  },
  "galgo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.014,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.178,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.142,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.312,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.831,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.661,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.324,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.24,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.699,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.102,
    "stderr": ""
   }
  },
  "centollo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.706,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.364,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.853,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.355,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.969,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.72,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.357,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.364,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.238,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.009,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.513,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.777,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.266,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.1,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.027,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "cifrado_abanico": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 14.446,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.098,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 25.642,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   }
  },
  "tinta": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.416,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.678,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.236,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.433,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.929,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 1.115,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.092,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.318,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.387,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.669,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.96,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.11,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 10.734,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 6.394,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.15,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.369,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 1.077,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.496,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.492,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.18,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.857,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.627,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.325,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.599,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.292,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.041,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.02,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 37.858,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.311,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.561,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.893,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.174,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.321,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.315,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.885,
    "stderr": ""
   }
  },
  "teseo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.167,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "aviso: página 1: 1 carácter sin letra que dibujar: fuentes X"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.888,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.482,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.166,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.003,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.012,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.386,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: 3 caracteres sin letra que dibujar: fuentes Helvetica"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.103,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: 2 caracteres sin letra que dibujar: fuentes Arial"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 3 piezas sin dibujar"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 2 piezas sin dibujar"
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "aviso: página 1: contenido dañado: 2 piezas sin dibujar"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.329,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 2 piezas sin dibujar"
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.12,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.54,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.019,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.003,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.087,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.673,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.904,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.523,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.453,
    "stderr": ""
   }
  },
  "gopdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.662,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.37,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.62,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.108,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.127,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.094,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.234,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.472,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.826,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.566,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.235,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.903,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.142,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.312,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.162,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.818,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.885,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.094,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.082,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.859,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "\tgopdf/cmd/gopdf/main.go:65 +0x334"
   },
   "mosaico_inmenso": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.385,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.911,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.155,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.399,
    "stderr": ""
   }
  },
  "reader-core": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.397,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.768,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.577,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.339,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.949,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.35,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.299,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.103,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.386,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.372,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.152,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.8,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.366,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.851,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.002,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.519,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.094,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.279,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "color_largo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 3.481,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 9.244,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   }
  },
  "cotapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.447,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.3,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.009,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.008,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.354,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.291,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.07,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.172,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.309,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.363,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.692,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 5.588,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.942,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.463,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.738,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.376,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.969,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.108,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.12,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.021,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.278,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.425,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.278,
    "stderr": ""
   }
  },
  "parrocha": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.914,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.151,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.356,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.047,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.558,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.155,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.351,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.155,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.092,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.671,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.155,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==47762==ABORTING"
    }
   },
   "recursos_cadena": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.014,
    "stderr": "libc++abi: terminating",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": false,
     "stderr": "libc++abi: terminating"
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==47805==ABORTING"
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==47809==ABORTING"
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.178,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.17,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.221,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.251,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.131,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 8.327,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.132,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 44.985,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.941,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.955,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./p75/c/src/content/interp.cpp:8695:36"
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.466,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.259,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.178,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "goodhartpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.137,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.236,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.181,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.968,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.082,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.18,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.256,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.14,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.619,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.132,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.572,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 33.998,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "zigzagpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.117,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.719,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": false,
     "stderr": "???:?:?: 0x0 in ??? (???)"
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.109,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.269,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.72,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.565,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.355,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.938,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.265,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 42.926,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.696,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.973,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.957,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.179,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.443,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.172,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "legio": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "format error: cycle in page tree",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "format error: cycle in page tree"
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.551,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: image dimensions too large",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: image dimensions too large"
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.926,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: read error; treating as end of file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: read error; treating as end of file"
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "limit error: layer/clip nesting too deep",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: layer/clip nesting too deep"
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "library error: Failed to decode JPX image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "library error: Failed to decode JPX image"
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "limit error: too many nested graphics states",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: too many nested graphics states"
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.464,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.318,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.5,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.239,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.138,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.265,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.126,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.575,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file"
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file"
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: Too few vertices per row (0)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: Too few vertices per row (0)"
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: unknown JPX colorspace; assuming RGB",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: unknown JPX colorspace; assuming RGB"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "format error: cycle in page tree",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "format error: cycle in page tree"
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "limit error: exception stack overflow!",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: exception stack overflow!"
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): invalid composite glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): invalid composite glyph"
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.156,
    "stderr": "warning: too many indirections (possible indirection cycle involving 19 0 R)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: too many indirections (possible indirection cycle involving 19 0 R)"
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "syntax error: recursive type3 font",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: recursive type3 font"
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring out of range edge flag in mesh",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring out of range edge flag in mesh"
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot load object (2 0 R) into cache"
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: too many columns lead to an integer overflow (268435456)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: too many columns lead to an integer overflow (268435456)"
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: ignored error when loading embedded font; attempting to load system font",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignored error when loading embedded font; attempting to load system font"
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file"
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.451,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "warning: ignoring broken ICC profile",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring broken ICC profile"
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior rutas/vuelo/vuelo.c:263:149"
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.313,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.876,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.579,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.178,
    "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: jbig2dec warning: failed to find terminating marker code before end of underlying stream, assuming terminating marker code (segment 4294967295)"
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.14,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: object missing 'endobj' token",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: object missing 'endobj' token"
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.226,
    "stderr": "library error: Failed to decode JPX image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "library error: Failed to decode JPX image"
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.626,
    "stderr": "library error: Failed to decode JPX image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "library error: Failed to decode JPX image"
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.843,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: non-embedded font using identity encoding: Helvetica (mapping via X)"
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): array allocation size too large",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): array allocation size too large"
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: Overly large image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: Overly large image"
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": "warning: object missing 'endobj' token",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: object missing 'endobj' token"
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.532,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 30.068,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.347,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": "limit error: too many nested graphics states",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: too many nested graphics states"
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.094,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "solstice": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.504,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.241,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.138,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.786,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.2,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.112,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.125,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.145,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.047,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.972,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.438,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.362,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.306,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.354,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.199,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.359,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.372,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.095,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.568,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.738,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.267,
    "stderr": ""
   }
  },
  "corchete": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.203,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.687,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.189,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.199,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.789,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.217,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.799,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.196,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.198,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.222,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.185,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.32,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.203,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.056,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.339,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.156,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.322,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.859,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 43.162,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.205,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.196,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.741,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.626,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.862,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.366,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.337,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.205,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.802,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.595,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.406,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.159,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.566,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.247,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.323,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.901,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.783,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.578,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.156,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.065,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.785,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.2,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.476,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.811,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.722,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.239,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.217,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.56,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.627,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.009,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.311,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.21,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.34,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.198,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 20.831,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.196,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.739,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 38.815,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.327,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.255,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.63,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.202,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.425,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.07,
    "stderr": ""
   }
  },
  "thorpedf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior medir/adaptadores/thorpedf/src/thp_trazador_2d.c:2268:27"
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior medir/adaptadores/thorpedf/src/thp_trazador_2d.c:950:34"
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.001,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==55812==ABORTING"
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.791,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.001,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.494,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "bloodpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.507,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.245,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.136,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.134,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.262,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.166,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.315,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.733,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.176,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.086,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "  #63 0x100f57e40"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "  #8 0x18c9a84e0"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.564,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.727,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.029,
    "stderr": "  #63 0x100337870"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.055,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.262,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 2.831,
    "stderr": "  #63 0x1040e05b0"
   },
   "type3_propia": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.016,
    "stderr": "  #63 0x100876f08"
   },
   "cosida_propia": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.016,
    "stderr": "  [... 1023 frames repeated ...]"
   },
   "exponente_enorme": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.016,
    "stderr": "  [... 1020 frames repeated ...]"
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "  #6 0x18c9a84e0"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 21.992,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.658,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.091,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.044,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.055,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.527,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 30.265,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.026,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 5.746,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.538,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.701,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.085,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.114,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.537,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.498,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.325,
    "stderr": ""
   }
  },
  "cobolpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.826,
    "stderr": "aviso: demasiados datos descomprimidos"
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: datos Flate danados"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": "aviso: demasiados q anidados"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "aviso: formularios demasiado anidados"
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: JPEG 2000 demasiado grande"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "aviso: demasiados q anidados"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.706,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.849,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.272,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.317,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.389,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.689,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.616,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.299,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "aviso: segmentos comunes JBIG2 no admitidos"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: JPEG 2000 sin datos de imagen"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.342,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "aviso: faltan filas en una imagen de fax"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.324,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas JPEG 2000 no admitidas"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "aviso: se esperaba un entero en la estructura"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.646,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: formularios demasiado anidados"
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.75,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.706,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: la funcion del degradado no lleva esas entradas"
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "aviso: formularios demasiado anidados"
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "aviso: malla de degradado no admitida"
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.687,
    "stderr": "aviso: se esperaba un entero en la estructura"
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "aviso: /DecodeParms incorrecto"
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: fuente Type1 sin parte cifrada"
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.898,
    "stderr": "aviso: formularios demasiado anidados"
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.36,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.02,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.224,
    "stderr": "aviso: demasiados datos descomprimidos"
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas JPEG 2000 no admitidas"
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.409,
    "stderr": "aviso: demasiados bloques JPEG 2000"
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas JPEG 2000 no admitidas"
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.115,
    "stderr": "aviso: datos JBIG2 cortados"
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "aviso: demasiados simbolos JBIG2"
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.145,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.085,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.153,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": "aviso: JPEG 2000 demasiado grande"
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: medidas JPEG 2000 no admitidas"
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: imagen JPEG no admitida"
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.109,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.473,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.243,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.288,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "aviso: demasiados q anidados"
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.846,
    "stderr": ""
   }
  },
  "colibri": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.038,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.425,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.335,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.168,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.202,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.675,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.235,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.299,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.29,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.732,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.729,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.099,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.187,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.579,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.781,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.471,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.668,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 24.461,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.915,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.615,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.754,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.31,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.887,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.225,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.098,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.625,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.94,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": ""
   }
  },
  "fiuuboom": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.338,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.466,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.239,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.641,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.828,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.861,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.366,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.152,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.15,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.666,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.131,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.112,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.905,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.179,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.498,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.644,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.153,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.807,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.794,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "h1st0ry": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.189,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.398,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.402,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.161,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.103,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.486,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.086,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.082,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.087,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.103,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.685,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.01,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.769,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.218,
    "stderr": ""
   }
  },
  "sangria": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.928,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.746,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.122,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.275,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.127,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guiones_form": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.254,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "smask_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "type3_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cosida_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "exponente_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "malla_sin_bits": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "lista_honda": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "xref_ancho_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "objstm_n_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "predictor_columnas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "final_blancos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_menos_uno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type1_cortada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "subrs_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "knockout_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "icc_alterno": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.943,
    "stderr": ""
   },
   "curva_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sc_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "tj_diminuto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.038,
    "stderr": ""
   },
   "flujo_repetido": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.371,
    "stderr": ""
   },
   "jpx_tesela_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_siz_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_bloques": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_submuestreo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.119,
    "stderr": ""
   },
   "jbig2_region_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "jbig2_simbolos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "tounicode_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_copia_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "sin_endstream": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.661,
    "stderr": ""
   },
   "costura_pesada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.381,
    "stderr": ""
   },
   "mosaico_capas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "mosaico_piezas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "mosaico_estirado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "funciones_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.046,
    "stderr": ""
   },
   "jpx_lado_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.904,
    "stderr": ""
   },
   "jpx_teselas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpeg_progresivo_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.205,
    "stderr": ""
   },
   "tounicode_rango": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "imagen_cruzada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.104,
    "stderr": ""
   },
   "glifos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_menos_cinco": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mosaico_inmenso": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "tinta_falla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "cifrado_abanico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "sin_endobj": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "form_rejilla": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.72,
    "stderr": ""
   },
   "guiones_gruesos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "resaltado_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "bbox_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.051,
    "stderr": ""
   },
   "funciones_listas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "color_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "guiones_mosaico": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "marcas_abiertas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   }
  }
 },
 "fuzz": {
  "pdfium": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "mupdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "asscii": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "sumatrapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfjs": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfkit": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 149,
     "cierre": 1,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": [
     {
      "fichero": "fuzz_funcion_0062.pdf",
      "estado": "cierre",
      "senal": "SIGTRAP",
      "sanitizer": false,
      "detalle": ""
     }
    ]
   }
  },
  "poppler": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "ghostscript": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "xpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "puntillista": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "laminapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "kret-pdf-engine": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "boquitapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "kriptapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "quijote": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "sioyek": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "churro": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "anacleto": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfinitivo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "darkline": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "onlyoffice": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "galgo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "centollo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "tinta": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "teseo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "gopdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "reader-core": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "cotapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "parrocha": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "goodhartpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "zigzagpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "legio": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "solstice": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "corchete": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "thorpedf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "bloodpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "cobolpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "colibri": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "fiuuboom": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "h1st0ry": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "sangria": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  }
 },
 "notas": {
  "pdfium": "Se cuelga en fase_guion (líneas de guiones con una fase de 36 cifras). Se cuelga además en capas_ciclo. Se cuelga además en patron_propio. Se queda además sin memoria en form_doble.",
  "asscii": "Arnés: aguanta los 74 casos de entonces. Asignador con tope de 512 MiB. Catalogado en la revisión: pages.c escribe estructuras internas de MuPDF (fwd_page_map, map_page_count) para recorrer árboles de más de 8192 páginas, correcto con la 1.28.7 pero peligroso con otra versión.",
  "pdfjs": "Se cuelga en clip_hondo (200.000 recortes anidados), en guion_q (40.000 q sin Q y un patrón de guiones de 100.000 números), en contenidos_miles (un /Contents de 300.000 streams) y en diccionario_ancho (400.000 nombres en los recursos de la página). Con la bomba de descompresión va justo: la aguanta por unos segundos. El fuzzing, 149/150: un cuelgue. Se cuelga además en capas_ciclo.",
  "pdfkit": "Se cuelga en fase_guion (líneas de guiones con una fase de 36 cifras) y se cae en longitud_cadena (60.000 streams cuyo /Length apunta al siguiente).",
  "poppler": "Arnés: se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento. Se cuelga además en guion_absurdo, capas_ciclo y trailer_miles.",
  "ghostscript": "Se cuelga en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`): vuelve a leer la fuente en cada `Tf`. Se cuelga además en guion_absurdo.",
  "xpdf": "Se cae (SIGSEGV) con un árbol de páginas de 50.000 niveles (arbol_hondo): lo recorre con recursión y desborda la pila. Hasta el 23-12-2026 nuestro adaptador lo contaba como un error limpio. Se queda sin memoria en guion_q (40.000 q sin Q y un patrón de guiones de 100.000 números): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento. Se cuelga además en capas_ciclo y trailer_miles.",
  "laminapdf": "Arnés: se cuelga con la bomba de descompresión (bomba_flate), porque guarda el flujo entero en vez de leerlo poco a poco; se cae (SIGSEGV; ASan: stack-overflow en cmap.cpp:24) con un CMap de millones de llaves `{`, porque el lexer recursiona una vez por llave (caso dirigido cmap_enorme); bajo UBSan, un /Index de xref con la suma desbordada da UB en document.cpp:521 (indice_signo). Catalogados en la revisión: recursión infinita en objectAt (solo desde las firmas), Brotli sin tope de expansión, y en macOS vuelve a mapear el fichero con mmap(MAP_FIXED) sin comprobar el resultado; hay carreras de hilos en lp_view (la arena no lo usa). Solo debe abrir los PDFs de la arena. Además, se cae en longitud_cadena. Bajo UBSan, union_enorme destapa una conversión indefinida de un grosor descomunal a entero (raster.cpp:915). Y bajo UBSan, malla_fila_enorme convierte a entero un /VerticesPerRow que no cabe (interpreter.cpp:991), callado en la versión normal. Se cuelga además en trailer_miles. Se cuelga además en marcas_abiertas.",
  "kret-pdf-engine": "En caja negra falla en tres casos: se cuelga en contenidos_miles (cada stream de /Contents le cuesta en proporción al tamaño de la página) y en diccionario_ancho (compara cada clave nueva con todas las anteriores), y se cae en longitud_cadena (sigue la cadena de /Length con recursión y desborda la pila). Los sanitizers destapan dos más, callados en la versión normal: en indice_signo, un /Index cuya suma desborda y lleva a escribir fuera de la tabla de referencias (bp_pdf.c:1829), y en union_enorme, una conversión indefinida de un grosor descomunal a entero (bp_rast.c:3610). El fuzzing, 150/150. Se cierra además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se queda además sin memoria en guion_absurdo. Se queda además sin memoria en bbox_repetida.",
  "boquitapdf": "La v3.2.1 (PR n.º 69) aguanta 70 de los 74 casos de entonces y el fuzzing (150/150), también con ASan y UBSan. Corrige los cinco en los que caía la v3.2.0: cff_indice_desordenado, malla_fila_enorme, ps4_cuadrados, ccitt_tramos_cero y guion_lejano. Leídos en el código, sin caso: glifos compuestos y subrutinas de fuente sin tope de trabajo, y llaves anidadas en funciones tipo 4 sin tope de profundidad. Se cuelga además en capas_ciclo y trailer_miles. Se queda además sin memoria en guion_nulo. Se cuelga además en glifo_compuesto. Se cuelga además en guiones_gruesos y bbox_repetida.",
  "kriptapdf": "«The Two Towers» (PR n.º 95) aguanta 125 de los 127 casos y el fuzzing, 150/150, también con ASan y UBSan. Los dos que se le resisten nacen de su revisión, resaltado_lista y bbox_repetida: se queda sin memoria si algo repite miles de veces la referencia a una lista larga (las zonas de un subrayado o la caja de un formulario), porque guarda cada lectura hasta el final de la página.",
  "quijote": "Se queda sin memoria o se cuelga en guion_lejano (líneas de guiones que se salen de la página y acaban a 10⁹ pt). Los otros 71 casos los aguanta. Bajo UBSan, el fuzzing (148/150) destapa comportamiento indefinido al leer números: xref_tabla convierte -1 a unsigned long long (fichero.c:687) y leer_objeto, 1e12 a int (objetos.c:280). Y bajo UBSan, malla_fila_enorme convierte a entero un /VerticesPerRow que no cabe (sombra.c:68), callado en la versión normal. Se queda además sin memoria en guion_absurdo. Se cuelga además en guiones_gruesos.",
  "churro": "v2.1 (PR n.º 82). Aguanta los 74 casos de entonces, con los que antes se colgaba (fase_guion, seac_ciclo, capas_ciclo, form_doble, patron_propio y glifo_compuesto), y el fuzzing, 150/150. De la revisión, sin caso propio todavía: un JPEG 2000 cuya imagen empieza pasada la primera tesela hace escribir a su núcleo nativo antes de la memoria reservada (Jpx.masa); un JBIG2 aritmético y un /ToUnicode con códigos de 24 cifras lo dejan en un bucle, y los bloques de un JPEG 2000 y el `copy` de una función de tipo 4 no tienen tope de memoria.",
  "anacleto": "La 0.3.0 se cae en punto_guion, el caso dirigido a ella: trazar_guion_micro (dispositivo.c:2723) libera la máscara de los puntos sin olvidar el puntero, y el punto siguiente la usa (uso tras liberar bajo ASan; SIGABRT en la versión normal). Bajo UBSan, union_enorme destapa una conversión indefinida de un grosor descomunal a entero (raster.c:2045). Aguanta los otros 70 casos y el fuzzing (150/150), también con ASan. Se cuelga además en trailer_miles. Con ASan cae además en dominio_ancho, callado en la versión normal.",
  "pdfinitivo": "La v0.1.5 aguanta 67 de los 74 casos de entonces y el fuzzing (150/150). Se queda sin memoria en motas_colores, el caso dirigido a ella: junta en lotes los trazos de longitud cero seguidos y reserva unos 64 KB por cada cambio de color. Se cae en longitud_cadena (desborda la pila) y se cuelga en diccionario_ancho (400.000 nombres en los recursos de la página). Anotado en la revisión, sin caso: juntar_guiones de coste cuadrático, mosaicos anidados hasta 192 niveles y un JPEG con muchos marcadores SOS, que decodifica entero en cada uno. Se cuelga además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se cuelga además en trailer_miles. Se cuelga además en form_doble. Se queda además sin memoria en patron_propio.",
  "darkline": "La v1.5.16 (PR n.º 94) aguanta 124 de los 127 casos y el fuzzing (150/150). Los tres que se le resisten son de su dibujante de mosaicos (render/tiling/cell.rs): muchas piezas opacas apiladas en la celda le cuestan un trabajo exponencial, con veinte mil desborda la pila, y una celda muy estrecha y muy alta la recorre casi sin fin.",
  "onlyoffice": "Arnés: se cierra con SIGSEGV ante un árbol de páginas de 50.000 niveles (arbol_hondo), se cuelga con 200.000 recortes anidados sin cerrar (clip_hondo) y se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q. Además, se cuelga en guion_lejano. Se cierra además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se cuelga además en guion_absurdo, capas_ciclo y trailer_miles. Se cierra además en patron_propio.",
  "galgo": "Arnés: aguanta 73 de los 74 casos de entonces. Con PDFs hostiles solo provoca pánicos, abortos y crecimiento de memoria sin tope (zonas de Deflate, Trozos; desbordamiento del predictor en documento.rs:628), no corrupción. Se cuelga además en arbol_ciclo_ancho.",
  "centollo": "La v1.5.0 aguanta los 74 casos de entonces y el fuzzing (150/150): arregla indexed_ciclo y cadena_repetida, los dos que tumbaban a la 1.4.0. Anotado en la revisión, sin caso: los trazos de guiones diminutos se guardan ya ensanchados, hasta 4096, sin contar lo que ocupan (src/native/draw/deferred.rs); con cien trazos de 60.000 tramos llega a 4,2 GB, pero esa página cuelga también a los motores maduros.",
  "tinta": "La v0.4.0 arregla guion_q y clip_hondo. Se cae (SIGABRT, desborde de pila) en smask_recursiva, el caso dirigido a ella: busca los recursos del grupo de una SMask en los de la página, y si los dos llaman igual a su ExtGState vuelve a entrar sin fin. Se queda sin memoria en guion_lejano (parte en guiones la línea entera, también lo que cae fuera de la página) y se cuelga en motas_colores y puntos_grosor, con un millón de puntos cada uno. Se queda además sin memoria en guion_absurdo.",
  "teseo": "El motor 3e96b46 (PR n.º 70) aguanta los 74 casos de entonces y el fuzzing (150/150), y ya no se cuelga en diccionario_ancho. Leído en el código, sin caso: el tope de trabajo de JBIG2 es por imagen y no por página, así que muchas imágenes enormes seguidas suman.",
  "gopdf": "La v0.1.5 (PR n.º 85) aguanta los 74 casos de entonces y el fuzzing (150/150): arreglados los cuatro que tiraban a la v0.1.2 (malla_fila_enorme, capas_ciclo, trailer_miles y form_doble). De la revisión, sin caso propio todavía: un /ToUnicode o un /W con rangos de miles de millones lo deja en un bucle, un mosaico con una /BBox enorme desborda la cuenta de celdas, un JPEG 2000 con miles de componentes y teselas gasta memoria sin tope, y un índice que empieza en un objeto negativo acaba en pánico.",
  "reader-core": "La v0.5.1 (PR n.º 96) aguanta 123 de los 127 casos y el fuzzing (150/150). Los cuatro que se le resisten nacen de su revisión: se cuelga con listas de funciones anidadas en abanico (funciones_listas, work_limits.rs) y con millones de marcas abiertas (marcas_abiertas), y se queda sin memoria con un color larguísimo copiado por miles de `q` (color_largo) y con guiones que acaban a mil millones de puntos dentro de un mosaico (guiones_mosaico, pdf_fast.rs).",
  "cotapdf": "Arnés: se cuelga con un /Contents de 300.000 streams pequeños (contenidos_miles), el caso dirigido a él: descomprime los streams de /Contents con un hilo del sistema por stream, sin tope (render/content.rs: page_contents). Catalogados en la revisión, solo DoS: CCITT sin tope de filas, presupuesto de Inflate que se comprueba tarde, funciones de costura exponenciales, predictor PNG de 2 GB, JBIG2 a un byte por píxel y un pánico por desbordamiento en las object streams. Se cuelga además en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`). Se cuelga además en diccionario_ancho (400.000 nombres en los recursos de la página). Se cuelga además en fuentes_alias (lo mismo que fuente_directa, después de usar otros 200 nombres de fuente). Se cuelga además en capas_ciclo y trailer_miles. Se cuelga además en glifo_compuesto.",
  "parrocha": "La v0.1.13 (PR n.º 75) aguanta 68 de los 74 casos de entonces y el fuzzing (150/150, también con ASan y UBSan), y corrige tres en los que caía la v0.1.12: jpx_componente_vacio, funciones_lista y union_enorme. Cae en los cuatro nacidos de su revisión: escribe fuera de su memoria si el primer stream de /Contents se infla más de 64 veces (inflado_doble), aborta con /Resources tras 50 referencias (recursos_cadena) y, con ASan, lee memoria ya liberada (bbox_referencias) y fuera de la pila (dominio_ancho). Se cuelga en trailer_miles y en glifo_compuesto.",
  "zigzagpdf": "La v0.1.5 (PR n.º 71) aguanta 71 de los 74 casos de entonces y el fuzzing (150/150). Cae en los nacidos de su revisión: una imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores la tira (resta fuera de la fila; image.zig:331). Leído en el código, sin caso: si el diccionario /Encrypt viene dentro de un object stream, guarda nombres de una memoria que luego libera (crypt.zig:85). Queda, solo por coste: en un grupo knockout, los elementos con transparencia se dibujan dos veces, y anidados, el trabajo se dobla en cada nivel. Se cuelga además en trailer_miles. Se cuelga además en patron_propio.",
  "legio": "v0.2.1 (PR n.º 81). Aguanta los 74 casos de entonces, también con ASan y UBSan: arreglados los tres en que caía la v0.1.0 (ps4_negada, puntos_grosor y capas_ciclo). En el fuzzing, 150/150; con sanitizers, 149/150, por un número infinito convertido a entero al leer el índice, en el código de MuPDF que le sirve de reserva (pdf-xref.c). De la revisión: un operador `sc` sin operandos junto a un flujo de más de 4 MB lee un puntero nulo (vuelo.c), y los TJ de millones de letras, las líneas degeneradas y un contenido repetido cientos de veces gastan memoria sin tope. Se queda además sin memoria en guiones_gruesos.",
  "solstice": "La v0.2.6 (PR n.º 97) aguanta 126 de los 127 casos y el fuzzing (150/150). De la revisión, probado y sin caso propio: se cuelga con decenas de mosaicos translúcidos anidados que pintan dos veces el siguiente, como MuPDF, PDFium, Poppler y pdf.js. Leído en el código: al descomprimir en paralelo, el tope de memoria es por trozo y no por página (flate.rs). Se cuelga además en guiones_gruesos.",
  "corchete": "El 0.14 aguanta 68 de los 74 casos de entonces y 148 de las 150 mutaciones: no se cae nunca, pero se queda pensando más de 45 s en motas_colores, fuente_directa, ps4_negada, puntos_grosor y fuentes_alias. Es un intérprete de un solo hilo, así que lo que cuesta mucho no lo termina. Se cuelga además en ps4_ramas (64 `if` anidados).",
  "thorpedf": "Aguanta el fuzzing (150/150) y 71 de los 74 casos de entonces: en union_enorme, bajo UBSan, convierte a entero una coordenada que no cabe (thp_trazador_2d.c:2268), callado en la versión normal. Aparte, en el corpus de PDFs reales se cae en 36 de las 815 páginas. Anotado en la revisión: ASCII85 con la abreviatura z y los Forms anidados. Bajo UBSan cae además en guion_absurdo, callado en la versión normal. Se cierra además en patron_propio.",
  "bloodpdf": "Aguanta 70 de los 74 casos de entonces y el fuzzing (150/150). Desborda la pila con un espacio de color y con un JBIG2 que se tienen a sí mismos como base (indexed_ciclo, jbig2_ciclo) y con un mosaico relleno de sí mismo (patron_propio), y se cuelga con un Form que se llama dos veces (form_doble), porque solo corta por profundidad.",
  "cobolpdf": "La v0.6.2 (PR n.º 99) aguanta los 127 casos y el fuzzing (150/150), como la v0.6.1. No siempre dibuja lo mismo: en la v0.6.1, una página de PDFs reales salía sin sus degradados unas 7 veces de cada 1.000, y el autor avisa de que sigue sin resolver.",
  "colibri": "La v1.2.2 aguanta los 74 casos de entonces y el fuzzing (150/150). En union_enorme, el caso dirigido a ella, la 1.2.1 partía el arco en infinitos segmentos y reservaba unos 10 GB; la 1.2.2 limita el grosor y acaba en milisegundos. También pone tope a los glifos compuestos y a las cadenas de object streams, anotados en la revisión anterior. Su adaptador sigue abandonando por su cuenta a los 42 s o a los 16 GB, por debajo de los límites de la arena, pero ningún caso ha dependido de eso.",
  "fiuuboom": "La v0.2.0 (PR n.º 89) aguanta los 74 casos de entonces y el fuzzing (150/150), también con ASan y UBSan; la v0.1.0, 66. De la revisión, sin caso propio y sin confirmar: los patrones de celda pequeña metidos unos en otros pueden pedir unos 800 MB por nivel (celdilla.rpgle).",
  "h1st0ry": "La v0.1.5 (PR n.º 92) aguanta 126 de los 127 casos y el fuzzing (150/150). Se cuelga en guiones_gruesos, nacido de su revisión: miles de líneas repetidas muy gruesas con guiones diminutos (stroke.rs). La v0.1.2 ya reservaba una rejilla de toda la página por cada trazo fino larguísimo (exec.rs, sin confirmar).",
  "sangria": "La v0.1.1 (PR n.º 76) aguanta los 74 casos de entonces y el fuzzing (150/150). De la revisión, sin caso propio todavía: una cadena de funciones de tipo 3 con muchos trozos que son la siguiente se carga entera cada vez y crece sin tope (res.blood), y un JPEG 2000 o un JPEG progresivo que dicen medir 32.000 píxeles de lado reservan muchos gigas sin mirar cuántos datos traen."
 }
};
