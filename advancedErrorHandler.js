// Custom Error Class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}

// Centralized Error Handler
function handleError(error) {
  console.log("------ ERROR HANDLER ------");
  console.log("Name:", error.name);
  console.log("Message:", error.message);
  console.log("Status Code:", error.statusCode || 500);
  console.log("---------------------------");
}

// Async Function (Simulation)
async function fetchUserData(userId) {
  try {
    if (!userId) {
      throw new AppError("User ID is required", 400);
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return `User data for ID: ${userId}`;
  } catch (error) {
    handleError(error);
  }
}

// Function Call (Error case)
fetchUserData();

// Function Call (Success case)
fetchUserData(101).then(data => {
  console.log("SUCCESS:", data);
});