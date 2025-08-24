let cannang = Number(prompt("Hãy nhập vào cân nặng của bạn"));
let chieucao = Number(prompt("Hãy nhập vào chiều cao của bạn"));

if (cannang <= 0 || chieucao <= 0 || isNaN(cannang) || isNaN(chieucao)) {
    alert("Vui lòng nhập số hợp lệ");

}
else {
    let bmi = cannang / (chieucao * chieucao);
    let nhom = "";


if (bmi < 18.5) {
    nhom = "cân nặng thấp";

}
else if (bmi < 24.9) {
    nhom = "bình thường";

}
else if (bmi < 28.9) {
    nhom = "thừa cân";
}


else if (bmi < 34.9) {
    nhom = "Béo phì độ I";
}
else if (bmi < 39.9) {
    nhom = "béo phì độ II";
}
else  {
    nhom = "béo phì độ III";
}

alert(`chỉ số BMI của bạn là ${bmi.toFixed(2)} \n Phân loại ${nhom}`);
}
