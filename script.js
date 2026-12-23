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