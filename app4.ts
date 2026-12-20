
export {};

// Base Employee Interface
interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

// TaskStatus Literal Type
type TaskStatus = "success" | "error" | "pending";

// Employee Object
const emp: Employee = {
    id: 101,
    name: "Parvinder",
    email: "parvinder@gmail.com",
    salary: 30000,
    department: "IT"
};


// TASK 4: Generic Interface

interface Box<T> {
    value: T;
}

const idBox: Box<number> = { value: 101 };

const nameBox: Box<string> = { value: "Parvinder" };

const employeeBox: Box<Employee> = { value: emp };

console.log(idBox, nameBox, employeeBox);


interface ApiResponse<T> {
    status: TaskStatus;
    data: T;
}

const employeeResponse: ApiResponse<Employee> = {
    status: "success",
    data: emp
};

const messageResponse: ApiResponse<string> = {
    status: "error",
    data: "Employee not found"
};

console.log(employeeResponse);
console.log(messageResponse);
