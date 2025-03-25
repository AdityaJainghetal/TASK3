import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React, { useState } from 'react';
import axios from 'axios';

const UploadProduct=()=>{
//   const [files, setFiles] = useState([]);
  const [input, setInput]= useState({});

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

const handleInput=(e)=>{
     let name= e.target.name;
     let value= e.target.value;

     setInput(values=>({...values, [name]:value}));
     console.log(input);
}


  const handleUpload = async (e) => {
    e.preventDefault();
    let api="http://localhost:8000/admin/productsave";
   
    try {
      // const response = await axios.post(api, input) {
        const response = await axios.post(api, input);
        // setMessage(response.data.message || 'User  created successfully!');
        // setError(false);
       alert("Successfully resgitartion");
       
    } catch (error) {
       console.log(error)
    }
  };




    return(
        <>
           
          
           <Form style={{width:"50%", border:"2px solid black",margin:"auto",padding:"30px" ,borderRadius:"10px",backgroundColor:"whitesmoke",textAlign:"center"}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product name </Form.Label>
        <Form.Control type="text" name="productname" value={input.productname} onChange={handleInput} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label> Product Category </Form.Label>
        <Form.Select aria-label="Default select example" name="productbrand" value={input.productbrand} onChange={handleInput}>
        <option>Select Category</option>
       <option value="Clothes">Clothes</option>
       <option value="Shoes">Shoes</option>
       
    </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
      <Form.Select aria-label="Default select example" name="productcategory" value={input.productcategory} onChange={handleInput}>
      <option>Open this sub category</option>
      
      <option value="Shirt">Shirt</option>
       <option value="Pents">Pents</option>
    </Form.Select>


      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Product Decription</Form.Label>
        <Form.Control type="text" name="productdescription" value={input.productdescription} onChange={handleInput} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Product Price</Form.Label>
        <Form.Control type="text" name="productprice" value={input.productprice} onChange={handleInput} />
      </Form.Group>
     
      <Button variant="primary" type="submit" onClick={handleUpload}>
        Submit
      </Button>
    </Form>

        </>
    )
}

export default UploadProduct