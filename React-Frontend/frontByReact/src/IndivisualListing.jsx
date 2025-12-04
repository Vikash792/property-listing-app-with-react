import { useEffect, useState } from "react";
import { Navigate, useParams } from 'react-router-dom';

import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { NavLink } from "react-router-dom";

import "./Indivisuallisting.css"

export default function IndivisualListing() {
    let [listing, setListing] = useState()
    const params = useParams();
    const navigate = useNavigate();
    useEffect(() => {
        async function show() {
            console.log(params.id)
            let response = await fetch(`http://localhost:8080/alllisting/${params.id}`)
            let data = await response.json();
            console.log(data);
            setListing(data)
        }
        show()
    }, [])
 
    function deleteListing(event){
     async function sendDeleteReq(){
          const response = await fetch(`http://localhost:8080/alllisting/${params.id}`, {
            method: 'DELETE', // 🎯 The key difference: specify the DELETE method
            // DELETE requests usually don't send a body, but you might need headers
            // headers: {
            //     // If your server requires authentication, include the token here
            //     'Authorization': 'Bearer YOUR_TOKEN_HERE', 
            // },
        });
      }
      sendDeleteReq();
        console.log("deleted")
       navigate('/alllisting')
       console.log("deleted")
    }
    return (
        <>
            {listing ?
                <div className="listing">
                    <h3>HEllo</h3>
                    <Card className="Card" sx={{ width: 555 }}>
                        <CardMedia
                            sx={{ height: 240 }}
                            image={listing.image.url}
                            title="green iguana"
                        />
                        <CardContent>

                            <Typography gutterBottom variant="h5" component="div">
                                {listing.title}
                            </Typography>

                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                <b> Owner </b> : {listing.owner.username} <br />
                                <b>&#x20B9;  {listing.price.toLocaleString("en-IN")} /night</b> <br />
                                <br />
                                <li>{listing.description}</li> <br></br>

                                <li> <b>{listing.location}, {listing.country}</b></li>


                            </Typography>
                        </CardContent>
                        <CardActions className="buttonDiv">
                            <NavLink to={`http://localhost:5173/alllisting/${listing._id}/edit`}>
                                <Button variant="contained" size="small">Edit</Button>
                            </NavLink>
                            <Button onClick={deleteListing} variant="contained" color="error" size="small">Delete</Button>
                        </CardActions>
                    </Card>
                </div>
                : ""}

        </>
    )
}