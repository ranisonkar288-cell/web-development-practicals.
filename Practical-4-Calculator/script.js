const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const result = document.getElementById("result");

document.querySelectorAll("button[data-operation]").forEach(function (button) {
  button.addEventListener("click", function () {
    const firstText = firstInput.value.trim();
    const secondText = secondInput.value.trim();

    if (firstText === "" || secondText === "") {
      result.textContent = "Please enter both numbers.";
      return;
    }

    const first = Number(firstText);
    const second = Number(secondText);
    const operation = button.dataset.operation;
    let answer;

    if (operation === "add") answer = first + second;
    if (operation === "subtract") answer = first - second;
    if (operation === "multiply") answer = first * second;

    if (operation === "divide") {
      if (second === 0) {
        result.textContent = "Cannot divide by zero.";
        return;
      }
      answer = first / second;
    }

    result.textContent = "Result: " + answer;
  });
});
