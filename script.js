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
