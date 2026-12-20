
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


// TASK 6: Pick and Omit

type EmployeeBasicInfo =
    Pick<Employee, "id" | "name" | "email">;

type EmployeePublicInfo =
    Omit<Employee, "salary">;


// Get Basic Information
function getBasicInfo(emp: Employee): EmployeeBasicInfo {
    return {
        id: emp.id,
        name: emp.name,
        email: emp.email
    };
}


// Get Public Information
function getPublicInfo(emp: Employee): EmployeePublicInfo {
    const { salary, ...publicInfo } = emp;
    return publicInfo;
}


// Print Results
console.log("Basic Employee Information:");
console.log(getBasicInfo(emp));

console.log("Public Employee Information:");
console.log(getPublicInfo(emp));


