// 1. Toggle Mobile Navigation Menu
function toggleMenu() {
  let nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}

// 2. Filter Products by Category
function filterProducts(category) {
  let cards = document.getElementsByClassName("card");

  for (let i = 0; i < cards.length; i++) {
    let cardCategory = cards[i].getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// 3. Simple Shopping Cart
let count = 0;
let total = 0;
let items = [];

function addToCart(productName, price) {
  count = count + 1;
  total = total + price;
  items.push(productName);

  document.getElementById("cartCount").innerText = count;
  document.getElementById("cartTotal").innerText = total;
  document.getElementById("cartList").innerText = "Items: " + items.join(", ");
}

function clearCart() {
  count = 0;
  total = 0;
  items = [];

  document.getElementById("cartCount").innerText = 0;
  document.getElementById("cartTotal").innerText = 0;
  document.getElementById("cartList").innerText = "No items added yet.";
}

// 4. Form Validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let msgBox = document.getElementById("formMsg");

  if (name === "" || email === "" || message === "") {
    msgBox.style.color = "red";
    msgBox.innerText = "Please fill in all fields!";
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    msgBox.style.color = "red";
    msgBox.innerText = "Please enter a valid email address!";
    return false;
  }

  msgBox.style.color = "green";
  msgBox.innerText = "Thank you! Your message has been sent.";
  return false; // Prevents page reload so you can see the message
}
