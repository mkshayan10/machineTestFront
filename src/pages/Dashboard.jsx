import { useEffect, useState } from "react";
import API from "../../api";

function Dashboard(){

 const [employees,setEmployees] = useState([]);
 const [editId,setEditId] = useState(null);

 const [name,setName] = useState("");
 const [age,setAge] = useState("");
 const [department,setDepartment] = useState("");
 const [email,setEmail] = useState("");
 const [phone,setPhone] = useState("");

 const getEmployees = async()=>{
  const res = await API.get("/employees");
  setEmployees(res.data);
 }

 useEffect(()=>{
  getEmployees();
 },[])

 const addEmployee = async()=>{

  await API.post("/employees",{
   name,
   age,
   department,
   email,
   phone
  });

  getEmployees();
 }

 const deleteEmployee = async(id)=>{
  await API.delete("/employees/"+id);
  getEmployees();
 }

 const editEmployee = (emp)=>{
  setEditId(emp._id)
  setName(emp.name)
  setAge(emp.age)
  setDepartment(emp.department)
  setEmail(emp.email)
  setPhone(emp.phone)
 }

 const updateEmployee = async()=>{

  await API.put("/employees/"+editId,{
   name,
   age,
   department,
   email,
   phone
  });

  setEditId(null)

  getEmployees()
 }
 return(
  <div>

   <h2>Add Employee</h2>

   <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
   <input placeholder="Age" value={age} onChange={(e)=>setAge(e.target.value)} />
   <input placeholder="Department" value={department} onChange={(e)=>setDepartment(e.target.value)} />
   <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
   <input placeholder="Phone" value={phone} onChange={(e)=>setPhone(e.target.value)} />

   {editId ? (
    <button onClick={updateEmployee}>Update Employee</button>
   ) : (
    <button onClick={addEmployee}>Add Employee</button>
   )}

   <h2>Employees</h2>

   <table border="1" cellPadding="10">

    <thead>
     <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Department</th>
      <th>Email</th>
      <th>Phone</th>
      <th>Actions</th>
     </tr>
    </thead>

    <tbody>

     {employees.map((emp)=>(
      <tr key={emp._id}>
       <td>{emp.name}</td>
       <td>{emp.age}</td>
       <td>{emp.department}</td>
       <td>{emp.email}</td>
       <td>{emp.phone}</td>
       <td>
        <button onClick={()=>editEmployee(emp)}>Edit</button>
        <button onClick={()=>deleteEmployee(emp._id)}>Delete</button>
       </td>
      </tr>
     ))}
    </tbody>
   </table>
  </div>
 )
}

export default Dashboard;