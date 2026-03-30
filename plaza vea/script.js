const track = document.getElementById('track');
    const imagenes = document.querySelectorAll('.banner-track img');
    let indice = 0;

    function deslizar() {
        indice++;
        
        // Si llega al final de las imágenes, regresa a la primera
        if (indice >= imagenes.length) {
            indice = 0;
        }

        // Empuja la fila de imágenes hacia la izquierda
        // Multiplicamos el índice por 100 para movernos de banner en banner
        track.style.transform = `translateX(-${indice * 100}%)`;
    }

    // Configura el tiempo (3000ms = 5 segundos)
    setInterval(deslizar, 5000);

    // --- AQUÍ EMPIEZA LO NUEVO (Cópialo debajo de tu línea 19) ---

// 1. Seleccionamos los botones y puntos
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const puntos = document.querySelectorAll('.punto');

// 2. Función para mover a un slide específico (reutilizando tu lógica)
function irASlide(n) {
    indice = n;
    // Esta es la misma línea 15 de tu imagen
    track.style.transform = `translateX(-${indice * 100}%)`;
    
    // Actualizamos los puntos para que el color cambie
    puntos.forEach((p, i) => {
        p.classList.toggle('activo', i === indice);
    });
}

// 3. Evento para flecha Siguiente
btnNext.addEventListener('click', () => {
    indice = (indice + 1) % imagenes.length;
    irASlide(indice);
});

// 4. Evento para flecha Anterior
btnPrev.addEventListener('click', () => {
    indice = (indice - 1 + imagenes.length) % imagenes.length;
    irASlide(indice);
});

// 5. Evento para los circulitos
puntos.forEach((punto, i) => {
    punto.addEventListener('click', () => irASlide(i));
});


