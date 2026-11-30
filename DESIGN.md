# UVIA News · Cuaderno de diseño

## Referencias observadas el 30 de noviembre de 2026

La portada de [Editions Fall ’26](https://www.shopify.com/editions/fall2026) combina una barra azul horizontal, una palabra blanca monumental en vertical, un índice monoespaciado de once capítulos y un campo oscuro de nodos con pequeñas imágenes conectadas por líneas. Durante la carga el campo oscuro aparece primero. La edición alterna módulos visuales extensos con actualizaciones breves. La observación corresponde al navegador de escritorio. Las fuentes exactas, los tiempos y los puntos de corte de Shopify quedan sin medir.

[Polaris App Home v2](https://shopify.dev/docs/api/app-home/latest) documenta navegación, patrones de página, componentes y diálogos para aplicaciones integradas. UVIA toma la acción principal reconocible, etiquetas previsibles y estados explícitos. El sitio utiliza controles HTML nativos.

## Identidad y composición

La mancha de tinta de la mascota da origen a la marca tipográfica. Una serif de contraste ocupa la portada. La segunda línea en cursiva introduce la voz del lector. Un plano lima enmarca la pieza visual. La página de lectura reserva el movimiento al instante de apertura. La aurora del sitio inicial se conserva en el código de origen y se retira del fondo de lectura para reducir trabajo por fotograma.

Los tokens se mantienen en la raíz de web/style.css. Papel #f6f5ef, tinta #171b18, texto secundario #50584d, filetes #a9afa0, lima #d9ed73 y foco #155c9a. La tipografía emplea Georgia para titulares, Arial para controles y Courier New para fuentes y fechas, con familias de sistema de respaldo. El cuerpo parte de 16 px. Los titulares usan escalas fluidas. El ancho máximo es 90 rem y el margen crece de 1 a 4 rem.

La portada reparte el espacio entre texto y figura en proporción 1,23 a 1. A 45 rem o menos, la figura pasa debajo del botón y cambia de proporción. Las noticias se componen con una columna de procedencia, titular y resumen, y acción de guardado. El primer resultado recibe el titular mayor. En móvil la fuente precede al titular y el control baja a otra línea.

## Componentes y estados

La cabecera ofrece edición y guardadas mediante enlaces con historial. Los metadatos identifican fecha, tema y fuente. El lector enlaza a la publicación original. Las acciones tienen una altura mínima de 44 px y foco con contorno. El botón principal usa tinta y el botón guardado suma texto y estado presionado. El campo de búsqueda mantiene una etiqueta visible. Los diálogos nativos administran el foco, el cierre con Escape y el fondo inerte. La validación conserva las casillas marcadas. Un aviso identifica almacenamiento bloqueado. El listado vacío distingue una búsqueda sin resultados de una colección sin guardados.

El texto principal aparece en 420 ms con un desplazamiento de 6 px. El párrafo y la imagen siguen con un breve desfase. El diálogo se abre en 180 ms. La preferencia de movimiento reducido elimina estas entradas. La página inicial usa recursos locales. El motor 3D solo se descarga al entrar al estudio. La ilustración original cubre dispositivos sin WebGL.
