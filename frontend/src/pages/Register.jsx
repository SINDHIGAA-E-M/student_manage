import {useState} from "react";
import {registerStudent} from "../services/studentApi";

function Register(){
    const [form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:""
    });

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await registerStudent(form);
            alert("Student registered successfully");
           
        } catch(error){
            alert(error.response?.data?.message || "Error registering student");
        }
    };

    return (
        <div>
            <h2>Register Student</h2>
            <form onSubmit={handleSubmit}>
                <input
                
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                
                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;