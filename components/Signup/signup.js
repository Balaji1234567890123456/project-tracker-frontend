import { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";

export const Signup = () => {
  const [userDetails, setUserDetails] = useState({
    userName: "",
    email: "",
    password: "",
    role: ""
  });

  const roles = ["Member", "Admin"];

  const onChangeDetails = e => {
    setUserDetails({
      ...userDetails,
      [e.target.name]: e.target.value
    });
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    const url = "http://localhost:3005/user/registration";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(userDetails)
    };
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        const output = await response.text();
        alert(output);
      } else {
        alert("Not Registered! Please try again");
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={onHandleSubmit}>
        <h2 className="form-title">Sign Up</h2>

        <label className="form-label">
          Name
          <input
            name="userName"
            type="text"
            placeholder="Enter Name"
            required
            value={userDetails.userName}
            onChange={onChangeDetails}
            className="input-field"
          />
        </label>

        <label className="form-label">
          Email
          <input
            name="email"
            type="email"
            placeholder="Enter Email"
            required
            value={userDetails.email}
            onChange={onChangeDetails}
            className="input-field"
          />
        </label>

        <label className="form-label">
          Password
          <input
            name="password"
            type="password"
            placeholder="Enter Password"
            required
            value={userDetails.password}
            onChange={onChangeDetails}
            className="input-field"
          />
        </label>

        <label className="form-label">
          Role
          <select
            name="role"
            value={userDetails.role}
            onChange={onChangeDetails}
            className="select-field"
          >
            <option value="" disabled hidden>
              Select Role
            </option>
            {roles.map(role => (
              <option key={role} >
                {role}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="form-button">
          Register
        </button>

        <p className="signin-text">
          Already signed up? <Link to="/sign/in" className="signin-link">Sign In</Link>
        </p>
      </form>
    </div>
  );
};
