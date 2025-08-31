import React, { useContext } from 'react'
import { ProductContext } from '../utils/Context'
import { Link } from 'react-router-dom';

const Nav = () => {
  const [products]=useContext(ProductContext);

  let distinct_category=products &&products.reduce((acc,cv)=>[...acc,cv.category],[])
  distinct_category=[...new Set(distinct_category)];
 

  const color=()=>{
    return `rgba(${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()})`;
  };
  console.log(color());
  return (
    <nav className='w-[15%] h-full bg-zinc-50 flex flex-col items-center pt-5'>
          <a href='/create' className='py-2 px-5 border rounded border-blue-200 text-blue-300'>Add New Product</a>

          <hr className='my-3 w-[80%]'/>

          <h1 className='text-2xl mb-3 w-[80%]'>Category Filter</h1>

      
          <div className='w-[80%] '>
            {distinct_category.map((c,i)=>(
              <Link to={`/?category=${c}`} key={i} className='flex items-center mb-3'>
                <span style={{background:color()}} className='rounded-full mr-2 w-[15px] h-[15px]'></span>
                {c}
              </Link>
            ))}
          </div>

        </nav> 
  )
}

export default Nav