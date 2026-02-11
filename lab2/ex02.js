import {findMinKey,countWords,sumByKey,sortStringsByLength,convertToArray,getAdults,groupByFirstLetter,findLongestValue,filterByMinValue,intersection,findLongestString,isPermutation,uniqueValues,sumByGroup,hasDuplicate,cleanObject,countElements,mergeObjectsSumValues,findMaxKey,isSubset,groupByType,findMostExpensiveProduct,sortProductsByPrice,findSecondLargest,isSymmetric,sumArray, countOccurrences, removeDuplicates, flattenArray} from './ex01.js'

//bai1
console.log(sumArray([1,2,3,4]))
//bai2
console.log(countOccurrences([1,2,2,3,2], 2))
//bai3
console.log(removeDuplicates([1,2,2,3,4,4,6,2,3,6]))
//bai4
console.log(flattenArray([[1,2], [3,4]]));

//bai5
console.log(isSymmetric([1,2,3,2,1]))


//bai6

console.log(findSecondLargest([45,32,11,6,44,22,99,57])) //[6,11,22,32,44,45,57,99]

//bai7
const products = [
    { name: 'Product A', price: 30 },
    { name: 'Product B', price: 20 },
    { name: 'Product C', price: 50 }
];
console.log(sortProductsByPrice(products))

//bai8

const products1 = [
    { name: 'Product A', price: 30 },
    { name: 'Product B', price: 20 },
    { name: 'Product C', price: 50 }
];

console.log(findMostExpensiveProduct(products1))

//bai9 
const arr = [
    { type: 'fruit', name: 'apple' },
    { type: 'vegetable', name: 'carrot' },
    { type: 'fruit', name: 'banana' }
];

console.log(groupByType(arr));

//bai10

const arr1 = [1,2,3,4]
const arr2 = [2,4]

console.log(isSubset(arr1,arr2))

//bai11

const obj = { a: 10, b: 20, c: 15 };

console.log(findMaxKey(obj))

//bai12

const obj1 = { a: 10, b: 20 };

const obj2 = {b: 30, c: 40}

console.log(mergeObjectsSumValues(obj1,obj2))

//bai13 
const array = ['a', 'b', 'a', 'c', 'b', 'a']

console.log(countElements(array));


//bai14
const objnew = { a: 1, b: null, c: undefined, d: 4 }

console.log(cleanObject(objnew))

//bai 15

const arr12 = [1, 2, 3, 4,2];

console.log(hasDuplicate(arr12))

//bai16

const arrayy = [
    { type: 'fruit', price: 10 },
    { type: 'vegetable', price: 20 },
    { type: 'fruit', price: 30 }
];

console.log(sumByGroup(arrayy, 'type'))

//bai 17

const arr1n = [1, 2, 3]
const arr2n = [3, 4, 5]

console.log(uniqueValues(arr1n,arr2n))

//bai 18

const ar1 = [1, 2, 3, 4, 5, 6]
const ar2 = [6,5,4,3, 2, 1]

console.log(isPermutation(ar1,ar2))

//bai 19
const arrab = ['abc', 'abcd', 'a'];

console.log(findLongestString(arrab))

//bai 20
    
const arn1 = [1, 2, 3]
const arn2 = [2, 3, 4]

console.log(intersection(arn1,arn2))


//bai 21

const ar11 = [5, 10, 15, 20];

const minValue = 12;

console.log(filterByMinValue(ar11, minValue))

//bai 22
const obj111 = { a: 'cat', b: 'elephant', c: 'dog' }

console.log(findLongestValue(obj111))

//bai 23

const mang = ['apple', 'banana', 'avocado', 'blueberry'];

console.log(groupByFirstLetter(mang))

//bai 24 

const people = [
    { name: 'Alice', age: 17 },
    { name: 'Bob', age: 20 },
    { name: 'Charlie', age: 16 },
    { name: 'David', age: 22 }
];

console.log(getAdults(people))

//bai 25 

const objjj = { a: 1, b: 2, c: 3 }

console.log(convertToArray(objjj))

//bai 26

const letterarr = ['a', 'cc', 'bbb','dddd'];

console.log(sortStringsByLength(letterarr));

//bai27

const arrneww = [
    { type: 'fruit', price: 10 },
    { type: 'vegetable', price: 20 },
    { type: 'fruit', price: 30 }
];

const key = 'price'

console.log(sumByKey(arrneww, key))


//bai28

const strr = "Hello world! Welcome to JavaScript"

console.log(countWords(strr))

//bai29

const obj333 = { a: 100, b: 20, c: 50 }

console.log(findMinKey(obj333))
