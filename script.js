// Geolocation API
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    document.getElementById("location").innerText = "Geolocation not supported";
  }
}

function showPosition(position) {
  document.getElementById("location").innerText =
    "Latitude: " +
    position.coords.latitude +
    " | Longitude: " +
    position.coords.longitude;
}

// Cart System
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

function loadCart() {
  let list = document.getElementById("cart-items");
  let total = 0;
  if (!list) return;

  list.innerHTML = "";
  cart.forEach((item) => {
    let li = document.createElement("li");
    li.className = "list-group-item";
    li.innerText = item.name + " - ₹" + item.price;
    list.appendChild(li);
    total += item.price;
  });

  document.getElementById("total").innerText = total;
}

loadCart();
