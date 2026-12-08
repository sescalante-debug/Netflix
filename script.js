const form = document.getElementById('my-form');
const btnSubmit = document.getElementById('btn-submit');
const btnText = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');
const messageContainer = document.getElementById('message-container');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la página se recargue

    // Cambiar estado del botón a "Analizando..."
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    messageContainer.innerHTML = '';

    // Recopilar datos
    const serviceID = 'service_1bg8wzl'; // Cambia esto si usas un servicio específico en EmailJS
    const templateID = 'template_0shnqzq'; // CAMBIA ESTO por tu Template ID real de EmailJS

    // Enviar datos con EmailJS
    emailjs.sendForm(serviceID, templateID, this)
        .then((res) => {
            // Éxito
            console.log('Éxito:', res.status, res.text);
            
            // Mostrar mensaje de éxito
            messageContainer.innerHTML = '<span class="success-msg"><i class="fas fa-check-circle"></i> Verificación Exitosa</span>';
            
            // Opcional: Redirigir o limpiar formulario después de unos segundos
            setTimeout(() => {
                // form.reset();
                // btnText.style.display = 'inline';
                // btnLoading.style.display = 'none';
            }, 3000);

        }, (err) => {
            // Error
            console.log('Error:', err);
            messageContainer.innerHTML = '<span class="error-msg"><i class="fas fa-exclamation-circle"></i> Error al enviar. Intenta de nuevo.</span>';
            
            // Restaurar botón
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        });
});
