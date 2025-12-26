// Bài 1

let result = 0;

for(let i = 1 ; i <= 100; i++){
    result += i;
}

console.log(`Tổng các chữ số từ 1 đến 100 là ${result}`);


//Bài 2 

for(let i=0; i <= 100; i++){
    if(i % 3 === 0 && i % 5=== 0){
        console.log(`Các số chia hết cho 3 và 5 là ${i}`);
    }
}

//Bài 3

let n = 0;
let giaithua = 1;

if(n === 0){
        console.log(`Giai thừa mà bằng 0! = ${n}`);
}else if(n === 1){
        giaithua *= n;
        console.log(`Giai thừa mà bằng 1! = ${giaithua}`)
}else{
    for(let i = 1; i <= n ; i++){
    giaithua *= i;
    }

    console.log(`Gia thừa của một số nguyên ${n} là bằng ${giaithua}`);
}


//bài 4

for(let i = 2; i <=9; i++){
    for(let j = 1; j <= 10; j++){
        let result = i * j;
        console.log(`Kết quả là ${i} * ${j} = ${result}`);
    }
}

// bài 5 

let number = window.prompt("Nhập vào 1 con số nguyên dương bất kỳ : ")

number = parseInt(number); // khúc này e dùng chat gemeni vì quên đổi lại giá trị int

let chiakq = number;
let chiadu;

let ketquanhiphan = ""; // còn khúc này em sài gemeni vì em làm logic phép toán ổn rồi mà chưa có chỗ để chứa các giá trị


while(chiakq !==0 ){
    
  chiadu = chiakq %2 ;

  ketquanhiphan = chiadu + ketquanhiphan;
    
  chiakq = Math.floor(chiakq/2);
}

console.log(`Số nhị phân của ${number} là: ${ketquanhiphan}`);


//bài 6

 n = parseInt(window.prompt("bài 6 Nhap 1 con số bất kì"))

let S = 0;


for( let i = 1; i <= n; i++){
    
    S = Math.sqrt( i + S);

    
}

console.log(`kết quả của biểu thức là :  ${S}`)

// Em đã dùng gemeni để hiểu được tính chaatscuar bài này và cách nó hoạt động ạ

// bài 7 

 n = parseInt(window.prompt("bài 7 Nhap 1 con số bất kì"))

let s = 0;


for( let i = n; i >= 1 ; i--){
    
    S = Math.sqrt( i + s );

    
}

console.log(`kết quả của biểu thức là :  ${S}`)











