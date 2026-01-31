// Cart page specific functions
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const totalItems = document.getElementById('total-items');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; background: white; border-radius: 8px;">
                <i class="fas fa-shopping-cart" style="font-size: 80px; color: var(--gray); margin-bottom: 20px;"></i>
                <h3>Savat bo'sh</h3>
                <p style="color: var(--gray);">Mahsulotlarni qo'shish uchun do'konga o'ting</p>
                <a href="shop.html" class="btn btn-primary" style="margin-top: 20px;">
                    <i class="fas fa-shopping-bag"></i> Do'konga O'tish
                </a>
            </div>
        `;
        totalItems.textContent = '0';
        document.getElementById('subtotal').textContent = '0 so\'m';
        document.getElementById('total').textContent = '0 so\'m';
        return;
    }
    
    totalItems.textContent = cart.length;
    
    let html = '';
    cart.forEach(item => {
        html += `
            <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 15px; display: flex; gap: 20px; align-items: center;">
                <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <div style="font-size: 18px; font-weight: 600; margin-bottom: 5px;">${item.name}</div>
                    <div style="color: var(--primary-color); font-size: 20px; font-weight: bold;">${item.price} so'm</div>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <button class="btn btn-outline" style="width: 35px; height: 35px; padding: 0; border-radius: 50%;" onclick="updateQuantity('${item.id}', -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span style="font-size: 18px; font-weight: 600;">${item.quantity}</span>
                    <button class="btn btn-outline" style="width: 35px; height: 35px; padding: 0; border-radius: 50%;" onclick="updateQuantity('${item.id}', 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="btn btn-outline" style="padding: 10px 15px;" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    
    const total = calculateTotal();
    document.getElementById('subtotal').textContent = formatPrice(total) + ' so\'m';
    document.getElementById('total').textContent = formatPrice(total) + ' so\'m';
}

// Initialize cart page
if (document.getElementById('cart-items')) {
    renderCart();
}
