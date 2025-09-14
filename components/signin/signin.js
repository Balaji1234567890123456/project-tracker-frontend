import { useState ,useEffect} from "react";
import Cookies from "js-cookie";
import "./signin.css";
import {Link} from "react-router-dom"
import {jwtDecode} from "jwt-decode"
import {useNavigate} from "react-router-dom"


export const Signin = ({payLoadDetails,setPayLoadDetails}) => {
  const [userLoginDetails, setUserLoginDetails] = useState({
    email: "",
    password: ""
  });
  
  const navigate=useNavigate()
  

  const onChangeDetails = (e) => {
    setUserLoginDetails({ ...userLoginDetails, [e.target.name]: e.target.value });
  };

  const onSuccessfulToken = (data) => {
    Cookies.set("jwtToken", data.jwtToken, { expires: 1 });
    
    
  };
  const getJwtToken=(token)=>{
    // const token=Cookies.get("jwtToken")
    if(token){
      const decode=jwtDecode(token)
      setPayLoadDetails(decode)
      if (decode.role==="Admin"){
        navigate("/admin/dashboard")
      }
      if (decode.role==="Member"){
        navigate("/user/page")
      }
    }
  }
  // useEffect(()=>{
  //   const token=Cookies.get("jwtToken")
  //   if (token){
  //     getJwtToken()
  //   }
  // },[])

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    const url = "http://localhost:3005/user/login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(userLoginDetails)
    };

    const response=await fetch(url,options)
    try{
        if (response.ok){
            const output=await response.json()

            if (output.msg==="SuccessfullY Fetched"){
              // console.log(output,"o")
                onSuccessfulToken(output)
                getJwtToken(output.jwtToken)
            alert(output.msg)

            }
            else{
                alert("Something went wrong")
            }
        }
        else{
            alert("Not Fetched")

        }
    }
    catch(e){
        console.log(e.message)
    }
      
  };

  return (
    <div className="signin-container">
      <form className="signin-form" onSubmit={onHandleSubmit}>
        <h2 className="signin-title">Sign In</h2>

        <label className="signin-label">
          Email
          <input
            type="email"
            name="email"
            value={userLoginDetails.email}
            placeholder="Enter Email"
            required
            onChange={onChangeDetails}
            className="signin-input"
          />
        </label>

        <label className="signin-label">
          Password
          <input
            type="password"
            name="password"
            value={userLoginDetails.password}
            placeholder="Enter Password"
            required
            onChange={onChangeDetails}
            className="signin-input"
          />
        </label>

        <button type="submit" className="signin-button">
          Sign In
        </button>
        <p className="signin-extra">
          Not registered? <Link to="/sign/up" className="signin-link">Register</Link>
        </p>
      </form>
      
    </div>
  );
};
