let number = +prompt ("Nhập số nguyên bất kì: ");

if (number % 2 == 0) {
    console.log("Số " + number + " là số chẵn");
} else {
    console.log("Số " + number + " là số lẻ");
}

if (number > 0) {
    console.log(number + " là số nguyên dương");
    for (let i = 1; i <= number; i++) {
        console.log(i);
    }
} else if (number == 0) {
    console.log(number + " là số bằng 0");
    console.log("Giá trị n không hợp lệ để tạo dãy số");  
} else {
    console.log(number + " là số nguyên âm");
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}