// variables can be var(global scope, not recommended), let(only use when you are sure that you need to reassign values), const(constant assignment-->used the most in development)
// datatypes used are String,Numbers,Boolean,null,undefined
const name='John';
const age=30;
const rating=4.555;
const isCool=true;
const x=null;
const y=undefined;// this also defines undefined
let z;// this also defines undefined
console.log(typeof name);
console.log(typeof age);
console.log(typeof rating);
console.log(typeof isCool);
console.log(typeof x);// this gives object in console which is an anomaly null is not an object
console.log(typeof y);
console.log(typeof z);


// concatenation
console.log('My name is '+name+' and my age is '+age);// this is a painful method
// templare string. here we use backticks to console log our name and age
const hello=`My name is ${name} and my age is ${age}`;
console.log(hello);


//Strings and methods
const s='Hello World!';
console.log(s.length);// not a method hence doesn't need parantheses
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log(s.substring(0,5).toUpperCase());

const string='technology, comp, it, code';
console.log(string.split(', '));
// split create arrays based on the value we give in the split function


//Arrays- variables that hold multiple values
//here the values in thea arrays don't need to be of the same datatype
const n= new Array(1,2,3,4,'string');
console.log(n);

const val=[1,2,3,4,'apple',null,undefined,true];
console.log(val);

const fruits=['apples','oranges'];
fruits[1]='grapes';
fruits[2]='oranges';
fruits.push('mangoes');// pushes the value at the end of the array
fruits.unshift('strawberries');// pushes the value at the start of the array
// fruits.pop();// removes the last element
console.log(Array.isArray(fruits));// to check whether fruits is an array or not
console.log(fruits.indexOf('oranges'));
// we can reassign individual values with const, we just can't reassign the whole array
console.log(fruits);

// object literals-->key-value pairs
const person={
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    hobbies: ['music','movies','sports'],
    address:{
        street: '50 main st',
        city: 'Boston',
        state: 'MA'
    }
}
console.log(person);
console.log(person.firstName, person.lastName);
console.log(person.hobbies[1]);
console.log(person.address.city);
//destructuring
const {firstName,lastName,address:{state,city}}=person;
console.log(firstName,lastName);
console.log(state,city);

person.email='john@gmail.com';
console.log(person);// email will be added

const todos=[
    {
        id:1,
        text:'Take out trash',
        isCompleted: true
    },
    {
        id:2,
        text:'Meeting with Boss',
        isCompleted: false
    },
    {
        id:3,
        text:'Dentist appt',
        isCompleted: true
    }
];
console.log(todos);
console.log(todos[1].text);
// JSON is used in APIs to send and receive data to and from server 
// JSON format is very similar to todos thing
const todoJSON=JSON.stringify(todos);
// to convert the todos to JSON format
console.log(todoJSON);





//LOOPS
for (let i = 0; i < 3; i++) {
    console.log(`For loop number ${i}`);    
}
let i=0;
while(i<3){
    console.log(`While loop number ${i++}`);
    // i++;
}
// array loop
for(let i=0;i<todos.length;i++){
    console.log(todos[i]);
}
console.log('using of');
for(let x of todos){
    console.log(x);
}
//forEach,map(returns an array of only certain things),filter(returns an array with the conditions applied)
todos.forEach(function(x){
    console.log(x.text);
});
const array=todos.map(function(x){
    return x.id;
});
console.log(array);

const func=todos.filter(function(x){
    return x.isCompleted === true;
}).map(function(x){
    return x.text;
});
console.log(func);





//conditionals
const num='10';
if(num==10){// double =, > and < performs automatic type coercion hence this statement executes
    console.log('number is 10');
}else if(num>10){
    console.log('number is greater than 10');
}else{
    console.log('number is smaller than 10');
}
if(num===10){
    //triple = checks both value and datatype without converting anything hence this statement doesn't execute
    console.log('number is 10');
}else if(num>10){
    // this performs the automatice type conversion but doesn't execute
    console.log('number is greater than 10');
}else{
    // hence the else executes
    console.log('number is smaller than 10');
}

const n2=10;
if(num>10 || n2>5){
    console.log('either num>10 or n2>5');
}

const color=n2>10?'red':'blue';
console.log(color);

switch(color){
    case 'red':
        console.log('color is red');
        break;
    case 'blue':
        console.log('color is blue');
        break;
    default:
        console.log('color is not red or blue');
        break;
}








// functions
// way-1
function addNums(num1=1,num2=2){
    return num1 +num2;
}
console.log(addNums(5,6));
// way-2
const addNums2=(num1=1,num2=2)=>{
    return num1+num2;
}
console.log(addNums2(5,7));

const func3= num3 => num3+5;
// if we don't put parantheses we don't need to even write return and if we have only one parameter then we can skip the parantheses there as well
console.log(func3(10));

todos.forEach((x)=>console.log(`the id is ${x.id} and text is ${x.text}`)
);







