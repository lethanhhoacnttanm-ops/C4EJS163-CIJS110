// const numbers = [5, 12, 8, 130, 44];
// const found = numbers.find(element =>{ return element > 10});

// console.log(found); // Output: 12 (phần tử đầu tiên lớn hơn 10)


//Bai so 1 
// Viết một chương trình thêm một phần tử vào cuối mảng sử dụng push().

// logic

let addparameter = function (a, k){
    let newarray = [];

    let currentValue = k

    for(let i = 0; i <= a.length; i++){
          if(i === a.length){
            newarray[i] = currentValue;
            break;
          }
          newarray[i] = a[i]
    }

    return newarray
}

console.log(addparameter([1,2,3,4], 10))


// Function

let array = [1,2,3,4,5,6]

array.push(10)

console.log(array)


//Bai so 2
//Sử dụng map() để tạo ra một mảng mới với các giá trị là bình phương của các số trong mảng ban đầu.
const numbers = [2, 4, 6, 8];

const squaredNumbers = numbers.map(function(num) {
    return num * num; 
}); 

console.log(squaredNumbers); 
console.log(numbers);        