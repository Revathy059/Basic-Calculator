function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result = 0;

  if (isNaN(num1)) {
    alert("Please enter at least one valid number!");
    return;
  }

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        alert("Cannot divide by zero!");
        return;
      }
      result = num1 / num2;
      break;
    case "square":
      result = num1 * num1;
      break;
    case "cube":
      result = num1 * num1 * num1;
      break;
  }

  document.getElementById("output").innerText = result;
}

function clearFields() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("output").innerText = "0";
}
