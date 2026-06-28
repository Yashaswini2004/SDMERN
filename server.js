const express=require("express");
const connectDB=require("./config/db");
const app=express();
connectDB();
app.use(express.json());
const PORT=3000;
const studentRoutes=require("./routes/studentRoutes");
app.get("/",(req,res)=>{
    res.send("Welcome to student API");
});
app.use("/student",studentRoutes);
app.listen(PORT,()=>{
    console.log(`Server is ruuning on http://localhost:${PORT}`);
});