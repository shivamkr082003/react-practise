import axios from '../utils/axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loading from './Loading';

const Details = () => {
    const [product, setProduct] = useState(null);
    const {id} = useParams();

    const getsingleproduct=async() => {
        try {
            const {data} = await axios.get(`/products/${id}`);
            setProduct(data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getsingleproduct();
    }, []);
  return product ? (
    <div className='w-[75%] flex h-full justify-between items-center m-auto p-[10%]'>
        <img src={`${product.image}`} alt='Product' className=' object-contain h-[80%] w-[40%]' />

        <div className=' content w-[50%] '>
            <h1 className='text-4xl mb-5'>{product.title}</h1>
            <h3 className='text-zinc-400 my-5'>{product.details}</h3>
            <h2 className='text-red-300 mb-3'>{product.price}</h2>
            <p className='mb-[5%]'>
                {product.description}
            </p>
            <Link className='mr-5 py-2 px-5 border rounded border-blue-200 text-blue-300'>Edit</Link>
            <Link className=' py-2 px-5 border rounded border-red-200 text-red-300'>Delete</Link>


        </div>

    </div>
  ):(
    <Loading/>
  )
}

export default Details