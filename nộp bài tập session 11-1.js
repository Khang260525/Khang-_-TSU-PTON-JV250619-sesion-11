let nam = Number(prompt("Hãy nhập năm mà bạn muốn kiểm tra:"));
if (nam % 4 === 0 && nam % 100 !== 0) {
    alert(`${nam} là năm nhuận`);
}
else { 
    alert(`${nam} không phải là năm nhuận`);
}