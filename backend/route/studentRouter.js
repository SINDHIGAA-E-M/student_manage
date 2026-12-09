import express from "express";
import { getStudents,addStudent, getStudentById,updateStudentById, deleteStudentById } from "../controllers/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { registerStudent,loginStudent} from "../controllers/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js"; 

const router = express.Router();
router.post("/",addStudent);
router.get("/",getStudents);
router.put("/:id",updateStudentById)
router.delete("/:id",deleteStudentById);
router.get("/:id",getStudentById);



// //router.get("/", getStudents);
// //router.post("/",  upload.single("file"),validateSchema,addStudent);
// router.post("/",authMiddleware,roleMiddleware("admin"),addStudent)
// router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);
// router.post("/register", registerStudent);
// router.post("/login",loginStudent);
// router.get("/profile",authMiddleware,getProfile);
// router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudentById)
// router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudentById);
// router.get("/:id", getStudentById);
// router.put("/:id", validateSchema,updateStudentById);
// router.delete("/:id", deleteStudentById);

// router.post("/upload", upload.single("file"), (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({ error: "No file uploaded" });
//     } 
//     else{
//         res.status(200).json({ message: "File uploaded successfully", file: req.file });
//     }
//    });          
export default router;