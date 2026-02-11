const students = [
  {
    id: 1,
    name: "Hoang",
    age: 22,
  },
  {
    id: 2,
    name: "Huy",
    age: 19,
  },
  {
    id: 3,
    name: "Thao",
    age: 21,
  },
  {
    id: 4,
    name: "Hoang",
    age: 18,
  },
];

const newage = students.filter((item) => {
    if(item.age > 20){
        return item;
    }
})

console.log(newage)


const arr1 = [10, 20, 30];
const arr2 = [40,50,60];

const result = [...arr1, ...arr2]

// shallow copy 

// deep copy 
console.log(structuredClone(result))

console.log(result);


//BTVN lesson2

// Bài 1. Viết hàm sumArray(arr) trả về tổng các phần tử trong mảng.

// Input: arr = [1, 2, 3, 4]
// Output: 10

function sumArray(arr){
    let sum = 0;
    for(let i of arr){
        sum += i
    }

    return sum;
}



// Bài 2. Viết hàm countOccurrences(arr, value) đếm số lần xuất hiện của value trong mảng arr

// Input: arr = [1, 2, 2, 3, 2], value = 2
// Output: 3

function countOccurrences(arr, value){
    let count = 0 ;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] === value){
            count += 1;
        }
    }

    return count; 
}



// Bài 3. Viết hàm removeDuplicates(arr) trả về mảng không có phần tử trùng lặp.

// Input: arr = [1, 2, 2, 3, 4, 4, 6, 2, 3, 6]
// Output: [1, 2, 3, 4, 6]

function removeDuplicates(arr){
    let newarray = [];

    for( let i =0 ; i < arr.length; i++){
        if(!newarray.includes(arr[i])){
            newarray.push(arr[i])
        }
    }

    return newarray;
}



// Bài 4. Viết hàm flattenArray(arr) chuyển một mảng gồm các phần tử mảng 2D (2 chiều) thành mảng 1D (1 chiều)

// Input: arr = [[1, 2], [3, 4]]
// Output: [1, 2, 3, 4]

function flattenArray(arr){

    let newarr = [];
    
    for(let i = 0; i < arr.length; i++){
        newarr.push(...arr[i])
    }
    return newarr;
}



// Bài 5. Viết hàm isSymmetric(arr) kiểm tra xem mảng có đối xứng hay không.

// Input: arr = [1, 2, 3, 2, 1]
// Output: true

function isSymmetric(arr){

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        if (arr[left] !== arr[right]) {
            return false; 
        }
        left++;
        right--;
    }

    return true;
    
}

// function isSymmetric(arr){

//     return arr.join(',') === [...arr].reverse().join(',');
    
// }


// Bài 6. Viết hàm findSecondLargest(arr) trả về giá trị lớn thứ hai trong mảng.

// Input: arr = [45,32,11,6,44,22,99,57]
// Output: 57

function findSecondLargest(arr){

    let newarr = [];


     for(let i = 0; i < arr.length; i++){
        if(!newarr.includes(arr[i])){

            newarr.push(arr[i])
            newarr.sort((a,b) => b - a);
            

        }
     }
     

return newarr[1];
     
     

     
    

}

// Bài 7🔴. Viết hàm sortProductsByPrice(products) sắp xếp danh sách sản phẩm theo giá tăng dần.

// Input:
// const products = [
//     { name: 'Product A', price: 30 },
//     { name: 'Product B', price: 20 },
//     { name: 'Product C', price: 50 }
// ];
// Output:
// [
//     { name: 'Product B', price: 20 },
//     { name: 'Product A', price: 30 },
//     { name: 'Product C', price: 50 }
// ]

function sortProductsByPrice(products){

    products.sort((a, b) => {
        return a.price - b.price
    })

    return products
   
}


// Bài 8. Viết hàm findMostExpensiveProduct(products) trả về sản phẩm có giá lớn nhất.

// Input:
// products = [
//     { name: 'Product A', price: 30 },
//     { name: 'Product B', price: 20 },
//     { name: 'Product C', price: 50 }
// ];
// Output:
// { name: 'Product C', price: 50 }

// function findMostExpensiveProduct(products1){

//     let expensive = products1[0];

//     for(let item of products1){
//          if(item.price > expensive.price){

//             expensive = item;
               
//          }
//     }

//     return expensive;
   
// }

function findMostExpensiveProduct(products1){
    return products1.reduce((max, currentValue) => {
        return currentValue.price > max.price ? currentValue : max
}) }

// Bài 9. Viết hàm groupByType(arr) gom nhóm các phần tử trong mảng dựa theo loại (type).

// Input:
// arr = [
//     { type: 'fruit', name: 'apple' },
//     { type: 'vegetable', name: 'carrot' },
//     { type: 'fruit', name: 'banana' }
// ];

// Output:
// {
//     fruit: ['apple', 'banana'],
//     vegetable: ['carrot']
// }

function groupByType(arr){
    return arr.reduce(function(accumulator, currentValue) {

        if(currentValue.type === "fruit"){
            accumulator.fruit.push(currentValue.name)
        }
        else if(currentValue.type === "vegetable"){
            accumulator.vegetable.push(currentValue.name)
        
        }

        return accumulator

    }, { fruit: [], vegetable: [] })
}

// Bài 10. Viết hàm isSubset(arr1, arr2) kiểm tra xem arr2 có phải là mảng con của arr1 hay không.

// Input: arr1 = [1, 2, 3, 4], arr2 = [2, 4]
// Output: true

function isSubset(arr1, arr2){

    for(let i of arr2){
        if(!arr1.includes(i)){
             return false
        }
    }

    return true


}



// Bài 11. Viết hàm findMaxKey(obj) trả về key có giá trị số lớn nhất trong object.

// Input: obj = { a: 10, b: 20, c: 15 }
// Output: 'b'


// function findMaxKey(obj){
    
//     const num = Object.values(obj)

//     for(let i in obj){
//         if(obj[i] === Math.max(...num)){
//             return i
//         }
//     }
   
    
// }

function findMaxKey(obj){
    let maxValue = null;

    let maxKey = -Infinity;

    for(let key in obj){
        if(obj[key] > maxValue){
            maxValue = obj[key];

            maxKey = key;
        }
    }

    return maxKey;
}

// Bài 12. Viết hàm mergeObjectsSumValues(obj1, obj2) hợp hai object, nếu key trùng nhau thì cộng giá trị.

// Input:
// obj1 = { a: 10, b: 20 };
// obj2 = { b: 30, c: 40 };
// Output: { a: 10, b: 50, c: 40 }

function mergeObjectsSumValues(obj1,obj2){
    // const obj3 = {...obj1, ...obj2}; // lam vay cac key trung nhau se tu cong value
     
    let result = {...obj1}

    for(let key in obj2){
        if(result.hasOwnProperty(key)){
            result[key] += obj2[key]
        }
        else{
            result[key] = obj2[key]
        }
    }

    return result;
}

// Bài 13. Viết hàm countElements(arr) trả về object đếm số lần xuất hiện của mỗi phần tử trong mảng.

// Input: arr = ['a', 'b', 'a', 'c', 'b', 'a']
// Output: { a: 3, b: 2, c: 1 }

function countElements(array){
    return array.reduce(function(accumulator, currentValue) {
          

              if(accumulator[currentValue]){
                  accumulator[currentValue] += 1;
              }else {
                  accumulator[currentValue] = 1;                
              }
          

          return accumulator


    }, {  })
}

// Bài 14. Viết hàm cleanObject(obj) xóa các key có giá trị là null hoặc undefined.

// Input: obj = { a: 1, b: null, c: undefined, d: 4 }
// Output: { a: 1, d: 4 }

function cleanObject(obj){

    let clean = {};

    for( let key in obj){
        if(obj[key] !== null && obj[key] !== undefined){
            clean[key] = obj[key];  
        }
    }

    return clean;
}


// Bài 15. Viết hàm hasDuplicate(arr) kiểm tra xem mảng có phần tử lặp lại hay không.

// Input: arr = [1, 2, 3, 4, 2]
// Output: true

function hasDuplicate(arr){

    let newcontain = {};
    for(let i of arr){
        if(newcontain[i]){
            return true
        }

        newcontain[i] = true
    }

    return false
}

// Bài 16. ❤️ Viết hàm sumByGroup(arr, key) tính tổng giá trị theo nhóm.

// Input:
// arr = [
//     { type: 'fruit', price: 10 },
//     { type: 'vegetable', price: 20 },
//     { type: 'fruit', price: 30 }
// ];
// Output:
// {
//     fruit: 40,
//     vegetable: 20
// }

// function sumByGroup(arr, key){

    

//     return arr.reduce(function(accumulator, currentValue) {
//         let group = currentValue[key];

//         if(accumulator[group]){
//             accumulator[group] += currentValue.price
//         }
//         else{
//             accumulator[group] = currentValue.price
//         }

//         return accumulator


//     }, {})
// }

function sumByGroup(arr,key){
    let result = {};

    for(let item of arr){
        let group = item[key];
        if(result[group]){
            result[group] += item.price
            
        }
        else{
            result[group] = item.price
        }
    }

    return result;
}

// Bài 17. Viết hàm uniqueValues(arr1, arr2) trả về mảng các giá trị duy nhất từ hai mảng.
// Input: arr1 = [1, 2, 3], arr2 = [3, 4, 5]
// Output: [1, 2, 3, 4, 5]

function uniqueValues(arr1, arr2){
    // let arr3 = [];❎


    // for(let i of arr1){
    //     for(let j of arr2){
    //         if(!arr2.includes(j)){
    //             arr3.push(j);
    //         }
    //     }

    //     if(!arr1.includes(i)){
    //         arr3.push(i);
    //     }
    // }

    // return arr3;

    // const arr3 = [...arr1,...arr2];

    // const newarr = [];

    // for(let i of arr3){
    //     if(!newarr.includes(i)){
    //         newarr.push(i)
    //     }
    // }
    
    // return newarr
    //✅ : Cach nay on nhung chua toi uu voi mang nhieu phan tu vi includes() khos xu lys mang lon


    return [...new Set([...arr1, ...arr2])]; //✅ cach lam nay sieeu nhanh 


}

// Bài 18. Viết hàm isPermutation(arr1, arr2) kiểm tra xem hai mảng có phải là hoán vị của nhau không.
// Input: arr1 = [1, 2, 3], arr2 = [3, 2, 1]
// Output: true



function isPermutation(arr1, arr2){

    // const arr3 = [...arr1, ...arr2]; ❎ sai vi day la dang lam cach kiem tra phan tu trung lap 
    
    //  let left = 0;

    //  let right = arr3.length - 1;

    //  for(  left ; left <= right; left++ ){

    //     if( arr3[left] === arr3[right]){
    //         right--;
    //     }
    //     else{
    //         return false;
    //     }

    //  }

    //  return true;

    // ✅ 

    if(arr1.length !== arr2.length){ return false};

    const spreadarr1 = [...arr1].sort().join(",");

    const spreadarr2 = [...arr2].sort().join(",")


    return spreadarr1 === spreadarr2

    //✅ Tru dan cho mang bang cach nay

    // if (arr1.length !== arr2.length) return false;

    // const counts = {};

 
    // for (let x of arr1) {
    //     counts[x] = (counts[x] || 0) + 1;
    // }

   
    // for (let x of arr2) {
    //     if (!counts[x]) return false; // Nếu x không có trong mảng 1 hoặc đã dùng hết
    //     counts[x]--;
    // }

    // return counts;
   
}

// Bài 19. Viết hàm findLongestString(arr) trả về chuỗi có độ dài lớn nhất trong mảng.

// Input: arr = ['abc', 'abcd', 'a']
// Output: 'abcd'

function findLongestString(arr){

    // let arrcount = []; ❎ Ton bo nho 

    // for( let i of arr){
    //     arrcount.push(i.length);

    //     if(arrcount.length === arr.length){ ❎ chi dung voi lan lap cuoi cung 
    //         const a = Math.max(...arrcount);

    //         for(let item of arr){
    //             if(item.length === a){
    //                 return item;
    //             }
    //         }
    //     }

        
    // }

    // ✅ Day la cach gon hon hay hon 

    let longest = arr[0];

    for( let i = 1; i < arr.length; i++){
        if(arr[i].length > longest.length){
            longest = arr[i]
        }
    }

    return longest

}


// Bài 20. Viết hàm intersection(arr1, arr2) trả về mảng chứa các giá trị chung giữa hai mảng.

// Input: arr1 = [1, 2, 3], arr2 = [2, 3, 4]
// Output: [2, 3]

function intersection(arr1, arr2){
    return arr1.reduce(function(accumulator,currentValue){
            if(arr2.includes(currentValue)){
                accumulator.push(currentValue);
            }

            return accumulator;
    }, [])
}

// Bài 21. Viết hàm filterByMinValue(arr, minValue) để xóa tất cả các phần tử có giá trị nhỏ hơn minValue.

// Input: arr = [5, 10, 15, 20], minValue = 12
// Output: [15, 20]

function filterByMinValue(arr, minValue){

    return arr.reduce(function(accumulator,currentValue) {
               if(currentValue > minValue){
                   accumulator.push(currentValue)
               }

               return accumulator;
    }, [])


    // return arr.filter(currentValue => currentValue >= minValue)

}


// Bài 22.  Viết hàm findLongestValue(obj) để tìm giá trị có độ dài lớn nhất trong một object.

// Input: obj = { a: 'cat', b: 'elephant', c: 'dog' }
// Output: 'elephant'

function findLongestValue(obj){

    const arr1 = Object.values(obj)

    let longest = arr1[0];

    for(let i = 1 ; i < arr1.length ; i++){
          
        if(arr1[i].length > longest.length){
            longest = arr1[i]
        }
        
    }
   

    return longest

}

// Bài 23. Viết hàm groupByFirstLetter(arr) để gom nhóm các chuỗi theo chữ cái đầu tiên.

// Input: arr = ['apple', 'banana', 'avocado', 'blueberry']
// Output:
// {
//     a: ['apple', 'avocado'],
//     b: ['banana', 'blueberry']
// }


function groupByFirstLetter(arr){

    return arr.reduce(function(accumulator,currentValue) {
                const firstLetter = currentValue[0].toLowerCase();

                if(!accumulator[firstLetter]){
                    accumulator[firstLetter] = []
                }

                accumulator[firstLetter].push(currentValue);

                return accumulator
    }, {})

}

// Bài 24. Viết hàm getAdults(people) để trả về danh sách người lớn (tuổi >= 18) từ một danh sách người.

// Input:
// people = [
//     { name: 'Alice', age: 17 },
//     { name: 'Bob', age: 20 },
//     { name: 'Charlie', age: 16 },
//     { name: 'David', age: 22 }
// ];

function getAdults(people){
    return people.filter((item) => item.age >= 18 )
}

// Bài 25. Viết hàm convertToArray(obj) để chuyển đổi một object thành mảng các cặp [key, value].

// Input: obj = { a: 1, b: 2, c: 3 }
// Output: [['a', 1], ['b', 2], ['c', 3]]

function convertToArray(obj){
    return Object.entries(obj)
}


// Bài 26. Viết hàm sortStringsByLength(arr) để sắp xếp mảng chuỗi theo độ dài tăng dần.

// Input: arr = ['a', 'ccc', 'bb']
// Output: ['a', 'bb', 'ccc']

function sortStringsByLength(arr){
    return arr.sort((a,b) => a.length - b.length);
}

// Bài 27. Viết hàm sumByKey(arr, key) để tính tổng giá trị là số của một key được chỉ định trong danh sách object.

// Input:
// arr = [
//     { type: 'fruit', price: 10 },
//     { type: 'vegetable', price: 20 },
//     { type: 'fruit', price: 30 }
// ];
// key = 'price';
// Output: 60

function sumByKey(arr, key){
    return arr.reduce(function(accumulator,currentValue) {
              accumulator += currentValue[key];

              return accumulator
    }, 0)
}


// Bài 28. Viết hàm countWords(str) để đếm số từ trong một chuỗi.

// Input: str = "Hello world! Welcome to JavaScript"
// Output: 5

function countWords(str){

    // const words = str.split(" "); ✅ cách đơn giản

    // return words;


    // const words = str.trim().split(/\s+/); ✅ cách Regex 

    // if (words[0] === "") return 0;

    // return words.length;

    return str.split(" ").filter(word => word !== "").length;
}

// Bài 29. Viết hàm findMinKey(obj) để tìm key có giá trị số nhỏ nhất trong object.

// Input: obj = { a: 100, b: 20, c: 50 }
// Output: 'b'

function findMinKey(obj){

    const value = Object.values(obj);

    let min = value[0];

    for(let i = 1 ; i < value.length; i++){
          if(value[i] < min){
              min = value[i];
          }
    }

    for(let key in obj){
        if(obj[key] === min){
            return key
        }
    }


    // let minKey = null;
    // let minValue = Infinity; 

    // for (let key in obj) {
    //     if (obj[key] < minValue) {
    //         minValue = obj[key];
    //         minKey = key;
    //     }
    // }

    // return minKey;
}

export{findMinKey,countWords,sumByKey,sortStringsByLength,convertToArray,getAdults,groupByFirstLetter,findLongestValue,filterByMinValue,intersection,findLongestString,isPermutation,uniqueValues,sumByGroup,hasDuplicate,cleanObject,countElements,mergeObjectsSumValues,findMaxKey,isSubset,groupByType,findMostExpensiveProduct,sortProductsByPrice,findSecondLargest,isSymmetric,sumArray, countOccurrences, removeDuplicates, flattenArray}

