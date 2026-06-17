
let products = [];
let cart = [];

function saveCart() {
  document.cookie =
    'cart=' + encodeURIComponent(JSON.stringify(cart)) + ';path=/';
}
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

async function loadProducts() {
  let response = await fetch('store_db.json');
  products = await response.json();
  displayProducts();
}

function displayProducts() {
  let container = document.getElementById('products');
  container.innerHTML = '';

  for (let p of products) {
    let card = document.createElement('div');
    card.className = 'product-card';

    let imageBox = document.createElement('div');
    imageBox.className = 'product-image';

    let image = document.createElement('img');
    image.src = 'images/' + p.image;
    image.alt = p.title;

    let info = document.createElement('div');
    info.className = 'product-info';

    let button = document.createElement('button');
    button.className = 'btn-add-cart';
    button.textContent = 'Add to Cart';
    button.onclick = function () {
      addToCart(p.id);
    };

    let title = document.createElement('h2');
    title.className = 'product-title';
    title.textContent = p.title;

    let price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = '$' + p.price;

    imageBox.appendChild(image);
    info.appendChild(button);
    info.appendChild(title);
    info.appendChild(price);
    card.appendChild(imageBox);
    card.appendChild(info);
    container.appendChild(card);
  }
}

function addToCart(id) {
  let product = products.find(p => p.id === id);
  let item = cart.find(i => i.id === id);
  
  if (item) {
    item.quantity++;
  } else {
    cart.push({id: product.id, title: product.title, price: product.price, image: product.image, quantity: 1});
  }
  
  saveCart();
  let total = cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('count').textContent = total;
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadProducts();
  let total = cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('count').textContent = total;
});
