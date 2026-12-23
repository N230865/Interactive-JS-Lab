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
