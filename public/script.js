let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    loadCartFromStorage();
});

// Fetch products from the backend API
async function fetchProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        const container = document.getElementById('product-list');
        container.innerHTML = ''; // Clear existing content
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('card');
            // Using the image URL from the database
            card.innerHTML = `
                <img src="${product.image_url}" alt="${product.name}">
                <div class="card-content">
                    <h4>${product.name}</h4>
                    <span class="card-grade">Grade: ${product.grade}</span>
                    <p class="card-desc">${product.description}</p>
                    <p class="price">LKR ${product.price}</p>
                    <p class="stock"><i class="fas fa-box"></i> Stock: ${product.stock} kg</p>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        document.getElementById('product-list').innerHTML = '<p>Failed to load products.</p>';
    }
}

// === Cart Functions ===

// Add item to cart
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
    saveCartToStorage();
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveCartToStorage();
}

// Update cart display (count, items list, total)
function updateCartUI() {
    // Update Cart Count icon
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount;

    // Update Cart Items List in sidebar
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.quantity} x LKR ${item.price}</small>
            </div>
            <div>
                <span>LKR ${itemTotal.toFixed(2)}</span>
                <i class="fas fa-trash remove-btn" onclick="removeFromCart(${item.id})" style="margin-left: 10px;"></i>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    // Update Total Price
    document.getElementById('cart-total').textContent = `LKR ${total.toFixed(2)}`;
}

// Toggle Cart Sidebar
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// Local Storage Functionality
function saveCartToStorage() {
    localStorage.setItem('cinnamonCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const storedCart = localStorage.getItem('cinnamonCart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
        updateCartUI();
    }
}


// 1. Checkout Button 
document.querySelector('.checkout-btn').addEventListener('click', async () => {
    if (cart.length === 0) {
        alert("Your cart is empty! (ඔයාගේ Cart එක හිස්)");
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ total: total, cartItems: cart })
        });

        if (response.ok) {
            const result = await response.json();
            alert(`Thank you! Order Placed. Order ID: ${result.orderId}\n(ඔයාගේ ඇණවුම සාර්ථකයි!)`);
            cart = []; 
            saveCartToStorage();
            updateCartUI();
            toggleCart(); 
        }
    } catch (error) {
        console.error(error);
        alert("Order Failed! Something went wrong.");
    }
});

// 2. Contact Form 
document.querySelector('.contact-form').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    // Form 
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const message = e.target.querySelector('textarea').value;

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });

        if (response.ok) {
            alert("Message Sent! We will contact you soon.\n(පණිවිඩය යැව්වා! අපි ඉක්මනින් කතා කරන්නම්.)");
            e.target.reset(); 
        }
    } catch (error) {
        console.error(error);
        alert("Failed to send message.");
    }
});