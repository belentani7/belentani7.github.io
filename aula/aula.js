'use strict';
// Each case has a decision, three answer-specific explanations and a correct index.
const courses = [
['Datos','Interpretar resultados sin engañarse','#244bc5',
'Distingue porcentajes de puntos porcentuales y detecta cuándo falta evidencia para recomendar un cambio.',
'Un centro prueba dos formatos. En A terminan 36 de 60 estudiantes. En B terminan 56 de 80. La tasa divide casos favorables entre el total del grupo. Primero comprueba que “terminar” y el plazo sean iguales.',
[
['¿Qué diferencia absoluta observas entre las tasas de finalización?',1,
'20 puntos','Estás restando personas de grupos de distinto tamaño.',
'10 puntos porcentuales','36/60 = 60 % y 56/80 = 70 %. Al restar dos porcentajes, la unidad es el punto porcentual.',
'16,7 puntos','Esa es la variación relativa en porcentaje, calculada sobre la tasa inicial.'],
['Si 60 de cada 100 estudiantes terminaban antes y ahora terminan 70, ¿qué crecimiento relativo hubo?',2,
'10 %','Diez es el aumento por cada cien estudiantes. Para obtener el cambio relativo, divídelo por el valor inicial.',
'14,3 %','Has dividido por el valor final. El punto de comparación es la situación anterior.',
'16,7 % aproximadamente','(70 − 60) / 60 = 0,1667. Conviene informar también de las dos tasas originales.'],
['Los estudiantes eligieron libremente el formato. ¿Qué recomendarías?',0,
'Informar de la asociación y proponer una prueba con asignación aleatoria','La motivación previa puede explicar parte de la diferencia. Una asignación aleatoria bien aplicada y el mismo seguimiento mejoran la comparación.',
'Adoptar B porque demuestra causalidad','La autoselección introduce diferencias previas que las tasas no corrigen.',
'Ignorar todo el estudio','Una observación puede orientar la siguiente prueba aunque no demuestre causalidad.']],
'Redacta un informe de dos frases. Incluye ambos denominadores, la diferencia en puntos y una limitación. Comprueba que ninguna frase atribuya causalidad al formato.',
'NIST · Diseño de experimentos','https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm'],
['Diseño','Construir formularios accesibles','#107668',
'Localiza barreras de teclado, etiquetas y recuperación de errores en una solicitud de beca.',
'Una estudiante completa un formulario sin ratón. El campo de fecha solo muestra una pista que desaparece al escribir. Al enviar, un borde rojo indica un problema y la página vuelve arriba. Sigue la secuencia completa antes de decidir qué reparar.',
[
['¿Cómo mantienes la instrucción visible y asociada al campo?',2,
'Con una pista de texto dentro del campo','La pista desaparece al escribir y no sustituye una etiqueta.',
'Con un icono de calendario','El icono puede evocar una fecha, pero no indica cuál se solicita.',
'Con una etiqueta vinculada y una ayuda de formato persistente','La etiqueta aporta el nombre y la ayuda puede asociarse con aria-describedby.'],
['El aviso aparece solo en rojo. ¿Cuál es la corrección más útil?',0,
'Escribir el motivo del error junto al campo y enlazarlo desde el resumen','El texto permite corregir el problema sin depender del color. El resumen ayuda a encontrar el campo.',
'Usar rojo más intenso','Mejorar el contraste no resuelve la dependencia exclusiva del color.',
'Vaciar el formulario','Borrar datos válidos obliga a repetir trabajo y puede introducir errores.'],
['¿Qué prueba funcional añadirías a la revisión automática?',1,
'Medir el peso de la imagen de cabecera','El rendimiento importa, pero no verifica la navegación.',
'Completar, corregir y enviar usando solo el teclado','Comprueba orden de foco, visibilidad, activación y salida de diálogos. Repite con lector de pantalla para evaluar los anuncios.',
'Comprobar únicamente la portada en móvil','El error se produce al enviar, fuera de la portada.']],
'Dibuja el estado antes y después de un error. Tu solución debe conservar entradas válidas, explicar el formato esperado y ofrecer una ruta de teclado para corregirlo.',
'W3C · Formularios accesibles','https://www.w3.org/WAI/tutorials/forms/'],
['Seguridad','Responder a una exposición de datos','#a14e17',
'Prioriza contención, documentación mínima y recuperación verificable en un caso ficticio.',
'Un equipo de orientación descubre que una carpeta interna de solicitudes admite lectura pública. La exposición es un hecho. Aún se desconoce si terceros leyeron los archivos. Separa hechos, hipótesis y decisiones.',
[
['Eres responsable autorizado de la carpeta. ¿Qué haces primero?',1,
'Reenviar el contenido al equipo entero','Al duplicar el material amplías la exposición.',
'Limitar el acceso y registrar la hora y el cambio','La restricción reduce el daño. Documenta quién actuó y conserva los registros necesarios por el canal autorizado.',
'Esperar hasta saber cuántas personas accedieron','La incertidumbre sobre el alcance no justifica mantener la exposición.'],
['¿Qué comunicarías en el primer parte interno?',2,
'Todos los expedientes fueron robados','Un permiso público no prueba una descarga.',
'No existe riesgo porque nadie ha reclamado','La ausencia de reclamaciones no demuestra ausencia de acceso.',
'Permiso público confirmado, acceso restringido y alcance en revisión','Separa hechos conocidos, medidas tomadas y preguntas pendientes. Escala al equipo de privacidad.'],
['¿Qué condición permite cerrar la fase de recuperación?',0,
'Se validaron permisos, accesos legítimos y seguimiento con un responsable','La recuperación exige comprobar tanto la protección como la continuidad del servicio.',
'Se cambió el nombre de la carpeta','Renombrar no corrige una política de acceso.',
'El incidente dejó de aparecer en el chat','El silencio no demuestra que la corrección funcione.']],
'Crea una cronología ficticia con hora, hecho, decisión y verificación. Marca las incógnitas y designa un responsable para cada tarea pendiente.',
'NIST · Gestión de incidentes','https://csrc.nist.gov/pubs/sp/800/61/r3/final'],
['Comunicación','Explicar un trámite con claridad','#7846ae',
'Convierte instrucciones ambiguas en una guía verificable para quien solicita una cita.',
'Una oficina ficticia publica “Proceda a la subsanación documental en plazo”. Sabemos que falta un justificante de matrícula, se entrega en el mostrador 2 y la fecha límite es el 18 de abril a las 14:00.',
[
['¿Qué inicio permite actuar sin descifrar jerga?',0,
'Entrega el justificante de matrícula en el mostrador 2 antes del 18 de abril a las 14:00.','La frase identifica acción, objeto, lugar y plazo. En un aviso real confirma año y horario.',
'Proceda como corresponda.','El verbo no especifica la tarea.',
'Te falta algo importante.','El tono cercano no identifica el documento.'],
['No se ha confirmado si se aceptan copias. ¿Cómo lo gestionas?',2,
'Aseguro que cualquier copia vale','No se dispone de esa información.',
'Exijo el original para evitar dudas','Se introduce un requisito sin respaldo.',
'Señalo la duda y pido confirmación a la oficina antes de publicarlo','Separar datos comprobados de supuestos evita desplazamientos innecesarios.'],
['¿Cómo compruebas si el aviso se entiende?',1,
'Pregunto si les gusta el diseño','Una preferencia visual no verifica comprensión.',
'Pido a varias personas que expliquen qué llevar, adónde y cuándo','Observa qué información pueden recuperar sin pistas y revisa los errores repetidos.',
'Cuento los caracteres','La brevedad no garantiza que estén todos los datos.']],
'Escribe una versión de 45 palabras como máximo. Comprueba acción, documento, lugar y plazo. Pide a otra persona que resuma el siguiente paso sin darle pistas.',
'W3C · Escritura accesible','https://www.w3.org/WAI/tips/writing/']
];
const $=id=>document.getElementById(id);
const account=$('account'), lesson=$('lesson'), total=courses.length*3;
let passed=0, profile='', secret='', filter='Todos', server=false;
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const done=i=>Boolean(passed & (1<<i));
function render(){
  const count=Array.from({length:total},(_,i)=>done(i)).filter(Boolean).length;
  $('count').textContent=count+' de '+total+' actividades';
  $('progress').value=count;
  $('profile').textContent=profile?(server?'Token activo':'Token local activo'):'Modo visitante · Sin registro';
  $('resume').hidden=!count;
  $('resume').textContent=count===total?'Repasar →':'Continuar →';
  $('cards').replaceChildren();
  courses.forEach(([area,title,color,intro],i)=>{
    if((filter!=='Todos'&&area!==filter)||!normalize([area,title,intro].join(' ')).includes(normalize($('search').value.trim())))return;
    const card=document.createElement('article');
    const score=[0,1,2].filter(j=>done(i*3+j)).length;
    card.style.setProperty('--accent',color);
    card.innerHTML='<small>'+area.toUpperCase()+'　·　15 MIN</small><h3>'+title+'</h3><p>'+intro+'</p><p>'+score+' de 3 actividades</p><button>'+(score===3?'Repasar':score?'Continuar':'Empezar')+' →</button>';
    card.querySelector('button').onclick=()=>openCourse(i);
    $('cards').append(card);
  });
  $('empty').hidden=!!$('cards').children.length;
}
$('search').oninput=render;
$('filters').onclick=e=>{
  if(e.target.tagName!=='BUTTON')return;
  filter=e.target.textContent;
  for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b===e.target));
  render();
};
$('resume').onclick=()=>openCourse(Math.floor(Math.max(0,Array.from({length:total},(_,i)=>i).findIndex(i=>!done(i)))/3));
function openCourse(i){
  const first=[0,1,2].find(j=>!done(i*3+j))??0;
  step(i,first);
  lesson.showModal();
}
function step(i,j){
  const [area,title,,,intro,questions,project,source,url]=courses[i];
  const page=$('page');
  page.innerHTML='<small>'+area+'　/　'+(j===3?'Aplicación':(j+1)+' de 3')+'</small><h2 id="lessonTitle" tabindex="-1">'+title+'</h2>';
  if(j===3){
    page.innerHTML+='<h3>Proyecto y rúbrica</h3><p>'+project+'</p><p><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+source+' ↗</a></p><button id="finish" class="primary">Volver a cursos</button>';
    $('finish').onclick=()=>lesson.close();
  }else{
    const [question,key,...answers]=questions[j];
    page.innerHTML+='<aside>'+intro+'</aside><h3>'+question+'</h3><div id="options"></div><p role="status" id="feedback"></p><button id="next" class="primary" hidden>'+(j===2?'Proyecto final':'Siguiente')+' →</button>';
    for(let k=0;k<3;k++){
      const b=document.createElement('button');
      b.className='option'; b.textContent=answers[k*2];$('options').append(b);
      b.onclick=async()=>{
        const ok=k===key;
        b.classList.add(ok?'correct':'retry');
        $('feedback').textContent=(ok?'Correcto. ':'Vuelve a intentarlo. ')+answers[k*2+1];
        if(!ok)return;
        for(const a of $('options').children)a.disabled=true;
        passed|=1<<(3*i+j);
        const feedback=$('feedback'),next=$('next');
        render();
        try{await save()}catch{feedback.textContent+=' No se pudo guardar. Conserva la sesión y vuelve a intentarlo.'}
        next.hidden=false;
        if(lesson.open&&next.isConnected)next.focus();
      };
    }
    $('next').onclick=()=>step(i,j+1);
  }
  lesson.scrollTop=0;
  if(lesson.open)$('lessonTitle').focus({preventScroll:true});
}
lesson.onclose=()=>{$('page').replaceChildren();$('catalogo').scrollIntoView()};
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
async function digest(key){return 'aula.v1.'+hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))))}
async function request(action,key='',bits=0){
  const res=await fetch('./api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,bits}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});
  if(!res.ok)throw Error();
  return res.json();
}
async function save(){
  if(!profile)return;
  if(server){const current=profile,r=await request('save',secret,passed);if(profile===current){passed|=r.bits;render()}}
  else localStorage.setItem(profile,String(passed));
}
function updateAccount(){
  $('enter').hidden=!!profile;$('leave').hidden=!profile;
  $('privacy').textContent=(server?'Usa el token en otro dispositivo conectado a este servidor. Se conserva la huella del token y el progreso.':'El token recupera tu avance solo en este navegador. Si borras sus datos, pierdes el progreso.')+' No pedimos nombre ni correo. Quien tenga el token puede abrir el perfil. No se puede recuperar si se pierde.';
}
$('access').onclick=()=>{updateAccount();account.showModal()};
account.onclose=()=>{$('code').value=$('token').value=$('notice').textContent='';$('issued').hidden=true};
async function authenticate(create){
  if(account.dataset.pending)return;
  account.dataset.pending='1';
  try{
    let key=$('token').value.trim().toLowerCase(),bits=0;
    if(create)key=hex(crypto.getRandomValues(new Uint8Array(16)));
    if(!/^[a-f0-9]{32}$/.test(key))throw Error();
    let id=await digest(key);
    if(server){
      const r=await request(create?'create':'open',key,create?passed:0);
      bits=r.bits;
    }else if(create){localStorage.setItem(id,String(passed));bits=passed}
    else{
      const data=localStorage.getItem(id);
      if(data===null)throw Error();
      bits=Number(data);
    }
    if(!account.open)return;
    secret=server?key:'';profile=id;passed=bits;
    $('token').value='';$('notice').textContent='Perfil abierto.';
    if(create){$('code').value=key;$('issued').hidden=false}
    render();updateAccount();
  }catch{$('notice').textContent=create?'No se pudo crear el token. Comprueba la conexión y el almacenamiento.':'No se pudo abrir el perfil. Comprueba el token y dónde lo creaste.'}
  finally{delete account.dataset.pending}
}
$('create').onclick=()=>authenticate(true);
$('login').onsubmit=e=>{e.preventDefault();authenticate(false)};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('code').value);$('notice').textContent='Token copiado.'}catch{$('code').select();$('notice').textContent='Copia el texto seleccionado.'}};
$('logout').onclick=()=>{profile=secret='';passed=0;account.close();render()};
$('erase').onclick=async()=>{
  if(!confirm('¿Eliminar el progreso de este token de forma permanente?'))return;
  try{if(server)await request('erase',secret);else localStorage.removeItem(profile);$('logout').click()}
  catch{$('notice').textContent='No se ha confirmado la eliminación.'}
};
server=document.documentElement.dataset.mode==='java';
render();
