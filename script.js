document.getElementById("solveBtn").addEventListener("click", solveMath);

function solveMath() {

    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    let answer;

    if (isNaN(num1) || isNaN(num2)) {
        answer = "Please enter both numbers.";
    } else {

        switch (operator) {
            case "+":
                answer = num1 + num2;
                break;

            case "-":
                answer = num1 - num2;
                break;

            case "*":
                answer = num1 * num2;
                break;

            case "/":
                answer = num2 !== 0
                    ? num1 / num2
                    : "Cannot divide by zero";
                break;
        }
    }

    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.textContent = "Result: " + answer;
}