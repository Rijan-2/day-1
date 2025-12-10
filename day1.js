//task 1
var firstName = "Rijan"
var secondName = "Karmacharya"
console.log(`Good morning ${firstName} ${secondName}`)

//task 2
let info = {
    names : "Rijan",
    age : 21,
    college : "Samriddhi College"
}
console.log(info)

//task 3
const greet = (name) => console.log(`Hello ${name}`);
greet("Rijan karmacharya")


//task 4
const multiply = (a,b) => {
    return a*b;
}
console.log(multiply(5,6));

//task 5
let person = {
    name: "Rijan",
    age: 21,
    country:"Nepal" 
}
var {name,age} = person;
console.log(name)
console.log(age)

//task 6
const numbers = [10, 20, 30, 40]
var[a,b] = numbers;
console.log(a);
console.log(b);

//task 7
const welcome = (name = "Guest") =>{
     return `Hello ${name}`
}
console.log(welcome());
console.log(welcome("Rijan"));
   
//task 8
const sumAll = (...number) => {
    return number.reduce((total,n) =>
    total + n,0);
};

console.log(sumAll(1,2,3,4));

//task 9
const arr1 = [1,2,3]
const arr2 = [...arr1,4,5]
console.log(arr2)

//task 10
const obj1 = {a:1, b:2};
const obj2 = {...obj1, c:3, d:4};
var {a,d} = obj2;
console.log(a)
console.log(d)
