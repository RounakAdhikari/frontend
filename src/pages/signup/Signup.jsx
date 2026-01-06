import { useState, useEffect, useRef } from "react"
import { faCheck, faTimes, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios"
import "./Signup.css"

//defining vaild username and password
const USER_REGEX = /^[a-zA-Z][a-zA-Z0-9_]{3,20}$/;
const PASSWORD_REGEX = /^[a-zA-Z][a-zA-Z0-9_-]{7,23}$/;

/**
 * Signup component for user registration
 * 
 * Manages the signup form with validation for username, password, and password confirmation.
 * Validates inputs against predefined regex patterns and provides real-time feedback to the user.
 * 
 * @component
 * @returns {React.ReactElement} A signup form with validation indicators and error messaging
 * 
 * @requires useRef - For focusing on username input on component mount
 * @requires useState - For managing form state (user, password, confirmPassword, validation states, error messages)
 * @requires useEffect - For handling validation logic and focus management
 * 
 * @state {string} user - The username input value
 * @state {boolean} validName - Whether the username passes validation
 * @state {string} pass - The password input value
 * @state {boolean} validPass - Whether the password passes validation
 * @state {string} matchPass - The password confirmation input value
 * @state {boolean} validMatchPass - Whether passwords match
 * @state {string} errMsg - Error message to display to user
 * @state {boolean} success - Whether signup was successful
 * 
 * @description
 * The component includes:
 * - Username validation (3-20 characters, must start with letter, allows numbers and underscores)
 * - Password validation (8-24 characters, must start with letter, allows numbers and underscores)
 * - Password confirmation matching
 * - Real-time validation feedback with check/times icons
 * - Inline instructions displayed when input is invalid
 * - Submit button only enabled when all validations pass
 * - Error message display that clears on field changes
 */
function Signup() {

    const userRef = useRef(); //to set focus on userinput when component loads

    const [user, setUser] = useState('');
    const [validName, setValidName] = useState(false);

    const [pass, setPass] = useState('');
    const [validPass, setValidPass] = useState(false);

    const [matchPass, setMatchPass] = useState('');
    const [validMatchPass, setValidMatchPass] = useState(false);

    const [errMsg, setErrMsg] = useState('');
    const [success, setSuccess] = useState(false);

    //for setting focus when component loads
    useEffect(() => {
        userRef.current.focus();
    }, [])

    //validate username
    useEffect(() => {
        const result = USER_REGEX.test(user);
        console.log(result);
        console.log(user);
        setValidName(result);
    }, [user])  //anytime the user state changes it checks for validation

    //validate password
    useEffect(() => {
        const result = PASSWORD_REGEX.test(pass);
        console.log(result);
        console.log(pass);
        setValidPass(result);
        const match = pass === matchPass;
        setValidMatchPass(match)

    }, [pass, matchPass])  //anytime the pass or matchPass state changes it checks for validation

    //sets the error message to null if user tries to change the fields
    useEffect(() => {
        setErrMsg('');
    }, [user, pass, matchPass])

const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validName || !validPass || !validMatchPass || !user || !pass || !matchPass) {
        setErrMsg("Please fix validation errors before submitting");
        return;
    }
    console.log(user, pass);
    try {
        const res = await axios.post(
        "http://localhost:5000/auth/signup",
        { name:user, password:pass },
        { withCredentials: true }
        );
        setErrMsg(res.data.message);
        setSuccess(true);
    } 
    catch (err) {
        setErrMsg(err.response?.data?.message || "Error signing up");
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
                    <h1>Signup</h1>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">Username:<br/>

                            <span className={validName ? "valid" : "hide"}>
                                <FontAwesomeIcon icon={faCheck} />
                            </span>

                            <span className={validName || !user ? "hide" : "invalid"}>
                                <FontAwesomeIcon icon={faTimes} />
                            </span>

                        </label>
                        {/*ref sets focus to input*/}
                        <input
                            type="text"
                            id="username"
                            ref={userRef}
                            autoComplete="off"
                            onChange={(e) => setUser(e.target.value)}
                            required
                        />
                        <p className={user && !validName ? "instructions" : "no-instructions"}>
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

                        <label htmlFor="match_password">Confirm Password:<br/>

                            <span className={validMatchPass && matchPass ? "valid" : "hide"}>
                                <FontAwesomeIcon icon={faCheck} />
                            </span>

                            <span className={validMatchPass || !matchPass ? "hide" : "invalid"}>
                                <FontAwesomeIcon icon={faTimes} />
                            </span>

                        </label>
                        <input
                            type="password"
                            id="match_password"
                            onChange={(e) => setMatchPass(e.target.value)}
                            required
                        />
                        <p className={matchPass && !validMatchPass ? "instructions" : "no-instructions"}>
                            <FontAwesomeIcon icon={faInfoCircle} />
                            Password has to match.<br />
                        </p>
                        {validName && validPass && validMatchPass &&(<button>Signup</button>)}


                    </form>

                    <p>Already registered?<br />
                        <span className="router-link">Login</span>
                    </p>
                </div>
            )}
        </>
    );
}
export default Signup