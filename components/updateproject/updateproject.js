import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import "./updateproject.css"

export const UpdateProject = () => {
  const [projectsArray, setProjectsArray] = useState({
    projectTitle: "",
    projectStatus: ""
  })
  const params = useParams()
  const { id } = params

  const status = ["inComplete", "complete"]

  const handleSubmit = async (e) => {
    e.preventDefault()
    const url = `http://localhost:3005/update/project/${id}`
    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(projectsArray)
    }
    const response = await fetch(url, options)
    try {
      if (response.ok) {
        const output = await response.text()
        if (output === "Successfully Updated") {
          alert(output)
        } else {
          alert("Not Updated")
        }
      } else {
        console.error("Not Updated")
      }
    } catch (e) {
      console.log(e.message)
    }
  }

  const onChangeDetails = (e) => {
    setProjectsArray({
      ...projectsArray,
      [e.target.name]: e.target.value
    })
  }

  useEffect(() => {
    const getDetails = async () => {
      const url = `http://localhost:3005/get/project/${id}`
      const options = { method: "GET" }
      const response = await fetch(url, options)
      try {
        if (response.ok) {
          const output = await response.json()
          setProjectsArray({
            projectTitle: output[0].project_title,
            projectStatus: output[0].project_status
          })
        } else {
          console.log("Not Fetched")
        }
      } catch (e) {
        console.error(e.message)
      }
    }
    getDetails()
  }, [id])

  return (
    <div className="update-page">
      <form onSubmit={handleSubmit} className="update-form">
        <h2 className="update-heading">Update Project</h2>

        <div className="form-group">
          <label className="form-label">Title:</label>
          <input
            type="text"
            value={projectsArray.projectTitle}
            name="projectTitle"
            onChange={onChangeDetails}
            className="form-input"
            placeholder="Enter project title"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Status:</label>
          <select
            value={projectsArray.projectStatus}
            name="projectStatus"
            onChange={onChangeDetails}
            className="form-select"
          >
            {status.map((each, i) => (
              <option key={i} value={each}>
                {each}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="form-button">
          Submit
        </button>
      </form>
    </div>
  )
}
