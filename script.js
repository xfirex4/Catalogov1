document.addEventListener('DOMContentLoaded', () => {
    // 1. VARIABLES PRINCIPALES
    let clientName = "";
    const phoneNumber = "50582069092"; // El número de Variedades Masha

    // Elementos del DOM
    const welcomeScreen = document.getElementById('welcome-screen');
    const enterBtn = document.getElementById('enter-btn');
    const nameInput = document.getElementById('user-name');
    const errorMsg = document.getElementById('error-msg');
    const searchBar = document.getElementById('search-bar');
    const themeToggle = document.getElementById('theme-toggle');

    // 2. INGRESO Y GUARDADO DE NOMBRE
    enterBtn.addEventListener('click', () => {
        const inputVal = nameInput.value.trim();
        
        if (inputVal === "") {
            errorMsg.style.display = 'block'; // Muestra error si no pone nombre
            return;
        }

        // Si hay nombre, lo guardamos y quitamos la pantalla
        clientName = inputVal;
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
            welcomeScreen.style.visibility = 'hidden';
            welcomeScreen.style.display = 'none';
        }, 500);
    });

    // Permitir dar "Enter" en el teclado para iniciar
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enterBtn.click();
    });

    // 3. MODO OSCURO
    themeToggle.addEventListener('click', () => {
        const body = document.body;
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            themeToggle.textContent = '🌙';
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.textContent = '☀️';
        }
    });

    // 4. GENERADOR AUTOMÁTICO DE MENSAJES WHATSAPP
    // Esto te ahorra escribir el link en cada uno de los 300 productos
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
    
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Obtenemos el nombre del producto desde el atributo data-producto del HTML
            const productName = e.target.getAttribute('data-producto');
            
            // Armamos el mensaje inteligente
            const message = `¡Hola Variedades Masha! Soy ${clientName}. Estaba viendo el catálogo y me interesa cotizar el siguiente arreglo: *${productName}*. ¿Me podrían dar más información?`;
            
            // Creamos el enlace final y lo abrimos en otra pestaña
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });

    // 5. BARRA DE BÚSQUEDA EN TIEMPO REAL
    searchBar.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card');

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            // Si el título incluye lo que el usuario escribió, se muestra, sino se oculta
            if (title.includes(term)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
