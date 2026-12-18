# Barrios de Alicante

**46 zonas · 54 polígonos · 1 mapa para compartir**

¿Dónde acaba San Gabriel y empieza Polígono Babel? ¿Por qué Tabarca y Urbanova se iluminan a la vez? Explora los límites que utiliza la Guía Urbana del Ayuntamiento de Alicante y llévatelos a tu propio proyecto.

**[Abrir el mapa](https://avparquedelmar.github.io/barrios-alicante/)** · [Descargar GeoJSON](https://avparquedelmar.github.io/barrios-alicante/barrios.geojson) · [Probar el ejemplo en JavaScript](https://avparquedelmar.github.io/barrios-alicante/ejemplo.html)

[![Vista de la costa de Alicante y los barrios coloreados en el mapa interactivo](mapa.png)](https://avparquedelmar.github.io/barrios-alicante/)

En [AV Parque del Mar](https://avparquedelmaralicante.com/) necesitábamos situar las inversiones municipales por barrios. Compartimos la cartografía que usamos para que puedas empezar directamente con tu pregunta, ya sea sobre arbolado, transporte o equipamientos.

## Encuentra y comparte un barrio

1. Escribe «gran via» o pulsa una zona del mapa. Los colores distinguen áreas vecinas y no representan cantidades.
2. Activa **Calles** para orientarte. Con **Municipio** verás también las partidas y Tabarca.
3. Pulsa **Copiar enlace** para compartir una vista como [Gran Vía Sur](https://avparquedelmar.github.io/barrios-alicante/#gran-via-sur). Pulsa **↓ GeoJSON** en la ficha para guardar solo esa zona.

## Elige la descarga

| Quiero… | Fichero | Contenido |
| --- | --- | --- |
| Crear un selector de barrios | [barrios.json](https://avparquedelmar.github.io/barrios-alicante/barrios.json) | Nombres e identificadores, sin coordenadas |
| Abrir el mapa en QGIS | [barrios.geojson](https://avparquedelmar.github.io/barrios-alicante/barrios.geojson) | Una colección de 46 elementos |
| Trabajar con San Gabriel | [san-gabriel.geojson](https://avparquedelmar.github.io/barrios-alicante/barrios/san-gabriel.geojson) | Un elemento con toda su geometría |

En QGIS basta con arrastrar el GeoJSON guardado a la ventana del mapa. Para obtener otra zona, sustituye `san-gabriel` en la URL por el valor de `id` del índice.

## Tu primera aplicación en JavaScript

[Un barrio al azar](https://avparquedelmar.github.io/barrios-alicante/ejemplo.html) elige una zona, indica cuántas piezas tiene y abre su mapa. Todo cabe en [un archivo HTML](ejemplo.html).

1. Abre [el código del ejemplo](https://github.com/avparquedelmar/barrios-alicante/blob/main/ejemplo.html) y descarga el archivo con **Download raw file**.
2. Abre `ejemplo.html` en un navegador con conexión a internet. Pulsa **Elegir otro barrio**.
3. Edita el archivo en un editor de texto. Prueba a cambiar `barrios.filter(b => b !== anterior)` por `barrios.filter(b => b !== anterior && b.piezas === 1)`. Guarda y recarga. Ahora solo aparecerán zonas de una pieza.

La idea básica es leer el índice público y construir enlaces con cada identificador. Puedes probar esto en la consola del navegador desde el visor.

```js
const base = 'https://avparquedelmar.github.io/barrios-alicante/';
const respuesta = await fetch(base + 'barrios.json');
if (!respuesta.ok) throw Error(respuesta.status);
const barrios = await respuesta.json();
console.table(barrios.map(b => ({
  barrio: b.nombre,
  mapa: base + '#' + b.id,
  datos: base + 'barrios/' + b.id + '.geojson'
})));
```

## Ejecuta el visor en tu equipo

Con Git y Python 3 instalados, abre una terminal y ejecuta estos comandos.

```sh
git clone https://github.com/avparquedelmar/barrios-alicante.git
cd barrios-alicante
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [localhost en el puerto 8000](http://127.0.0.1:8000/). En Windows puedes sustituir `python3` por `py`. Para detener el servidor pulsa Ctrl+C. El visor lee archivos locales mediante HTTP. Solo la capa opcional de calles necesita conexión. El ejemplo usa el índice público salvo que cambies su variable `base` por `'./'`.

## Fuente y alcance

Cartografía de la [Guía Urbana del Ayuntamiento de Alicante](https://mapas.alicante.es/) consultada el **2026-12-18**. Agrupamos las piezas por nombre, conservando las coordenadas. Algunas unidades reúnen lugares distantes. Otras denominaciones vecinales, como Parque del Mar, carecen de polígono propio en esta capa.

Consulta [cómo preparamos, verificamos y atribuimos los datos](DATOS.md) antes de cruzarlos con otras fuentes. La [licencia MIT](LICENSE) cubre el código propio. [Leaflet](LICENCIA-Leaflet.txt) y la cartografía mantienen sus condiciones respectivas.

¿Has encontrado una diferencia con el mapa municipal? [Abre una incidencia](https://github.com/avparquedelmar/barrios-alicante/issues/new) con el enlace al barrio y la fuente de contraste. Evita incluir direcciones personales.
