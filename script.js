// Función para mostrar el mensaje del carrito
function showCartMessage() {
    // Crear modal si no existe
    let modal = document.getElementById('cart-modal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cart-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close" onclick="closeCartModal()">&times;</span>
                <h2>🛒 Carret en Construcció</h2>
                <p><strong>Estem treballant en el carret de compra!</strong></p>
                <p>De moment, si estàs interessat en algun dels nostres serveis, si us plau envia un correu electrònic amb la següent informació:</p>
                
                <div class="email-template">Hola, 

Mi empresa se llama <strong>[aquí pones el nombre de tu empresa]</strong> y estoy buscando una web para <strong>[aquí pones para qué necesitas la web (para vender productos, informar a la gente...)]</strong>

Quiero el servicio: <strong>[Qué servicio quieres]</strong>
Con los extras: <strong>[aquí pones los extras que quieres (si quieres)]</strong>

Contactame por <strong>[aquí pon tu teléfono o un email]</strong>

Muchas gracias.
<strong>[tu firma]</strong></div>

                <a href="mailto:oscar.vlobo@gmail.com?subject=Sol·licitud de Servei Web" class="btn btn-primary">
                    📧 Enviar Email
                </a>
                <button onclick="copyEmailTemplate()" class="btn btn-outline" style="margin-top: 10px; width: 100%; display: inline-block;">
                    📋 Copiar Plantilla
                </button>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    modal.classList.add('active');
}

// Función para cerrar el modal
function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Función para copiar la plantilla del email
function copyEmailTemplate() {
    const template = `Hola, 

Mi empresa se llama [aquí pones el nombre de tu empresa] y estoy buscando una web para [aquí pones para qué necesitas la web (para vender productos, informar a la gente...)]

Quiero el servicio: [Qué servicio quieres]
Con los extras: [aquí pones los extras que quieres (si quieres)]

Contactame por [aquí pon tu teléfono o un email]

Muchas gracias.
[tu firma]`;

    // Copiar al portapapeles
    navigator.clipboard.writeText(template).then(() => {
        alert('✅ Plantilla copiada al portapapeles!');
    }).catch(err => {
        // Fallback para navegadores antiguos
        const textArea = document.createElement('textarea');
        textArea.value = template;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            alert('✅ Plantilla copiada al portapapeles!');
        } catch (err) {
            alert('❌ No se pudo copiar. Por favor, cópiala manualmente.');
        }
        document.body.removeChild(textArea);
    });
}

// Cerrar modal al hacer clic fuera del contenido
document.addEventListener('click', function(event) {
    const modal = document.getElementById('cart-modal');
    if (modal && event.target === modal) {
        closeCartModal();
    }
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCartModal();
    }
});
