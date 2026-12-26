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
