import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import "./mytasks.css"

export const Mytasks = () => {
  const [tasksArray, setTasksArray] = useState([])
  const token = Cookies.get("jwtToken")

  useEffect(() => {
    if (token) {
      const getDetails = async () => {
        const url = "http://localhost:3005/get/tasks"
        const options = {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`
          }
        }
        const response = await fetch(url, options)
        try {
          if (response.ok) {
            const output = await response.json()
            setTasksArray(output)
          } else {
            console.error("Not Fetched")
          }
        } catch (e) {
          console.log(e.message)
        }
      }
      getDetails()
    }
  }, [token])

  return (
    <div className="tasks-page">
      <div className="tasks-container">
        <div className="table-wrapper">
          <table className="tasks-table">
            <thead className="tasks-header">
              <tr className="tasks-header-row">
                <th className="tasks-col tasks-col-serial">S.NO</th>
                <th className="tasks-col tasks-col-title">Project Title</th>
                <th className="tasks-col tasks-col-role">Role</th>
                <th className="tasks-col tasks-col-assigned">Assigned Date</th>
                <th className="tasks-col tasks-col-due">Due Date</th>
              </tr>
            </thead>
            <tbody className="tasks-body">
              {(tasksArray || []).map((each, index) => (
                <tr key={index} className="tasks-row">
                  <td className="tasks-cell tasks-col-serial">{index + 1}</td>
                  <td className="tasks-cell tasks-col-title">{each.project_title}</td>
                  <td className="tasks-cell tasks-col-role">{each.projectRole}</td>
                  <td className="tasks-cell tasks-col-assigned">{new Date(each.assigned_date).toISOString().split("T")[0]}</td>
                  <td className="tasks-cell tasks-col-due">{new Date(each.due_date).toISOString().split("T")[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
