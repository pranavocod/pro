let screen = document.getElementById("screen");

// Get all buttons
let buttons = document.querySelectorAll(".button");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        let value = this.value;

        if (value === "C") {
            screen.value = "";
        } 
        else if (value === "=") {
            try {
                screen.value = eval(screen.value);
            } catch {
                screen.value = "Error";
            }
        } 
        else {
            screen.value += value;
        }
    });
});