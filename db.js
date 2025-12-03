const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://le758703_db_user:iM74WferM43cBioR@cluster0.gant8cv.mongodb.net/mySong_DB?appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
);

mongoose.connection.once("open", () => {
  console.log("MongoDB connected successfully.");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

module.exports = mongoose;
