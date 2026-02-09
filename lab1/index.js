//Bài 1: In ra chuỗi sử dụng Template Literals, kết hợp Function như sau:
// Input:
// productInfo("Sách", 20000);
// Output:
// "Sản phẩm: Sách, Giá: 20,000 VNĐ"



function productInfo(name, price){

    const price1 = Number(price).toLocaleString();


    return `Sản phẩm: ${name}, Giá: ${price1} VNĐ`;

}


//Bài 2: Viết hàm chào người dùng theo tên
// Input:
// greet("An");
// Output:
// "Xin chào, An!"

function greet(typing){
   return `Xin chào, ${typing}`
}


//Bài 3: Tính tổng các số từ 1 đến n
// Input:
// sumUpTo(5);
// Output:
// 15


function toSum(n){
    let sum  = 0;

    for(let i = 0; i <= n ; i++){
        sum += i
    }

    return sum; 
}



// Bài 4; Tính bình phương một số
// Input:
// square(6);
// Output:
// 36

function square(n){
    return Math.pow(n,2);
}

//Bài 5: Kiểm tra số chẵn hay lẻ
// Input:
// isEven(7);
// Output:
// false

function checkTypeNum(n){

    
    return n % 2 === 0? true:false;
}

//Bài 6: Viết hàm trả về phần tử đầu tiên của mảng
// Input:
// firstElement([1, 2, 3]);
// Output:
// 1

function findFirstindex(array){

    let result = array[0];

    for(let i of array){
        if(i === result){
            break;
        }
    }

    return result;
}

//Bai 7 

function sum2(...array){
    let sum = 0;

    for(let i of array){

        sum += i;
    }

    return sum;
}

// Bài 8: Tách giá trị từ đối tượng
// Input:
// const user = { name: "Nam", age: 30 };
// Output:
// Name: Nam, Age: 30

const user = { name: "Nam", age: 30 };

function splitValueofuser(){

   const value = Object.values(user)
    
    return `Name: ${value[0]}, Age: ${value[1]}`
}


// Bài 9: In ra danh sách tên từ mảng đối tượng
// Input:
// const people = [{ name: "An" }, { name: "Bình" }];
// Output:
// "An, Bình"
const people = [
    { name: "An" }, 
    { name: "Bình" }
];

// function listName(){
//     const name = people.map(person => person.name);



//     return name.join(", ");
// }


// ❤️ dung reduce()

// function listName(){
//     return people.reduce((acc, person, index) => {

//         return index === 0 ? person.name : acc + ", " + person.name;

//     }, "")
// }

//  ❤️ Dung for.... of

function listName(){
    let result = [];

    for(let i of people){
        result.push(i.name);
    }

    return result.join(", ");
}



// Bài 10: Tính độ dài chuỗi
// Input:
// stringLength("Hello World");
// Output:
// 11

function sumStrlength(n){

    const sum = n.length;
    return sum;

    
}


// Bài 11: Chuyển đổi chuỗi thành chữ hoa
// Input:
// toUpperCase("javascript");
// Output:
// "JAVASCRIPT”



function convertToUpperCase(n){



    return n.toUpperCase();
}

// Bài 12: Chuyển đổi số sang dạng tiền tệ
// Input:
// formatCurrency(1000000);
// Output:
// "1,000,000 VNĐ"
 
function Currency(number1){

    const currency = Number(number1).toLocaleString();
    return `${currency} VNĐ`;
}

//❤️ Dung Intl.NumberFormat 
// function formatCurrency(number) {
//     return new Intl.NumberFormat('vi-VN', { 
//         style: 'currency', 
//         currency: 'VND' 
//     }).format(number);
// }

// console.log(formatCurrency(1000000)); // "1.000.000 ₫"


// Bài 13: Tính giá trị lớn nhất trong mảng
// Input:
// max([10, 5, 20, 8]);
// Output:
// 20

// 🎉 cach 1

// function findMax(n){

//     if(n.length === 0) return null;

//     return n.reduce(function(accumulator, currentValue) {
//          return (currentValue > accumulator) ? currentValue : accumulator;
//     }, n[0])
// }

// 🎉 cach 2 
function findMax(n){
    return Math.max(...n);
}


// Bài 14: Viết hàm kiểm tra số nguyên tố
// Input:
// isPrime(7);
// Output:
// true

function isPrime(n){
    
    if(n < 2){
        return `${n} is not prime`
    }

    for(let i = 2; i <= Math.sqrt(n); i++){
        if(n % i === 0){
            return `${n} is not a prime`
        }
    }

    return `${n} is a prime`
}

// Bài 15: In ra chuỗi n lần
// Input:
// repeatString("Hello", 3);
// Output:
// "Hello Hello Hello"

function printStr(str, n){
    

    const newstr =  [];
    for(let i = 0 ; i < n ; i++){
        newstr.push(str);
    }

    return newstr.join(" ");
}

// Bài 16. Tính tổng số lẻ trong mảng
// Input:
// sumOdd([1, 2, 3, 4]);
// Output:
// 4

function sumOdd(n){

    return n.reduce(function(accumulator, currentValue) {

        if(currentValue % 2 === 1){
            accumulator += currentValue;
        }

        return accumulator

    }, 0);
}

// Bài 17: Tính tổng các số lớn hơn n
// Input:
// sumGreaterThan([1, 2, 3, 4], 2);
// Output:
// 7

function sumGreaterThan(arr, n){
    return arr.reduce(function(accumulator, currentValue){
           if(currentValue > n){
            accumulator += currentValue;
           }

           return accumulator
    }, 0)
}


// Bài 18: Chuyển đổi ngày từ dạng YYYY-MM-DD sang DD/MM/YYYY
// Input:
// formatDate("2024-11-28");
// Output:
// "28/11/2024"

function formatDate(n){

    const parts = n.split("-");

    const reversedPardts = parts.reverse();



    return reversedPardts.join("/"); 
}

// Bài 19: Lấy 3 phần tử đầu tiên trong mảng
// Input:
// firstThree([1, 2, 3, 4, 5]);
// Output:
// [1, 2, 3]


function firstThree(n){
    return n.splice(0,3);
}

// Bài 20: Kiểm tra xem chuỗi có chứa ký tự cụ thể hay không
// Input:
// containsChar("javascript", "j");
// Output:
// true

function containsChar(str1,str2){
    
   return str1.includes(str2)
   
}

// Bài 21: Gộp hai mảng thành một
// Input:
// mergeArrays([1, 2], [3, 4]);
// Output:
// [1, 2, 3, 4]

function mergeArrays(arr1, arr2){
    return [...arr1, ...arr2]
}

// Bài 22: Đếm số lần xuất hiện của một phần tử trong mảng
// Input:
// countOccurrences([1, 2, 2, 3, 2], 2);
// Output:
// 3

function countOccurrences(arr1, n){
    return arr1.reduce(function(accumulator, currentValue){
          if(currentValue === n){
            accumulator ++;
          }

          return accumulator;
    }, 0)
}

// Bài 23: Lọc các số lẻ từ mảng
// Input:
// filterOdd([1, 2, 3, 4]);
// Output:
// [1, 3]

function filterOdd(n){
    return n.filter(index => {
        if(index % 2 === 1){
            return index
        }
    })
}

// Bài 24: Tìm các số lớn hơn một giá trị cho trước
// Input:
// greaterThan([1, 2, 3, 4], 2);
// Output:
// [3, 4]

function greaterThan(arr, n){
    return arr.reduce(function(accumulator,currentValue){
           if(currentValue > n){
               accumulator.push(currentValue);
           }

           return accumulator;
    }, [])
}

// Bài 25: Tính giai thừa của một số
// Input:
// factorial(5);
// Output:
// 120

function factorial(n){
    let value = 1;

    if(n === 0) return 0

    if(n === 1 ) return 1;

    for(let i = 1; i <= n ; i++){
         

         value *= i;
    }

    return value;
}

// Bài 26: Tách riêng số chẵn và số lẻ trong mảng
// Input:
// separateEvenOdd([1, 2, 3, 4]);
// Output:
// { even: [2, 4], odd: [1, 3] }

function seperateEvenOdd(n){
    
    return n.reduce(function(accumulator, currentValue) {
        
         

         if(currentValue % 2 === 0){
            accumulator.even.push(currentValue)
         }else{
            accumulator.odd.push(currentValue)
         }

         return  accumulator;

    },{ even: [], odd: []});

    

}

// Bài 27: Sắp xếp mảng tăng dần
// Input:
// sortAsc([3, 1, 4, 2]);
// Output:
// [1, 2, 3, 4]

function sortAsc(n){
    return n.sort()
}

// Bài 28: Tính tổng các số ở vị trí chẵn trong mảng
// Input:
// sumEvenIndex([1, 2, 3, 4]);
// Output:
// 4

function sumEvenIndex(n){
    let sum = 0;
    for(let i = 0; i < n.length; i++){
        if(i%2=== 0){
            sum += n[i];
        }
    }

    return sum; 
}

// Bài 29: Tạo một mảng các số nhân với 2
// Input:
// multiplyByTwo([1, 2, 3]);
// Output:
// [2, 4, 6]

function multiplyByTwo(n){
    return n.reduce(function(accumulator,currentValue){
           currentValue *= 2; 

           accumulator.push(currentValue);

           return accumulator;
    }, [])
}

// Bài 30: Tạo một chuỗi từ mảng string
// Input:
// arrayToString(["a", "b", "c"]);
// Output:
// "abc"

function arrayToString(n){
    return n.reduce(function(accumulator,currentValue){
        accumulator+= currentValue

        return accumulator;
    }, "")
}

export{arrayToString,multiplyByTwo,sumEvenIndex,sortAsc,seperateEvenOdd,factorial,greaterThan,filterOdd,countOccurrences,mergeArrays,containsChar,firstThree,formatDate,sumGreaterThan,sumOdd,printStr,isPrime,findMax,Currency,convertToUpperCase,productInfo, greet, toSum, sum2, square, checkTypeNum, findFirstindex, splitValueofuser, listName, sumStrlength};

