
export {};

// Task Status Literal Type
type TaskStatus = "success" | "error" | "pending";


// TASK 7: Record<K, V>

// Salary Record
type SalaryRecord = Record<string, number>;

const salaries: SalaryRecord = {
    Parvinder: 30000,
    Aman: 35000,
    Rahul: 40000
};


// Department Head Count
type DepartmentHeadCount = Record<string, number>;

const departmentCount: DepartmentHeadCount = {
    IT: 10,
    HR: 5,
    Sales: 8
};


// Status Report
type StatusReport = Record<number, TaskStatus>;

const statusReport: StatusReport = {
    101: "success",
    102: "pending",
    103: "error"
};


// Print Results
console.log("Employee Salary:");
console.log(salaries["Parvinder"]);

console.log("Department Head Count:");
console.log(departmentCount["IT"]);

console.log("Employee Status:");
console.log(statusReport[101]);
