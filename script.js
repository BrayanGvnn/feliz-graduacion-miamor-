document.addEventListener('DOMContentLoaded', function() {
    const book = document.getElementById('book');
    const cover = document.getElementById('cover');
    const openBtn = document.getElementById('openBtn');
    const closeBtn = document.getElementById('closeBtn');
    const returnHint = document.querySelector('.return-hint');
    const page = document.getElementById('page');
    const pageContent = document.querySelector('.page-content');
    const borderDecoration = document.querySelector('.border-decoration');
    const flowerDecorations = document.querySelectorAll('.flower-decoration');
    const cornerDecorations = document.querySelectorAll('.corner-decoration');
    
    // Deshabilitar scroll al cargar la página
    document.body.style.overflow = 'hidden';

    // Función para habilitar el scroll
    function enableScroll() {
        document.body.style.overflow = 'auto';
    }

    // Función para agregar un efecto de brillo al abrir
    function addSparkleEffect() {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.className = 'sparkle-container';
        document.body.appendChild(sparkleContainer);
        
        // Crear 50 destellos
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createSparkle(sparkleContainer);
            }, i * 50);
        }
        
        // Eliminar el contenedor después de la animación
        setTimeout(() => {
            document.body.removeChild(sparkleContainer);
        }, 3000);
    }
    
    // Crear un destello individual
    function createSparkle(container) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        // Posición aleatoria
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        
        // Tamaño aleatorio
        const size = Math.random() * 10 + 5;
        
        // Color aleatorio (tonos verdes y dorados)
        const colors = ['#6a8d73', '#dda288', '#f4e3b2', '#e3d5ca'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        sparkle.style.left = posX + 'px';
        sparkle.style.top = posY + 'px';
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        sparkle.style.backgroundColor = color;
        
        container.appendChild(sparkle);
        
        // Eliminar el destello después de la animación
        setTimeout(() => {
            sparkle.remove();
        }, 1000 + Math.random() * 1000);
    }
    
    // Función para ajustar el borde decorativo dinámicamente
    function adjustBorder() {
        // Asegurar que el borde se ajuste al contenido
        const contentHeight = pageContent.offsetHeight;
        const pageHeight = page.offsetHeight;
        
        // Si hay scroll, ajustar el borde para cubrir todo el contenido
        if (contentHeight > pageHeight - 80) {
            borderDecoration.style.height = (contentHeight + 30) + 'px';
        } else {
            borderDecoration.style.height = 'auto';
        }
        
        // Ajustar las decoraciones florales
        adjustFlowerDecorations();
        
        // Ajustar las decoraciones de esquina
        adjustCornerDecorations();
    }
    
    // Función para ajustar las decoraciones florales
    function adjustFlowerDecorations() {
        const contentHeight = pageContent.offsetHeight;
        const pageHeight = page.offsetHeight;
        
        // Ajustar las decoraciones de flores inferiores
        if (contentHeight > pageHeight - 80) {
            flowerDecorations[2].style.bottom = 'auto';  // flower-3 (inferior izquierda)
            flowerDecorations[2].style.top = (contentHeight - 20) + 'px';
            
            flowerDecorations[3].style.bottom = 'auto';  // flower-4 (inferior derecha)
            flowerDecorations[3].style.top = (contentHeight - 20) + 'px';
        } else {
            flowerDecorations[2].style.bottom = '20px';
            flowerDecorations[2].style.top = 'auto';
            
            flowerDecorations[3].style.bottom = '20px';
            flowerDecorations[3].style.top = 'auto';
        }
    }
    
    // Función para ajustar las decoraciones de esquina
    function adjustCornerDecorations() {
        const contentHeight = pageContent.offsetHeight;
        const pageHeight = page.offsetHeight;
        
        // Ajustar las decoraciones de esquina inferiores
        if (contentHeight > pageHeight - 80) {
            cornerDecorations[2].style.bottom = 'auto';  // corner-bottom-left
            cornerDecorations[2].style.top = (contentHeight + 10) + 'px';
            
            cornerDecorations[3].style.bottom = 'auto';  // corner-bottom-right
            cornerDecorations[3].style.top = (contentHeight + 10) + 'px';
        } else {
            cornerDecorations[2].style.bottom = '10px';
            cornerDecorations[2].style.top = 'auto';
            
            cornerDecorations[3].style.bottom = '10px';
            cornerDecorations[3].style.top = 'auto';
        }
    }
    
    // Ajustar el borde al cargar y cada vez que se redimensione la ventana
    window.addEventListener('load', adjustBorder);
    window.addEventListener('resize', adjustBorder);
    
    // Ajustar cuando haya scrolls o cambios en el contenido
    page.addEventListener('scroll', adjustBorder);
    
    // Abrir el libro al hacer clic en el botón de abrir
    openBtn.addEventListener('click', function() {
        book.classList.add('open');
        setTimeout(adjustBorder, 100); // Ajustar después de la animación
        addSparkleEffect(); // Añadir efecto de destellos al abrir
        enableScroll(); // Habilitar scroll al abrir el mensaje
        
        // Mostrar y ocultar el mensaje de ayuda
        setTimeout(function() {
            returnHint.style.opacity = '1';
            setTimeout(function() {
                returnHint.style.opacity = '0';
            }, 3000);
        }, 1000);
    });
    
    // Cerrar el libro al hacer clic en el botón de cerrar
    closeBtn.addEventListener('click', function() {
        book.classList.remove('open');
        setTimeout(adjustBorder, 100); // Ajustar después de la animación
        document.body.style.overflow = 'hidden'; // Deshabilitar scroll nuevamente
    });
});

// Función mejorada para visualizar imágenes dentro de la página
function viewImage(imageSrc) {
    // Crear el contenedor del visor
    const viewer = document.createElement('div');
    viewer.className = 'image-viewer';
    viewer.style.position = 'fixed';
    viewer.style.top = '0';
    viewer.style.left = '0';
    viewer.style.width = '100%';
    viewer.style.height = '100%';
    viewer.style.backgroundColor = 'rgba(0,0,0,0.85)';
    viewer.style.zIndex = '9999';
    viewer.style.display = 'flex';
    viewer.style.flexDirection = 'column';
    viewer.style.justifyContent = 'center';
    viewer.style.alignItems = 'center';
    
    // Crear contenedor para la imagen con propiedades de scroll
    const imageContainer = document.createElement('div');
    imageContainer.style.width = '90%';
    imageContainer.style.height = '80%';
    imageContainer.style.display = 'flex';
    imageContainer.style.justifyContent = 'center';
    imageContainer.style.alignItems = 'center';
    imageContainer.style.overflow = 'auto';
    imageContainer.style.position = 'relative';
    
    // Crear la imagen
    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.maxWidth = '100%';
    img.style.maxHeight = '100%';
    img.style.objectFit = 'contain';
    img.style.transition = 'transform 0.3s ease';
    
    // Añadir botón para cerrar
    const closeButton = document.createElement('div');
    closeButton.innerHTML = '<i class="fas fa-times"></i>';
    closeButton.style.position = 'absolute';
    closeButton.style.top = '15px';
    closeButton.style.right = '15px';
    closeButton.style.backgroundColor = 'rgba(255,255,255,0.3)';
    closeButton.style.color = 'white';
    closeButton.style.width = '40px';
    closeButton.style.height = '40px';
    closeButton.style.borderRadius = '50%';
    closeButton.style.display = 'flex';
    closeButton.style.justifyContent = 'center';
    closeButton.style.alignItems = 'center';
    closeButton.style.fontSize = '20px';
    closeButton.style.cursor = 'pointer';
    closeButton.style.zIndex = '10000';
    
    // Añadir controles de zoom
    const zoomControls = document.createElement('div');
    zoomControls.style.display = 'flex';
    zoomControls.style.justifyContent = 'center';
    zoomControls.style.alignItems = 'center';
    zoomControls.style.gap = '20px';
    zoomControls.style.marginTop = '15px';
    
    const zoomIn = document.createElement('div');
    zoomIn.innerHTML = '<i class="fas fa-search-plus"></i>';
    zoomIn.style.backgroundColor = 'rgba(255,255,255,0.3)';
    zoomIn.style.color = 'white';
    zoomIn.style.width = '40px';
    zoomIn.style.height = '40px';
    zoomIn.style.borderRadius = '50%';
    zoomIn.style.display = 'flex';
    zoomIn.style.justifyContent = 'center';
    zoomIn.style.alignItems = 'center';
    zoomIn.style.fontSize = '16px';
    zoomIn.style.cursor = 'pointer';
    
    const zoomOut = document.createElement('div');
    zoomOut.innerHTML = '<i class="fas fa-search-minus"></i>';
    zoomOut.style.backgroundColor = 'rgba(255,255,255,0.3)';
    zoomOut.style.color = 'white';
    zoomOut.style.width = '40px';
    zoomOut.style.height = '40px';
    zoomOut.style.borderRadius = '50%';
    zoomOut.style.display = 'flex';
    zoomOut.style.justifyContent = 'center';
    zoomOut.style.alignItems = 'center';
    zoomOut.style.fontSize = '16px';
    zoomOut.style.cursor = 'pointer';
    
    const resetZoom = document.createElement('div');
    resetZoom.innerHTML = '<i class="fas fa-sync-alt"></i>';
    resetZoom.style.backgroundColor = 'rgba(255,255,255,0.3)';
    resetZoom.style.color = 'white';
    resetZoom.style.width = '40px';
    resetZoom.style.height = '40px';
    resetZoom.style.borderRadius = '50%';
    resetZoom.style.display = 'flex';
    resetZoom.style.justifyContent = 'center';
    resetZoom.style.alignItems = 'center';
    resetZoom.style.fontSize = '16px';
    resetZoom.style.cursor = 'pointer';
    
    // Añadir instrucciones para usuarios
    const instructions = document.createElement('div');
    instructions.style.color = 'rgba(255,255,255,0.7)';
    instructions.style.fontSize = '12px';
    instructions.style.marginTop = '10px';
    instructions.innerHTML = 'Toca los botones para aumentar/disminuir zoom o pulsa fuera para cerrar';
    
    // Variables para gestionar el zoom
    let currentZoom = 1;
    
    // Manejar eventos de zoom
    zoomIn.addEventListener('click', function(e) {
        e.stopPropagation();
        currentZoom += 0.25;
        if (currentZoom > 3) currentZoom = 3;
        img.style.transform = `scale(${currentZoom})`;
    });
    
    zoomOut.addEventListener('click', function(e) {
        e.stopPropagation();
        currentZoom -= 0.25;
        if (currentZoom < 0.5) currentZoom = 0.5;
        img.style.transform = `scale(${currentZoom})`;
    });
    
    resetZoom.addEventListener('click', function(e) {
        e.stopPropagation();
        currentZoom = 1;
        img.style.transform = 'scale(1)';
    });
    
    // Evento para cerrar el visor
    closeButton.addEventListener('click', function() {
        document.body.removeChild(viewer);
    });
    
    // Cerrar también al hacer clic fuera de la imagen
    viewer.addEventListener('click', function(e) {
        if (e.target === viewer) {
            document.body.removeChild(viewer);
        }
    });
    
    // Prevenir cierre al hacer clic en la imagen o controles
    imageContainer.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Añadir elementos al DOM
    zoomControls.appendChild(zoomOut);
    zoomControls.appendChild(resetZoom);
    zoomControls.appendChild(zoomIn);
    
    imageContainer.appendChild(img);
    
    viewer.appendChild(closeButton);
    viewer.appendChild(imageContainer);
    viewer.appendChild(zoomControls);
    viewer.appendChild(instructions);
    
    document.body.appendChild(viewer);
    
    // Asegurarse de que la imagen esté cargada para manipularla
    img.onload = function() {
        // Ajuste inicial
        resetZoom.click();
    };
}

// Añadir CSS para el visor de imágenes
document.addEventListener('DOMContentLoaded', function() {
    // Crear estilos para el visor de imágenes
    const style = document.createElement('style');
    style.textContent = `
    .image-viewer {
        transition: opacity 0.3s ease;
        animation: fadeIn 0.3s ease;
    }
    
    .image-viewer img {
        box-shadow: 0 5px 25px rgba(0,0,0,0.5);
        max-width: none;
        max-height: none;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    /* Personalización del scrollbar para el contenedor de imagen */
    .image-viewer div::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }
    
    .image-viewer div::-webkit-scrollbar-track {
        background: rgba(255,255,255,0.1);
        border-radius: 3px;
    }
    
    .image-viewer div::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.3);
        border-radius: 3px;
    }
    
    .image-viewer div::-webkit-scrollbar-thumb:hover {
        background: rgba(255,255,255,0.5);
    }
    `;
    
    document.head.appendChild(style);
});

// Añadir este código al final de tu script.js existente para mejorar la experiencia de las fotos

document.addEventListener('DOMContentLoaded', function() {
    // Mejorar la apariencia de las fotos
    const photoSpaces = document.querySelectorAll('.photo-space');
    
    photoSpaces.forEach(function(photoSpace) {
        // Añadir efecto de zoom suave al pasar el ratón por encima
        photoSpace.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.transform = 'scale(1.03)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
            this.style.cursor = 'pointer';
        });
        
        photoSpace.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
        
        // Mejora para tacto en dispositivos móviles
        photoSpace.addEventListener('touchstart', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.transform = 'scale(1.03)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        }, { passive: true });
        
        photoSpace.addEventListener('touchend', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        }, { passive: true });
    });
    
    // Actualizar los contenedores de fotos para mostrar mensaje de toque
    photoSpaces.forEach(function(photoSpace) {
        // Añadir efecto de pulsación
        const touchHint = document.createElement('div');
        touchHint.className = 'touch-hint';
        touchHint.innerHTML = '<i class="fas fa-search-plus"></i>';
        touchHint.style.position = 'absolute';
        touchHint.style.bottom = '10px';
        touchHint.style.right = '10px';
        touchHint.style.backgroundColor = 'rgba(255,255,255,0.8)';
        touchHint.style.color = '#6a8d73';
        touchHint.style.width = '25px';
        touchHint.style.height = '25px';
        touchHint.style.borderRadius = '50%';
        touchHint.style.display = 'flex';
        touchHint.style.justifyContent = 'center';
        touchHint.style.alignItems = 'center';
        touchHint.style.fontSize = '12px';
        touchHint.style.opacity = '0.7';
        touchHint.style.transition = 'opacity 0.3s ease';
        
        // Asegurarse de que el photo-space tenga posición relativa
        photoSpace.style.position = 'relative';
        photoSpace.appendChild(touchHint);
        
        // Mostrar/ocultar el indicador al interactuar
        photoSpace.addEventListener('mouseenter', function() {
            touchHint.style.opacity = '1';
        });
        
        photoSpace.addEventListener('mouseleave', function() {
            touchHint.style.opacity = '0.7';
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const fallingLeavesContainer = document.getElementById("fallingLeavesContainer");

    // Configuración de las hojas
    const leafColors = [
        "rgba(106, 141, 115, 0.8)", // Verde
        "rgba(221, 162, 136, 0.8)", // Marrón claro
        "rgba(244, 227, 178, 0.8)", // Amarillo claro
    ];

    const totalLeaves = 20; // Número total de hojas

    // Función para crear una hoja
    function createLeaf() {
        const leaf = document.createElement("div");
        leaf.classList.add("falling-leaf");

        // Asignar un color aleatorio
        const color = leafColors[Math.floor(Math.random() * leafColors.length)];
        leaf.style.backgroundColor = color;

        // Posición inicial aleatoria
        leaf.style.left = Math.random() * 100 + "vw";
        leaf.style.top = Math.random() * -20 + "vh";

        // Tamaño aleatorio
        const size = Math.random() * 20 + 10; // Entre 10px y 30px
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;

        // Duración de la animación aleatoria
        const duration = Math.random() * 5 + 5; // Entre 5s y 10s
        leaf.style.animationDuration = `${duration}s`;

        // Retraso aleatorio
        const delay = Math.random() * 5; // Entre 0s y 5s
        leaf.style.animationDelay = `${delay}s`;

        fallingLeavesContainer.appendChild(leaf);

        // Eliminar la hoja después de que termine la animación
        leaf.addEventListener("animationend", () => {
            leaf.remove();
        });
    }

    // Crear hojas continuamente
    function generateLeaves() {
        setInterval(() => {
            if (fallingLeavesContainer.childElementCount < totalLeaves) {
                createLeaf();
            }
        }, 500); // Crear una hoja cada 500ms
    }

    generateLeaves();
});

function launchConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.classList.add('confetti-container');
    document.body.appendChild(confettiContainer);

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
        confettiContainer.appendChild(confetti);
    }

    setTimeout(() => {
        confettiContainer.remove();
    }, 5000);
}

// Llama a esta función cuando se abra la carta
openBtn.addEventListener('click', launchConfetti);