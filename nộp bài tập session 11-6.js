let a = Number(prompt("Hãy nhập vào số a"));
let b = Number(prompt("Hãy nhập vào số b"));
if (isNaN(a) || isNaN(b)) {
    alert("Vui lòng nhập số hợp lệ!");
}
else{

let phepTinh = prompt("Hãy nhập vào phép tính (+, -, *, /):")

let ketQua;

switch (phepTinh) {
    case "+":
        ketQua = a + b;
        break;
    case "-":
        ketQua = a - b;
        break;
    case "*":
        ketQua = a * b;
        break;
    case "/":
        ketQua = a / b;
        break;
    default:
        ketQua = "Phép tính không hợp lệ!";
}
alert(`Kết quả: ${ketQua}`);}