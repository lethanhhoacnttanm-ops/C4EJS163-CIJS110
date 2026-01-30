// Bai 1: 

let width = 10;
let height = 5;

let area = width * height;

let perimeter = 2*(width+height)

console.log(" Dien tich hinh chu nhat la: " + area);
console.log(" Chu vi hinh chu nhat la: " + perimeter);

// Bai 2:

let s = 123456;

let gio = Math.floor(s/3600)
let phut = Math.floor(gio/60)
let sec = s/60;

console.log(gio + "Gio" + phut + "Phut" + sec + "Giay")

// Bai 3

let luythua = 2;
let coso = 5;

let result = Math.pow(coso,luythua);

console.log("Luy thua la : " + result)

// Bai 4 

let a = 7;
let b = 5;
let c = 3;

let average = (a+b+c)/3;

console.log("Average : " + average);

// Bai 5 

let x1 = 4;
let x2 = 2
let y1 = 6;
let y2 = 3;

let distance = Math.floor(Math.sqrt(Math.pow(x2-x1,2)+Math.pow(y2-y1,2)));

console.log("khoảng cách giữa hai điểm trong không gian 2D: " + distance);


// Bai 6 

let firstNumber = window.prompt("Nhap so dau tien");
let secondNumber = window.prompt("Nhap so thứ hai");
let thirdNumber = window.prompt("Nhap so thứ ba");

let comparation;


if(firstNumber>secondNumber && firstNumber>thirdNumber){
    comparation =  true;
}
else{
    comparation = false;
}

console.log(`So thu nhat (A): ${firstNumber}`)
console.log(`So thu nhat (B): ${secondNumber}`)
console.log(`So thu nhat (C): ${thirdNumber}`)

console.log(` Ket qua so sanh la: ${comparation}`)

// alert(`Ket qua: ${comparation}`)

// Bai 7 

let string1 = "My name is Hoa";
let string2 = "My name is Hoa";

let ketquasosanhchuoi;

if( string1 === string2){
    ketquasosanhchuoi = true;
}
else{
    ketquasosanhchuoi = false;

}

console.log(`The result of string comparison: ${ketquasosanhchuoi}`);

// BAI 8 

let check = prompt("Positive Number here ! ");
let final;

if(check > 0){
    final = true;
    console.log(`"${check}" is ${final} because this is a positive number ❤️`)

}
else{
    final = false;
    console.log(` Noo! "${check}" is a negative number  `)
}

// Bai 9 

let leapyear = prompt("Writing a prompt below which year you want to check!!!")
let thisleap;

if(leapyear % 400 === 0 || leapyear % 4 === 0 && leapyear % 100 !== 0 ) {
    thisleap =  true;
    console.log(`${leapyear} is ${thisleap}`);
}
else{
    thisleap = false;
    console.log(`Oh no! ${leapyear} is not a leapyear`)
}

// Bai 10 

let h1 = 23
let h2 = 19
let m1 = 30
let m2 = 50

// quy ve second
let time1 = (h1*3600) + (m1*60)

let time2 = (h2*3600) + (m2*60)

console.log(`Time 1: ${time1}s`)
console.log(`Tiem 2: ${time2}s`)
// Toán tử 3 ngồi dạng "if ... else"

if(time1 > time2){
    console.log(`${h1}h:${m1} is later than ${h2}h:${m2}`)
}
else{
    console.log(`${h1}h:${m1} is earlier than ${h2}h:${m2}`)
}

// Toán tử 3 ngồi 1 dòng 

let resultime = (time1>time2) ? `${h1}h:${m1} is later than ${h2}h:${m2}` : `${h1}h:${m1} is earlier than ${h2}h:${m2}`

console.log("finally!!: " + resultime);




