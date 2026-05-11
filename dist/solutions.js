"use strict";
//problem ---------------1
Object.defineProperty(exports, "__esModule", { value: true });
const filterEvenNumbers = (array) => {
    const result = array.filter(singleElement => singleElement % 2 === 0);
    return result;
};
(filterEvenNumbers([1, 2, 3, 43, 45]));
//problem----------------2
let emptyString = "";
const reverseString = (perams) => {
    for (let peram of perams) {
        emptyString = peram + emptyString;
    }
    return emptyString;
};
(reverseString("nafiz"));
const checkType = (peram) => {
    const result = typeof (peram);
    return result;
};
(checkType('Hello'));
//problem----------------4
const getProperty = (obj, key) => {
    return obj[key];
};
const user = { id: 1, name: "John Doe", age: 21 };
(getProperty(user, "name"));
const toggleReadStatus = (obj) => {
    const readObject = {
        isRead: true
    };
    const mergeObject = { ...obj, ...readObject };
    return mergeObject;
};
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
(toggleReadStatus(myBook));
//problem----------------6
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    name;
    age;
    grade;
    constructor(name, age, grade) {
        super(name, age);
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    getDetails() {
        const result = `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
        return result;
    }
}
const student = new Student("Alice", 20, "A");
(student.getDetails());
//problem-------------- 7
const newarray = [];
const getIntersection = (arrayone, arraytwo) => {
    for (let arone of arrayone) {
        for (let artwo of arraytwo) {
            if (arone === artwo) {
                newarray?.push(arone);
            }
        }
    }
    return newarray;
};
(getIntersection([1, 2, 3, 4], [2, 3]));
//# sourceMappingURL=solutions.js.map