
/* =====================================
   CAMPUS CANTEEN
   FOOD MENU & SHOPPING CART
===================================== */

// Shopping Cart Array
let cart = [];


// =====================================
// ADD FOOD ITEM TO CART
// =====================================

function addToCart(itemName, price) {

    let existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


// =====================================
// CALCULATE DISCOUNT
// =====================================

const calculateDiscount = (amount) => {
    return amount >= 500 ? amount * 0.10 : 0;
};


// =====================================
// DISPLAY SHOPPING CART
// =====================================

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty. Add some delicious food!</p>";

        document.getElementById("subtotal").textContent = "0";
        document.getElementById("gst").textContent = "0";
        document.getElementById("discount").textContent = "0";
        document.getElementById("final-total").textContent = "0";

        return;
    }

    let subtotal = 0;
    let cartHTML = "";

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        cartHTML += `
            <div>
                <h4>${item.name}</h4>

                <p>Price: ₹${item.price}</p>

                <p>
                    Quantity:
                    <input
                        type="number"
                        min="1"
                        value="${item.quantity}"
                        onchange="updateQuantity(${index}, this.value)"
                    >
                </p>

                <p>Item Total: ₹${itemTotal}</p>

                <button onclick="increaseQuantity(${index})">+</button>

                <button onclick="decreaseQuantity(${index})">-</button>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
            <hr>
        `;
    });

    let gst = subtotal * 0.05;
    let discount = calculateDiscount(subtotal);
    let finalTotal = subtotal + gst - discount;

    cartItems.innerHTML = cartHTML;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("final-total").textContent =
        finalTotal.toFixed(2);
}


// =====================================
// INCREASE QUANTITY
// =====================================

function increaseQuantity(index) {

    cart[index].quantity++;

    displayCart();
}


// =====================================
// DECREASE QUANTITY
// =====================================

function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// =====================================
// REMOVE FOOD ITEM
// =====================================

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}


// =====================================
// UPDATE QUANTITY
// =====================================

function updateQuantity(index, newQuantity) {

    newQuantity = parseInt(newQuantity);

    if (isNaN(newQuantity) || newQuantity < 1) {

        alert("Please enter a quantity of at least 1.");

        displayCart();

        return;
    }

    cart[index].quantity = newQuantity;

    displayCart();
}


// =====================================
// PLACE ORDER
// =====================================

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add items first.");

        return;
    }

    let confirmOrder = confirm(
        "Do you want to place this order?"
    );

    if (confirmOrder) {

        let customerName = prompt("Enter your name:");

        if (customerName !== null && customerName.trim() !== "") {

            customerName = customerName.trim();

            document.getElementById("customer-name-output").textContent =
                "Thank you, " + customerName +
                "! Your order has been placed successfully.";

            alert(
                "Thank you, " + customerName +
                "! Your order has been placed successfully."
            );

            cart = [];

            displayCart();

        } else {

            alert("Please enter your name to complete the order.");

        }

    } else {

        alert("Order cancelled!");

    }
}


// =====================================
// SEARCH FOOD ITEMS
// =====================================

function searchFood() {

    let searchValue = document
        .getElementById("food-search")
        .value.toLowerCase();

    let foodItems = document.querySelectorAll(".food-item");

    foodItems.forEach(function(item) {

        let foodName = item
            .querySelector("h4")
            .textContent.toLowerCase();

        item.style.display =
            foodName.includes(searchValue) ? "" : "none";

    });
}


// =====================================
// INITIAL DISPLAY
// =====================================

displayCart();

// TYPEWRITER.JS ANIMATION

function startTypewriter() {

    var app = document.getElementById('typewriter');

    var typewriter = new Typewriter(app, {
        loop: true,
        delay: 75
    });


    typewriter
        
        .typeString('Fresh Food, Happy Campus!')
        .pauseFor(1500)
        .deleteAll()
        .typeString('Order Your Favourite Food Right Now!')
        .pauseFor(1500)
        .deleteAll()
        .typeString("Delicious Meals Await You")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Taste The Happiness!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}

startTypewriter();

// VANILLA TILT.JS EFFECT

function applyTiltEffect() {

    var foodItems = document.querySelectorAll('.food-item');

    VanillaTilt.init(foodItems, {
        max: 20,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
    });

}

applyTiltEffect();
// AOS ANIMATION

function startAOS() {

    AOS.init({
        duration: 1000,
        once: true
    });

}

startAOS();
// SCROLLREVEAL.JS ANIMATION

// SCROLLREVEAL.JS ANIMATION

function startScrollReveal() {

    // Special Offers animation
    ScrollReveal().reveal('#special-offers .food-item', {
        distance: '50px',
        duration: 1000,
        origin: 'bottom',
        interval: 200,
        reset: false
    });

    // Food Menu animation
    ScrollReveal().reveal('#food-menu .food-item', {
        distance: '50px',
        duration: 1000,
        origin: 'bottom',
        interval: 140,
        reset: false,
    });

}

startScrollReveal();