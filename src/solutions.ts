//problem ---------------1

const filterEvenNumbers = (array: number[]) => {
  const result = array.filter(singleElement => singleElement % 2 === 0);

  return result;
};

console.log(filterEvenNumbers([1, 2, 3, 43, 45]));




//problem----------------2

let emptyString: string = "";

const reverseString = (perams: string) => {
  for (let peram of perams) {
    emptyString = peram + emptyString;
  }

  return emptyString;
};

console.log(reverseString("nafiz"));




//problem----------------3

type myString = string;

type myNumber = number;

type StringOrNumber = myString | myNumber;

const checkType = (peram: StringOrNumber) => {
  const result = typeof (peram);

  return result;
}

console.log(checkType('Hello'));



//problem----------------4

const getProperty = <T>(obj: T, key: keyof T) => {
  return obj[key];
}

const user = { id: 1, name: "John Doe", age: 21 };

console.log(getProperty(user, "name"));




//problem----------------5

interface Book {
  title: string,
  author: string,
  publishedYear: number
}

const toggleReadStatus = (obj: Book) => {

  type readObjectType = {
    isRead: true
  }

  const readObject: readObjectType = {
    isRead: true
  }

  type mainbook = typeof obj;

  type combineBook = readObjectType & mainbook;

  const mergeObject: combineBook = { ...obj, ...readObject }
  return mergeObject
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };

console.log(toggleReadStatus(myBook));



//problem----------------6

class Person {
  constructor(public name: string, public age: number) {

  }
}

class Student extends Person {
  constructor(public name: string, public age: number, public grade: string) {

    super(name, age)

  }

  getDetails() {
    const result = `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    return result;
  }
}

const student = new Student("Alice", 20, "A");

console.log(student.getDetails());



//problem-------------- 7

const newarray: number[] = [];

const getIntersection = (arrayone: number[], arraytwo: number[]) => {

  for (let arone of arrayone) {
    for (let artwo of arraytwo) {
      if (arone === artwo) {
        newarray?.push(arone)
      }
    }
  }

  return newarray;
}

console.log(getIntersection([1, 2, 3, 4], [2, 3]));




