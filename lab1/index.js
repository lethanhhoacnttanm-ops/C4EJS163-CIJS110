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

// ## **Bài 31.** Viết hàm `getMiddleElements(arr)`

// Trả về **phần tử ở giữa** của mảng.

// - Nếu mảng lẻ → trả về 1 phần tử
// - Nếu mảng chẵn → trả về 2 phần tử giữa

function getMiddleElements(arr){

    // let mid = Math.floor(arr.length/2);

    

    
    //        if(arr.length % 2 !== 0){
               

    //                return [arr[mid]];
               
    //        }
    //        else if(arr.length % 2 === 0){
               
    //               return [arr[mid-1],arr[mid]];
               
    //        }

     // ✅ Cach dung slice(start,end)

     let mid = arr.length; 

     let start = Math.ceil(mid/2) - 1;
     
     let end = Math.floor(mid/2) + 1;

     return arr.slice(start,end);
}


// ## **Bài 32.** Viết hàm `rotateArray(arr, k)`

// Xoay mảng sang phải `k` lần.


function rotateArray(arr, k){

    //arr[1,2,3,4]
        

    let n = arr.length // n = 4

    let newarr = [];

     
    for(let i = 0; i < arr.length; i++){
        

       if(newarr.length === arr.length){
           break;
       }
        newarr[k] = arr[i] // newarr[1] = arr[0] = 1 , newarr[ ,1, , ,]

                           // newarr[4,1, , ], newarr[2] = arr[1] = 2 [4,1,2, ]

                           // newarr[4,1,2, ], newarr[3] = arr[2] = 3 [4,1,2,3]

        if(i === 0){
            arr[i] = arr[arr.length - 1] // arr[0] = 4

            newarr[i] = arr[i] // newarr[0] = arr[3] = 4 , newarr[4,1, , ] 
         }
      
       

        k++


    }

    return newarr;


}

// ## **Bài 33.** Viết hàm `chunkArray(arr, size)`

// Chia mảng thành các mảng con có độ dài `size`.

// [1,2,3,4,5] || size = 2

function chunkArray(arr, size){
    let arrnew = [];


    let tempArr = [...arr]

    while(tempArr.length > 0){


        let newvalue = tempArr.splice(0,size); //[1,2]
        arrnew.push(newvalue) //arrnew[[1,2], ]

      if(arr.length < size){
         arrnew.push(tempArr.splice(0,size));
      }

    }

    

    return arrnew;
}

// ## **Bài 34.** Viết hàm `difference(arr1, arr2)`

// Trả về các phần tử **chỉ xuất hiện trong arr1**.

function difference(arr1,arr2){
    // return arr1.reduce(function(accumulator,currentValue) {
    //          if(!arr2.includes(currentValue)){
    //             accumulator.push(currentValue)
    //          }

    //          return accumulator
    // }, [])

    // return arr1.filter(item => !arr2.includes(item))

    const set = new Set(arr2)

    return arr1.filter( item => !set.has(item))
}

// ## **Bài 35.** Viết hàm `removeFalsyValues(arr)`

// Loại bỏ các giá trị falsy (`false, 0, '', null, undefined, NaN`).

function removeFalsyValues(arr){

    const falsyfalse = [false, 0, '', null, undefined, NaN]

    return arr.filter( item => !falsyfalse.includes(item))

}

// ## **Bài 36.** Viết hàm `getUniqueObjectsByKey(arr, key)`

// Loại bỏ object trùng theo `key`.

function getUniqueObjectsByKey(arr, key){

     return arr.reduce(function(accumulator, currentValue) {
                 const isExist = accumulator.find( item => item[key] === currentValue[key]);

                 if(!isExist){
                    accumulator.push(currentValue)
                 }

                 return accumulator
     }, [])

    //  return arr.filter((item, index) => {
    //     return arr.findIndex(obj => obj[key] === item[key]) === index;
    // });
}



// ## **Bài 37.** Viết hàm `invertObject(obj)`

// Đảo key ↔ value.

function invertObject(obj){
    

    let result = {};

    for(let key in obj){

        let value = obj[key];

        result[value] = key
    }

    return result

    
}


// ## **Bài 38.** Viết hàm `pick(obj, keys)`

// Trả về object mới chỉ chứa các key được chỉ định.

function pick(obj, keys){
    return keys.reduce(function(accumulator, currentValue){
            accumulator[currentValue] = obj[currentValue]

            return accumulator
    }, {})
}


// ## **Bài 39.** Viết hàm `omit(obj, keys)`

// Trả về object **loại bỏ** các key được chỉ định.

function omit(obj, keys){

    const newobj = {};

    for(let key in obj){
        if(!keys.includes(key)){
            newobj[key] = obj[key]
        }
    }

    return newobj
}

// ## **Bài 40 🔴.** Viết hàm `mapObject(obj, callback)`

// Biến đổi **value của object** thông qua callback.

function mapObject(obj, callback){

    //  [[Math, 8], [English, 10]]

    return Object.entries(obj).reduce((acc, [key, value]) => {
        acc[key] = callback(value,key)
        return acc
    }, {})


    // return Object.fromEntries(
    //     Object.entries(obj).map(([key, value]) => [key, callback(value, key)])
    // );
}

// ## **Bài 11.** Viết hàm `groupByLength(arr)`

// Gom nhóm chuỗi theo **độ dài**.

function groupByLength(arr){

    // let newobj = {} ✅

    // const newvalue = arr.map( (item) => item.length)

    // for(let i = 0 ; i< newvalue.length; i++){
    //     for(let j = 0; j < arr.length; j++){
    //         if(newvalue[i] === arr[j].length){
    //               newobj[newvalue[i]] = arr[j];
    //         }
    //     }
    // }

    // return newobj

    // let result = {}; //✅

    // for (let str of arr) {
    //     let len = str.length; 

    //     if (!result[len]) {
    //         result[len] = [];
    //     }

    //     result[len].push(str);
    // }

    // return result;


    return arr.reduce((acc, str) => { //✅
        const len = str.length;
        (acc[len] = acc[len] || []).push(str);
        return acc;
    }, {});

}

// ## **Bài 12.🔴** Viết hàm `getDeepValue(obj, path)`

// Lấy giá trị từ object lồng nhau theo `path`.

function getDeepValue(obj, path){
    // { a: { b: { c: 10} } }
    // key a - value : {b: { c: 10}}
    // key b - value : { c: 10 }
    // key c - value : 10

    const keys = path.split('.');
    
    let current = obj;

    for (let key of keys) {
        if (current === undefined || current === null) {
            return undefined;
        }
        current = current[key];
    }

    return current
}

// ## **Bài 13.** Viết hàm `zipArrays(arr1, arr2)`

// Ghép 2 mảng theo index.

function zipArrays(arr1, arr2){
    

    return arr1.map(function(element, index) {
        return [element, arr2[index]];
    })
}

// ## **Bài 14.** Viết hàm `countTruthy(arr)`

// Đếm số phần tử truthy trong mảng.


function countTruthy(arr){
    const falsyfalse = [0, false, '', undefined, NaN, null];
    return arr.reduce((accumulator, currentValue) => {
        if(!falsyfalse.includes(currentValue)){
            accumulator += 1
        }
         return accumulator
    }, 0)
}

// ## **Bài 15.** Viết hàm `repeatByIndex(arr)`

// Lặp mỗi phần tử theo đúng vị trí index của nó.

function repeatByIndex(arr){
    return arr.map((item, index) => {
        return String(item).repeat(index)
    })
}


// ## **Bài 16.** Viết hàm `slidingWindowSum(arr, size)`

// Tính **tổng lớn nhất** của `size` phần tử liên tiếp.

function slidingWindowSum(arr, size){
   
    if (size > arr.length) return 0;

    let maxSum = -Infinity; 

    
    for (let i = 0; i <= arr.length - size; i++) {
        let currentSum = 0;
        
        for (let j = 0; j < size; j++) {
            currentSum += arr[i + j];
        }

        // Cập nhật maxSum nếu tìm thấy tổng lớn hơn
        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }

    return maxSum;

}

// ## **Bài 17.** Viết hàm `capitalizeWords(str)`

// Viết hoa chữ cái đầu của **mỗi từ**.🔴


function capitalizeWords(str){

   // 1. Chia chuỗi thành mảng các từ
    const words = str.split(' ');

    // 2. Duyệt qua từng từ và biến đổi
    const capitalized = words.map(word => {
        if (word.length === 0) return word; // Xử lý trường hợp có nhiều khoảng trắng thừa
        
        // Lấy chữ cái đầu viết hoa + phần còn lại của từ viết thường
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });

    // 3. Nối lại thành chuỗi bằng khoảng trắng
    return capitalized.join(' ');
    


}

// ## **Bài 19.** Viết hàm `getIndexMap(arr)`

// Tạo object map **value → index**.

function getIndexMap(arr){
    let result = {};

    for(let i =0 ; i< arr.length; i++){
        result[arr[i]] = i 
    }

    return result


}

// ## **Bài 20.** Viết hàm `sortByMultipleKeys(arr)`

// Sắp xếp theo `age` tăng dần, nếu trùng thì theo `name`..

function sortByMultipleKeys(arr){
    return arr.sort((a,b) => {
        if(a.age !== b.age){
            return a.age - b.age
        }

        return a.name.localeCompare(b.name)
    } )
}

// ## **Bài 51. 🔴** Viết hàm `stringPermutations(str)`

// Trả về **tất cả hoán vị** của chuỗi (độ dài ≤ 5).

function stringPermutations(str){
    let result = [];
     // voi str = "abc"
    
    function backtrack(currentPath, remainingChars) {
        if (remainingChars.length === 0) {
            result.push(currentPath); //loop1 : result = ["abc", ...]
            return;
        }

        for (let i = 0; i < remainingChars.length; i++) { //Condition : i < 3
            let char = remainingChars[i]; 
            // loop1: char = "a" || loop1: char = "b" // loop1: char = "c"
            // loop2: char = "b" 
            //  loop3: char = "c"
            
            let nextRemaining = remainingChars.slice(0, i) + remainingChars.slice(i + 1);
            // loop1: nextRemaining = "0" + "bc" || loop1: nextRemaining = "" + "c" || loop1: nextRemaining = "" + ""
            //loop2 : nextRemaining =  "a" + "c" = "ac"
            // loop3 : nextRemaining = "ab" + "c"
            backtrack(currentPath + char, nextRemaining);
            // loop1: backtrack("a", "bc") -> call ham tiep(loop1)- backtrack("ab", "c") - backtrack("abc", "" ) => remainingChars.length = 0 nen return luon
            // loop2: backtrack("ab", "ac")
            // loop3: backtrack("abc", "abc")
        }
    }

    backtrack("", str); 
    return result;
    
}
 

export{stringPermutations,sortByMultipleKeys,getIndexMap,capitalizeWords,slidingWindowSum,repeatByIndex,countTruthy,zipArrays,getDeepValue,groupByLength,mapObject,omit,pick,invertObject,getUniqueObjectsByKey,removeFalsyValues,difference,chunkArray,rotateArray,getMiddleElements,arrayToString,multiplyByTwo,sumEvenIndex,sortAsc,seperateEvenOdd,factorial,greaterThan,filterOdd,countOccurrences,mergeArrays,containsChar,firstThree,formatDate,sumGreaterThan,sumOdd,printStr,isPrime,findMax,Currency,convertToUpperCase,productInfo, greet, toSum, sum2, square, checkTypeNum, findFirstindex, splitValueofuser, listName, sumStrlength};

