const express = require("express");
const cors = require("cors");
const database = require("./db-connect/db");
const basicRoutes = require("./routes/basic-routes");
let port=21000;
const app = express();
database.connect();
app.use(cors());
app.use(express.json());
app.use("/api/v1/User", basicRoutes);
app.use(
  cors({
    origin: "*",
    credientials: true,
  })
);
app.get("/", (req, res) => {
  return {
    success: true,
    message: "Port is running",
  };
});

app.listen(port, async()=>{
    console.log(`App is running on the port ${port}`);
});