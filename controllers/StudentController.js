const Student=require("../Models/Students");
const createStudent=async(req,res)=>{
    try{
        const student=await Student.create(req.body);
        res.status(201).json({
            message:"Student created successfully",
            data:student
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};
const getStudents=async (req,res)=>{
   try{
     const students=await Student.find();
     return res.status(200).json({
        success:true,
        count:students.length,
        data:students
     });
   }
   catch(err){
   return res.status(500).json({
        success:false,
        message:err.message
    })
   }
};
const getAllStudents=(req,res)=>{
    res.send("All Students");
};
const getStudentById=(req,res)=>{
    res.send(`Student ID:${req.params.id}`);
};
module.exports={
    getStudents,
    getAllStudents,
    getStudentById,
    createStudent
}