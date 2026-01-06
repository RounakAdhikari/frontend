import { faCheck, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../auth/authContext";
import "./Login.css";



//defining vaild username and password
const USER_REGEX = /^[a-zA-Z][a-zA-Z0-9_]{3,20}$/;
const PASSWORD_REGEX = /^[a-zA-Z][a-zA-Z0-9_-]{7,23}$/;


function Login() {
    
    const {user,setUser}=useContext(AuthContext)

    const userRef = useRef(); //to set focus on userinput when component loads

    const [username, setUsername] = useState('');
    const [validName, setValidName] = useState(false);

    const [pass, setPass] = useState('');
    const [validPass, setValidPass] = useState(false);

    const [errMsg, setErrMsg] = useState('');
    const [success, setSuccess] = useState(false);

    //for setting focus when component loads
    useEffect(() => {
        userRef.current.focus();
    }, [])

    //validate username
    useEffect(() => {
        const result = USER_REGEX.test(username);
        console.log(result);
        console.log(username);
        setValidName(result);
    }, [username])  //anytime the username state changes it checks for validation

    //validate password
    useEffect(() => {
        const result = PASSWORD_REGEX.test(pass);
        console.log(result);
        console.log(pass);
        setValidPass(result);

    }, [pass])  //anytime the pass state changes it checks for validation

    //sets the error message to null if username tries to change the fields
    useEffect(() => {
        setErrMsg('');
    }, [username, pass])

const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validName || !validPass) {
        setErrMsg("Please fix validation errors before submitting");
        return;
    }
    console.log(username, pass);
    try {
        const res = await axios.post(
        "http://localhost:5000/auth/login",
        { name:username, password:pass },
        { withCredentials: true }
        );
        setErrMsg(res.data.message);
        setUser(username);
    } 
    catch (err) {
        setErrMsg(err.response?.data?.message || err.message || "Error logging in");
    }
};


    return (
        <>
            {success ? (
                <div>
                    <p>Success!</p>
                </div>
            ) : (
                <div>
                    {/*changes className to errMsg if error exists else changes to no-errMsg for css*/}
                    <p className={errMsg ? "errMsg" : "hide"}>{errMsg}</p>
                    <h1>Login</h1>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">Username:<br/>

                            <span className={validName ? "valid" : "hide"}>
                                <FontAwesomeIcon icon={faCheck} />
                            </span>

                            <span className={validName || !username ? "hide" : "invalid"}>
                                <FontAwesomeIcon icon={faTimes} />
                            </span>

                        </label>

                        <input
                            type="text"
                            id="username"
                            ref={userRef}
                            autoComplete="off"
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <p className={username && !validName ? "instructions" : "no-instructions"}>
                            <FontAwesomeIcon icon={faInfoCircle} />
                            3 to 20 characters.<br />
                            Must begin with a letter.<br />
                            numbers,underscores allowed.
                        </p>


                        <label htmlFor="password">Password:<br/>

                            <span className={validPass ? "valid" : "hide"}>
                                <FontAwesomeIcon icon={faCheck} />
                            </span>

                            <span className={validPass || !pass ? "hide" : "invalid"}>
                                <FontAwesomeIcon icon={faTimes} />
                            </span>

                        </label>
                        <input
                            type="password"
                            id="password"
                            onChange={(e) => setPass(e.target.value)}
                            required
                        />
                        <p className={pass && !validPass ? "instructions" : "no-instructions"}>
                            <FontAwesomeIcon icon={faInfoCircle} />
                            8 to 24 characters.<br />
                            Must begin with letter<br />
                            numbers,underscores allowed.
                        </p>

                       
                        {validName && validPass &&(<button>Login</button>)}


                    </form>

                    <p>Not registered?<br />
                        <span className="router-link">Signup</span>
                    </p>
                </div>
            )}
        </>
    );
}
export default Login