import { useState } from "react"
import "./addproject.css"

export const Addproject = ({setAddTask}) => {
  const [projectDetails, setProjectDetails] = useState({
    projectTitle: "",
    projectStatus: ""
  })

  const status = ["inComplete", "complete"]

  const onHandleSubmit = async (e) => {
    e.preventDefault()
    const url = "http://localhost:3005/add/projects"
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(projectDetails)
    }
    const response = await fetch(url, options)
    try {
      if (response.ok) {
        const output = await response.text()
        alert(output)
        setAddTask(false)
      } else {
        alert("Not Posted")
      }
    } catch (e) {
      console.log(e.message)
    }

  }

  const onChangeDetails = (e) => {
    setProjectDetails({
      ...projectDetails,
      [e.target.name]: e.target.value
    })
  }

  return (
    <form onSubmit={onHandleSubmit} className="addproject-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          name="projectTitle"
          placeholder="Enter Title"
          onChange={onChangeDetails}
          value={projectDetails.projectTitle}
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Status</label>
        <select
          name="projectStatus"
          onChange={onChangeDetails}
          value={projectDetails.projectStatus}
          className="form-select"
          required
        >
          <option value="" hidden disabled>
            Select Status
          </option>
          {status.map((each, index) => (
            <option key={index} value={each}>
              {each}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="submit-btn">
        Submit Task
      </button>
    </form>
  )
}
