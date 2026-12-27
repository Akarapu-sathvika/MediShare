const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

  } catch (error) {
    console.error("MongoDB Connection Failed!");

    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);

    if (error.reason?.servers) {
      for (const [server, details] of error.reason.servers) {
        console.error("Server:", server);
        console.error(
          "Reason:",
          details.error?.message || details.type
        );
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;