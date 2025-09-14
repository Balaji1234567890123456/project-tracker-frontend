import { FaUserAlt } from "react-icons/fa";
import "./header.css"; 
import {Link} from "react-router-dom"

export const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="link user-section">
      <h1 className="logo">Project Tracker</h1>
      </Link>
    
      <div className="user-section">
        <Link to="/sign/up" className="link user-section" >
        <FaUserAlt className="user-icon" />
        <p className="user-text">Hi User</p>
        </Link>
      </div>
      
    </header>
  );
};
