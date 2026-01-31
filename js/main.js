// ===============================================
// TECH HOUSE - MAIN JAVASCRIPT
// ===============================================

// Global variables
let cart = JSON.parse(localStorage.getItem('techHouseCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('techHouseWishlist')) || [];

// Update cart badge
function updateCartBadge() {
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cart.length;
    }
}

// Update wishlist badge
function updateWishlistBadge() {
    const wishlistBadge = document.getElementById('wishlist-badge');
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
    }
}

// Add to cart function
function addToCart(productId, productName, productPrice, productImage) {
    const product = {
        id: productId,
        name: productName,
        price: productPrice,
        image: productImage,
        quantity: 1
    };
    
    // Check if product already in cart
    const existingProduct = cart.find(item => item.id === productId);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
        showNotification('Mahsulot savatchada mavjud! Miqdor oshirildi.', 'success');
    } else {
        cart.push(product);
        showNotification('Mahsulot savatchaga qo\'shildi!', 'success');
    }
    
    localStorage.setItem('techHouseCart', JSON.stringify(cart));
    updateCartBadge();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('techHouseCart', JSON.stringify(cart));
    updateCartBadge();
    
    if (typeof renderCart === 'function') {
        renderCart();
    }
    
    showNotification('Mahsulot savatchadan o\'chirildi!', 'danger');
}

// Update cart quantity
function updateQuantity(productId, change) {
    const product = cart.find(item => item.id === productId);
    
    if (product) {
        product.quantity += change;
        
        if (product.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('techHouseCart', JSON.stringify(cart));
            
            if (typeof renderCart === 'function') {
                renderCart();
            }
        }
    }
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price.replace(/,/g, ''));
        return total + (price * item.quantity);
    }, 0);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <p>${message}</p>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Format price
function formatPrice(price) {
    return parseFloat(price).toLocaleString('uz-UZ');
}

// Search functionality
function searchProducts(query) {
    query = query.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productName = card.querySelector('.card-title').textContent.toLowerCase();
        const productDesc = card.querySelector('.card-text').textContent.toLowerCase();
        
        if (productName.includes(query) || productDesc.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter products by category
function filterByCategory(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productCategory = card.dataset.category;
        
        if (category === 'all' || productCategory === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    updateWishlistBadge();
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchProducts(e.target.value);
        });
    }
    
    // Category filter
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterByCategory(this.dataset.category);
        });
    });
    
    // Smooth scroll for anchor links
    initSmoothScroll();
    
    // Hamburger menu
    initHamburgerMenu();
});

// Smooth scroll function
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                const overlay = document.querySelector('.menu-overlay');
                const hamburger = document.querySelector('.hamburger');
                
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    overlay.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
}

// Hamburger menu function
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.menu-overlay');
    
    if (!hamburger || !mobileMenu || !overlay) return;
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
    });
    
    overlay.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        this.classList.remove('active');
    });
}

// Add notification styles dynamically
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: -400px;
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        transition: right 0.3s ease;
        max-width: 350px;
    }
    
    .notification.show {
        right: 20px;
    }
    
    .notification-success {
        border-left: 4px solid #2ECC71;
    }
    
    .notification-danger {
        border-left: 4px solid #E74C3C;
    }
    
    .notification p {
        margin: 0;
        color: #2C3E50;
    }
    
    .notification button {
        position: absolute;
        top: 10px;
        right: 10px;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #7F8C8D;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
