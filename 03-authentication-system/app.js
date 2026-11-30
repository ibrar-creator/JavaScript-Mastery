// User information
const user = {
  email: "admin@example.com",
  password: "123456",
  role: "user",
  isVerified: true,
  isActive: true
};

// Login input
const loginEmail = "admin@example.com";
const loginPassword = "123456";

// Authentication
if (
  loginEmail === user.email &&
  loginPassword === user.password
) {
  console.log("Login successful!");

  // Account verification
  if (!user.isVerified) {
    console.log("Please verify your email.");
  } else if (!user.isActive) {
    console.log("Your account is inactive.");
  } else {
    // Role-based authorization
    switch (user.role) {
      case "admin":
        console.log("Welcome Admin!");
        console.log("Access: Full permissions");
        break;

      case "user":
        console.log("Welcome User!");
        console.log("Access: Limited permissions");
        break;
     case "manager":
        console.log("welcome manager");
        console.log("Access: half permissions");
        
      default:
        console.log("Unknown role");
    }
  }

} else {
  console.log("Invalid email or password.");
}