// bài 1

const student = {
    name: "John",
    age: 20,
}   

student["major"] = "Computer Science"

console.log(student);

// B2

const person = {
    name: "Alice",
    age: 25,
    job: "Desinger"
}


delete person["job"]

console.log(person);

//b3

const car = { 
    brand: "Toyota", 
    model: "Camry", 
    year: 2020 
}

let a;

for(let count in car){
    count = Object.keys(car).length
    a = count
}

console.log(a)

//b4

const product = { name: "Laptop", price: 1000 }

const entries = Object.entries(product)

console.log(entries);

// b5

const products = [ 
    { name: "Phone", price: 500 }, 
    { name: "Camera", price: 300 }, 
    { name: "Tablet", price: 700 } 
]

for(let i = 0; i< products.length; i++){

    let currentvalue = products[i].name
    if( currentvalue === "Camera"){
        console.log(products[i]);
    }
}

//b6

const products1 = [ 
    { name: "Phone", price: 50 }, 
    { name: "Camera", price: 300 }, 
    { name: "Tablet", price: 700 } 
]

for(let i = 0; i < products1.length ; i++){
    let value = products1[i].price
    if(value > 100){
        console.log(products1[i]);
    }
}

//b7
const person1 = { name: "Bob", age: 25, job: "Developer" }

person1["age"] = 30

console.log(person1)

//b8 

const obj1 = { a: 1, b: 2 }

const obj2 = { c: 3, d: 4 }

// const obj3 = {...obj1, ...obj2} //Spread Operator cách 1

const obj3 = Object.assign(obj1,obj2)

console.log(obj3)

// b9 

const animal = { type: "Dog", name: "Buddy", age: 3 }

Object.entries(animal).forEach(([keys,value]) => {
  console.log(`${keys}: ${value}`);
});

//b10

const car1 = { brand: "BMW", model: "X5" }

console.log("color" in car1);