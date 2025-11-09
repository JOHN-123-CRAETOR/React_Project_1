 import React, {useState} from 'react';   


const Sales = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({email: "", password: ""});

    function validation(email){
        const emailRegex = /^\S+@\S+\.\S+$/;
        const phoneRegex = /^[0-9]{10}$/;
        return emailRegex.test(email) || phoneRegex.test(email)

        }

    function handleSubmit(e){
        e.preventDefault();
        const newError = {email: "", password: ""};
        let valid = true;

        if(!email.trim()){
            newError.email = "Email is required"
            valid = false
        }
        else if(!validation(email)){
            newError.email = "Enter a valid email or phone number";
            valid = false;
        }


        if(!password.trim()){
            newError.password = "Password is required";
            valid = false;
        }
        else if(password.length <= 8){
            newError.password = "Password must be at least 8 characters";
            valid = false;
        }

        setError(newError);

    } 


     


return(<div className="login-page">

    <div>
        <h1 className="p">Welcome back</h1>
    </div>
    <form onSubmit={handleSubmit}>
        <div>
            <label className="label">Email or phone number</label><br/>
            <input className="input" id="email" type="text" placeholder="Enter your email or phone number"
            value={email} onChange={(e) => setEmail(e.target.value)}/>
            <p className="validation-text">{error.email}</p>
        </div>
        <div>
            <label>Password</label><br/>
            <input className="input" id="password" type="password" placeholder="Enter your password" 
            value={password} onChange={error.password}/>
            <p className="validation-text">{error.password}</p>
        </div>
        <div className="forgot-password">
            <a href="">Forgot password</a>
        </div>
        <div >
            <button className="login-btn">Login</button>
        </div>
    </form>
 


       </div>);

      


}

export default Sales;