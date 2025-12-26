//Câu 1

// const names = ["Alice", "Bob", "Charlie", "David", "Eve"];

// console.log(`Nguoi o vi tri dau tien la: ${names[0]}`)
// console.log(`Nguoi o vi tri cuoi cung la: ${names[4]}`)

// cau 2

// const names1 = ["John", "Jane", "Jim", "Jake"];
//  names1[1] = "Mary";
// console.log(names1)

// Cau 3
// const names = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

// for(let i = 0; i < names.length; i++){
//     console.log(names[i]);
// }
// Cau 4
// const names = ["Alice", "Bob", "Charlie", "David"]

// names[5] = "MindX";

// console.log(names)

// cau 5
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for(let i =0; i < numbers.length; i++){
//     if(numbers[i] % 2 !== 0){
//         console.log(` Cac so le : ${numbers[i]}`)
//     }
// }

// cau 6
// const names = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

// for(let i = 0 ; i < names.length; i++){
//     if(names[i] === "David"){
//         console.log(` Da tim thay ${names[i]} trong mang o vi tri ${i}`)
//     }
// }

// cau 7
// const numbers = [1, 2, 3, 4, 2, 1, 3, 2, 4, 2];
// const targetCounting1 = parseInt(window.prompt("Nhap so bat ki di !! "))
// let result = 0;

// for(let i = 0 ; i < numbers.length; i++){
//     if(numbers[i] === targetCounting1){
//         result += 1
//     }
// }

// console.log(`So ${targetCounting1} xuat hien ${result}`);

// cau 8 
// const numbers = [5, 2, 9, 3, 7, 11, 8];

// let result;

// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] < numbers[i+1]){
//         result = numbers[i+1];
//     } 
// }

// console.log(result)


// cau 9 - Đảo Ngược Mảng:

// const array = [1, 2, 3, 4, 5];

// let currentlength = array.length - 1;

// let storagvalue= []; // bien chua gia tri mang cu

// let newarray = [];

// for( let i = 0; i < array.length; i++){


//         storagvalue += array[i];

//         if(i === 3 ){
//             array[i] = storagvalue[i - 2]; // khuc nay em chua toi uu code duoc
//         }
//         else if(i === 4){
//             array[i] = storagvalue[i - 4];
//         }
//         else{
//             array[i] = array[currentlength];

//         }
    
    
    

//     newarray += array[i]  // Em dung gemeni thi khong duoc phep "+=" 

//     currentlength -= 1;
// }

// console.log(newarray);

// Em dung gemeni va da hieu : 
// const array = [1, 2, 3, 4, 5];
// let newArray = [];

// for (let i = array.length - 1; i >= 0; i--) {
//     newArray.push(array[i]); // Phai dung push moi in ra mang Duoc
// }

// console.log(newArray); 


// Cau 10:  - Xóa Phần Tử Trùng Nhau Khỏi Mảng:

const duplicatesArray = [1, 2, 2, 3, 4, 4, 5];

let result = [];

for(let i = 0 ; i < duplicatesArray.length; i++){
    
    let currentNum = duplicatesArray[i];

    if(result.includes(currentNum) === false){

        result.push(currentNum);
    }
}

console.log(result)

// cau 11
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let sum = 0;

for(let i =0; i<numbers.length; i++){
    sum += numbers[i]; 
}

console.log(`Sum ${sum}`);






