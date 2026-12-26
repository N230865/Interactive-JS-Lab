// variables examples
// Example 1: var
function runVarExample() {
    var studentName = "Bhargavi";

    studentName = "JavaScript Student";

    document.getElementById("var-output").textContent =
        "Updated Value: " + studentName;
}


// Example 2: let
function runLetExample() {
    let marks = 80;

    marks = 95;

    document.getElementById("let-output").textContent =
        "Updated Marks: " + marks;
}


// Example 3: const
function runConstExample() {
    const collegeName = "ABC Engineering College";

    let result = "Constant Value: " + collegeName;

    try {
        collegeName = "XYZ Engineering College";
    } catch (error) {
        result += " | Reassignment is not allowed!";
    }

    document.getElementById("const-output").textContent = result;
}
// Global Scope Example
function runGlobalScope() {
    let college = "ABC Engineering College";

    function displayCollege() {
        return college;
    }

    document.getElementById("global-output").textContent =
        "Inside function: " + displayCollege() +
        " | Outside function: " + college;
}
// Function Scope Example
function runFunctionScope() {
    function displayMessage() {
        let message = "Welcome to JavaScript!";
        return message;
    }

    let result = displayMessage();

    document.getElementById("function-scope-output").textContent =
        "Inside function: " + result +
        " | The variable 'message' cannot be accessed outside the function.";
}
// Block Scope Example
function runBlockScope() {
    {
        let city = "Hyderabad";
        document.getElementById("block-scope-output").textContent =
            "Inside block: " + city +
            " | Outside the block, 'city' cannot be accessed.";
    }
}
// Lexical Scope Example
function runLexicalScope() {
    function outerFunction() {
        let message = "Hello JavaScript!";

        function innerFunction() {
            return message;
        }

        return innerFunction();
    }

    let result = outerFunction();

    document.getElementById("lexical-output").textContent =
        "Inner function accessed the outer variable: " + result;
}
// Function Declaration Example
function runFunctionDeclaration() {
    let message = "Hello, JavaScript!";

    document.getElementById("declaration-output").textContent =
        message;
}
// Function Expression Example
function runFunctionExpression() {
    const add = function(a, b) {
        return a + b;
    };

    let result = add(10, 20);

    document.getElementById("expression-output").textContent =
        "Result: " + result;
}
// Arrow Function Example
function runArrowFunction() {
    const multiply = (a, b) => {
        return a * b;
    };

    let result = multiply(5, 4);

    document.getElementById("arrow-output").textContent =
        "Result: " + result;
}
// Anonymous Function Example
function runAnonymousFunction() {
    const showMessage = function() {
        return "This is an anonymous function!";
    };

    document.getElementById("anonymous-output").textContent =
        showMessage();
}
// IIFE Example
function runIIFE() {
    let result = (function() {
        return "IIFE executed immediately!";
    })();

    document.getElementById("iife-output").textContent = result;
}
// Function with Parameters Example
function runParameters() {
    function addToCart(item, quantity) {
        console.log(item, quantity);

        return "Food Item: " + item + " | Quantity: " + quantity;
    }

    let result = addToCart("Biryani", 2);

    document.getElementById("parameters-output").textContent = result;
}

// B. Function without Parameters
function runWithoutParameters() {
    function welcome() {
        console.log("Welcome to Interactive JS Lab!");
        return "Welcome to Interactive JS Lab!";
    }

    document.getElementById("without-parameters-output").textContent =
        welcome();
}


// C. Function with Return Value
function runReturnValue() {
    function calculateBill(price, quantity) {
        return price * quantity;
    }

    let bill = calculateBill(100, 3);

    console.log("Total Bill: ₹" + bill);

    document.getElementById("return-output").textContent =
        "Total Bill: ₹" + bill;
}


// D. Function without Return Value
function runNoReturn() {
    function showMessage() {
        console.log("Order placed successfully!");

        document.getElementById("no-return-output").textContent =
            "Order placed successfully!";
    }

    showMessage();
}

function runMouseEvent() {
    console.log("Button clicked!");

    document.getElementById("mouse-output").textContent =
        "Mouse click event triggered successfully!";
}

// B. Keyboard Event
function runKeyboardEvent() {
    document.getElementById("keyboard-output").textContent =
        "Press any key on your keyboard!";

    document.addEventListener("keydown", function(event) {
        console.log("Key pressed: " + event.key);

        document.getElementById("keyboard-output").textContent =
            "You pressed: " + event.key;
    }, { once: true });
}


// C. Form Event
function runFormEvent() {
    console.log("Form submitted!");

    document.getElementById("form-event-output").textContent =
        "Form submit event triggered successfully!";
}


// D. Window Event
function runWindowEvent() {
    console.log("Window event triggered!");

    document.getElementById("window-output").textContent =
        "Window event example executed successfully!";
}

// 1. Inline Event Handling
function runInlineEvent() {
    console.log("Inline event triggered!");

    document.getElementById("inline-output").textContent =
        "Inline event executed successfully!";
}


// 2. DOM Event Property
document.getElementById("dom-event-button").onclick = function() {
    console.log("DOM event property triggered!");

    document.getElementById("dom-output").textContent =
        "DOM event property executed successfully!";
};


// 3. addEventListener()
document.getElementById("listener-button")
    .addEventListener("click", function() {
        console.log("Event listener triggered!");

        document.getElementById("listener-output").textContent =
            "addEventListener() executed successfully!";
    });


// 4. removeEventListener()
function showRemoveMessage() {
    document.getElementById("remove-output").textContent =
        "Event listener is still active!";
}

const removeButton = document.getElementById("remove-button");

removeButton.addEventListener("click", showRemoveMessage);

// Remove the event listener after 5 seconds
setTimeout(function() {
    removeButton.removeEventListener("click", showRemoveMessage);

    document.getElementById("remove-output").textContent =
        "Event listener removed successfully!";
}, 5000);

// 5. Click Event
document.getElementById("click-event-button")
    .addEventListener("click", function() {
        console.log("Button clicked!");

        document.getElementById("click-output").textContent =
            "Click event triggered successfully!";
    });


// 6. dispatchEvent()
const dispatchButton = document.getElementById("dispatch-button");

dispatchButton.addEventListener("click", function() {
    console.log("Click event triggered using dispatchEvent!");

    document.getElementById("dispatch-output").textContent =
        "Event triggered manually using dispatchEvent()!";
});


// 7. CustomEvent
document.getElementById("custom-event-button")
    .addEventListener("click", function() {
        const customEvent = new CustomEvent("greet", {
            detail: {
                message: "Hello from Custom Event!"
            }
        });

        document.dispatchEvent(customEvent);
    });

document.addEventListener("greet", function(event) {
    console.log(event.detail.message);

    document.getElementById("custom-output").textContent =
        event.detail.message;
});

// A. Alert Box
function showAlert() {
    alert("Welcome to Interactive JS Lab!");
}


// B. Confirm Box
function showConfirm() {
    let result = confirm("Do you want to continue?");

    if (result) {
        document.getElementById("confirm-output").textContent =
            "You clicked OK!";
    } else {
        document.getElementById("confirm-output").textContent =
            "You clicked Cancel!";
    }
}


// C. Prompt Box
function showPrompt() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("prompt-output").textContent =
            "Welcome, " + name + "!";
    } else {
        document.getElementById("prompt-output").textContent =
            "No name entered.";
    }
}

// Shopping Cart
let cart = [];

// Add Food Item to Cart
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
// Discount Calculation using Arrow Function
const calculateDiscount = (amount) => {
    return amount >= 500 ? amount * 0.10 : 0;
};

// Display Cart Items
function displayCart() {
    let cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is empty. Add some delicious food!</p>";

        document.getElementById("subtotal").textContent = 0;
        document.getElementById("gst").textContent = 0;
        document.getElementById("discount").textContent = 0;
        document.getElementById("final-total").textContent = 0;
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
    <input type="number"
           min="1"
           value="${item.quantity}"
           onchange="updateQuantity(${index}, this.value)">
</p>
                <p>Item Total: ₹${itemTotal}</p>

                <button onclick="increaseQuantity(${index})">+</button>
                <button onclick="decreaseQuantity(${index})">-</button>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
            <hr>
        `;
    });

    let gst = subtotal * 0.05;
    let discount = calculateDiscount(subtotal);
    let finalTotal = subtotal + gst - discount;

    cartItems.innerHTML = cartHTML;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("final-total").textContent = finalTotal.toFixed(2);
}
// Increase Quantity
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

// Decrease Quantity
function decreaseQuantity(index) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add items first.");
        return;
    }

    let confirmOrder = confirm("Do you want to place this order?");

    if (confirmOrder) {

        let customerName = prompt("Enter your name:");

        if (customerName !== null && customerName.trim() !== "") {
            const orderEvent = new CustomEvent("orderPlaced", {
    detail: {
        customerName: customerName
    }
});

document.dispatchEvent(orderEvent);

            document.getElementById("customer-name-output").textContent =
    "Thank you, " + customerName + "! Your order has been placed successfully.";

            alert("Thank you, " + customerName +
                  "! Your order has been placed successfully.");
                

            cart = [];
            displayCart();

        } else {
            alert("Please enter your name to complete the order.");
        }

    } else {
        alert("Order cancelled!");
    }
}
// Search Food Items
function searchFood() {
    let searchValue = document.getElementById("food-search").value.toLowerCase();

    let foodItems = document.querySelectorAll(".food-item");

    foodItems.forEach(function(item) {
        let foodName = item.querySelector("h4").textContent.toLowerCase();

        item.style.display = foodName.includes(searchValue) ? "block" : "none";
    });
}
// Update Quantity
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
// Listen for successful order placement
document.addEventListener("orderPlaced", function(event) {
    console.log("Custom Event Triggered!");
    console.log("Customer Name: " + event.detail.customerName);
});