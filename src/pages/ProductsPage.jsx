import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/productCard";
import { useEffect } from "react";
import { getProducts } from "../store/products.slice";
import Loading from "../components/Loading";


export default function ProductsPage() {
const dispatch = useDispatch()
 const {data,isLoading,isError} = useSelector(function(store){
return store.productsReducer
  })
  useEffect(function(){
    dispatch(getProducts())
  },[])
if (isLoading) {
  return <Loading></Loading>
}
  return (


    <section className="bg-gray-200 py-10 dark:bg-black"> 


    {isError ? 
     <div className="flex justify-center items-center"><h1 className=" text-red-500 bg-gray-800 font-semibold px-3 py-4 rounded-md">something went error please reload the page</h1></div> 
    
    :
    <>
    <div className='container w-10/12 mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5'>
       {data.map((product)=>{
         return <ProductCard product={product}></ProductCard>
        })}
        </div>
        </>
    }
         </section>
  )
}
