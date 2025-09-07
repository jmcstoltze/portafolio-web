// Menú móvil
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
        
menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    });
});

// Formulario de contacto con Formspree
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
            
        // Mostrar mensaje de "enviando"
        formStatus.textContent = 'Enviando mensaje...';
        formStatus.className = 'form-status';
        formStatus.style.display = 'block';
            
        // Realizar el envío del formulario
        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Mensaje de éxito
                formStatus.textContent = '¡Mensaje enviado con éxito! Te responderé pronto.';
                formStatus.className = 'form-status success';
                form.reset();
            } else {
                throw new Error('Error en el envío');
            }
        })
        .catch(error => {
            // Mensaje de error
            formStatus.textContent = 'Hubo un problema al enviar el mensaje. Por favor, intenta nuevamente.';
            formStatus.className = 'form-status error';
        });
    });    
}

// Actualizar año en el footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
