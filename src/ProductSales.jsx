import React, {useState} from 'react';


export default function ProductSales(){
    const [products, setProducts] = useState([]);
    const [productName, setProductName] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [filter, setFilter] = useState("All");

    function handleAddButton(){
   
    if(productName.trim() === "" && customerName.trim() === ""){
        window.alert("Please fill both the product and customer fields");
        return;
    }

    if(productName.trim() === ""){
        window.alert("Please fill the product field");
        return;
    }

    if(customerName.trim() === ""){
        window.alert("Please fill the customer field");
        return;
    }


    const newProducts = {
        id: Date.now(),
        productName,
        customerName,
        bought: false
        
    }

    setProducts([...products, newProducts]);
    setProductName("");
    setCustomerName("");


    }

    const filterProducts = filter === "All"
                    ? products
                    : filter === "Available"
                    ? products.filter((product) => product.bought)    
                    : products.filter((product) => !product.bought); 


    function toogleBought(id){
        setProducts(
            products.map((product) => 
                product.id === id 
                ? {...product, bought : !product.bought}
                : product)
        );
    }



    return(
        <div className="flex flex-col  items-center gap-10 w-full m-4 sm:flex flex-col w-full text-center">
            <p className="text-3xl font-sans ">📋Product Sales List</p>
                <div className="flex flex-col w-full sm:flex-row  sm:justify-center gap-2 w-full ">
                    <div className="flex flex-col gap-3 w-full sm:flex-row">
                            <input 
                            type="text"
                            value={productName}
                            onChange={(e) => setProductName(e.target.value)}
                            placeholder="Product Name"
                            className="border rounded-md px-2 py-2 sm:w-80"
                            />
                            <input 
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="customer Name"
                            className="border rounded-md px-2 py-2 sm:w-80"
                            />
                        </div>
                    <div className="flex flex-row gap-1 w-full   sm:flex-row">
                        <select 
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border-none rounded-md py-2 px-2 bg-gray-300 w-full">
                        <option>All</option>
                        <option>Available</option>
                        <option>Out of stock</option>
                    </select>
            <button 
            onClick={handleAddButton}
            className="border-none rounded-md py-2 px-10 bg-green-400  w-full hover:bg-green-500">Add</button>
        </div>
    </div>
     <div className="flex flex-col w-full">
                {filterProducts.length === 0 ? (
                <p className="flex justify-center italic text-gray-400  mt-5">No product yet, Add one!</p>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-400">
                                <th className="border p-4">#</th>
                                <th className="border p-4">Product Name</th>
                                <th className="border p-4">Customer Name</th>
                                <th className="border p-4">Bought</th>
                                <th className="border p-4">Action</th>
                            </tr>
                        </thead>
                        
                        <tbody className="[&>tr:nth-child(even)]:bg-gray-300 [&>tr:nth-child(odd)]:bg-white">
                            {filterProducts.map((product, index) => (
                            <tr key={product.id}>
                                <td className="border p-3">{index + 1}</td>
                                <td className="border p-3">{product.productName}</td>
                                <td className="border p-3">{product.customerName}</td>
                                <td 
                                className="border p-3">
                                    <input 
                                    type="checkbox"
                                    checked={product.bought}
                                    onChange={() => toogleBought(product.id)}/>
                                </td>
                                <td className="border p-3">
                                    <button
                                    className="border-none rounded-md bg-red-500 py-2 px-2"
                                    >Remove</button>
                                </td>
                            </tr>
                             ))}
                        </tbody>                       
                    </table>
                )}
            </div>  
        </div>
    );
}
