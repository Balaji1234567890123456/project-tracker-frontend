import { useState, useEffect } from "react"
import { Addproject } from "../addproject/addproject"
import "./admin-dashboard.css"
import {Link} from "react-router-dom"

export const AdminDashboard = () => {
  const [addTask, setAddTask] = useState(false)
  const [projects, setProjects] = useState([])
  const onClickDelete=async(id)=>{
    const url=`http://localhost:3005/delete/task/${id}`
    const options={
      method:"DELETE",
      headers:{
        "Content-Type":"application/json"
      }
    }
    const response=await fetch(url,options)
    try{
      if (response.ok){
        const output=await response.text()
        alert(output)
      }
      else{
        alert("Not Deleted")
      }
    }
    catch(e){
      console.error(e.message)
    }
  }

  useEffect(() => {
    const getProjects = async () => {
      const url = "http://localhost:3005/projects"
      const options = { method: "GET" }
      const response = await fetch(url, options)
      try {
        if (response.ok) {
          const output = await response.json()
          setProjects(output)
        } else {
          console.log("Not Fetched")
        }
      } catch (e) {
        console.log(e.message)
      }
    }
    getProjects()
  }, [])

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        <div className="table-wrapper">
          <table className="project-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Project Title</th>
                <th>Status</th>
                <th>Action</th>
                <th>Assignment</th>
                <th>Delete Task</th>
              </tr>
            </thead>
            <tbody>
              {(projects||[]).map((each, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="project-title">{each.project_title}</td>
                  <td className={`status ${each.project_status.toLowerCase()}`}>
                    {each.project_status}
                  </td>
                  <td>
                    <Link to={`/update/project/${each.project_id}`}>
                    <button className="update-btn">Update Status</button>
                    </Link>
                  </td>
                  <td>
                    <Link to="/assign/project" state={{projectId:each.project_id}}><button className="update-btn">Assign Task</button></Link>
                  </td>
                  <td><button className="update-btn" onClick={()=>onClickDelete(each.project_id)}>Delete Task</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="btn-wrapper">
          <button onClick={() => setAddTask(true)} className="add-btn">
            Add Task
          </button>
        </div>
      </div>
      <div className="form-container">{addTask && <Addproject setAddTask={setAddTask}/>}</div>
    </div>
  )
}
