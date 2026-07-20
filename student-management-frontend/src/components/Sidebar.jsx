import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Sidebar() {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="sidebar d-flex flex-column justify-content-between text-white p-3">
            <div>
                <h5 className="text-center mb-4 mt-2">SMS Portal</h5>
                <hr />
                <ul className="nav nav-pills flex-column mb-auto">
                    <li className="nav-item mb-2">
                        <NavLink to="/dashboard" className="nav-link d-flex align-items-center">
                            <span className="me-2">📊</span> Dashboard
                        </NavLink>
                    </li>
                    <li className="nav-item mb-2">
                        <NavLink to="/students" className="nav-link d-flex align-items-center">
                            <span className="me-2">🎓</span> Students
                        </NavLink>
                    </li>
                    <li className="nav-item mb-2">
                        <NavLink to="/profile" className="nav-link d-flex align-items-center">
                            <span className="me-2">👤</span> Profile
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div>
                <hr />
                <button className="btn btn-danger w-100 d-flex align-items-center justify-content-center pointer" onClick={handleLogout}>
                    <span className="me-2">🚪</span> Logout
                </button>
            </div>
        </div>
    );
}

export default Sidebar;