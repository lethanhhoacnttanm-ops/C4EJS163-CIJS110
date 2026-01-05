// // Xây dựng hàm kiểm tra số chẵn

// // function checkEven (number){
// //     if(number %2===0){
// //         return true
// //     }
// // }

// // console.log(checkEven(10))

// // const result = function checkEven (number){
// //     if(number %2===0){
// //         return true
// //     }
// // }

// // console.log(result)


// //1. Declaration 
// // - Have "Hoisting"
// // console.log(sum(2,3))

// // function sum (a,b) {
// //     return a+b;
// // }


// // 2.

// // const sum2 = function (a,b) {
// //     return a + b
// // }


// //Nâng cao của hàm 
// //IIEF - Immediately Invoked Function Expression 

// (function (a,b){
//     return a + b
// })(2,3)


// //Generate function 

// //Async-function - Không đồng bộ - Asynchronous/synchronous
// // Giải quyết bất đồng bộ 

// async function callAPI() {
//     const response = await fetch("https://dummyjson.com/products")

//     const data = await response.json()
// }

// callAPI();

// //Constructuer function : chuyên tạo ra các đối tượng = Hàm khởi tạo

// function User (name, address, gender, major) {
//     this.name = name;
//     this.address = address;
//     this.major = major;
//     this.gender = gender

// }

//  const adam = new User("hoa", "Hanoi", "female", "IT") //Instance : Nguyen mau

//  console.log(adam);

//  // CALLBACK function 
// // call-back : là hàm được truyền vào hàm khác dưới dạng tham số 
//  function money () {
//     setTimeout(() => {
//         console.log("Job a : Make money!")
//     }, 2000)
//  }



//Bài số 1 

const contain = function (A,B,x) {
    let result = A*x + B;

    return result;
}

console.log(`f(${5}) = ${contain(3,4,5)}`);


//Bài số 2 

const chivihcn = function (width,length){
    let result = (width+length)*2

    return result;
}

console.log(`Perimeter = ${chivihcn(10,15)}`)

//Bài số 3 

const dtht = function (r){
    let result = (Math.PI*Math.pow(r,2));

    return result.toFixed(2);
}

console.log(`Area = ${dtht(5)}`)

//Bài số 4 

const check = function (n){
    for(let i = 2; i <= n; i++){
        if(n % i === 0){
            return false
        }

        return true
    }
}

console.log(check(17));

//Bài số 5 

const sum = function (...n){
    return n.reduce((total,num) => total + num, 0);
}

console.log(sum(1,2,3,4,5,6,7,8,9,10))

//Bài số 6 
// Viết một hàm tính tổng của một dãy số từ start đến end, nhận vào 2 tham số start và end

let result2 = function (start,end){
    let sum = 0;
    for(let i = start ; i <= end; i++){
        

        sum += i;

       
    }

    return sum;
}

console.log(`Viết một hàm tính tổng của một dãy số từ start đến end la :  ${result2(5,10)}`)


//🔴Bài số 7 
// Viết hàm kiểm tra một chuỗi str có đối xứng hay không (Palindrome), hàm nhận vào một chuỗi str

let isPalindrome = function (str) {

    let reverseStr = str.split('').reverse().join('')

    return str === reverseStr;
}

console.log(isPalindrome("radar"));
console.log(isPalindrome("hello"));

//🔴Bài số 8 
//Viết một hàm kiểm tra tất cả các số trong một mảng có phải là số chẵn hay không

let isEven = function (array) {
    for(let i = 0; i<array.length; i++){
        if(array[i] % 2 !== 0 ){
            return false
        }
        
    }

    return true
}

console.log(`${isEven([2,3,4,8,10])}`)

//Bài số 9 
//Viết hàm tính tổng của một mảng số, nhưng bỏ qua tất cả số âm

let isPositive = function (array) {
    let sum = 0;
    for(let i = 0; i< array.length; i++){
        if(array[i] < 0){
            continue
        }
        else if(array[i] >= 0){
             sum += array[i];
        }
    }

    return sum;
}

console.log(`${isPositive([3,-1,4,-2,5])}`)

//🔴Bài số 10 
// Viết hàm tìm giá trị lớn nhất của một mảng sử dụng Rest Operator

let maxNumber = function (...num){

     
     return Math.max(...num)
    
}

console.log(`${maxNumber(1, 3, 7, 0, -2)}`)

//Bài số 11 
//Viết một hàm nhận vào một mảng các số nguyên và sắp xếp mảng đó theo chiều từ nhỏ tới lớn.
// Ví dụ:
// myFunction([12, 33, 45, 7, 89])
// -> Output: [7, 12, 33, 45, 89]

let sortResult = function(intNum){

    

    
    for(let i = 0; i< intNum.length; i++){
        for(let j= 0; j< intNum.length - 1 - i; j++){
            if(intNum[j] > intNum[j + 1]){
                let k = intNum[j]

                intNum[j] = intNum[j + 1]

                intNum[j + 1] = k

                
            }
        }
    }

    return intNum
}

console.log(`${sortResult([12,33,45,7,89])}`)

//Bài số 12 
//Viết một hàm nhận vào một mảng số nguyên và một số k, trả về số lớn thứ k trong mảng đó.
// Điều kiện: k phải <= số lượng phần tử của mảng sau khi loại bỏ phần tử trùng nhau
// Ví dụ: 
// myFunction([2,5,2,7,9,10], 3)
// -> Output: 7

let findMax = function(array, k){
    
     let newValue =  [... new Set(array)]

     if(k > newValue.length || k < 0){
        console.log("Gia tri khong phu hop nua")
     }

     newValue.sort((a,b) => b - a)

     return newValue[k-1]
}


const numbers = [2,5,5,3,2,8,6]
console.log(`${findMax(numbers,2)}`
)
//Bài số 13 
//Bài số 14 
//Bài số 15 
 