import { useEffect, useState } from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./Alllisting.css"
import { NavLink } from "react-router-dom";
export default function Alllisting({indivisualListing, setIndivisualListing}) {

  let [Alllisting, setAlllisting] = useState([])


  useEffect(() => {
    async function ListingData() {
      let data = await fetch("http://localhost:8080/alllisting")
      let result = await data.json();
      console.log(result)
      setAlllisting(result)
    }
    ListingData();
  }, [])

  

  return (
    <>
      <h1>Alllisting</h1>
      <div  className="Alllisting">
        {Alllisting.map((listing) => (
          <NavLink key={listing._id} to={`http://localhost:5173/alllisting/${listing._id}`}>
            <Card className="card" sx={{ maxWidth: 400 }}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  height="250"
                  image={listing.image.url}
                  alt="green iguana"
                />
                <CardContent >
                  <Typography gutterBottom variant="h5" component="div">
                    {listing.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    <b>&#x20B9; {listing.price.toLocaleString("en-IN")} /Night </b>
                    <br />
                    {listing.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </NavLink>
        ))}

      </div>
    </>
  )
}