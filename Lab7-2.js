function calculate(operator) {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let result = 0;

    if (operator === '+') {
        result = n1 + n2;
    } else if (operator === '-') {
        result = n1 - n2;
    }

    document.getElementById("calcResult").innerText = "Nəticə: " + result;
}