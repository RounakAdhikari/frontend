import { useContext } from "react";
import { Link } from "react-router-dom"; // make sure it's react-router-dom
import { AuthContext } from "../auth/authContext";

//re renders for logout because logout is defined in authcontex and sets setuser to null causing rerender
//re renders for login for same reason

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav>
            <div className="logo-container">
                <p>LOGO</p>
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                {!user && (
                    <>
                        <Link to="/signup">Signup</Link>
                        <Link to="/login">Login</Link>
                    </>
                )}
                {user && (
                    <>
                        <button onClick={logout}>Logout</button>
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/stocks">Stocks</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
