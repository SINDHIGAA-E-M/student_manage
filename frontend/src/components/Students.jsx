import  { useState,useEffect } from 'react';
import {
    getStudents,addStudents,updateStudents,deleteStudents
} from "../services/StudentApi";


function Students(){
    const [students,setStudents]=useState([]);
     const [formData,setFormData]=useState({
        name:"",
        email:"",
        department:"",
        age:""
     });

     const [editId,setEditId]=useState(null);

     //fetch all students
     const fetchStudents=async ()=>{
        try{
            const data=await getStudents();
            setStudents(data);
        }catch(error){
            console.log("Error fetching students:",error);
        }
     };
     useEffect(()=>
{
    fetchStudents();
},[]);

// handle input changes
const handleChange=(e)=>{
    setFormData({
        ...formData,
        [e.target.name]:e.target.value
    });
};
    
const handleSubmit=async(e)=>{
    e.preventDefault();     

    try{
        const studentData={
            ...formData,
            age:Number(formData.age)
        };

        if(editId){
            await updateStudents(editId,studentData);
            alert("Student updated successfully");  
        } else{
            await addStudents(studentData);
            alert("Student Added Successfully");
        }
        setFormData({
            name:"",
            email:"",
            department:"",
            age:""
        });
        setEditId(null);
        fetchStudents();                
    }catch(error){          
        console.log(error);
        alert(error.response?.data?.message || "something went wrong");    
    }
    
};

const handleCancel=()=>{
    setFormData({
        name:"",
        email:"",
        department:"",
        age:""
    });
    setEditId(null);
};

const handleEdit=(student)=>{  
    setFormData({
        name:student.name,
        email:student.email,
        department:student.department,
        age:student.age
    });
    setEditId(student._id);
};

const handleDelete=async(id)=>{
    
        try{
            await deleteStudents(id);
            alert("Student deleted successfully");
            fetchStudents();
        }catch(error){
            console.log(error); 
            alert("error deleting student");
        }
    };

return(
    <div style={{padding: "30px"}}>
        <h1>Student Management System</h1>

        <h2>{editId ? "Update student":"Add Student"
}</h2>
<form onSubmit={handleSubmit}>
    <input
    type="text"
    name="name"
    placeholder="Enter Name"
    value={formData.name}
    onChange={handleChange}
    required
    />
    <br></br>

    <input
    type="email"
    name="email"
    placeholder="Enter Email"
    value={formData.email}
    onChange={handleChange}
    required
    />
    <br></br>

    <input
    type="text"
    name="department"
    placeholder="Enter Department"
    value={formData.department}
    onChange={handleChange}
    required
    />
    <br></br>

    <input
    type="number"
    name="age"
    placeholder="Enter Age"
    value={formData.age}
    onChange={handleChange}
    min="18"
    max="60"
    required
    />
    <br></br>
    <button type="submit">{editId ? "Update Student":"Add Student"}</button>

    {editId && (
        <button type="button" onClick={handleCancel}>
            Cancel
        </button>
    )}
</form>
<hr/>

 <h2>Student List </h2>

 <table border="1" cellPadding="10">
    <thead>
        <tr>    
            <th>Name  </th>
            <th>Email  </th>
            <th>Department  </th>
            <th>Age  </th>
            <th>Actions  </th>
            </tr>
    </thead>
    <tbody>
        {students.map((student) => (
            <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.age}</td>
                <td>
                    <button onClick={() => handleEdit(student)}>Edit</button>
                    <button onClick={() => handleDelete(student._id)}>Delete</button>
                </td>
            </tr>
        ))}
    </tbody>
</table>

</div>
);
    
}
     

export default Students;

// import axios from 'axios'

// const allowedDomain = "https://jsonplaceholder.typicode.com";

// const api = axios.create({
//     baseURL: allowedDomain
// })

// //domain whitelisting
// api.interceptors.request.use((config) => {
//     const url = new URL(config.url, config.baseURL)

//     if (url.origin !== allowedDomain) {
//         throw new Error("Request to unallowed domain blocked")
//     }

//     return config;
// });


// const Students = () => {
//     const [students, setStudents] = useState([]);
//     const [name, setName] = useState("");
//     const [email,setEmail] = useState("");

//     //get students
//     const getstudents = async () => {
//         try {
//             const response = await api.get("/users");
//             setStudents(response.data);
//         } catch (error) {
//             console.error("Error fetching students:", error);
//         }
//     };
//     //add students

//     const addStudent = async () => {
//         try {
//             const response = await api.post("/users", { name:name ,email:email
//             });
//             setStudents([...students, response.data]);
//             setName("");
//             setEmail("");
//         } catch (error) {
//             console.error("Error adding student:", error);
//         }
//     };

//     //update students
//     const updateStudent = async (id) => {
//         try {
//             const response = await api.put(`/users/${id}`, { name:name ,email:email
//             });
//              const updatedStudent = students.map(student => student.id === id ? response.data : student);
//              setStudents(updatedStudent);
//         } catch (error) {
//             console.error("Error updating student:", error);    
//         }   
//       };
//     return (
//         <div>
//            <h1 className="text-xl font-bold">STUDENT DATA</h1>
//             <button className="mt-3 bg-black text-white p-2 rounded" onClick={getstudents}>Get Students</button>
//             <br></br> 
//             <input
//                 type="text"
//                 placeholder="Enter name"
//                 value={name}
//                 onChange={(e)=>{setName(e.target.value)}}
//             />
//              <input
//                 type="text"
//                 placeholder="Enter email"
//                 value={email}
//                 onChange={(e)=>{setEmail(e.target.value)}}
//             />
            
//             <ul>
//                 {
//                     students.map((student, index) => (
//                         <li key={index}>{student.name} - {student.email}
//                         <br/>
//                         <button className="mt-2 bg-red-500 text-white p-1 rounded" onClick={() => setName(student.name) & setEmail(student.email)}>Edit</button>
//                         <br/>
//                         <button className="mt-2 bg-green-700 text-white p-1 rounded" onClick={() => updateStudent(student.id)}>Update</button>
//                         </li>
                        
                       
//                     )) 
//                 }
//             </ul>
//             <br/>
           
//              <button className="mt-3 bg-blue-500 text-white p-2 rounded" onClick={addStudent}>Add Student</button>
           
//         </div>
//     )
// }

//export default Students