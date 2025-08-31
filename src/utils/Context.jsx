import axios from "./axios";
import React, { createContext, useState ,useEffect } from "react";

export const ProductContext = createContext();

const Context=(props)=>{
    const [products, setProducts] = useState(null);
  

    const getProducts = async () => {
        try {
        
            const {data} = await axios.get("/products");
            setProducts(data);
        } catch (err) {
            console.log(err);
        } 
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <ProductContext.Provider value={[products, setProducts]}>
            {props.children}
        </ProductContext.Provider>
    );
}
export default Context;