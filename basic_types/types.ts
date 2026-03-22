let firstName: string = "Ali";
let age: number = 30;
let isStudent: boolean = true;

let hobbies: string[] = ["Reading", "Traveling", "Cooking"];
let person: [string, number] = ["Ali", 30];

let anything: any = "This can be any type";

function greet(): string {
    console.log("Hello, " + firstName);
    return "Greeting sent!";
}

greet();