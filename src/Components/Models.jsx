import React, { use } from 'react';
import Card from './Card/Card';
import { useState } from 'react';
import CartCard from './Card/CartCard';

const Models = ({dataLoad}) => {
    const modelData = use(dataLoad)
    // console.log(modelData);

    const [selectedType, setSelectedType] = useState('models')

    const [cart, setCart] = useState([])
    
    return (
        <div className=" container mx-auto py-20">
            <div className="flex justify-center py-10 sticky top-0 z-10 bg-white">

           {/* daynamic kore cls ke than condition diye bg cng kora hoise */}
                <button onClick={()=> setSelectedType("models")}
                className={`btn md:w-50 w-30 py-6 ${selectedType ==="models"? "bg-linear-to-r from-pink-500 to-red-500 text-white" : ""}  rounded-r-none rounded-l-full`}>Models</button>

                <button onClick={()=> setSelectedType("cart")} 
                className={`btn md:w-50 w-30 py-6 ${selectedType ==="cart" ? "text-white bg-linear-to-r from-pink-500 to-red-500" : ""} rounded-l-none rounded-r-full`} 
                >Cart ({cart.length})
                </button>
            </div>

{/*section header */}
        <div className="">      
            <div className="text-center mb-16">
          <h2 className="text-5xl font-bold  tracking-tighter mb-4">
            {selectedType === 'models' ? "Choose Your AI Model" : "Your Cart"}
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            One subscription gives you access to all frontier AI models
          </p>
        </div>

        {/* data mapping section */}
<div className={`gap-5 ${selectedType === 'models' ? "grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1" : ""}`}>
    {
        selectedType === 'models' ?
        modelData.map(data => <Card key={data.id} data={data} cart={cart} setCart={setCart}></Card>)
        :
        <CartCard cart={cart} setCart={setCart}></CartCard>
    }
</div>

        {/* section footer */}
        <div className="text-center mt-16 text-zinc-500 text-sm">
          All models are available under one powerful subscription • Cancel
          anytime
        </div>
        </div>

        </div>
    );
};

export default Models;