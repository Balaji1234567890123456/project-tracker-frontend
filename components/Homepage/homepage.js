import "./homepage.css";

const Homepage = () => {
  return (
    <div className="homepage">
      <h1 className="homepage-title">Welcome to Project Tracker</h1>
      <p className="homepage-subtitle">
        Manage your projects and tasks with ease
      </p>

      <div className="homepage-advantages">
        <h2 className="advantages-title">Why Use Project Tracker?</h2>
        <ul className="advantages-list">
          <li className="advantage-item">Stay organized with all projects in one place</li>
          <li className="advantage-item">Easily assign tasks to team members</li>
          <li className="advantage-item">Track deadlines and progress efficiently</li>
          <li className="advantage-item">Improve collaboration and productivity</li>
        </ul>
      </div>
    </div>
  );
};

export default Homepage;
