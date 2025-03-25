import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React, { useState } from 'react';
import axios from 'axios';

const Subcategory=()=>{
//   const [files, setFiles] = useState([]);
  const [input, setInput]= useState({});

  

const handleInput=(e)=>{
     let name= e.target.name;
     let value= e.target.value;

     setInput(values=>({...values, [name]:value}));
     console.log(input);
}


  const handleUpload = async (e) => {
    e.preventDefault();
   
    try {
      let api="https://localhost:8000/admin/productsave";
      const response = await axios.post(api, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
       alert("Successfully resgitartion");
    } catch (error) {
       console.log(error)
    }
  };




    return(
        <>
           
          
           <Form style={{width:"50%", border:"2px solid black",margin:"auto",padding:"30px" ,borderRadius:"10px",backgroundColor:"whitesmoke",textAlign:"center"}}>
     
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label> Product Category </Form.Label>
        <Form.Select aria-label="Default select example" name="productbrand" value={input.productbrand} onChange={handleInput}>
        <option>Select Category</option>
       <option value="Clothes">Clothes</option>
    
       
    </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
      <Form.Select aria-label="Default select example" name="productcategory" value={input.productcategory} onChange={handleInput}>
      <option>Open this sub category</option>
      
      <option value="Shirt">Shirt</option>
       <option value="Pents">Pents</option>
    </Form.Select>


      </Form.Group>

     
      
     
      <Button variant="primary" type="submit" onClick={handleUpload}>
        Submit
      </Button>
    </Form>

        </>
    )
}

export default Subcategory