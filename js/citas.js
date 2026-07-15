// crear selectores adaptados a Vuelos
const pasajeroInput = document.querySelector('#pasajero');
const origenInput = document.querySelector('#origen');
const destinoInput = document.querySelector('#destino');
const telefonoInput = document.querySelector('#telefono');
const fechaInput = document.querySelector('#fecha');
const horaInput = document.querySelector('#hora');
const notasInput = document.querySelector('#notas');
const formulario = document.querySelector('#nueva-reserva');
const contenedorReservas = document.querySelector('#reservas');
let editar;

class Reservas {
    constructor() {
        this.reservas = [];
    }

    agregarReserva(reserva) {
        this.reservas = [...this.reservas, reserva];
        console.log(this.reservas); // Para ver las reservas guardadas
    }

    eliminarReserva(id) {
        this.reservas = this.reservas.filter(reserva => reserva.id !== id);
    }

    editarReserva(reservaActualizada) {
        this.reservas = this.reservas.map(reserva => reserva.id === reservaActualizada.id ? reservaActualizada : reserva);
    }
}

class UI {
    imprimirAlerta(mensaje, tipo) {
        // crear div
        const divMensaje = document.createElement('div');
        divMensaje.classList.add('text-center', 'alert', 'd-block', 'col-12');
        
        if(tipo === 'error') {
            divMensaje.classList.add('alert-danger');
        } else {
            divMensaje.classList.add('alert-success');
        }
        
        // mostrar el mensaje
        divMensaje.textContent = mensaje;
        
        // agregar el mensaje al DOM
        document.querySelector('#contenido').insertBefore(divMensaje, document.querySelector('.agregar-reserva'));
        
        setTimeout(() => {
            divMensaje.remove();
        }, 3000);
    }

    imprimirReservas({reservas}) {
        this.limpiarHTML();

        reservas.forEach(reserva => {
            const {pasajero, origen, destino, telefono, fecha, hora, notas, id} = reserva;   
            const divReserva = document.createElement('div');
            divReserva.classList.add('list-group-item', 'p-4', 'mb-3');
            divReserva.dataset.id = id;

            // generar los textos
            const pasajeroParrafo = document.createElement('h4');    
            pasajeroParrafo.classList.add('card-title', 'font-weight-bolder', 'text-primary');
            pasajeroParrafo.textContent = pasajero;

            const rutaParrafo = document.createElement('p');
            rutaParrafo.innerHTML = `<span class="font-weight-bolder">Ruta: </span> ${origen} ➡️ ${destino}`;
            
            const telefonoParrafo = document.createElement('p');
            telefonoParrafo.innerHTML = `<span class="font-weight-bolder">Teléfono: </span> ${telefono}`;    

            const fechaParrafo = document.createElement('p');
            fechaParrafo.innerHTML = `<span class="font-weight-bolder">Fecha de Vuelo: </span> ${fecha}`;

            const horaParrafo = document.createElement('p');
            horaParrafo.innerHTML = `<span class="font-weight-bolder">Hora de Salida: </span> ${hora}`;

            const notasParrafo = document.createElement('p');
            notasParrafo.innerHTML = `<span class="font-weight-bolder">Notas/Asiento: </span> ${notas}`;  
            
            // Botón eliminar
            const btnEliminar = document.createElement('button');
            btnEliminar.classList.add('btn', 'btn-danger', 'me-2');
            btnEliminar.innerHTML = 'Eliminar <svg style="width:20px" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
            btnEliminar.onclick = () => eliminaReserva(id);

            // Botón editar
            const btnEditar = document.createElement('button');
            btnEditar.classList.add('btn', 'btn-info', 'text-white');
            btnEditar.innerHTML = 'Editar <svg style="width:20px" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>';
            btnEditar.onclick = () => cargarEdicion(reserva);

            // Inyectar al div
            divReserva.appendChild(pasajeroParrafo);
            divReserva.appendChild(rutaParrafo);
            divReserva.appendChild(telefonoParrafo);
            divReserva.appendChild(fechaParrafo);
            divReserva.appendChild(horaParrafo);
            divReserva.appendChild(notasParrafo);
            divReserva.appendChild(btnEliminar);
            divReserva.appendChild(btnEditar);

            contenedorReservas.appendChild(divReserva);
        });
    }
    
    limpiarHTML() {
        while(contenedorReservas.firstChild) {
            contenedorReservas.removeChild(contenedorReservas.firstChild);
        }
    }
}

const administraReservas = new Reservas();
const useri = new UI();

// crea eventos 
eventListeners();
function eventListeners() {
    pasajeroInput.addEventListener('input', datosReserva);
    origenInput.addEventListener('input', datosReserva);
    destinoInput.addEventListener('input', datosReserva);
    telefonoInput.addEventListener('input', datosReserva);
    fechaInput.addEventListener('input', datosReserva);
    horaInput.addEventListener('input', datosReserva);
    notasInput.addEventListener('input', datosReserva);
    formulario.addEventListener('submit', nuevaReserva);
}

// ESTRUCTURA PARA GUARDAR LA INFORMACION
const reservaObj = {
    pasajero: '',
    origen: '',
    destino: '',
    telefono: '',
    fecha: '',
    hora: '',
    notas: ''
};

function datosReserva(e) {
    // guardar los valores dentro del objeto usando el atributo name
    reservaObj[e.target.name] = e.target.value;
    console.log(reservaObj);
}   

function nuevaReserva(e) {
    e.preventDefault();

    // extraer la información del objeto de reserva
    const {pasajero, origen, destino, telefono, fecha, hora, notas} = reservaObj;

    // VALIDAR
    if(pasajero === '' || origen === '' || destino === '' || telefono === '' || fecha === '' || hora === '' || notas === '') {
        useri.imprimirAlerta('Todos los campos son obligatorios', 'error');
        return;
    }

    if(editar) {
        // Pasar el objeto de la reserva a edición
        administraReservas.editarReserva({...reservaObj});

        // Regresar el texto del botón a su estado original
        formulario.querySelector('button[type="submit"]').textContent = 'Reservar Vuelo';

        // Quitar modo edición
        editar = false;
        
        // mensaje de datos correctos
        useri.imprimirAlerta('Reserva actualizada correctamente');
    } else { 
        // Generar un ID único
        reservaObj.id = Date.now();

        // Creando una nueva reserva
        administraReservas.agregarReserva({...reservaObj});

        // Mensaje de agregado correctamente
        useri.imprimirAlerta('La reserva de vuelo se creó correctamente');
    }

    // reiniciar el formulario
    formulario.reset();
    reiniciarObjeto();
    useri.imprimirReservas(administraReservas);
}

function reiniciarObjeto() {
    reservaObj.pasajero = '';
    reservaObj.origen = '';
    reservaObj.destino = '';
    reservaObj.telefono = '';
    reservaObj.fecha = '';
    reservaObj.hora = '';
    reservaObj.notas = '';
}

function eliminaReserva(id) {
    // eliminar la reserva
    administraReservas.eliminarReserva(id);   

    // mostrar mensaje
    useri.imprimirAlerta('La reserva se eliminó correctamente');

    // actualizar DOM
    useri.imprimirReservas(administraReservas);
}

// Carga los datos y el modo edición
function cargarEdicion(reserva) {
    const {pasajero, origen, destino, telefono, fecha, hora, notas, id} = reserva;

    // Llenar los inputs en el HTML
    pasajeroInput.value = pasajero;
    origenInput.value = origen;
    destinoInput.value = destino;
    telefonoInput.value = telefono;
    fechaInput.value = fecha;
    horaInput.value = hora;
    notasInput.value = notas;

    // Llenar el objeto en memoria
    reservaObj.pasajero = pasajero;
    reservaObj.origen = origen;
    reservaObj.destino = destino;
    reservaObj.telefono = telefono;
    reservaObj.fecha = fecha;
    reservaObj.hora = hora;
    reservaObj.notas = notas;
    reservaObj.id = id;

    // Cambiar el texto del botón
    formulario.querySelector('button[type="submit"]').textContent = 'Guardar Cambios';
    
    // Activar modo edición
    editar = true;
}
