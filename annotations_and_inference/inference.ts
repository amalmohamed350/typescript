let country = "Kenya"; // TypeScript infers the type as string
let population: number = 54_000_000; // TypeScript infers the type as number, but we can also explicitly annotate it
function multiply(a: number, b: number): number {
    return a * b;
}