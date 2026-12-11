import request from "supertest";
import bcrypt from "bcrypt";
import app from "../app.js";
import Student from "../model/Student.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Maintain authentication cookies
const agent = request.agent(app);

// Admin test account
const testAdmin = {
    name: "Test Admin",
    email: "admin@test.com",
    password: "admin123456"
};

// Connect to database
beforeAll(async () => {
    await connectTestDB();
}, 50000);

// Clear database, create admin and login before each test
beforeEach(async () => {

    await clearTestDB();

    // Create admin
    const hashedPassword = await bcrypt.hash(
        testAdmin.password,
        10
    );

    await Student.create({
        name: testAdmin.name,
        email: testAdmin.email,
        password: hashedPassword,
        department: "CSBS",
        age: 25,
        role: "admin"
    });

    // Login as admin
    const login = await agent
        .post("/api/students/login")
        .send({
            email: testAdmin.email,
            password: testAdmin.password
        });

    console.log("Login Status:", login.status);

    expect(login.status).toBe(200);

});

// Disconnect database
afterAll(async () => {
    await closeTestDB();
}, 10000);


describe("Student API Testing", () => {

    // Test 1: GET Students
    test("GET students", async () => {

        const response = await agent
            .get("/api/students");

        expect(response.statusCode).toBe(200);

    });


    // Test 2: POST Student
    test("POST student", async () => {

        const newStudent = {
            name: "Pratho",
            email: "pratho@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await agent
            .post("/api/students")
            .send(newStudent);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("Student created successfully");

    });


    // Test 3: PUT Student
    test("PUT student", async () => {

        const newStudent = {
            name: "Pratho",
            email: "pratho@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Create student
        const createResponse = await agent
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        const updatedStudent = {
            name: "Sri",
            email: "sri@gmail.com",
            department: "CSBS",
            age: 32,
            password: "password",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Update student
        const response = await agent
            .put(`/api/students/${studentId}`)
            .send(updatedStudent);

        expect(response.statusCode).toBe(201);

    });


    // Test 4: DELETE Student
    test("DELETE student", async () => {

        const newStudent = {
            name: "Pratho",
            email: "pratho@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Create student
        const createResponse = await agent
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        // Delete student
        const response = await agent
            .delete(`/api/students/${studentId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Student deleted successfully");

    });

});