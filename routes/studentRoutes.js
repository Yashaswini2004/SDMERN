const express=require("express");
const router=express.Router();
const{
    getStudents,
    getAllStudents,
    getStudentById,
    createStudent
}=require("../controllers/StudentController");
router.get("/",getStudents);
router.get("/all",getAllStudents);
router.get("/:id",getStudentById);
router.post("/",createStudent);
module.exports=router;