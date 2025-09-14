import { useState, useEffect } from "react";
import "./user.css"

export const Users = ({assignProjectDetails,setAssignProjectDetails}) => {

  const [usersArray, setUsersArray] = useState([]);
  console.log(usersArray)
 const [role,setRole]=useState("")
  const onChangeRole=e=>{
    const userInArray=usersArray.find(each=>each.user_id===parseInt(e.target.id))

    let updatedArray
    if (userInArray){
        updatedArray=usersArray.map(each=>{
            if (each.user_id===userInArray.user_id){
                return {...each,projectRole:e.target.options[e.target.selectedIndex].textContent}
            }
            else{
                return each
            }
        })
        
    }
setUsersArray(updatedArray)
    
  }
  const onCheckBox=e=>{
    const alreadyAssignedMeans=assignProjectDetails.assignments.find(each=>each.userId===parseInt(e.target.value))
    let updatedAssignedList
    if (alreadyAssignedMeans){
        updatedAssignedList=assignProjectDetails.assignments.filter(each=>each.userId!==alreadyAssignedMeans.userId)
    }
    else{
        updatedAssignedList=[...assignProjectDetails.assignments,{userId:e.target.value,role:e.target.id}]
    }
    setAssignProjectDetails({
        ...assignProjectDetails,assignments:updatedAssignedList
    })
  }



  useEffect(() => {
    const getDetails = async () => {
      const url = "http://localhost:3005/users";
      const options = { method: "GET" };
      try {
        const response = await fetch(url, options);
        if (response.ok) {
          const output = await response.json();
          setUsersArray(output);
        } else {
          console.log("Not Fetched");
        }
      } catch (e) {
        console.log(e.message);
      }
    };
    getDetails();
  }, []);
  // roles.js
const roles = [
  "frontend",
  "backend",
  "fullstack",
  "tester",
  "project manager",
  "devops",
  "designer"
];


  return (
    <div className="users-container">
      <h2 className="users-heading">Users</h2>
      <div className="users-table-wrapper">
        <table className="users-table">
          <thead className="users-thead">
            <tr>
              <th className="users-th">S.No</th>
              <th className="users-th">Action</th>
              <th className="users-th">Name</th>
              <th className="users-th">Email</th>
              <th className="users-th">Role</th>
              <th className="users-th">Selected Role</th>
            </tr>
          </thead>
          <tbody className="users-tbody">
            {(usersArray || []).map((each, index) => (
              <tr key={each.user_id} className="users-tr">
                <td className="users-td">{index + 1}</td>
                <td className="users-td">
                  <input type="checkbox" value={each.user_id} className="users-checkbox" id={each.projectRole} onChange={onCheckBox}/>
                </td>
                <td className="users-td">{each.user_name}</td>
                <td className="users-td">{each.email}</td>
                <td className="users-td">
                    <select value={role} onChange={onChangeRole} id={each.user_id}>
                        {
                            roles.map(each=><option >{each}</option>)
                        }
                    </select>
                    </td>
                    {each.projectRole&&(<td>{each.projectRole}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
