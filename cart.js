let cart = [];

function loadCart() {
  let cookies = document.cookie.split(';');
  for (let c of cookies) {
    if (c.includes('cart=')) {
      cart = JSON.parse(c.split('=')[1]);
    }
  }
}

function show() {
  let html = '';
  if (cart.length === 0) {
    html = '<div class="text-center py-5"><p class="text-muted">Your cart is empty</p></div>';
  } else {
    for (let item of cart) {
      html += `<div class="cart-item">
        <img src="images/${item.image}" class="item-image" alt="${item.title}">
        <div class="item-details">
          <div class="item-title">${item.title}</div>
          <div class="item-price">$${item.price}</div>
          <div class="quantity-control">
            <label for="qty-${item.id}" class="form-label mb-0">Qty:</label>
            <input type="number" id="qty-${item.id}" min="1" value="${item.quantity}" onchange="updateQty(${item.id}, this.value)" class="quantity-input">
          </div>
          <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
      </div>`;
    }
  }
  document.getElementById('cart').innerHTML = html;
  
  let total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  document.getElementById('subtotal').textContent = '$' + total.toFixed(2);
  document.getElementById('total').textContent = '$' + total.toFixed(2);
}

function updateQty(id, qty) {
  let item = cart.find(i => i.id === id);
  if (item) {
    item.quantity = parseInt(qty);
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    document.cookie = 'cart=' + JSON.stringify(cart);
    show();
  }
}

loadCart();
show();
