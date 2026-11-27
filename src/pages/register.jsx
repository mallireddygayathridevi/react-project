import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./register.css";

function Register() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmpassword] = useState("");
  const [phonenumber, setPhonenumber] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showpassword, setShowpassword] = useState(false);
  const [showconfirmpassword, setShowconfirmpassword] = useState(false);

  const handleregister = (e) => {
    e.preventDefault();

    if (firstname.trim() === "" || lastname.trim() === "") {
      setError("Enter valid names");
      setSuccess("");
    }
    else if (phonenumber.trim() === "") {
      setError("Enter valid phone number");
      setSuccess("");
    }
    else if (email.trim() === "") {
      setError("Enter valid email");
      setSuccess("");
    }
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(password)) {
      setError("Password must be at least 8 characters and contain uppercase, lowercase, numbers and special characters");
      setSuccess("");
    }
    else if (password !== confirmpassword) {
      setError("Passwords do not match");
      setSuccess("");
    }
    else {
      setError("");
      setSuccess("Registration Successful");
    }
  };

  return (
    <div className="register-container">

      <form className="register-form" onSubmit={handleregister}>

        <h2>Registration Form</h2>

        <div className="register-input-group">

          <label>First Name</label>
          <input
            type="text"
            placeholder="Enter your firstname"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
          />
          </div>
          <div className="register-input-group">

          <label>Last Name</label>
          <input
            type="text"
            placeholder="Enter your lastname"
            value={lastname}
            onChange={(e) => setlastname(e.target.value)}
            required
          />
          </div>
          <div className="register-input-group">

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          </div>
          <div className="register-input-group">

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your mobile number"
            value={phonenumber}
            onChange={(e) => setPhonenumber(e.target.value)}
            required
          />
          </div>
          <div className="register-input-group">

          <label>Password</label>
          <div className="password-container">
            <input
              type={showpassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
        

            <button
              type="button"
              className="eye-button"
              onClick={() => setShowpassword(!showpassword)}
              aria-label={showpassword ? "Hide password" : "Show password"}
            >
              {showpassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          </div>
          <div className="register-input-group">

          <label>Confirm Password</label>
          <div className="password-container">
            <input
              type={showconfirmpassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmpassword}
              onChange={(e) => setConfirmpassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="eye-button"
              onClick={() => setShowconfirmpassword(!showconfirmpassword)}
              aria-label={showconfirmpassword ? "Hide confirm password" : "Show confirm password"}
            >
              {showconfirmpassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

        </div>

        {error && <p className="error-message">{error}</p>}

        {success && <p className="success-message">{success}</p>}

        <button type="submit">Register</button>

        <p>
          Already registered? <Link to="/">Login</Link>
        </p>

      </form>

    </div>
  );
}

export default Register;