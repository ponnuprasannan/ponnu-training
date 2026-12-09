
// Type alias + tuple
type Mark = [subject: string, score: number];

// Interface with readonly and optional members
interface Student {
  readonly id: number;
  name: string;
  email?: string;
  marks: Mark[];          // array of tuples
}

// Annotation
const asha: Student = {
  id: 1,
  name: "Asha",
  email: "asha@school.in",
  marks: [["Maths", 90], ["Science", 80]],
};

// Inference (no type written, TS knows it's a string)
let school = "Green Valley";

// Function with parameter and return types
function average(s: Student): number {
  const total = s.marks.reduce((sum, [, score]) => sum + score, 0);
  return total / s.marks.length;
}

// Structural typing: any object with a `name` works
function hello(p: { name: string }): string {
  return `Hello, ${p.name}!`;
}

console.log(school);
console.log(hello(asha));
console.log(`Email: ${asha.email ?? "none"}`);
console.log(`Average: ${average(asha)}`);
console.log(hello({ name: "Mrs. Rao" }));  // not a Student, still works
