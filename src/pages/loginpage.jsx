import {useState} from "react";
import {Link} from "react-router-dom";
import {EyeOff,Eye} from "lucide-react";
import "./login.css";
function Loginpage(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("")
    const[showpassword,setShowpassword]=useState(false);
    const[error,setError]=useState("");
    const handlelogin=(e)=>{
        e.preventDefault()
        if(email !== "user@gmail.com" || password!== "12345"){
            setError("Invalid Email and Password");
        }
        else{
            setError("");
            alert("Login Successfull");
        }

    }
    return(
        <div className="login-container">
            <form className="login-form" onSubmit={handlelogin}>
            <h3>Welcome Back</h3>
            <div>
            <h2>Email</h2>
            <input
            type="email"
            placeholder="Please enter your email address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)} 
            required
            />
            </div>
            <div>
                <h2>Password</h2>
            <input 
            type={showpassword?"text":"password"}
            placeholder="Enter the password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)} 
            required
            />
            <button type="button"
            className="show-button" 
            onClick={()=>setShowpassword(!showpassword)}
             aria-label={showpassword ? "Hide  password" : "Show password"}
            >
                {showpassword? <EyeOff size={20}/>:<Eye size={20} />}
            </button>
            </div>
            <button type="Submit">Login</button>
            {error && <p>{error}</p>}
            <p>
            Not registered ? <Link to="/register">Register</Link>
            </p>
            </form>

        </div>
    );
}
export default Loginpage;