import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/api";

const Navbar = () => {
  // Check if the user is authenticated and has specific roles using the apiService methods.
  const isAdmin = apiService.isAdmin();
  const isAuthenticated = apiService.isAuthenticated();
  const isAuditor = apiService.isAuditor();

  // State to manage the visibility of the modal.
  // Initialized to false, meaning the modal is hidden by default. if user clicked on the "Login" button, the modal will be shown.
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); // Hook from react-router-dom to programmatically navigate to different routes.

  const handleLogout = () => {
    setShowModal(true); // Show the modal when the user clicks on the "Logout" button.
  };

  const confirmLogout = () => {
    apiService.logout();
    setShowModal(false); // Hide the modal after confirming logout.
    navigate("/login");
  };

  const cancelLogout = () => {
    setShowModal(false); // Hide the modal if the user cancels the logout action.
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="navbar-container">
        <Link to={"/"} className="navbar-logo">
          Rio Campo Bank
        </Link>

        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/home" className="navbar-link">
              Home
            </Link>
          </li>
          {isAuthenticated ? (
            <>
              <li className="navbar-item">
                <Link to="/profile" className="navbar-link">
                  Profile
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/transfer" className="navbar-link">
                  Transfer
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/transactions" className="navbar-link">
                  Transactions
                </Link>
              </li>

              {(isAdmin || isAuditor) && (
                <li className="navbar-item">
                  <Link to="/auditor-dashboard" className="navbar-link">
                    Auditor Dashboard
                  </Link>
                </li>
              )}
              <li className="navbar-item">
                <button
                  className="navbar-link logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="navbar-item">
                <Link to="/login" className="navbar-link">
                  Login
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/register" className="navbar-link">
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <p>Are you sure you want to logout?</p>
            <div className="modal-actions">
              <button onClick={confirmLogout} className="btn-confirm">
                Yes
              </button>
              <button onClick={cancelLogout} className="btn-cancel">
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
