const el = selector => document.querySelector(selector);
const mapa = L.map('mapa', {zoomControl:false, zoomSnap:0.1, minZoom:9, maxZoom:19});
L.control.zoom({position:'topright'}).addTo(mapa);
L.control.scale({imperial:false}).addTo(mapa);
const calles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
});
const colores = ['#309c91','#87c9b0','#438997','#e6b45e','#63b4bd','#afcb86'];
const normal = texto => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const lista = el('#lista');
const ficha = el('article');
const ciudad = () => mapa.fitBounds([[38.321,-0.535],[38.391,-0.405]],{padding:[12,12]});
ciudad();

async function iniciar(){
  const respuesta = await fetch('barrios.geojson');
  if (!respuesta.ok) throw Error(respuesta.status);
  const datos = await respuesta.json();
  const capas = new Map();
  const zonas = L.geoJSON(datos,{
    style:f=>({color:'#164e51',weight:1,fillColor:colores[datos.features.indexOf(f)%colores.length],fillOpacity:f.id==='disperso-partidas'?0.22:0.76}),
    onEachFeature(f,capa){
      capas.set(f.id,capa);
      capa.bindTooltip(f.properties.nombre,{sticky:true});
      capa.on('click',()=>{location.hash=f.id});
    }
  }).addTo(mapa);
  const rotulos = L.layerGroup();
  for (const [id,capa] of capas) {
    if (!['san-gabriel','centro','garbinet','playa-de-san-juan','albufereta','rabasa','benalua','juan-xxiii','cabo-de-las-huertas','florida-alta'].includes(id)) continue;
    const icon = L.divIcon({className:'nombre',html:capa.feature.properties.nombre,iconSize:[126,18]});
    L.marker(capa.getCenter(),{icon,interactive:false,keyboard:false}).addTo(rotulos);
  }
  function rotular(){
    if(mapa.getZoom() >= 12.35 && !mapa.hasLayer(calles)) rotulos.addTo(mapa);
    else rotulos.remove();
  }
  mapa.on('zoomend',rotular);
  rotular();
  function filtrar(){
    lista.replaceChildren();
    const termino = normal(el('#buscar').value);
    for(const [id,capa] of capas){
      const nombre = capa.feature.properties.nombre;
      if(!normal(nombre).includes(termino)) continue;
      const enlace = document.createElement('a');
      enlace.href='#'+id;
      enlace.textContent=nombre;
      if(enlace.hash===location.hash) enlace.setAttribute('aria-current','true');
      lista.append(enlace);
    }
    if(!lista.childElementCount) lista.textContent='Sin resultados. Prueba con otra parte del nombre.';
  }
  function mostrar(){
    zonas.resetStyle();
    const id = location.hash.slice(1);
    const capa = capas.get(id);
    ficha.hidden=!capa;
    filtrar();
    if(!capa) return ciudad();
    capa.setStyle({color:'#833718',fillColor:'#ff7844',fillOpacity:0.85,weight:3}).bringToFront();
    el('strong').textContent=capa.feature.properties.nombre;
    el('article a').href='barrios/'+id+'.geojson';
    el('#copiar').textContent='Copiar enlace';
    mapa.fitBounds(capa.getBounds(),{paddingTopLeft:[16,68],paddingBottomRight:[16,48+ficha.offsetHeight],maxZoom:16,animate:false});
  }
  el('#buscar').oninput=filtrar;
  el('#buscar').onkeydown=e=>{if(e.key==='Enter') lista.querySelector('a')?.click()};
  el('#ciudad').onclick=el('#cerrar').onclick=()=>{location.hash='';ciudad()};
  el('#todo').onclick=()=>{
    history.replaceState(null,'',location.pathname);
    mostrar();
    mapa.fitBounds(zonas.getBounds(),{padding:[40,55],animate:false});
  };
  el('#calles').onclick=()=>{
    if(mapa.hasLayer(calles)) calles.remove(); else calles.addTo(mapa);
    rotular();
    el('#calles').setAttribute('aria-pressed',mapa.hasLayer(calles));
  };
  el('#copiar').onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);el('#copiar').textContent='Enlace copiado'}
    catch{prompt('Copia este enlace',location.href)}
  };
  window.onhashchange=mostrar;
  mostrar();
}
iniciar().catch(error=>{lista.textContent='No se ha podido cargar el mapa. Recarga la página o descarga el GeoJSON.';console.error(error)});
