# Barrios de Alicante

**46 zonas · 54 polígonos · 1 mapa para compartir**

¿Dónde acaba San Gabriel y empieza Polígono Babel? ¿Por qué Tabarca y Urbanova se iluminan a la vez? Explora los límites que utiliza la Guía Urbana del Ayuntamiento de Alicante.

**[Abrir el mapa](https://avparquedelmar.github.io/barrios-alicante/)** · [Descargar GeoJSON](https://avparquedelmar.github.io/barrios-alicante/barrios.geojson) · [Descargar y ejecutar el ejemplo](#tu-primera-aplicación-en-javascript)

[![Vista de la costa de Alicante y los barrios coloreados en el mapa interactivo](mapa.png)](https://avparquedelmar.github.io/barrios-alicante/)

En [AV Parque del Mar](https://avparquedelmaralicante.com/) compartimos este mapa para que puedas consultar los límites de cada barrio, enlazar su ficha y descargar sus datos.

## Encuentra y comparte un barrio

1. Escribe «gran via» o pulsa una zona del mapa. Los colores distinguen áreas vecinas y no representan cantidades.
2. Activa **Calles** para orientarte. Con **Municipio** verás también las partidas y Tabarca.
3. Pulsa **Copiar enlace** para compartir una vista como [Gran Vía Sur](https://avparquedelmar.github.io/barrios-alicante/#gran-via-sur). Pulsa **↓ GeoJSON** en la ficha para guardar solo esa zona.

## Elige la descarga

| Quiero… | Fichero | Contenido |
| --- | --- | --- |
| Consultar la lista de barrios | [barrios.json](https://avparquedelmar.github.io/barrios-alicante/barrios.json) | Nombres e identificadores, sin coordenadas |
| Abrir el mapa en QGIS | [barrios.geojson](https://avparquedelmar.github.io/barrios-alicante/barrios.geojson) | Una colección de 46 elementos |
| Trabajar con San Gabriel | [san-gabriel.geojson](https://avparquedelmar.github.io/barrios-alicante/barrios/san-gabriel.geojson) | Un elemento con toda su geometría |

En QGIS basta con arrastrar el GeoJSON guardado a la ventana del mapa. Para obtener otra zona, sustituye `san-gabriel` en la URL por el valor de `id` del índice.

## Tu primera aplicación en JavaScript

**¿En qué barrio?** muestra cómo averiguar a qué barrio pertenece un punto a partir de sus coordenadas. Al abrirse, carga automáticamente `barrios.geojson` desde la misma carpeta que `ejemplo.html`.

### Descarga y ejecuta el ejemplo

1. **Descarga los datos.** Guarda [barrios.geojson](https://avparquedelmar.github.io/barrios-alicante/barrios.geojson) en una carpeta nueva con ese nombre exacto. Si el navegador muestra el contenido, usa «Guardar enlace como…».
2. **Descarga el código.** Guarda [ejemplo.html](https://github.com/avparquedelmar/barrios-alicante/raw/refs/heads/main/ejemplo.html), [leaflet.js](https://github.com/avparquedelmar/barrios-alicante/raw/refs/heads/main/leaflet.js) y [leaflet.css](https://github.com/avparquedelmar/barrios-alicante/raw/refs/heads/main/leaflet.css) junto a `barrios.geojson`. Los dos últimos archivos permiten dibujar el mapa.
3. **Ejecuta el ejemplo en tu ordenador.** Abre una terminal en la carpeta descomprimida y ejecuta el siguiente comando con Python 3. En Windows puedes sustituir `python3` por `py`.

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

4. Abre [el ejemplo local](http://127.0.0.1:8000/ejemplo.html) y pulsa en el mapa. Verás el barrio y las coordenadas del clic. Para detener el servidor pulsa Ctrl+C.

La línea `fetch('./barrios.geojson')` lee la copia que acabas de descargar. El servidor local permite al navegador leerla automáticamente, incluso sin conexión a internet. Si abres el HTML con doble clic, el navegador puede bloquear esa lectura.

### Cómo identifica el barrio

Leaflet devuelve la latitud y longitud del clic. El código las convierte al orden GeoJSON, `[longitud, latitud]`, y comprueba si el punto está dentro de cada polígono. Para ello cuenta los cruces de un rayo horizontal con sus límites y tiene en cuenta los posibles huecos.

El ejemplo muestra las coordenadas con siete decimales (el cálculo utiliza los valores originales), resalta las zonas que contienen el punto y muestra todos sus nombres si hay varias coincidencias. En puntos sin coincidencia muestra «Sin barrio identificado». Los resultados junto a los límites deben interpretarse con cautela.

Abre `ejemplo.html` con un editor de texto para ver las funciones `dentroDelAnillo` y `contiene` y el tratamiento del clic.

## Ejecuta el visor en tu equipo

Con Git y Python 3 instalados, abre una terminal y ejecuta estos comandos.

```sh
git clone https://github.com/avparquedelmar/barrios-alicante.git
cd barrios-alicante
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [localhost en el puerto 8000](http://127.0.0.1:8000/). En Windows puedes sustituir `python3` por `py`. Para detener el servidor pulsa Ctrl+C. El visor lee archivos locales mediante HTTP. Solo la capa opcional de calles necesita conexión.

## Fuente y alcance

Cartografía de la [Guía Urbana del Ayuntamiento de Alicante](https://mapas.alicante.es/) consultada el **2026-12-18**. Agrupamos las piezas por nombre, conservando las coordenadas. Algunas unidades reúnen lugares distantes. Otras denominaciones vecinales, como Parque del Mar, carecen de polígono propio en esta capa.

Consulta [cómo preparamos, verificamos y atribuimos los datos](DATOS.md) antes de cruzarlos con otras fuentes. La [licencia MIT](LICENSE) cubre el código propio. [Leaflet](LICENCIA-Leaflet.txt) y la cartografía mantienen sus condiciones respectivas.

¿Has encontrado una diferencia con el mapa municipal? [Abre una incidencia](https://github.com/avparquedelmar/barrios-alicante/issues/new) con el enlace al barrio y la fuente de contraste. Evita incluir direcciones personales.
