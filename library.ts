
// ==========================================
// LIBRARY MANAGEMENT SYSTEM
// Assignment 2 - TypeScript
// ==========================================

// Part 1: Modelling

type BookCategory = "Fiction" | "Science" | "History" | "Technology";

type BookStatus = "available" | "borrowed" | "reserved";

type MembershipType = "student" | "faculty" | "guest";

interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
    category: BookCategory;
    status: BookStatus;
}

interface Member {
    id: number | string;
    name: string;
    email: string;
    phone: string;
    membershipType: MembershipType;
}

interface Loan {
    id: number;
    bookId: number;
    memberId: number | string;
    borrowDate: string;
    returnDate?: string;
}

// Pick: Only public details of member
type PublicMember = Pick<Member, "name" | "membershipType">;

// Omit: Remove phone and email
type PrivateMember = Omit<Member, "phone" | "email">;

// Partial: All book fields become optional
type EditableBook = Partial<Book>;


// Part 2: Reusable Containers

type ApiStatus = "ok" | "error";

interface ApiResponse<T> {
    status: ApiStatus;
    message: string;
    data: T;
}

// Generic function: Returns first item or undefined
function getFirst<T>(items: T[]): T | undefined {
    return items.length > 0 ? items[0] : undefined;
}


// Part 3: Core Features

let books: Book[] = [];
let members: Member[] = [];
let loans: Loan[] = [];

// Add Book
function addBook(book: Book): Book {
    books.push(book);
    return book;
}

// Update Book
function updateBook(
    id: number,
    changes: EditableBook
): Book | undefined {

    const book = books.find(b => b.id === id);

    if (!book) {
        console.log("Book not found!");
        return undefined;
    }

    Object.assign(book, changes);
    return book;
}

// Generic findById function
function findById<T extends { id: number | string }>(
    items: T[],
    id: number | string
): T | undefined {

    return items.find(item => item.id === id);
}

// Borrow Book
function borrowBook(
    memberId: number | string,
    bookId: number
): ApiResponse<Loan | null> {

    const member = findById(members, memberId);

    if (!member) {
        return {
            status: "error",
            message: "Member not found!",
            data: null
        };
    }

    const book = findById(books, bookId);

    if (!book) {
        return {
            status: "error",
            message: "Book not found!",
            data: null
        };
    }

    if (book.status !== "available") {
        return {
            status: "error",
            message: "Book is not available for borrowing!",
            data: null
        };
    }

    book.status = "borrowed";

    const newLoan: Loan = {
        id: loans.length + 1,
        bookId: bookId,
        memberId: memberId,
        borrowDate: new Date().toISOString().split("T")[0]
    };

    loans.push(newLoan);

    return {
        status: "ok",
        message: "Book borrowed successfully!",
        data: newLoan
    };
}

// Return Book
function returnBook(
    loanId: number,
    returnDate: string
): ApiResponse<Loan | null> {

    const loan = findById(loans, loanId);

    if (!loan) {
        return {
            status: "error",
            message: "Loan not found!",
            data: null
        };
    }

    if (loan.returnDate) {
        return {
            status: "error",
            message: "Book has already been returned!",
            data: null
        };
    }

    const book = findById(books, loan.bookId);

    if (!book) {
        return {
            status: "error",
            message: "Book not found!",
            data: null
        };
    }

    book.status = "available";
    loan.returnDate = returnDate;

    return {
        status: "ok",
        message: "Book returned successfully!",
        data: loan
    };
}

// Get Member Card
function getMemberCard(
    memberId: number | string
): PublicMember | undefined {

    const member = findById(members, memberId);

    if (!member) {
        console.log("Member not found!");
        return undefined;
    }

    return {
        name: member.name,
        membershipType: member.membershipType
    };
}


// Part 4: Reports using Record

// Report 1: Number of books in each category
const categoryCount: Record<BookCategory, number> = {
    Fiction: 0,
    Science: 0,
    History: 0,
    Technology: 0
};

books.forEach(book => {
    categoryCount[book.category]++;
});

// Report 2: Total value of books in each category
const categoryValue: Record<BookCategory, number> = {
    Fiction: 0,
    Science: 0,
    History: 0,
    Technology: 0
};

books.forEach(book => {
    categoryValue[book.category] += book.price;
});

// Report 3: Borrow count for each member
const memberBorrowCount: Record<string, number> = {};

members.forEach(member => {
    memberBorrowCount[String(member.id)] = 0;
});

loans.forEach(loan => {
    const key = String(loan.memberId);
    memberBorrowCount[key] = (memberBorrowCount[key] ?? 0) + 1;
});

// Report 4: Books by availability status
const availabilityReport: Record<BookStatus, number> = {
    available: 0,
    borrowed: 0,
    reserved: 0
};

books.forEach(book => {
    availabilityReport[book.status]++;
});


// Part 5: Test It

console.log("\n========== LIBRARY MANAGEMENT SYSTEM ==========");

// Adding 5 Books
addBook({
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 350,
    category: "Fiction",
    status: "available"
});

addBook({
    id: 2,
    title: "Physics Basics",
    author: "David Halliday",
    price: 500,
    category: "Science",
    status: "available"
});

addBook({
    id: 3,
    title: "Indian History",
    author: "R.S. Sharma",
    price: 400,
    category: "History",
    status: "available"
});

addBook({
    id: 4,
    title: "Java Programming",
    author: "Herbert Schildt",
    price: 600,
    category: "Technology",
    status: "available"
});

addBook({
    id: 5,
    title: "Harry Potter",
    author: "J.K. Rowling",
    price: 450,
    category: "Fiction",
    status: "available"
});

// Adding 3 Members
members.push(
    {
        id: 101,
        name: "Parvinder",
        email: "parvinder@gmail.com",
        phone: "9876543210",
        membershipType: "student"
    },
    {
        id: "M-204",
        name: "Rahul",
        email: "rahul@gmail.com",
        phone: "9876543211",
        membershipType: "faculty"
    },
    {
        id: 103,
        name: "Priya",
        email: "priya@gmail.com",
        phone: "9876543212",
        membershipType: "guest"
    }
);

// Test generic function with books, members and numbers
console.log("\nFirst Book:", getFirst(books));
console.log("First Member:", getFirst(members));
console.log("First Number:", getFirst([10, 20, 30]));

// Test API wrapper with different data
const bookResponse: ApiResponse<Book> = {
    status: "ok",
    message: "Book found",
    data: books[0]
};

const memberResponse: ApiResponse<Member[]> = {
    status: "ok",
    message: "Members found",
    data: members
};

const textResponse: ApiResponse<string> = {
    status: "ok",
    message: "Success",
    data: "Library is running"
};

console.log("\nAPI Responses:");
console.log(bookResponse);
console.log(memberResponse);
console.log(textResponse);

// Successful borrow
console.log("\n1. Successful Borrow:");
console.log(borrowBook(101, 1));

// Failed borrow: Already borrowed
console.log("\n2. Failed Borrow (Already Borrowed):");
console.log(borrowBook(101, 1));

// Failed borrow: Unknown member
console.log("\n3. Failed Borrow (Unknown Member):");
console.log(borrowBook(999, 2));

// Successful borrow using text member ID
console.log("\n4. Borrow using text member ID:");
console.log(borrowBook("M-204", 2));

// Return book
console.log("\n5. Return Book:");
console.log(returnBook(1, "2026-12-20"));

// Partial update
console.log("\n6. Partial Book Update:");
console.log(updateBook(3, {
    price: 450,
    title: "Updated Indian History"
}));

// Member card
console.log("\n7. Public Member Card:");
console.log(getMemberCard(101));

// Display all reports
console.log("\n========== LIBRARY REPORTS ==========");

console.log("\n1. Books in Each Category:");
console.log(categoryCount);

console.log("\n2. Total Value in Each Category:");
console.log(categoryValue);

console.log("\n3. Member Borrow Count:");
console.log(memberBorrowCount);

console.log("\n4. Books Availability:");
console.log(availabilityReport);

// Final book list
console.log("\nFinal Book Catalogue:");
console.log(books);
