let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Show products
if (document.getElementById("product-list")) {
  const container = document.getElementById("product-list");

  products.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" width="100%">
        <h3>${p.name}</h3>
        <p>Rs ${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add to cart
function addToCart(id) {
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// Show cart
if (document.getElementById("cart-items")) {
  const list = document.getElementById("cart-items");

  cart.forEach(id => {
    let product = products.find(p => p.id === id);
    let li = document.createElement("li");
    li.innerText = product.name + " - Rs " + product.price;
    list.appendChild(li);
  });
}

// WhatsApp Checkout
function checkout() {
  let message = "Order:%0A";

  cart.forEach(id => {
    let p = products.find(x => x.id === id);
    message += p.name + " - Rs " + p.price + "%0A";
  });

  window.open("https://wa.me/923XXXXXXXXX?text=" + message);
}
