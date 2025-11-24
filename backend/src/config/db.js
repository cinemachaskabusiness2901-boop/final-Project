import mongoose from "mongoose";

export const connectDB = async () => {
  try 
  {
    // Check if MONGO_URI is set
    if (!process.env.MONGO_URI) {
      console.error("❌ ERROR: MONGO_URI is not set in environment variables!");
      console.error("📝 Please create a .env file in the backend directory with:");
      console.error("   MONGO_URI=mongodb://localhost:27017/college-project");
      console.error("   Or use MongoDB Atlas: MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname");
      process.exit(1);
    }

    const options = {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    };

    await mongoose.connect(process.env.MONGO_URI, options);
    console.log("✅ MONGODB CONNECTED SUCCESSFULLY!");
    return true;
  } catch (error) 
  {
    console.error("\n❌ Error connecting to MONGODB:");
    
    // Provide helpful error messages based on error type
    if (error.name === 'MongooseServerSelectionError' || error.message.includes('ECONNREFUSED')) {
      console.error("🔴 MongoDB is not running or not accessible!");
      console.error("\n📋 Solutions:");
      console.error("   1. Start MongoDB service:");
      console.error("      - Windows: Open Services and start 'MongoDB' service");
      console.error("      - Or run: net start MongoDB");
      console.error("      - Or manually: mongod --dbpath=C:\\data\\db");
      console.error("\n   2. Use MongoDB Atlas (Cloud):");
      console.error("      - Sign up at https://www.mongodb.com/cloud/atlas");
      console.error("      - Get connection string and update .env file");
      console.error("\n   3. Check if MongoDB is installed:");
      console.error("      - Download from https://www.mongodb.com/try/download/community");
    } else if (error.message.includes('authentication failed')) {
      console.error("🔴 Authentication failed! Check your username and password in MONGO_URI");
    } else {
      console.error("🔴 Connection error:", error.message);
    }
    
    console.error("\n💡 Current MONGO_URI:", process.env.MONGO_URI ? "Set (hidden)" : "NOT SET");
    return false;
  }
};
