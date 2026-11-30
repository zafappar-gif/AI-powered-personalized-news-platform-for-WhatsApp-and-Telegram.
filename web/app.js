const articles = [
  {id:'bepicolombo',topic:'Ciencia',date:'23 nov 2026',source:'ESA',title:'Después de ocho años de viaje, BepiColombo entra en órbita de Mercurio',summary:'La misión europea y japonesa alcanzó una órbita estable alrededor del planeta más cercano al Sol.',body:'La maniobra del 21 de noviembre culminó una travesía de ocho años. La Agencia Espacial Europea informó dos días después que la nave estaba a salvo. En esa actualización, la próxima etapa prevista era separar los dos orbitadores científicos que habían viajado juntos.',url:'https://www.esa.int/articles/about-us/directorates/operations/bepicolombo-safely-in-mercury-orbit-despite-unexpected-challenge'},
  {id:'euclid', topic:'Ciencia', date:'07 nov 2023', source:'ESA', title:'Una hora en la nebulosa Cabeza de Caballo', summary:'Euclid reunió en una sola observación una vista panorámica de esta región de Orión.', body:'El borde oscuro de Barnard 33 recorta una silueta reconocible sobre el gas iluminado. La Agencia Espacial Europea presentó esta imagen entre las primeras del telescopio Euclid. El interés de la toma está en su combinación de detalle y amplitud de campo.', url:'https://www.esa.int/ESA_Multimedia/Images/2023/11/Euclid_s_view_of_the_Horsehead_Nebula'},
  {id:'tango',topic:'Cultura', date:'2009',source:'UNESCO', title:'El tango, un patrimonio de las dos orillas',summary:'Buenos Aires y Montevideo comparten la historia de una tradición que reúne música, poesía y baile.',body:'La candidatura conjunta de Argentina y Uruguay llevó el tango a la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad en 2009. La inscripción reconoce una práctica viva que se transmite en milongas, reuniones y espacios de enseñanza.',url:'https://ich.unesco.org/es/RL/el-tango-00258'},
  {id:'webb',topic:'Ciencia', date:'11 jul 2022',source:'NASA',title:'Miles de galaxias en un grano de cielo',summary:'El primer campo profundo del Webb concentró miles de galaxias en una región minúscula del cielo.',body:'La cámara de infrarrojo cercano del telescopio combinó exposiciones de distintas longitudes de onda durante 12,5 horas. En el centro, la masa del cúmulo SMACS 0723 desvía la luz de galaxias más lejanas y hace visibles detalles que de otro modo serían difíciles de distinguir.',url:'https://www.nasa.gov/news-release/biden-revela-la-primera-imagen-del-telescopio-webb-de-la-nasa/'}
];
const topics=['Ciencia','Cultura'];
const $=selector=>document.querySelector(selector);
function read(key, fallback, allowed){
  try {
    const values=JSON.parse(localStorage.getItem('uvia.'+key));
    return Array.isArray(values)?values.filter(value=>allowed.includes(value)):fallback;
  } catch { return fallback; }
}
function write(key, values){
  try {localStorage.setItem('uvia.'+key,JSON.stringify(values));}
  catch {$('#notice').textContent='Los cambios duran solo durante esta visita.';}
}
let chosen=read('topics',topics,topics);
if(!chosen.length) chosen=topics;
let saved=read('saved',[],articles.map(item=>item.id));
const inSaved=()=>location.hash==='#guardadas';
function node(tag,text,cls){
  const el=document.createElement(tag);
  el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function openReader(item){
  const body=$('#reader article');
  const title=node('h2',item.title);
  title.id='headline';
  const link=node('a','Leer la fuente original en '+item.source);
  link.href=item.url;
  body.replaceChildren(node('p',item.topic+' · '+item.source+' · '+item.date,'meta'),title,node('p',item.summary),node('p',item.body),link);
  if(item.id==='bepicolombo'){
    const image=node('img','');
    image.src='mercurio.webp';
    image.alt='Mosaico de la superficie de Mercurio obtenido por MESSENGER.';
    image.className='planet';
    const credit=node('a','Imagen de archivo de MESSENGER · NASA / JHUAPL / Carnegie Institution of Washington');
    credit.href='https://science.nasa.gov/photojournal/mercury-globe-0n-0e/';
    const figure=node('figure','');
    const caption=node('figcaption','');
    caption.append(credit);
    figure.append(image,caption);
    title.after(figure);
  }
  $('#reader').showModal();
}
function story(item){
  const row=node('article','','story');
  const info=node('div','');
  info.append(node('b',item.topic,'kicker'),node('span',item.source+' · '+item.date,'meta'));
  const copy=node('div',''), heading=node('h3',''),open=node('button',item.title);
  open.onclick=()=>openReader(item);
  heading.append(open);
  copy.append(heading,node('p',item.summary));
  const button=node('button',saved.includes(item.id)?'Guardada':'Guardar','save');
  button.setAttribute('aria-pressed',String(saved.includes(item.id)));
  button.setAttribute('aria-label',button.textContent+' · '+item.title);
  button.onclick=()=>{
    saved=saved.includes(item.id)?saved.filter(id=>id!==item.id):[...saved,item.id];
    write('saved',saved);
    render();
    const next=document.querySelector('[data-story="'+item.id+'"] .save')||$('#heading');
    next.focus();
  };
  row.dataset.story=item.id;
  if(item.id==='bepicolombo'){
    const image=node('img','');
    image.src='mercurio.webp';
    image.alt='Mercurio visto por MESSENGER';
    image.className='thumb';
    info.prepend(image);
  }
  row.append(info,copy,button);
  return row;
}
function normalize(value){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function render(){
  const bookmarks=inSaved(),query=normalize($('#query').value.trim());
  const filtered=articles.filter(item=>(bookmarks?saved.includes(item.id):chosen.includes(item.topic))&&normalize([item.title,item.summary,item.topic,item.source].join(' ')).includes(query));
  $('#heading').textContent=bookmarks?'Guardadas':'Tu edición';
  $('#heading').tabIndex=-1;
  $('#edit').hidden=bookmarks;
  for(const a of document.querySelectorAll('.bar nav a')){
    if(a.hash===(bookmarks?'#guardadas':'#edicion')) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  $('#count').textContent=filtered.length+' '+(filtered.length===1?'lectura':'lecturas');
  $('#results').replaceChildren(...filtered.map(story));
  if(!filtered.length) $('#results').append(node('p',query?'Probá con otro título, tema o fuente.':'Guardá una lectura desde tu edición para volver a ella.'));
}
function route(){
  $('#query').value='';
  render();
  if(location.hash==='#guardadas'||location.hash==='#edicion') $('#edicion').focus();
}
const prefs=$('#prefs');
function preferences(){
  prefs.querySelector('.error').textContent='';
  for(const box of prefs.querySelectorAll('input')) box.checked=chosen.includes(box.value);
  prefs.showModal();
}
$('#customize').onclick=preferences;
$('#edit').onclick=preferences;
prefs.querySelector('form').onsubmit=event=>{
  if(event.submitter?.value==='cancel')return;
  const selected=Array.from(prefs.querySelectorAll(':checked'),el=>el.value);
  if(!selected.length){event.preventDefault();prefs.querySelector('.error').textContent='Elegí al menos un tema.';return;}
  chosen=selected;
  write('topics',chosen);
  prefs.close();
  event.preventDefault();
  location.hash='edicion';
  route();
};
$('#close').onclick=()=>$('#reader').close();
$('#query').oninput=render;
addEventListener('hashchange',route);
route();
