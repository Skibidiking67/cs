// Run summary loader if on summary page
window.onload = function () {
  if (document.getElementById("total")) {
    loadSummary();
  }
};

// Show/hide address
function toggleAddress() {
  let pickup = document.getElementById("pickup").value;
  let addressField = document.getElementById("addressField");
  if (addressField) {
    addressField.style.display = (pickup === "Delivery") ? "block" : "none";
  }
}

// COOKIE FUNCTIONS
function setCookie(name, value, maxAge) {
  document.cookie = name + "=" + encodeURIComponent(value) + ";max-age=" + maxAge + ";path=/";
}

function getCookie(name) {
  let cookies = document.cookie.split("; ");
  for (let c of cookies) {
    let [key, value] = c.split("=");
    if (key === name) return decodeURIComponent(value);
  }
  return "";
}

// VALIDATION
function validateForm() {
  let errors = [];

  let name = document.getElementById("name").value.trim();
  let product = document.getElementById("variant").value;
  let quantity = document.getElementById("quantity").value;
  let pickup = document.getElementById("pickup").value;
  let address = document.getElementById("address").value.trim();
  let terms = document.getElementById("terms").checked;

  if (!name) errors.push("Name is required");
  if (!product) errors.push("Product is required");
  if (!quantity) errors.push("Quantity is required");
  if (quantity <= 0) errors.push("Quantity must be greater than 0");
  if (!pickup) errors.push("Pickup method is required");
  if (pickup === "Delivery" && !address) errors.push("Address required for delivery");
  if (!terms) errors.push("You must accept the terms");

  return errors;
}

// SUBMIT
function handleOrder() {
  document.getElementById("errorMsg").innerHTML = "";

  let errors = validateForm();

  if (errors.length > 0) {
    document.getElementById("errorMsg").innerHTML = errors.join("<br>");
    return false;
  }

  let name = document.getElementById("name").value;
  let productSelect = document.getElementById("variant");
  let product = productSelect.value;
  let price = productSelect.options[productSelect.selectedIndex].dataset.price;
  let quantity = document.getElementById("quantity").value;
  let pickup = document.getElementById("pickup").value;
  let address = document.getElementById("address").value;

  // STORE
  setCookie("customerName", name, 3600);

  localStorage.setItem("product", product);
  localStorage.setItem("price", price);
  localStorage.setItem("quantity", quantity);
  localStorage.setItem("pickup", pickup);
  localStorage.setItem("address", address);

  window.location.href = "summary.html";
  return false;
}

// LOAD PREVIOUS
function loadPreviousOrder() {
  let name = getCookie("customerName");
  let product = localStorage.getItem("product");

  if (!name && !product) {
    document.getElementById("errorMsg").innerHTML = "No previous order data";
    return;
  }

  document.getElementById("name").value = name;
  document.getElementById("variant").value = product;
  document.getElementById("quantity").value = localStorage.getItem("quantity");
  document.getElementById("pickup").value = localStorage.getItem("pickup");
  document.getElementById("address").value = localStorage.getItem("address");

  toggleAddress();
}

// SUMMARY PAGE
function loadSummary() {
  let name = getCookie("customerName");
  let product = localStorage.getItem("product");
  let quantity = localStorage.getItem("quantity");
  let pickup = localStorage.getItem("pickup");
  let address = localStorage.getItem("address");
  let price = localStorage.getItem("price");

  let total = price * quantity;

  document.getElementById("name").innerText = name;
  document.getElementById("product").innerText = product;
  document.getElementById("quantity").innerText = quantity;
  document.getElementById("pickup").innerText = pickup;
  document.getElementById("address").innerText =
    (pickup === "Delivery") ? address : "N/A";
  document.getElementById("total").innerText = total;
}