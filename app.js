// ─────────────────────────────────────────────
//  Selectores cacheados - se buscan una sola vez
// ─────────────────────────────────────────────
const texto1      = document.getElementById('texto-1');
const cajaHtml    = document.getElementById('caja-html');
const input3      = document.getElementById('input-3');
const resultado3  = document.getElementById('resultado-3');
const textoClase  = document.getElementById('texto-clase');
const cajaColor   = document.getElementById('caja-color');
const btnClick    = document.getElementById('btn-click');
const resultado6  = document.getElementById('resultado-6');
const inputLive   = document.getElementById('input-live');
const resultado7  = document.getElementById('resultado-7');
const miLista     = document.getElementById('mi-lista');
const panel       = document.getElementById('panel');
const resultado12 = document.getElementById('resultado-12');
const inputDis    = document.getElementById('input-dis');
const miForm      = document.getElementById('mi-form');
const resultado14 = document.getElementById('resultado-14');

const texto1b   = document.getElementById('texto-1b');
const cajaHtmlb   = document.getElementById('caja-htmlb');
const input3b     = document.getElementById('input-3b');
const resultado3b = document.getElementById('resultado-3b');
const textoClaseb = document.getElementById('texto-claseb');
const cajaColorb  = document.getElementById('caja-colorb');
const btnClickb   = document.getElementById('btn-clickb');
const resultado6b = document.getElementById('resultado-6b');
const inputLiveb  = document.getElementById('input-liveb');
const resultado7b = document.getElementById('resultado-7b');
const miListab    = document.getElementById('mi-listab');
const panelb      = document.getElementById('panelb');
const resultado12b = document.getElementById('resultado-12b');
const inputDisb    = document.getElementById('input-disb');
const miFormb      = document.getElementById('mi-formb');
const resultado14b = document.getElementById('resultado-14b');



// ─────────────────────────────────────────────
//  Funciones - una por responsabilidad
// ─────────────────────────────────────────────

// 1. textContent
function cambiarTexto() {
  texto1.textContent = '¡Texto cambiado!';
}

function resetTexto() {
  texto1.textContent = 'Texto original';
}

//bal
function cambiarTextoBal() {
  texto1b.textContent = '¡Texto cambiado con bal!';
}

function resetTextoBal() {
  texto1b.textContent = 'Texto original con bal';
}

// 2. innerHTML
function insertarHTML() {
  cajaHtml.innerHTML = 'Hola <strong>mundo</strong> 🎉';
}

function resetHTML() {
  cajaHtml.innerHTML = 'Contenido inicial';
}

//bal
function insertarHTMLb() {
  cajaHtmlb.innerHTML = 'Hola <strong>Rey</em> 👑';
}
function resetHTMLb() {
  cajaHtmlb.innerHTML = 'Inicial con bal';
}

// 3. value
function leerInput() {
  const valor = input3.value.trim();
  resultado3.textContent = valor
    ? 'Escribiste: ' + valor
    : '(el input estaba vacío)';
}

//bal
function leerInputb() {
  const valor = input3b.value.trim();
  resultado3b.textContent = valor
    ? 'Escribió: ' + valor
    : '(Severo vacío)';
}

// 4. classList
function claseAdd()    { textoClase.classList.add('resaltado'); }
function claseRemove() { textoClase.classList.remove('resaltado'); }
function claseToggle() { textoClase.classList.toggle('resaltado'); }

//bal
function claseAddb()    { textoClaseb.classList.add('resaltado'); }
function claseRemoveb() { textoClaseb.classList.remove('resaltado'); }
function claseToggleb() { textoClaseb.classList.toggle('resaltado'); }

// 5. style
const COLORES = {
  azul:  '#cfe2ff',
  verde: '#d1e7dd',
  rojo:  '#f8d7da',
  reset: '',
};

function cambiarColor(color) {
  cajaColor.style.backgroundColor = COLORES[color];
}

//bal 
function cambiarColorb(color) {
  cajaColorb.style.backgroundColor = COLORES[color];
}

// 8. createElement
function agregarItem() {
  const li = document.createElement('li');
  li.textContent = 'Item ' + (miLista.children.length + 1);
  miLista.appendChild(li);
}

function resetLista() {
  miLista.innerHTML = '<li>Item inicial</li>';
}

//bal
function agregarItemb() {
  const li = document.createElement('li');
  li.className = 'list-group-item'; 
  li.textContent = 'Item ' + (miListab.children.length + 1);
  miListab.appendChild(li);
}

function resetListab() {
  miListab.innerHTML = '<li class="list-group-item">Item inicial</li>';
}

// 9. eliminar con closest
function eliminarItem(btn) {
  btn.closest('li').remove();
}

//bal
function eliminarItemb(btn) {
  btn.closest('li').remove();
}

// 10. toggle panel
function togglePanel() {
  panel.classList.toggle('oculto');
}

//bal
function togglePanelb() {
  panelb.classList.toggle('oculto');
}

// 11. querySelectorAll
function resaltarFrutas() {
  document.querySelectorAll('.fruta').forEach(li => li.classList.add('resaltado'));
}

function quitarFrutas() {
  document.querySelectorAll('.fruta').forEach(li => li.classList.remove('resaltado'));
}

//bal
function resaltarFrutasb() {
  document.querySelectorAll('.frutab').forEach(li => {
    li.classList.remove('list-group-item-success');
    li.classList.add('list-group-item-danger', 'fw-bold'); 
  });
}

function quitarFrutasb() {
  document.querySelectorAll('.frutab').forEach(li => {
    li.classList.remove('list-group-item-danger', 'fw-bold');
    li.classList.add('list-group-item-success');
  });
}

// 12. dataset
function verProducto(el) {
  const precio = parseInt(el.dataset.precio).toLocaleString('es-CO');
  resultado12.textContent = el.dataset.nombre + ' - $' + precio;
}

//bal
function verProductob(el) {
  const precio = parseInt(el.dataset.precio).toLocaleString('es-CO');
  resultado12b.textContent = `¡Sale ${el.dataset.nombre} por $${precio} pesitos!`;
}

// 13. disabled
function habilitarInput()    { inputDis.disabled = false; }
function deshabilitarInput() { inputDis.disabled = true; }

//bal
function habilitarInputb()    { inputDisb.disabled = false; inputDisb.placeholder = "¡Hágale, escriba!"; }
function deshabilitarInputb() { inputDisb.disabled = true;  inputDisb.placeholder = "Uy, estoy bloqueado..."; }

// ─────────────────────────────────────────────
//  Event Listeners - todos juntos, separados del HTML
// ─────────────────────────────────────────────

// 6. click con contador
let clicks = 0;
btnClick.addEventListener('click', function() {
  clicks++;
  resultado6.textContent = 'Clicks: ' + clicks;
});

// bal
let clicksb = 0;
btnClickb.addEventListener('click', function() {
  clicksb++;
  resultado6b.textContent = 'Van: ' + clicksb + ' toques';
});

// 7. input en tiempo real
inputLive.addEventListener('input', function() {
  resultado7.textContent = this.value + '  (' + this.value.length + ' caracteres)';
});

// bal
inputLiveb.addEventListener('input', function() {
  resultado7b.textContent = this.value + '  (Lleva ' + this.value.length + ' letritas)';
});

// 14. submit
miForm.addEventListener('submit', function(e) {
  e.preventDefault();
  resultado14.textContent = 'Recibido: ' + this.nombre.value + ' - ' + this.email.value;
  this.reset();
});

//bal
miFormb.addEventListener('submit', function(e) {
  e.preventDefault();
  resultado14b.textContent = `Pillado: Al alias "${this.apodo.value}" lo buscan en el barrio ${this.barrio.value}.`;
  this.reset();
});

// 12. Event Delegation 
document.getElementById('lista-productosb').addEventListener('click', function(e) {
  const producto = e.target.closest('.productob');
  if (producto) verProductob(producto);
});

// ─────────────────────────────────────────────
//  Event Delegation - un listener para todos los botones
//  En lugar de onclick="" en cada botón del HTML
// ─────────────────────────────────────────────
document.addEventListener('click', function(e) {
  const accion = e.target.dataset.accion;
  if (!accion) return; // ignorar clicks sin data-accion

  switch (accion) {
    case 'cambiar-texto':   cambiarTexto();          break;
    case 'reset-texto':     resetTexto();            break;
    case 'insertar-html':   insertarHTML();          break;
    case 'reset-html':      resetHTML();             break;
    case 'leer-input':      leerInput();             break;
    case 'clase-add':       claseAdd();              break;
    case 'clase-remove':    claseRemove();           break;
    case 'clase-toggle':    claseToggle();           break;
    case 'color-azul':      cambiarColor('azul');    break;
    case 'color-verde':     cambiarColor('verde');   break;
    case 'color-rojo':      cambiarColor('rojo');    break;
    case 'color-reset':     cambiarColor('reset');   break;
    case 'agregar-item':    agregarItem();           break;
    case 'reset-lista':     resetLista();            break;
    case 'eliminar-item':   eliminarItem(e.target);  break;
    case 'toggle-panel':    togglePanel();           break;
    case 'resaltar-frutas': resaltarFrutas();        break;
    case 'quitar-frutas':   quitarFrutas();          break;
    case 'habilitar':       habilitarInput();        break;
    case 'deshabilitar':    deshabilitarInput();     break;

    //bal
    case 'cambiar-textob':   cambiarTextoBal();      break;
    case 'reset-textob':     resetTextoBal();        break;
    case 'insertar-htmlb':   insertarHTMLb();        break;
    case 'reset-htmlb':      resetHTMLb();           break;
    case 'leer-inputb':     leerInputb();            break;
    case 'clase-addb':      claseAddb();             break;
    case 'clase-removeb':   claseRemoveb();          break;
    case 'clase-toggleb':   claseToggleb();          break;
    case 'color-azulb':     cambiarColorb('azul');   break;
    case 'color-verdeb':    cambiarColorb('verde');  break;
    case 'color-rojob':     cambiarColorb('rojo');   break;
    case 'color-resetb':    cambiarColorb('reset');  break;
    case 'agregar-itemb':   agregarItemb();          break;
    case 'reset-listab':    resetListab();           break;
    case 'eliminar-itemb':  eliminarItemb(e.target); break;
    case 'toggle-panelb':   togglePanelb();          break;
    case 'resaltar-frutasb': resaltarFrutasb();       break;
    case 'quitar-frutasb':   quitarFrutasb();         break;
    case 'habilitarb':       habilitarInputb();       break;
    case 'deshabilitarb':    deshabilitarInputb();    break;
  }
});

// ─────────────────────────────────────────────
//  Dataset - lista de productos (event delegation)
// ─────────────────────────────────────────────
document.getElementById('lista-productos').addEventListener('click', function(e) {
  const producto = e.target.closest('.producto');
  if (producto) verProducto(producto);
});