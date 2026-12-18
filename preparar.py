"""Regenera los ficheros desde una descarga WFS guardada fuera del proyecto."""
import json
import re
import sys
import unicodedata
from pathlib import Path

def guardar(ruta, datos):
    Path(ruta).write_text(json.dumps(datos, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')

def etiqueta(nombre):
    cambios = dict(Benalua='Benalúa', Asis='Asís', Jardin='Jardín', Diputacion='Diputación',
                   Via='Vía', Ii='II', Xxiii='XXIII', Nicolas='Nicolás', Angeles='Ángeles',
                   Repos='Repòs', Poligono='Polígono', Agustin='Agustín', Sananton='San Antón',
                   Tombola='Tómbola', De='de', Del='del', Las='las')
    return ' '.join(cambios.get(p,p) if i else (p if p in ['Las','Los'] else cambios.get(p,p))
                    for i,p in enumerate(nombre.title().split()))

def agrupar(datos):
    grupos = {}
    for f in datos['features']:
        if f['geometry']['type'] != 'Polygon':
            raise ValueError('Ha cambiado el tipo de geometría')
        grupos.setdefault(f['properties']['NOMBRE'], []).append(f['geometry']['coordinates'])
    if len(grupos) != 46 or len(datos['features']) != 54:
        raise ValueError('Revisar el cambio en el número de unidades o polígonos')
    for original, piezas in sorted(grupos.items()):
        nombre = etiqueta(original)
        base = unicodedata.normalize('NFD', nombre.lower()).encode('ascii','ignore').decode()
        slug = re.sub('[^a-z0-9]+','-',base).strip('-')
        yield dict(type='Feature', id=slug,
                   properties=dict(id=slug, nombre=nombre, NOMBRE=original, piezas=len(piezas)),
                   geometry=dict(type='MultiPolygon', coordinates=piezas))

if __name__ == '__main__':
    filas = list(agrupar(json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))))
    if len({f['id'] for f in filas}) != len(filas):
        raise ValueError('Identificador repetido')
    Path('barrios').mkdir(exist_ok=True)
    for f in filas:
        guardar('barrios/' + f['id'] + '.geojson', f)
    guardar('barrios.geojson', dict(type='FeatureCollection', features=filas))
    guardar('barrios.json', [f['properties'] for f in filas])
