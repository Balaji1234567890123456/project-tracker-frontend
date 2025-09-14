import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { FaUserAlt } from "react-icons/fa"
import "./user-page.css"
import { Mytasks } from "../mytasks/mytasks"

export const Userpage = () => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: ""
  })

  const token = Cookies.get("jwtToken")

  const getDetails = async () => {
    if (token) {
      const url = "http://localhost:3005/get/user"
      const options = { method: "GET" ,
        headers:{
            "Content-Type":"application/json",
            "Accept":"application/json",
            "Authorization":`Bearer ${token}`
        }
      }
      const response = await fetch(url, options)
      try {
        if (response.ok) {
          const output = await response.json()
          console.log(output)
          setUserDetails({
            name: output[0].user_name,
            email: output[0].email
          })
        } else {
          console.log("not fetched")
        }
      } catch (e) {
        console.log(e.message)
      }
    }
  }

  useEffect(() => {
    if (token) {
      getDetails()
    }
  }, [token])

  return (
  <div>
    <div className="user-page">
      {userDetails ? (
        <div className="user-card">
          <div className="user-icon-1">
            <FaUserAlt />
          </div>
          <h1 className="user-name">Name: {userDetails.name}</h1>
          <h2 className="user-email">Email: {userDetails.email}</h2>
        </div>
      ) : (
        <h1 className="user-no-data">No User Found</h1>
      )}
    </div>

    <h4 className="user-tasks-heading">My Tasks</h4>
    <Mytasks />
  </div>
)

}
