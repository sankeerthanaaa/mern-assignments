import {useEffect,useState} from 'react'
import { useNavigate } from 'react-router'
function ProductsList() {
    let [products,setProducts]=useState([])
    let [loading,setLoading]=useState(false)
    let [error,setError]=useState(null)
    let [inputValue,setInputValue]=useState("")
    let [filteredProducts,setFilteredProducts]=useState([])
    let [categories, setCategories] = useState([]);
    let [selectedCategory, setSelectedCategory] = useState("");
    const navigate=useNavigate()
    //navigate the product
    const gotoProduct=(productObj)=>{
        //while navigating transform product objj too
        navigate('/product',{state:{product:productObj}})
    }
   const handleClick = () => {
    let result = products;

    // filter by dropdown category
    if (selectedCategory !== "") {
        result = result.filter(
        product => product.category === selectedCategory
        );
    }
    if (inputValue.trim() !== "") {
        result = result.filter(product =>
        product.title.toLowerCase().includes(inputValue.toLowerCase())
        );
    }
    setFilteredProducts(result);
    };
    
    useEffect(()=>{
        async function getProducts(){
            try{
            let res=await fetch("https://fakestoreapi.com/products")
            if(res.status===200){
                let productsData=await res.json()
                //update
                setProducts(productsData); 
                setFilteredProducts(productsData);
                let uniqueCategories = [
                ...new Set(productsData.map(product => product.category))
                ];
                setCategories(uniqueCategories);
                //console.log(uniqueCategories);
            }
            else{
throw new Error("failed")
            }
        }
        catch(err){
            setError(err);
        }
        finally{
            setLoading(false);
        }
        }
        getProducts();
    },[]);
    if(loading==true){
        return <p className='text-centre text-2xl text-blue-300'>Loading</p>
    }
    if(error!==null){
        return <p className='text-centre text-2xl text-red-600'>{error.message}</p>
    }
  return (
    <div>
        <div className='text-center mt-10'>
            <input type="text" placeholder='search' className=' border border-neutral-400 p-3 rounded-4xl mx-1' 
            value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}/>
            <select
            className='border border-neutral-400 p-3 rounded-4xl'
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="">ALL</option>
            {categories.map((cat, index) => (
                <option key={index} value={cat}>
                {cat.toUpperCase()}
                </option>
            ))}
            </select>
            <button type='button' onClick={handleClick} className='m-2 p-2 bg-blue-400 rounded cursor-pointer'>Search</button>
        </div>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-10 text-center'>
        {
  filteredProducts.map(productObj =>
    <div 
      onClick={() => gotoProduct(productObj)} 
      key={productObj.id} 
      className='shadow shadow-neutral-600 rounded-2xl p-2 cursor-pointer'
    >
      <img src={productObj.image} alt="" className='object-contain h-44 block mx-auto'/>
      <p>{productObj.title}</p>
      <p className="text-sm text-gray-500">{productObj.category}</p>
    </div>
  )
}
        
    </div>
    </div>
  )
}

export default ProductsList