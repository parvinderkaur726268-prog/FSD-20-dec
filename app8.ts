
export {};

// BASE INTERFACE
interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

// TASK STATUS
type TaskStatus = "success" | "error" | "pending";

// API RESPONSE
interface ApiResponse<T> {
    status: TaskStatus;
    data: T;
}

// EMPLOYEE PUBLIC INFO
type EmployeePublicInfo = Omit<Employee, "salary">;

// GET PUBLIC INFO
function getPublicInfo(emp: Employee): EmployeePublicInfo {
    const { salary, ...publicInfo } = emp;
    return publicInfo;
}


// TASK 8: COMBINED CHALLENGE

// Employee Array
const employees: Employee[] = [
    {
        id: 101,
        name: "Parvinder",
        email: "parvinder@gmail.com",
        salary: 30000,
        department: "IT"
    },
    {
        id: 102,
        name: "Aman",
        email: "aman@gmail.com",
        salary: 35000,
        department: "HR"
    },
    {
        id: 103,
        name: "Rahul",
        email: "rahul@gmail.com",
        salary: 40000,
        department: "IT"
    },
    {
        id: 104,
        name: "Simran",
        email: "simran@gmail.com",
        salary: 45000,
        department: "Sales"
    }
];


// Generic Function: Find Employee By ID
function findById<T extends { id: number }>(
    items: T[],
    id: number
): T | undefined {
    return items.find(item => item.id === id);
}


// Get Employee Summary
function getEmployeeSummary(
    id: number | string
): ApiResponse<EmployeePublicInfo | string> {

    const employeeNumber = Number(id);

    const found = findById(employees, employeeNumber);

    if (found) {
        return {
            status: "success",
            data: getPublicInfo(found)
        };
    }

    return {
        status: "error",
        data: "Employee not found"
    };
}


// Print Employee Details
console.log("Valid Employee ID:");
console.log(getEmployeeSummary(101));

console.log("Invalid Employee ID:");
console.log(getEmployeeSummary("999"));


// Total Salary Per Department
const salaryByDepartment: Record<string, number> = {};

employees.forEach(employee => {

    salaryByDepartment[employee.department] =
        (salaryByDepartment[employee.department] || 0)
        + employee.salary;

});

console.log("Total Salary By Department:");
console.log(salaryByDepartment);
