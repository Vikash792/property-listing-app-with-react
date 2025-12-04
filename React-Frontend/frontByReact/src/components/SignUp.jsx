import { useState } from "react"
import "./SignUp.css"
export default function SignUp() {
    let [data, setData] = useState({
        username: "",
        password: "",
        email: ""
    });

    function changeValue(event) {
        console.log(event.target.value)
        setData({
            ...data, [event.target.name]: event.target.value
        })
    }

    async function submitForm(event) {
        event.preventDefault();
          console.log("form is submitting")
          console.log(data);
        try {
          const response = await fetch('http://localhost:8080/signup',{
            method : "POST",
            headers: {
                'Content-Type': 'application/json', 
            },
            body :JSON.stringify(data),
        })

        if(response.ok){
            console.log("form submitted")
        }
        else{
            console.log(response.status,response.statusText)
        }
    }
    catch(err){
        console.log(err);
    }
    }

    return (
        <>
            <div className="Login">
                <h1>Signup</h1>
                <form onSubmit={submitForm}>
                    <label htmlFor="username">Username</label><br />
                    <input onChange={changeValue} value={data.username} id="username" type="text" placeholder="Enter username" name="username" /> <br />
                    <label htmlFor="email" >email</label> <br />
                    <input onChange={changeValue} value={data.email} name="email" placeholder="Enter your Email" ></input><br />
                    <label htmlFor="password">Password</label><br />
                    <input onChange={changeValue} value={data.password} id="password" type="password" placeholder="password" name="password" />  <br /><br />
                    <button type="submit">SignUp</button>
                </form>
            </div>
        </>
    )
}