import { useState, useEffect } from "react";
import axios from "axios";
const Display=()=>{
    const [mydata, setMydata]=useState([]);
    const loadData=()=>{
        let api="http://localhost:8080/product/productshow";
        axios.get(api).then((res)=>{
            setMydata(res.data)
            console.log(res.data);
        })
    }
    useEffect(()=>{
        loadData();
    }, [])

    const ans=mydata.map((key)=>{
        return(
            <>
              <tr>
                <td> {key.productname} </td>
                <td> {key.productbrand} </td>
                <td> {key. productcategory} </td>
                <td> {key.productdescription} </td>
                <td> {key.productprice} </td>

              </tr>
            </>
        )
    })
    return(
        <>
          <h1> Display page</h1>
          <hr/>

          <table border="1" style={{backgroundColor:"aqua", color:"black", width:"1000px", textAlign:"center"}}>
            <tr style={{color:"black", fontSize:"20px", backgroundColor:"red"}}>
                <th>name</th>
                <th>Brand</th>
                <th>Cat</th>
                <th>Des</th>
                <th>Price</th>

            </tr>
            {ans}
          </table>
        </>
    )
}
export default Display;