import { useState } from "react"
import "./Login.css"
import { useNavigate } from "react-router-dom";
export default function Login() {
    let [data,setData] = useState({
        username : "",
        password : ""
    });
   const navigate = useNavigate();
   
   function changeValue(event){
      console.log(event.target.value)
      setData({
        ...data,[event.target.name] : event.target.value
      })
   }
  
  async function submitForm(event){
      event.preventDefault();

      const response = await fetch('http://localhost:8080/login',{
            method : "POST",
            headers: {
                'Content-Type': 'application/json', 
            },
            body :JSON.stringify(data),

  })
  if(response.ok){
      navigate("/alllisting");
  }
  else{
    console.log(response.status,response.statusText)
  }
 
   }

    return (
        <>
            <div className="Login">
                <h1>Login</h1>
                <form action="" onSubmit={submitForm}>
                    <label htmlFor="username">Username</label><br />
                    <input onChange={changeValue} value={data.username} id="username" type="text" placeholder="Enter username" name="username"/> <br />
                    <label htmlFor="password">Password</label><br />
                    <input onChange={changeValue} value={data.password} id="password" type="password" placeholder="password" name="password" />  <br /><br />
                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}