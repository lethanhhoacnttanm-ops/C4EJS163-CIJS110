import {stringPermutations,sortByMultipleKeys,getIndexMap,capitalizeWords,slidingWindowSum,repeatByIndex,countTruthy,zipArrays,getDeepValue,groupByLength,mapObject,omit,pick,invertObject,getUniqueObjectsByKey,removeFalsyValues,difference,chunkArray,rotateArray,getMiddleElements,arrayToString,multiplyByTwo,sumEvenIndex,sortAsc,seperateEvenOdd,factorial,greaterThan,filterOdd,countOccurrences,mergeArrays,containsChar,firstThree,formatDate,sumGreaterThan,sumOdd,printStr,isPrime,findMax,Currency,convertToUpperCase,sumStrlength,productInfo, greet, toSum, sum2, square, checkTypeNum, findFirstindex, splitValueofuser, listName} from "./index.js";


//bai1 
console.log(productInfo("Sach", 20000));
//bai2
console.log(greet("Hoa"))
//bai3
console.log(toSum(5));
//bai7
console.log(sum2(1,2,3,4,5,6,7,8,9,10))
//bai4
console.log(square(6))
//bai5
console.log(checkTypeNum(6))

//bai6 
console.log(findFirstindex([2,3,4,5,6,7,8]))

//bai8 
console.log(splitValueofuser());

//bai9
console.log(listName());

//bai 10

console.log(sumStrlength("Hello World"));


//bai11
console.log(convertToUpperCase("javascript"));

//bai12
console.log(Currency("1000000"))

//bai13
console.log(findMax([10,2,5,20,3]))

//bai14

console.log(isPrime(4))

//bai15

console.log(printStr("Hello", 3))

//bai16

console.log(sumOdd([1,2,3,4]))

//bai17


console.log(sumGreaterThan([1,2,3,4], 2))


//bai18

console.log(formatDate("2024-11-28"))

//bai19
console.log(firstThree([1,2,3,4,5]))

//bai20

console.log(containsChar("javascript", "j"))

//bai 21 
console.log(mergeArrays([1,2,3], [4,5]))

//bai 22
console.log(countOccurrences([1,2,2,3,2], 1))

//bai23 
console.log(filterOdd([1,2,3,4]))

//bai24
console.log(greaterThan([1,2,3,4], 2))

//bai25
console.log(factorial(9))

//bai 26

console.log(seperateEvenOdd([1,2,3,4]))

//bai 27

console.log(sortAsc([3,1,4,2]))

//bai 28 
console.log(sumEvenIndex([1,2,3,4]))

//bai29
console.log(multiplyByTwo([1,2,3,4]))

//bai30

console.log(arrayToString(["a", "b", "c"]))

//bai31

const newArr = [1,2,3,4,5]; 

console.log(getMiddleElements(newArr))

//bai 32
const rotatearr = [1,2,3,4]
const k = 2

console.log(rotateArray(rotatearr, k))

//bai 33

const bestarr = [1,2,3,4,5];
const size = 2
console.log(chunkArray(bestarr,size))

//bai 34

const bestar1 = [1,2,3,4];

const bestar2 = [2,4];

console.log(difference(bestar1,bestar2))

// bai 35

const bsarr = [0, 1, false, 2, '', 3]

console.log(removeFalsyValues(bsarr));

// bai 36

const arrname = [
    { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 1, name: 'C' }
]

const key = 'id';

console.log(getUniqueObjectsByKey(arrname,key))


//bai 37

const newobj = { a: 1, b: 2}

console.log(invertObject(newobj))

//bai 38

const obj1 = {a: 1, b: 2, c: 3}

const keys = ['a', 'c']

console.log(pick(obj1, keys))


//bai 39

const obj2 = { a: 1, b: 2, c: 3 }

const keys1 = ['b','c']

console.log(omit(obj2, keys1))


//bai 40 

const objneww = { math: 12, english: 20}

const callback = (val) => val * 2;

console.log(mapObject(objneww, callback))


//bai 41 

const arr123 = ['hi', 'hello', 'hey'];

console.log(groupByLength(arr123));

// bai 42 

const objnewnew = { a: { b: { c: 10}}}

const path = 'a.b.c'

console.log(getDeepValue(objnewnew, path))


// bai 43
const symbols = ['a', 'b', 'c'];
const numbers = [1, 2, 3];
console.log(zipArrays(symbols, numbers));

// bai 44 

const arrerror = [0, 1, true, false, 'hi']

console.log(countTruthy(arrerror))


//bai 45

const newar = ['a', 'b', 'c'];

console.log(repeatByIndex(newar))

//bai 46

const arra = [1,3,2,5,1]

const size1 = 3;

console.log(slidingWindowSum(arra, size1))

// bai 47

const str = "hello world from js";

console.log(capitalizeWords(str))

//bai 49

const arrstr = ['a', 'b', 'c',8 , '2'  , 'd']

console.log(getIndexMap(arrstr))

//bai 50 

const arrnw = [
  { name: 'Bob', age: 20 },
  { name: 'Alice', age: 20 },
  { name: 'David', age: 18 }
]

console.log(sortByMultipleKeys(arrnw))

//bai 51

const str1 = "abcd";

console.log(stringPermutations(str1))