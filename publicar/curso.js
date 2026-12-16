const get=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s)), key='aff-ajedrez-v1';
let data=Array.from({length:12},()=>({text:'',checked:false}));
function warning(){get('warn').textContent='No se pudo guardar en este navegador. Descarga la bitácora antes de salir.'}
try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&a.length===12&&a.every(x=>typeof x?.text==='string'))data=a}catch{warning()}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{warning()}}
function refresh(){
 const n=data.filter(x=>x.checked).length;
 get('count').textContent=n+' de 12 sesiones revisadas';document.querySelector('progress').value=n;
 get('notes').replaceChildren();
 data.forEach((x,i)=>{
 get('done'+i).textContent=x.checked?'✓ Revisada':'';
 const link=document.createElement('a'),p=document.createElement('p');link.href='#s'+String(i+1).padStart(2,'0');link.textContent=all('.card h3')[i].textContent;p.textContent=x.text||'Sin reflexión todavía.';get('notes').append(link,p)
 })
}
function init(){data.forEach((x,i)=>{
 const note=get('n'+i),c=get('c'+i);note.value=x.text;c.checked=x.checked;
 note.oninput=()=>{x.text=note.value;save()};c.onchange=()=>{x.checked=c.checked;save();refresh()}
});refresh()}
init();
function route(){
 let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{}
 if(get(id)?.tagName!=='SECTION')id='inicio';
 all('section').forEach(s=>s.hidden=s.id!==id);refresh();
 all('nav a').forEach(a=>{if(decodeURIComponent(a.hash.slice(1))===(/^s\d/.test(id)?'sesiones':id))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelector('main').focus();window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);route();
all('[data-res]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.res.split(',').map(Number);get('resp'+i).textContent=(j===1-i%2?'¡Bien! ':'Inténtalo otra vez. ')+feedback[i]});
all('.save').forEach(b=>b.onclick=()=>{const text=data.map((x,i)=>(i+1)+'. '+all('.card h3')[i].textContent+'\n'+document.querySelector('label[for=n'+i+']').textContent+'\n'+x.text).join('\n\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Bitácora de Ajedrez Re-Creativo\n\n'+text],{type:'text/plain;charset=utf-8'}));a.download='Bitacora_Ajedrez.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
get('clear').onclick=()=>{if(confirm('¿Borrar las 12 reflexiones y el progreso de este navegador? Descarga primero tu copia.')){data.forEach(x=>{x.text='';x.checked=false});init();save()}};
const feedback=["La voz permite decidir y orientar las jugadas.", "Cambia tu perspectiva y se conserva la coordenada.", "El salto combina dos columnas y una fila.", "Al esperar un turno se pierde esa posibilidad.", "El rey no tiene salida y h8 no est\u00e1 atacada.", "Cada jugador recibe el incremento despu\u00e9s de su propia jugada.", "Ambos destinos quedan a dos columnas y una fila.", "La diagonal h4\u2013e1 queda libre y el rey no tiene defensa.", "Ninguna secuencia legal permite dar mate.", "La pregunta permite recuperar la perspectiva de la otra persona.", "En ambos saltos se combina un paso sobre un eje y dos sobre el otro.", "El proceso vivido y el reconocimiento del otro orientan la evaluaci\u00f3n."];
const positions={h5:"Jaque. La dama ataca h8 por la columna h. El rey puede escapar a g8.",g7:"Jaque mate. La dama ataca h8 y controla g8 y h7. El rey blanco protege la dama en g7.",g6:"Ahogado. La dama controla g8, g7 y h7. El rey negro no está en jaque y no tiene jugadas legales."};
function setup(q){
 const board=get('chess');board.replaceChildren();board.setAttribute('aria-label','Rey negro en h8, rey blanco en f6 y dama blanca en '+q);
 for(let rank=8;rank>0;rank--) for(let col=0;col<8;col++){
 const file='abcdefgh'[col],sq=file+rank,cell=document.createElement('span');
 cell.className=q===sq?'queen':(rank+col)%2?'dark':'';
 cell.textContent=sq==='h8'?'♚':sq==='f6'?'♔':sq===q?'♕':'';
 const coord=document.createElement('i');coord.textContent=(col===0?String(rank):'')+(rank===1?file:'');cell.append(coord);board.append(cell)}
 all('[data-square]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.square===q?'true':'false'));
 get('turn').textContent='Dama en '+q+'. ¿Jaque, mate o ahogado?';get('solution').textContent='';get('explain').onclick=()=>get('solution').textContent=positions[q]
}
all('[data-square]').forEach(b=>b.onclick=()=>setup(b.dataset.square));setup('h5');
