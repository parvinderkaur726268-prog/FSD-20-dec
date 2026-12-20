// TASK 3: Generic Functions

function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<number>(100));
console.log(getValue<string>("Hello"));

const emp: Employee = {
    id: 101,
    name: "Parvinder",
    email: "parvinder@gmail.com",
    salary: 30000,
    department: "IT"
};

console.log(getValue<Employee>(emp));

// T is a type parameter.
// Generic function works with different data types.
// It avoids writing separate functions for every type.

