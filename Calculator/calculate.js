let add = document.getElementById("addbtn");
add.addEventListener("click", function () {

    let val1 = parseInt(document.getElementById("num1").value);
    let val2 = parseInt(document.getElementById("num2").value);
    let sum = val1 + val2;

    document.getElementById("res").innerHTML = "Addition: " + sum;
});

let sub = document.getElementById("subbtn");
sub.addEventListener("click", function () {

    let val1 = parseInt(document.getElementById("num1").value);
    let val2 = parseInt(document.getElementById("num2").value);
    let sum1 = val1 - val2;

    document.getElementById("res").innerHTML = "Subtraction: " + sum1;
});
let mul = document.getElementById("multibtn");
mul.addEventListener("click", function () {

    let val1 = parseInt(document.getElementById("num1").value);
    let val2 = parseInt(document.getElementById("num2").value);
    let sum2 = val1 * val2;

    document.getElementById("res").innerHTML = "Multiplication: " + sum2;
});
let div = document.getElementById("divbtn");
div.addEventListener("click", function () {

    let val1 = parseInt(document.getElementById("num1").value);
    let val2 = parseInt(document.getElementById("num2").value);
    let sum3 = val1 / val2;

    document.getElementById("res").innerHTML = "Division: " + sum3;
});
