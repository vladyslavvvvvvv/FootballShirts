let cart = [];

function loadCart() {
  let cookies = document.cookie.split(';');

  for (let c of cookies) {
    c = c.trim();

    if (c.startsWith('cart=')) {
      try {
        cart = JSON.parse(
          decodeURIComponent(c.substring(5))
        );
      } catch {
        cart = [];
      }
    }
  }
}

function saveCart() {
  document.cookie =
    'cart=' + encodeURIComponent(JSON.stringify(cart)) + ';path=/';
}

function updateQty(id, qty) {
  let item = cart.find(i => i.id === id);

  if (item) {
    item.quantity = parseInt(qty);

    if (item.quantity <= 0) {
      deleteItem(id);
      return;
    }

    saveCart();
    show();
  }
}

function deleteItem(id) {
  if (confirm("Delete this item from your cart?")) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    show();
  }
}
function clearCart() {
  if (confirm("Clear your cart?")) {
    cart = [];
    saveCart();
    show();
    updateCartUI();
  }
}
function show() {
  let html = '';

  if (cart.length === 0) {
    html = `
      <div class="text-center py-5">
        <p class="text-muted">Your cart is empty</p>
      </div>
    `;
  } else {
    for (let item of cart) {
      html += `
        <div class="cart-item">

          <img
            src="images/${item.image}"
            class="item-image"
            alt="${item.title}"
          >

          <div class="item-details">

            <div class="item-title">
              ${item.title}
            </div>

            <div class="item-price">
              $${item.price}
            </div>

            <div class="quantity-control">
              <label for="qty-${item.id}">
                Qty:
              </label>

              <input
                type="number"
                id="qty-${item.id}"
                min="1"
                value="${item.quantity}"
                onchange="updateQty(${item.id}, this.value)"
                class="quantity-input"
              >
            </div>

            <div class="item-total">
              $${(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              class="delete-btn"
              onclick="deleteItem(${item.id})"
            >
              Delete
            </button>


          </div>

        </div>
      `;
    }
  }

  document.getElementById('cart').innerHTML = html;

  let total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById('subtotal').textContent =
    '$' + total.toFixed(2);

  document.getElementById('total').textContent =
    '$' + total.toFixed(2);
}

loadCart();
show();