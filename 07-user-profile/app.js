// User database (demo data)
const user = {
  id: 101,
  name: "Ibrar",
  email: "ibrar@example.com",
  role: "developer",

  address: {
    city: "Faisalabad",
    country: "Pakistan"
  },

  skills: [
    "JavaScript",
    "React",
    "Node.js"
  ],

  account: {
    isActive: true,
    isVerified: true
  }
};

// 1. Extract user information
const { name, email, role } = user;

console.log("=== USER PROFILE ===");
console.log("Name:", name);
console.log("Email:", email);
console.log("Role:", role);

// 2. Access nested objects
console.log("\n=== ADDRESS ===");
console.log("City:", user.address.city);
console.log("Country:", user.address.country);

// 3. Access skills
console.log("\n=== SKILLS ===");

for (const skill of user.skills) {
  console.log(skill);
}

// 4. Update profile using spread
const updatedUser = {
  ...user,
  name: "Ibrar Hussain",
  role: "Senior Developer"
};

// 5. Add a new skill
updatedUser.skills = [
  ...updatedUser.skills,
  "TypeScript"
];

// 6. Optional chaining
console.log(
  "\nPhone:",
  updatedUser.contact?.phone ?? "Not provided"
);

// 7. Display all keys
console.log("\n=== USER KEYS ===");
console.log(Object.keys(updatedUser));

// 8. Account status
console.log("\n=== ACCOUNT STATUS ===");

if (updatedUser.account?.isActive) {
  console.log("Account is active");
} else {
  console.log("Account is inactive");
}

// 9. Final profile
console.log("\n=== UPDATED PROFILE ===");
console.log(updatedUser);