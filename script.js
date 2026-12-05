// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const cardSection = document.getElementById('cardSection');
const cardForm = document.getElementById('cardForm');
const loadingMessage = document.getElementById('loadingMessage');
const successMessage = document.getElementById('successMessage');

// Paso 1: Cuando el usuario llena email y contraseña
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue
    
    // Ocultamos el formulario de login
    loginForm.style.display = 'none';
    
    // Mostramos la sección de tarjeta con una animación suave
    cardSection.classList.remove('hidden');
});

// Paso 2: Cuando el usuario llena la tarjeta y toca "Verificar"
cardForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ocultamos el formulario de tarjeta
    cardSection.classList.add('hidden');
    
    // Mostramos mensaje de "Analizando..."
    loadingMessage.classList.remove('hidden');
    
    // Esperamos 3 segundos (3000 milisegundos)
    setTimeout(function() {
        // Ocultamos "Analizando..."
        loadingMessage.classList.add('hidden');
        
        // Mostramos "Verificación Exitosa"
        successMessage.classList.remove('hidden');
        
        // Esperamos 1 segundo más y redirigimos a Netflix real
        setTimeout(function() {
            window.location.href = "https://www.netflix.com";
        }, 1000);
        
    }, 3000); // 3 segundos de espera
});
