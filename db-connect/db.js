const mongoose = require("mongoose");
exports.connect = async () => {
try {
    await mongoose.connect("mongodb://localhost:27017/UserDB");
    console.log("MongoDB Connected Successfully");
  } catch (e) {
    console.log("MoggoDB Connection Failed ");
  }
};