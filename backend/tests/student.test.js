
//import request from "supertest";
//import app from "../app.js";
// import mongoose from "mongoose";
// import connectDB from "../config/db.js";
// import dotenv from "dotenv";
// dotenv.config();

// const agent = request.agent(app);
// let studentId;
// const testStudent = {
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"Computer Science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };
// beforeAll(async () => {
//     await connectDB();
//     const login =await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json;charset=utf-8")
//     .send({email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });
//     console.log("Login status:",login.status);
//     console.log("Login response:",login.body);

//     expert(login.status).toBe(200);
// },30000);

// afterAll(async() =>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD testing",() => {
//     test("POST - Add student",async () => {    
//     const response = await agent
//     .post("/api/students")
//     .send(testStudent);   
    
//  expect(response.status).toBe(201);
//  expect(response.body.message).toBe("Student created")
//  studentId=response.body.student._Id;
// })
// })


// // beforeAll(async () =>{
// //     await connectDB();
// // }, 15000);
// // afterAll(async () => {
// //     await mongoose.disconnect();
// // });


// // describe("Student API Testing",() =>{
// //     test("GET/api/student should return success",async () => {
// //         const response = await request(app).get("/api/student")
// //         expect(response.status).toBe(200);
// //         expect(response.body.message).toBe("Hello, Students!");
// //     });
// //     // test("GET/api/students should return 401",async()=>{
// //     //     const response = await request(app).get("/api/students");
// //     //     expect(response.status).toBe(401);
// //     // });
// // });

import request from "supertest";
 import app from "../app.js";
 import {
    connectTestDB,
    clearTestDB,
    closeTestDB
 }from "./setup.js";

 beforeAll(async()=>{await connectTestDB();});
 beforeEach(async()=>{await clearTestDB();});
 afterAll(async ()=>{await closeTestDB();});

 describe("Student API Testing", ()=>{
    test("GET students", async()=>{
        const response= await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
    });
    // test case 2
    test("POST Student", async()=>{
        const newStudent={
            name:"Viyanjana",
            email:"viyanjana@gmail.com",
            department:"CSBS",
            age:19,
            password:"viyanjana123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response= await request(app)
        .post("/api/students")
        .send(newStudent);
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created")
    })
    //test 3
    test("PUT Student", async()=>{
        const newStudent={
            name:"Viyanjana",
            email:"viyanjana@gmail.com",
            department:"CSBS",
            age:19,
            password:"viyanjana123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response= await request(app)
        .post("/api/students")
        .send(newStudent);
        let studentId = response.body.student._id;
        const updateStudent = {
             name:"shailu",
            email:"shailu@gmail.com",
            department:"CSBS",
            age:19,
            password:"viyanjana123",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
            
        }
        //update student
        const respons = await request(app)
        .put(`/api/students/${studentId}`)
        .send(updateStudent);

        expect(respons.statusCode).toBe(200);
        
    });
    // Test 4: DELETE Student
test("DELETE Student", async () => {
    const newStudent = {
        name: "Viyanjana",
        email: "viyanjana@gmail.com",
        department: "CSBS",
        age: 19,
        password: "viyanjana123",
        imageUrl: "http://example.com/image.jpg",
        imagePublicId: "image123"
    };

    // Create student
    const createResponse = await request(app)
        .post("/api/students")
        .send(newStudent);

    let studentId = createResponse.body.student._id;

    // Delete student
    const response = await request(app)
        .delete(`/api/students/${studentId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Student deleted successfully");
});
});