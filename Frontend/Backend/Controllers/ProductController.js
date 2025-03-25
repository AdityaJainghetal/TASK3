const ProductModule =require("../Module/productModule");





const productDataShow = async(req,res)=>{
    const Product = await ProductModule.findBy({});
    res.status(200).send(Product);
}





module.exports={
    productDataShow
}