import { memo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { NumericFormat } from 'react-number-format';
import OutlinedInput from '@mui/material/OutlinedInput';
import "./EditListing.css"
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});
const EditListing = () => {
    const params = useParams()
    let [listing, setListing] = useState()
    let [newImage, setNewImage] = useState("")

    useEffect(() => {
        async function find() {
            let response = await fetch(`http://localhost:8080/alllisting/${params.id}/edit`)
            let data = await response.json();
            console.log(data);

            setListing(data);
        }
        find()
    }, [])

    // function changeListing(event) {
    //     console.log(event.target);
    //     setListing((prevListing) => {
    //        const updatedListingObject = {
    //          ...prevListing, [event.target.name]: event.target.value 
    //        }
    //         return [ updatedListingObject, prevListing[1]]
    //     })
    // }

    function changeListing(event) {
        console.log(event.target);
 
        setListing((prevListing) => {
            return { ...prevListing, [event.target.name]: event.target.value,  }
        })
    }
  
    function handleImageChange(event){
        console.log(event.target.files[0]);
        setNewImage(event.target.files[0])
    }

    async function submitForm(event) {
        event.preventDefault();
        console.log("form submitted")
       const response = await fetch(`http://localhost:8080/alllistings/${params.id}`, {
            method: 'PUT', // or 'PATCH'
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(listing),
        })
        console.log(listing);
        console.log(newImage)
    }
    return (
        <div>
            {listing ?
                <div >
                    <h2>EditListing</h2>
                    <h3>Listing id : {listing._id}</h3>

                    <Box
                        className='EditForm'
                        component="form"
                        sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
                        noValidate
                        autoComplete="off"
                        onSubmit={submitForm}
                    >
                        <TextField
                            className='TextField'
                            onChange={changeListing}
                            value={listing.title}
                            label="Title"
                            variant="outlined"
                            name='title'>
                        </TextField>

                        <TextField
                            onChange={changeListing}
                            id="Description"
                            label="Description"
                            multiline
                            rows={4}
                            value={listing.description}
                            name='description'
                        />
                        <NumericFormat

                            value={listing.price}
                            onChange={changeListing}
                            customInput={TextField}
                            thousandSeparator
                            valueIsNumericString
                            prefix='&#x20B9;'
                            variant="standard"
                            label="Enter Price"
                            name='price'
                        />
                        <div className='FormLocation'>
                            <TextField
                                fullWidth
                                className='TextField'
                                onChange={changeListing}
                                value={listing.location}
                                label="City"
                                variant="outlined"
                                margin="normal"
                                name='location'
                            >
                            </TextField>
                            <TextField
                                fullWidth
                                className='TextField'
                                onChange={changeListing}
                                value={listing.country}
                                label="Country"
                                variant="outlined"
                                margin="normal"
                                name='country'>
                            </TextField>
                        </div>
                        <img src={listing.image.url} />
                        <Button
                            component="label"
                            role={undefined}
                            variant="contained"
                            tabIndex={-1}
                            startIcon={<CloudUploadIcon />}
                             
                        >
                            Upload new Image
                            <VisuallyHiddenInput
                                type="file"
                                multiple
                                onChange={handleImageChange}
                            />
                        </Button>
                        {/* <input
                            type="file"
                            onChange={(event) => console.log(event.target.files)}
                            multiple
                            name='owner'
                            /> */}
                        <Button type="submit" color="success" variant="contained">Add</Button>
                    </Box>
                </div>
                : ""}
        </div>

    );
};

export default EditListing;