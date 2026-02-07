const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", function() {
    handleInput(button.textContent);}
  );
});

function handleInput(value) {
  if (value === "C") {
    expression = "";
    display.value = "";
    return;
  }
  if (value === "Del") {
    expression = expression.slice(0, -1);
    display.value = expression;
    return;
  }

  if (value === "=") {
    try {
      expression = expression
        .replace("×", "*")
        .replace("÷", "/")
        .replace("−", "-");

      const result = eval(expression);

      if (!isFinite(result)) throw "Error";

      display.value = result;
      expression = result.toString();
    } catch {
      display.value = "Error";
      expression = "";
    }
    return;
  }
  
  expression += value;
  display.value = expression;
}
