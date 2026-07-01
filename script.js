let input="";
let display = document.getElementById("display");   
let buttons = document.querySelectorAll(".btn");
buttons.forEach(button => {
    button.addEventListener("click", function() {
        let value = button.innerText;

        Calculator(value);
    });
});
function Calculator(value) {

    if (value === "AC") {
        input = "";
        alert("All Clear");
    } 
    else if (value === "C") {
        input = input.slice(0, -1);
         alert("value is successfully deleted");
    } 
    else if (value === "=") {
        try {
            input = eval(input).toString();
        } catch {
            input = "Error";
        }
         alert("Calculation completed");
    } 
    else {
        input += value;
    }

    display.value = input;
}

