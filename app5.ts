export {};

// Base Employee Interface
interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

// Employee Object
const emp: Employee = {
    id: 101,
    name: "Parvinder",
    email: "parvinder@gmail.com",
    salary: 30000,
    department: "IT"
};


// TASK 5: Partial<T>

type PartialEmployee = Partial<Employee>;

function updateEmployee(
    emp: Employee,
    changes: PartialEmployee
): Employee {
    return { ...emp, ...changes };
}

// Update only salary
console.log(updateEmployee(emp, { salary: 40000 }));

// Update email and department
console.log(updateEmployee(emp, {
    email: "new@gmail.com",
    department: "HR"
}));