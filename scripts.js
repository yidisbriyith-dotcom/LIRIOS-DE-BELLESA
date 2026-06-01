// Estado del Carrito Global
let cart = [];

// Función para añadir productos al carrito
function addToCart(productName, price) {
    // Buscar si el producto ya existe en el carrito
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartUI();
    
    // Abrir automáticamente el carrito para dar feedback visual
    document.getElementById('cart-sidebar').classList.add('open');
}

// Función para abrir/cerrar el carrito lateral
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('open');
}

// Función para actualizar toda la interfaz del carrito
function updateCartUI() {
    const cartCountElement = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total-price');
    
    // Calcular cantidad total de artículos
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountElement.innerText = totalItems;
    
    // Limpiar contenedor de items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-message">Tu carrito está vacío.</p>';
        cartTotalElement.innerText = '$0';
        return;
    }
    
    let totalPrice = 0;
    
    // Renderizar cada artículo del carrito
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <div class="cart-item-name">${item.name} x${item.quantity}</div>
                <div style="font-size: 11px; color: #736764; cursor: pointer; text-decoration: underline;" onclick="removeFromCart(${index})">Eliminar</div>
            </div>
            <div class="cart-item-price">$${itemTotal.toLocaleString('es-CO')}</div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    // Actualizar precio total con formato de moneda local
    cartTotalElement.innerText = '$' + totalPrice.toLocaleString('es-CO');
}

// Función para remover un artículo o disminuir su cantidad
function removeFromCart(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart[index].splice(index, 1);
        cart.splice(index, 1);
    }
    updateCartUI();
}

// Simulación de Checkout / Finalizar compra
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de pagar.');
        return;
    }
    
    alert('¡Gracias por tu interés en Bloom & Glow! Esta es una simulación de tienda. Tu orden ha sido procesada de manera ficticia.');
    cart = [];
    updateCartUI();
    toggleCart();
}