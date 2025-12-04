
import { useState } from "react";
import "./NewListing.css";
import { useNavigate } from "react-router-dom";
export default function NewListing() {
  let [data, setdata] = useState({
     title : "",
     description : "",
     price : "",
     location : "",
     country : ""
  });

  let[isSubmiting, setIsSubmiting] = useState(false);

  let [imageFile,setImageFile] = useState(null);
  const navigate = useNavigate();

function changeValue(event){
    console.log(event.target.value)
    setdata((prevValue) =>{
        return {...prevValue, [event.target.name] : event.target.value}
    })
}
function NewImage(event) {
    console.log(event.target.files);
    // Store the actual File object (event.target.files[0]) in its own state
    setImageFile(event.target.files[0]);
  }
 async function submit(event){
    event.preventDefault();
   
   setIsSubmiting(true);

    // 🌟 3. Create a listing object for submission 🌟
    const listing = new FormData();

    // Append all text fields from data state
    listing.append("title", data.title);
    listing.append("description", data.description);
    listing.append("price", data.price);
    listing.append("location", data.location);
    listing.append("country", data.country);

    // Append the file if one was selected.
    // The key here ("image" in this case) MUST match the name expected by your server's upload endpoint.
    if (imageFile) {
      listing.append("image", imageFile);
    }

    // console.log(listing); // Note: Logging listing doesn't show content easily, but it's populated.
    console.log(`Form data prepared. Submitting...${listing}`);
    console.log(listing)
    console.log(data)
    try {
      const response = await fetch(`http://localhost:8080/alllisting`,{
        method: 'POST',
        // 🚨 IMPORTANT: When using formdata, DO NOT manually set 'Content-Type': 'application/json' or any 'Content-Type'.
        // The browser automatically sets the correct 'Content-Type: multipart/form-data' header, including the necessary boundary.
        body: listing, // Send the listing object
      });

      if (response.ok) {
        console.log("Form submitted successfully!");
        // Reset the form after success
        setdata({
          title: "",
          description: "",
          price: "",
          location: "",
          country: "",
        });
        setImageFile(null); // Clear the file state
        // Manually reset the file input element for a visual clear
        event.target.reset(); 
        alert("listing added");
        navigate("/alllisting")
       
      } else {
        console.error("Form submission failed:", response.status, response.statusText);
           setIsSubmiting(false);
      }
    } catch (error) {
      console.error("Network or fetch error:", error);
    }
    // setdata({
    //  title : "",
    //  description : "",
    //  price : "",
    //  location : "",
    //  country : ""
    // })
 }


    return (
        <>
            <div className='ListingForm'>
                <h2>Create data </h2>
                <form action="" onSubmit={submit} encType="multipart/form-data">
                    <div>
                        <label htmlFor="title">Title{data.title} </label> <br />
                        <input onChange={changeValue} value={data.title} type="text" id="title" placeholder='Enter a Title' name="title" />
                    </div> <br />
                    <div>
                        <label htmlFor="description">description</label> <br />
                        <textarea onChange={changeValue} value={data.description} type="text" id="description" placeholder='Add some Description' name="description" />
                    </div> <br />
                    <div>
                        <label htmlFor="Price">Price</label> <br />
                        <input onChange={changeValue} value={data.price} type="text" id="Price" placeholder='Enter the Price' name="price" />
                    </div> <br />
                    <div>
                        <label htmlFor="Image">Image</label> <br />
                        <input onChange={NewImage} type="file" id="Image" name="image" />
                    </div> <br />
                    <div className='place'>
                        <div>
                            <label htmlFor="location">Location</label> <br />
                            <input onChange={changeValue} value={data.location} className="locations" type="text" id="location" placeholder='Enter a location' name="location"/>
                        </div>
                        <div>
                            <label htmlFor="country">Country</label> <br />
                            <input onChange={changeValue} value={data.country} className="locations" type="text" id="country" placeholder='country' name="country"/>
                        </div>
                    </div> <br />
                  {isSubmiting?  <button type='submit' disabled>Adding...</button> :  <button type='submit'>Add</button>}
                   


                </form>
            </div>
        </>
    )
}