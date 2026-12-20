
// Base Interface
interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
}

// TASK 1: Union Types

let employeeId: number | string = 101;
console.log(employeeId);

employeeId = "EMP-202A";
console.log(employeeId);

function displayID(id: number | string): void {
    console.log("ID: " + id);
}

displayID(101);
displayID("EMP-202A");















