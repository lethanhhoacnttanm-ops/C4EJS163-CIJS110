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

// Viết một hàm nhận vào một mảng các số nguyên và trả về số lần xuất hiện nhiều nhất của một số trong mảng đó. Trường hợp có các số có số lần lặp giống nhau thì sẽ in ra số lớn nhất
// Ví dụ:
// myFunction([1, 2, 3, 2, 1, 1, 4, 5, 10])
// -> Output: 1

const findMostFrequent = function (arr) {
    let counts = {}; // Object lưu: { giá_trị: số_lần_xuất_hiện }
    let maxCount = 0;
    let result;

    for (let num of arr) {
        // Đếm số lần xuất hiện
        counts[num] = (counts[num] || 0) + 1;

        // Kiểm tra xem số hiện tại có lập kỷ lục về số lần xuất hiện không
        if (counts[num] > maxCount) {
            maxCount = counts[num];
            result = num;
        } 
        // Nếu số lần xuất hiện bằng nhau, chọn số có giá trị lớn hơn
        else if (counts[num] === maxCount) {
            if (num > result) {
                result = num;
            }
        }
    }

    return result;
};

console.log(findMostFrequent([1, 2, 3, 2, 1, 1, 4, 5, 10])); // Output: 1
console.log(findMostFrequent([2, 2, 3, 3])); // Output: 3 (Vì 2 và 3 đều xuất hiện 2 lần, nhưng 3 > 2)

//Bài số 14 
// Tách các từ trong một chuỗi thành một mảng các chuỗi.
// Ví dụ:
// splitWords("This is a test")
// -> Output: ["This", "is", "a", "test"]

const splitWords = function (a){
    return a.split(" ");
}

console.log(splitWords("this is a test"))


//Bài số 15 

// Tính tổng của tất cả các giá trị là số trong đối tượng
// const data = { a: 1, b: 'hello', c: 3, d: 'world' };
// -> Output: 4

const sumOnlyNumber = function (a) {

    let sum = 0;
     
    for(let num in a){
        if(typeof a[num] === 'number'){
            sum+= a[num];
        }
    }

    return sum
}

const data = { a: 1, b: 'hello', c: 3, d: 'world' };

console.log(sumOnlyNumber(data))

 