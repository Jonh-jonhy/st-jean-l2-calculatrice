var display = document.getElementById("display");
var buttons = document.querySelectorAll("button");
var currentInput = "";
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        var value = button.textContent;
        if (value === "C") {
            currentInput = "";
            display.value = "";
        }
        else if (value === "=") {
            try {
                currentInput = eval(currentInput); 
                display.value = currentInput;
            }
            catch (_a) {
                display.value = "Erreur";
                currentInput = "";
            }
        }
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});
