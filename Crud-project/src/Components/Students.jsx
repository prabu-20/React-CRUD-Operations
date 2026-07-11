import { useState,useEffect } from "react";
import axios from "axios";

function Student()
{
    const[student, setStudent]=useState([]);
    const[id, setId]=useState("");
    const[name, setName]=useState("");
    const[course, setCourse]=useState("");

    useEffect(()=>{
        getStudents();
    },[])

    function getStudents(){
        axios.get("http://localhost:8080/students")
        .then((response)=>{
            setStudent(response.data);
        }).catch((error)=>{
            console.log("data not found")
        })
    }

    function editStudent(student)
    {
        setId(student.id);
        setName(student.name);
        setCourse(student.course);
    }

    function addStudent()
    {
        axios.post("http://localhost:8080/students",{
            name:name,
            course:course
        })
        getStudents();
    }

    function updateStudent()
    {
        axios
        .put(`http://localhost:8080/students/${id}` ,{
               id:id,
               name:name,
               course:course ,
            }).then(()=>{
                getStudents("");
                setId("");
                setName("");
                setCourse("");
                
            }).catch((error)=>{
                console.log("Data Not Found")
            })
    }

    function deleteStudent(id)
    {
        axios.delete(`http://localhost:8080/students/${id}`)
        .then(()=>{
            getStudents();
        })
        .catch((error)=>{
            console.log("Data Not Deleted")
        })
    }

    return(
        <div style={{textAlign:"center"}}>
            <h1>DSU CRUD operation</h1>
            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>{
                setName(e.target.value);
            }}  /> <br /> <br />
            <input type="text" placeholder="Enter course" value={course} onChange={(e)=>{
                setCourse(e.target.value);
            }} /> <br /><br />
            <button onClick={addStudent}>Add Data</button>
            <button onClick={updateStudent}>Update data</button> <br /> <br />
            <table border="1" align="center" cellPadding="10">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
                </thead>
               
                <tbody>
                {student.map((student)=>(
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>
                                <button onClick={()=>editStudent(student)}>Edit</button>
                            </td>
                            <td>
                                <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                            </td>
                        </tr>
                        ))
                }
                </tbody>

            </table>
        </div>
    )
}

export default Student