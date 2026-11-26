import {useState} from "react";
function Loginpage(){
    return(
        <div>
            <form>
            <h2>Welcome Back</h2>
            <input
            type="email"
            placeholder="Please enter your email address" />
            <input 
            type="password"
            placeholder="Enter the password" />
            <button onSubmit="sign-in">Login</button>
            </form>

        </div>
    )
}