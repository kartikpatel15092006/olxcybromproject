const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
module.exports = async () => {
  try {
    const { MONGOURL } = process.env;
    if (!MONGOURL) throw new Error("MONGOURL is not set");

    const conn = await mongoose.connect(process.env.MONGOURL);
    console.log("MONGODB CONNECTED:", conn.connection.host);
  } catch (error) {
    console.error("Error connection to MONGODB:", error);
    process.exit(1); // 1 status code means fail, 0 means success
  }
};
