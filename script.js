// Cart functionality
let cart = [];
let total = 0;

// DOM Elements
const buyNowButtons = document.querySelectorAll('.buy-now');
const cartModal = document.getElementById('cartModal');
const closeModal = document.querySelector('.close');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Buy Now Button Event Listeners
buyNowButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const product = e.target.getAttribute('data-product');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        addToCart(product, price);
        showCart();
    });
});

// Add to Cart Function
function addToCart(product, price) {
    // Check if product already in cart
    const existingItem = cart.find(item => item.product === product);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            product: product,
            price: price,
            quantity: 1
        });
    }
    
    updateCartTotal();
}

// Update Cart Total
function updateCartTotal() {
    total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Show Cart Modal
function showCart() {
    displayCartItems();
    cartModal.style.display = 'block';
}

// Display Cart Items
function displayCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid #eee;">
                <div>
                    <strong>${item.product}</strong>
                    <br>
                    <small>$${item.price} × ${item.quantity}</small>
                </div>
                <div>
                    $${(item.price * item.quantity).toFixed(2)}
                    <button onclick="removeFromCart(${index})" style="margin-left: 1rem; background: #e74c3c; color: white; border: none; padding: 0.3rem 0.6rem; border-radius: 3px; cursor: pointer;">×</button>
                </div>
            </div>
        `;
        cartItems.appendChild(itemElement);
    });
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartTotal();
    displayCartItems();
}

// Close Modal
closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Checkout Button
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Simple checkout simulation
    const orderSummary = cart.map(item => 
        `${item.product} (${item.quantity} kg) - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    alert(`Order Summary:\n\n${orderSummary}\n\nTotal: $${total.toFixed(2)}\n\nThank you for your order! We'll contact you for delivery details.`);
    
    // Clear cart
    cart = [];
    updateCartTotal();
    cartModal.style.display = 'none';
});

// FIXED: Smooth scrolling for navigation links - Only for internal links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for internal anchor links (starting with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
            // For external links (like contact.html), let them work normally
        });
    });
});