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
addparameter.reduce()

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

// Bai so 3 
// Sử dụng filter() để lọc ra các số chẵn trong mảng.

const EvenNumbers = [5,10,15,20,25];

const result = EvenNumbers.filter( k => k %2 === 0)

console.log((`New Even numbers in array ${result}`))


// bai so 4 
// Sử dụng find() để tìm sinh viên đầu tiên có điểm số
//  lớn hơn hoặc bằng 8 trong một mảng đối tượng sinh viên.

const listStuden = [
  { name: 'John', score: 7 }, 
  { name: 'Alice', score: 9 }, 
  { name: 'Tom', score: 8 }
]


const findMaxPoint = listStuden.find(k => k.score >= 8)

console.log(findMaxPoint)

// bai so 5
// Sử dụng findIndex() để tìm chỉ 
// số (index) của phần tử đầu tiên lớn hơn 10 trong mảng.

const listElements = [3,5,8,12,15]

const findTenIndexMax = listElements.findIndex( k => k > 10)

console.log(findTenIndexMax)

// bai 6 
// Sử dụng splice() để thêm, xóa, và thay thế phần tử
//  trong mảng. Thêm 'f' vào sau 'c' và xóa 'd'.

const arrayStr = ['a', 'b', 'c', 'd', 'e']

arrayStr.splice(3,1,'f' )

console.log(arrayStr)

//bai 7
// Sử dụng Object.keys() để 
// lấy danh sách tất cả các key trong một đối tượng.

const obj1 = { name: 'Tom', age: 21, major: 'Computer Science' }

const containobj = Object.keys(obj1)

console.log(containobj)

// bai 8 
// Sử dụng Object.values()
//  để lấy danh sách tất cả các value trong một đối tượng.

const obj2 = { name: 'Tom', age: 21, major: 'Computer Science' }

const  containobj2 = Object.values(obj2)

console.log(containobj2);

// bai 9 
// Sử dụng Object.assign() 
// để gộp hai đối tượng thành một đối tượng mới.

const obj3 = { a: 1, b: 2 }

const obj4 = { c: 3, d: 4 }

const assignObj = Object.assign(obj3, obj4)

console.log(assignObj)

//bai 10
//Sử dụng spread operator để tạo ra một
//mảng mới chứa các phần tử của mảng ban đầu và thêm số 4 vào cuối.
 

const originalArray = [1,2,3];

const newArray = [...originalArray, 4]

console.log(newArray)

//BAI 11
// Sử dụng spread operator để tạo ra một đối tượng mới chứa tất
//  cả các thuộc tính của đối tượng ban đầu và thêm một thuộc tính mới.

const originalObject = {
  name: 'Alice', age: 25
}

const newObject = {...originalObject, 'job' : 'Developer'}

console.log(newObject)


//bai 12
// Sử dụng map() để tạo một mảng 
// mới chứa các tên viết hoa từ mảng các tên viết thường.

const nameArray = ['john', 'alice', 'tom']

const a = nameArray.map( k => k.toUpperCase())

console.log(a)

//bai 13 
// Sử dụng filter() để lọc các
//  số chẵn và dùng reduce() để tính tổng các số chẵn này.

const Arr = [1,2,3,4,5,6]

const filterEvenNumbers = Arr.filter( k => k %2 === 0)

const sumEvenNumbers = filterEvenNumbers.reduce((a, sum) => sum + a, 0)

console.log(sumEvenNumbers)

//bai 14
// Xóa các phần tử trùng lặp trong mảng và 
// tạo ra một mảng mới chỉ chứa các phần tử duy nhất.

const mang = [1, 2, 2, 3, 4, 4, 5]

const deleteDuplicateElements = [...new Set(mang)]

console.log(deleteDuplicateElements)

//bai 15
// Đếm số lần xuất hiện của mỗi phần tử trong mảng và trả về một đối tượng.

const Array15 = ['a', 'b', 'a', 'c', 'b', 'a']

let count = 0;

const obj15 = {}

for( let i of Array15){
   
  if(obj15[i]) {
    obj15[i] += 1
  }
  else{
    obj15[i] = 1
  }
}

console.log(obj15)


//