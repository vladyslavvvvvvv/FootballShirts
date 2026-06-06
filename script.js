
let products = [];
let cart = [];

function saveCart() {
  document.cookie = 'cart=' + JSON.stringify(cart);
}

function loadCart() {
  let cookies = document.cookie.split(';');
  for (let c of cookies) {
    if (c.includes('cart=')) {
      cart = JSON.parse(c.split('=')[1]);
    }
  }
}

async function loadProducts() {
  let response = await fetch('../store_db.json');
  products = await response.json();
  displayProducts();
}

function displayProducts() {
  let container = document.getElementById('products');
  container.innerHTML = '';
  
  for (let p of products) {
    let card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = '<div class="product-image"><img src="images/' + p.image + '"></div>';
    card.innerHTML += '<h2 class="product-title">' + p.title + '</h2>';
    card.innerHTML += '<p class="product-price">$' + p.price + '</p>';
    card.innerHTML += '<button onclick="addToCart(' + p.id + ')">Add to Cart</button>';
    container.appendChild(card);
  }
}

function addToCart(id) {
  let product = products.find(p => p.id === id);
  let item = cart.find(i => i.id === id);
  
  if (item) {
    item.quantity++;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }
  
  saveCart();
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadProducts();
});
