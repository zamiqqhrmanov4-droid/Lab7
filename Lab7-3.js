let count = 0;

function changeCounter(step) {
    count += step;
    document.getElementById("counterValue").innerText = count;
}