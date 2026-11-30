// 1. Variables
const developer = "Ibrar Hussain";
let experience = 1;

// 2. Array
const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Next.js",
  "three.js",
  "css",
  "tailwind"
];

// 3. Function
function introduce(name) {
  return `Hello, my name is ${name}`;
}
function skill(skills) {
    return `This is my skills${skills}`
}
// 4. Array methods
const totalSkills = skills.length;

// 5. Object
const developerProfile = {
  name: developer,
  experience: experience,
  skills: skills,
  isLearning: true
};

// 6. Output
console.log(introduce(developer));

console.log("Total Skills:", totalSkills);

console.log("Developer Profile:", developerProfile);

// 7. Modern JavaScript
const advancedSkills = skills.map((skill) => {
  return skill.toUpperCase();
});

console.log("Advanced Skills:", advancedSkills);