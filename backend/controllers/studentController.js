import Student from '../model/Student.js';
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";


// GET ALL STUDENTS
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        logger.info("All students fetched");

        res.status(200).json(students);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// ADD STUDENT
export const addStudent = async (req, res) => {
    try {

        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: await bcrypt.hash(req.body.password, 10),
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });

        logger.info("Student added", {
            studentId: student._id
        });

        if (!student) {
            return res.status(400).json({
                message: "Student not created"
            });
        }

        return res.status(201).json({
            message: "Student created successfully",
            student: student
        });

    } catch (err) {

        logger.error("Error adding student", {
            error: err.message,
            email: req.body.email
        });

        res.status(500).json({
            message: err.message
        });
    }
};


// GET STUDENT BY ID
export const getStudentById = async (req, res) => {
    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


// UPDATE STUDENT BY ID
export const updateStudentById = async (req, res) => {
    try {

        const updateData = { ...req.body };

        // Hash password if it is being updated
        if (updateData.password) {
            updateData.password = await bcrypt.hash(
                updateData.password,
                10
            );
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student updated", {
            studentId: student._id
        });

        return res.status(201).json(student);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });
    }
};


// DELETE STUDENT BY ID
export const deleteStudentById = async (req, res) => {
    try {

        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student deleted", {
            studentId: student._id
        });

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });
    }
};


// REGISTER STUDENT
export const registerStudent = async (req, res) => {
    try {

        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"
        });

        logger.info("Student registered", {
            studentId: student._id
        });

        res.status(201).json({
            message: "Student registered successfully",
            student
        });

    } catch (err) {

        res.status(400).json({
            message: err.message
        });
    }
};


// LOGIN STUDENT
export const loginStudent = async (req, res) => {
    try {

        const student = await Student.findOne({
            email: req.body.email
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(
            req.body.password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        logger.info("Student logged in", {
            studentId: student._id,
            email: student.email
        });

        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {

        console.log("Login error:", error);

        return res.status(500).json({
            message: "internal server error"
        });
    }
};


// GET STUDENT PROFILE
export const getProfile = async (req, res) => {
    try {

        const student = await Student.findById(
            req.user.id
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};