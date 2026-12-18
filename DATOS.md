# Guía de los datos

[Volver al proyecto](README.md) · [Ver el municipio](https://avparquedelmar.github.io/barrios-alicante/)

## Procedencia y atribución

> Ayuntamiento de Alicante, Guía Urbana, capa Barrio, consulta del 2026-12-18. Agrupación y etiquetas de AV Parque del Mar.

Puedes usar esa cita junto con un enlace a la [consulta original en GeoJSON](https://guiaurbana.alicante.es/geoserver/publicowfs/wfs?service=WFS&version=1.1.0&request=GetFeature&typeName=publicowfs:Barrio&outputFormat=application/json&srsName=EPSG:4326). Indica los cambios adicionales que hagas y conserva la fecha. Esta edición ciudadana no implica respaldo municipal.

El [catálogo WFS](https://guiaurbana.alicante.es/geoserver/publicowfs/wfs?service=WFS&version=1.1.0&request=GetCapabilities) declara `NONE` en tarifas y restricciones de acceso. No hemos localizado una licencia específica para esta capa. Publicamos la información municipal con atribución dentro del marco general de reutilización de información pública de la [Ley valenciana 1/2022, artículo 41](https://www.boe.es/buscar/act.php?id=BOE-A-2022-8187#a4-3) y la [Ley 37/2007](https://www.boe.es/buscar/act.php?id=BOE-A-2007-19814). No asignamos una licencia propia a los datos municipales.

Las calles opcionales se solicitan directamente a [OpenStreetMap](https://www.openstreetmap.org/copyright). Sus teselas quedan fuera de las descargas. Al activar esa capa el navegador comunica al proveedor la zona visible y la dirección IP de la conexión.

## Cómo leer una fila

```json
{"id":"gran-via-sur","nombre":"Gran Vía Sur","NOMBRE":"GRAN VIA SUR","piezas":1}
```

| Campo | Qué significa |
| --- | --- |
| `id` | Identificador del proyecto para enlaces y archivos. No es un código municipal. |
| `nombre` | Etiqueta para mostrar, con ajustes de mayúsculas, espacios y tildes. |
| `NOMBRE` | Texto municipal exacto para cruzar con la fuente. |
| `piezas` | Número de polígonos agrupados en la unidad. |

El índice es una lista. En el GeoJSON esos campos están en `feature.properties`. Cada fichero individual contiene una `Feature` con geometría `MultiPolygon`, incluso si tiene una sola pieza. El fichero completo es una `FeatureCollection`. Las coordenadas siguen el orden **longitud, latitud** en grados WGS84. Para medir superficies usa una proyección adecuada, por ejemplo ETRS89 / UTM zona 30N (EPSG:25830).

## Qué comprobamos

- Los 46 nombres municipales coincidieron con las unidades de las tablas de población por barrios de 2025 que empleamos en el estudio. La fecha de consulta no acredita la vigencia histórica de los límites.
- Se conservaron los 54 polígonos y sus anillos sin simplificar. Agrupamos por `NOMBRE` y omitimos los identificadores técnicos de cada pieza. El Palmeral, Urbanova y Tabarca figuran en una misma unidad. «Disperso Partidas» también cuenta entre las 46.
- Las 54 geometrías individuales superaron la comprobación de validez con Shapely. Diez pares de polígonos tienen intersecciones de área positiva muy pequeñas. No se corrigieron ni se certifica una cobertura sin huecos. Si asignas puntos a zonas, revisa los casos sin coincidencia o con varias antes de sumar. Evita contar dos veces una misma observación.

## Reproducir la edición

Descarga la consulta original enlazada arriba como `original.geojson` fuera del repositorio. Desde la raíz de una copia de trabajo limpia ejecuta lo siguiente con Python 3.

```sh
python3 preparar.py ../original.geojson
git status --short
git diff --stat
```

El programa reescribe los dos archivos generales y las fichas. Se detiene si cambia el número de piezas o unidades. Antes de actualizar, revisa también cambios de nombres, identificadores, archivos obsoletos y geometrías. Repite las comprobaciones espaciales y actualiza la fecha de consulta. El servicio municipal puede cambiar y el visor no se sincroniza automáticamente. Para reproducir un análisis conserva el identificador del commit utilizado.
