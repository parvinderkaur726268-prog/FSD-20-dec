type TaskStatus = "success" | "error" | "pending";

let taskStatus: TaskStatus = "success";

console.log(taskStatus);

taskStatus = "error";
console.log(taskStatus);

taskStatus = "pending";
console.log(taskStatus);

// taskStatus = "completed"; // Compile error

function updateStatus(empId: number, status: TaskStatus): string {
    return `Employee ${empId} task is ${status}`;
}

console.log(updateStatus(101, "pending"));
console.log(updateStatus(102, "success"));
console.log(updateStatus(103, "error"));
