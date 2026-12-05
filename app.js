'use strict'
const create = document.getElementById('create')
const list = document.getElementById('list')
const preview = document.getElementById('preview')
const status = document.getElementById('status')
let items=[]
try { items=JSON.parse(localStorage.getItem('nixo-public-creations-v1')||'[]') } catch {}
function element(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
function button(label,action){const node=element('button',label);node.type='button';node.onclick=action;return node}
function show(item){
  preview.hidden=false
  preview.replaceChildren(element('h2',item.title))
  if(item.type==='web'){
    preview.append(element('p',item.description))
  } else {
    const choices=[...new Set(item.description.split(',').map(p=>p.trim().slice(0,24)).filter(Boolean))].slice(0,8)
    for(const word of ['Estrella','Luna','Cometa','Planeta'])if(choices.length<4&&!choices.includes(word))choices.push(word)
    let target=0,played=0,points=0
    const tracker=element('p','')
    tracker.setAttribute('aria-live','polite')
    const controls=element('div','')
    controls.className='game-buttons'
    function draw(){
      controls.replaceChildren()
      if(played===8){
        tracker.textContent='Resultado: '+points+' de 8'
        controls.append(button('Reiniciar',()=>{played=0;points=0;draw()}));return
      }
      tracker.textContent='Encuentra '+choices[target]+' · Puntos: '+points
      for(const [i,value] of choices.entries()){
        controls.append(button(value,()=>{
          if(i===target)points++
          played++
          target=(target+1+Math.floor(Math.random()*(choices.length-1)))%choices.length
          draw()
        }))
      }
    }
    preview.append(tracker,controls)
    draw()
  }
  preview.scrollIntoView({block:'nearest'})
}
function render(){
  list.replaceChildren()
  if(!items.length)list.append(element('p','Todavía no tienes proyectos en este navegador.'))
  for(const item of items){
    const card=element('article','')
    card.append(element('h3',item.title),button(item.type==='web'?'Revisar página':'Jugar aquí',()=>show(item)))
    list.append(card)
  }
}
create.addEventListener('submit',event=>{
  event.preventDefault()
  const values=new FormData(create)
  const item={type:values.get('type'),title:String(values.get('title')).trim(),description:String(values.get('description')).trim()}
  if(!item.title||!item.description){status.textContent='Completa el nombre y la descripción.';return}
  items=[item,...items].slice(0,40)
  try {localStorage.setItem('nixo-public-creations-v1',JSON.stringify(items));status.textContent='Proyecto guardado.'}
  catch {status.textContent='El navegador no permitió guardar este proyecto.'}
  render()
  show(item)
})
render()
