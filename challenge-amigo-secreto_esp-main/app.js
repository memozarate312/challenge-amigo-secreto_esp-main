let amigos = [];

/**
 * Agrega un amigo a la lista
 */
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    // Validaciones
    if (nombre === '') {
        mostrarMensaje('Por favor, ingresa un nombre válido.', 'error');
        return;
    }
    
    if (amigos.includes(nombre)) {
        mostrarMensaje('Este nombre ya está en la lista.', 'error');
        input.focus();
        return;
    }
    
    if (nombre.length < 2) {
        mostrarMensaje('El nombre debe tener al menos 2 caracteres.', 'error');
        return;
    }
    
    // Agregar el amigo a la lista
    amigos.push(nombre);
    
    // Limpiar el input
    input.value = '';
    input.focus();
    
    // Actualizar la visualización
    actualizarListaAmigos();
    limpiarResultado();
    
    mostrarMensaje(`¡${nombre} agregado exitosamente!`, 'success');
}

/**
 * Actualiza la visualización de la lista de amigos
 */
function actualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    if (amigos.length === 0) {
        lista.innerHTML = '<li class="empty-message">No hay amigos en la lista</li>';
        return;
    }
    
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.className = 'friend-item';
        li.innerHTML = `
            <span class="friend-name">${amigo}</span>
            <button class="button-remove" onclick="eliminarAmigo(${index})" title="Eliminar ${amigo}">
                ✕
            </button>
        `;
        lista.appendChild(li);
    });
}

/**
 * Elimina un amigo de la lista
 */
function eliminarAmigo(index) {
    const nombreEliminado = amigos[index];
    amigos.splice(index, 1);
    actualizarListaAmigos();
    limpiarResultado();
    mostrarMensaje(`${nombreEliminado} eliminado de la lista.`, 'info');
}

/**
 * Sortea un amigo secreto de forma aleatoria
 */
function sortearAmigo() {
    const resultadoDiv = document.getElementById('resultado');
    
    // Validar que hay amigos en la lista
    if (amigos.length === 0) {
        mostrarMensaje('Agrega al menos un amigo para realizar el sorteo.', 'error');
        return;
    }
    
    // Generar índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar resultado con animación
    resultadoDiv.innerHTML = `
        <li class="winner-announcement">
            🎉 ¡El amigo secreto sorteado es: <strong>${amigoSorteado}</strong>! 🎉
        </li>
    `;
    
    // Efecto de scroll suave hacia el resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Limpia el resultado del sorteo
 */
function limpiarResultado() {
    document.getElementById('resultado').innerHTML = '';
}

/**
 * Muestra mensajes temporales al usuario
 */
function mostrarMensaje(mensaje, tipo = 'info') {
    // Eliminar mensajes previos
    const mensajePrevio = document.querySelector('.message-toast');
    if (mensajePrevio) {
        mensajePrevio.remove();
    }
    
    // Crear nuevo mensaje
    const toast = document.createElement('div');
    toast.className = `message-toast message-${tipo}`;
    toast.textContent = mensaje;
    
    // Agregar al DOM
    document.body.appendChild(toast);
    
    // Mostrar con animación
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Resetea toda la aplicación
 */
function resetearJuego() {
    amigos = [];
    actualizarListaAmigos();
    limpiarResultado();
    document.getElementById('amigo').value = '';
    mostrarMensaje('Juego reiniciado.', 'info');
}

/**
 * Maneja el evento Enter en el input
 */
function manejarEnter(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('amigo');
    
    // Agregar event listener para Enter
    input.addEventListener('keypress', manejarEnter);
    
    // Focus inicial en el input
    input.focus();
    
    // Inicializar lista vacía
    actualizarListaAmigos();
});

// Función para exportar la lista (funcionalidad extra)
function exportarLista() {
    if (amigos.length === 0) {
        mostrarMensaje('No hay amigos para exportar.', 'error');
        return;
    }
    
    const listaTexto = amigos.join('\n');
    const blob = new Blob([listaTexto], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lista-amigos-secreto.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    mostrarMensaje('Lista exportada exitosamente.', 'success');
}