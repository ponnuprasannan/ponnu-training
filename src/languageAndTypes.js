const student = {name:"John",score:"85"}

let passMark = 50;
const score= Number(student.score);

console.log(typeof student.score, "->", score);

const nickName = student.nickName || "No Nick Name"; // truthy  and falsy

const passed = score >= passMark;

console.log(`${student.name} (${nickName}) scored ${score}.`); //Template literals

console.log(passed === true ? "Passed! 🥳" : "Try Again");

const copy = student;

copy.score = "90"; //

console.log(`Original score now: ${student.score}`);

