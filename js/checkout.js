// Checkout page functions
function renderOrderSummary() {
    const orderItems = document.getElementById('order-items');
    
    if (!orderItems) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let html = '';
    cart.forEach(item => {
        const itemTotal = parseFloat(item.price.replace(/,/g, '')) * item.quantity;
        html += `
            <div style="display: flex; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
                <span>${item.name} x${item.quantity}</span>
                <span>${formatPrice(itemTotal)} so'm</span>
            </div>
        `;
    });
    
    orderItems.innerHTML = html;
    
    const total = calculateTotal();
    document.getElementById('items-total').textContent = formatPrice(total) + ' so\'m';
    document.getElementById('grand-total').textContent = formatPrice(total) + ' so\'m';
}

function placeOrder() {
    if (cart.length === 0) {
        showNotification('Savatingiz bo\'sh!', 'danger');
        return;
    }
    
    const form = document.getElementById('checkoutForm');
    if (form && !form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    localStorage.setItem('techHouseCart', JSON.stringify([]));
    cart = [];
    
    showNotification('Buyurtmangiz qabul qilindi! Tez orada operatorlarimiz siz bilan bog\'lanadi.', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

if (document.getElementById('order-items')) {
    renderOrderSummary();
}
