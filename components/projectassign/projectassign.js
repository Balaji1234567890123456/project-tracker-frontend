import { useState } from "react"
import { Users } from "../Users/user"
import { useLocation } from "react-router-dom"
import "./projectassign.css"

export const ProjectAssign = () => {
    const location = useLocation()
    const project = location.state?.projectId || ""
    const [assignProjectDetails, setAssignProjectDetails] = useState({
        projectId: project,
        assignments: [],
        dueDate: ""
    })

    const onChangeDate = e => {
        setAssignProjectDetails({ ...assignProjectDetails, dueDate: e.target.value })
    }

    const onClickSubmit = async (e) => {
        e.preventDefault()
        const url = "http://localhost:3005/assign/projects"
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(assignProjectDetails)
        }
        const response = await fetch(url, options)
        try {
            if (response.ok) {
                const output = await response.text()
                alert(output)
            } else {
                alert("Not Posted")
            }
        } catch (e) {
            console.log(e.message)
        }
    }

    return (
        <div className="project-assign-container">
            <h2 className="project-assign-heading">Assign Project</h2>
            
            <Users 
                setAssignProjectDetails={setAssignProjectDetails} 
                assignProjectDetails={assignProjectDetails} 
            />

            <form className="project-assign-form" onSubmit={onClickSubmit}>
                <label className="project-assign-label">
                    Due Date:
                    <input 
                        type="date" 
                        className="project-assign-input" 
                        onChange={onChangeDate} 
                        value={assignProjectDetails.dueDate}
                    />
                </label>
                <button className="project-assign-btn">Submit</button>
            </form>
        </div>
    )
}
