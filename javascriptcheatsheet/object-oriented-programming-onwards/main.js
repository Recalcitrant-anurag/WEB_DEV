// // object-oriented programming
// function Person(fn, ln, dob) {
//     this.firstName = fn;
//     this.lastName = ln;
//     this.dob = new Date(dob);
//     // this.getBirthYear=()=>this.dob.getFullYear();
//     //  we can create methods inside the constructor but it is not preferred as it duplicates method per instaniation, hence create the method on prototype to share it across all the instances
// }
// Person.prototype.getBirthYear = function () {
//     return this.dob.getFullYear();
// }
// Person.prototype.getFullName = function () {
//     return `${this.firstName} ${this.lastName}`;
// }



// CLASS--->this is the new and preferred method
class Person {
    constructor(fn, ln, dob) {
        this.firstName = fn;
        this.lastName = ln;
        this.dob = new Date(dob);
    }
    getBirthYear() {
        return this.dob.getFullYear();
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}
//Instaniate object
const person1 = new Person('John', 'Doe', '4-3-1980');
const person2 = new Person('Mary', 'Angela', '3-6-1970');
console.log(person1);
console.log(person1.getBirthYear());
console.log(person1.getFullName());