import { useState } from "react";
import { useEffect } from "react";

export default function GetUser() {
    let [currUser, setCurrUser] = useState(null);
    useEffect(() => {
        async function user() {
            const response = await fetch("http://localhost:8080/senduser",{
                 credentials: "include"
            })
            const user = await response.json();
            console.log(user)
            setCurrUser(user);
        }
        user();
    })

    return (
        <div>
           hello {currUser}
        </div>
    )
}