import React, { useState } from 'react';
import { toast } from 'react-toastify';
import CardInfo from './CardInfo';

const Card = ({data, cart, setCart }) => {
    // console.log(data);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const handleSubscribe = ()=> 
        {
        setIsSubscribed(true);

        // find diye easy vabe amra data acea ki na check kore felce.
        const isFound = cart.find(item => item.id === data.id)
        if(isFound){
          toast.warning("Item is already in cart")
          return
        }
        toast.success("Item added to cart!")
        setCart([...cart,data])
    }
    
    
    return (
        <div className="">
            <div className="group shadow-lg border border-zinc-300  rounded-3xl overflow-hidden">
      {/* Image */}
      <div className="relative h-56 bg-zinc-200 flex items-center justify-center">
        <img
          src={data.image}
          alt={data.title}
          className="h-40 w-40 object-contain transition-all duration-1000 ease-in-out group-hover:scale-120 "
        />

        {/* Status Badge */}
        {data.status && (
          <div
            className={`absolute top-4 right-4 px-4 py-1.5 text-xs font-semibold rounded-full uppercase tracking-wider
                ${data.status === "popular" ? "bg-red-600 text-white" : ""}
                                        ${data.status === "favourite" ? "bg-orange-500 text-white" : ""}
                                        ${data.status === "mostwanted" ? "bg-amber-500 text-white" : ""}
                `}
          >
            {data.status === "popular" && "🔥 Popular"}
            {data.status === "favourite" && "❤️ Favourite"}
            {data.status === "mostwanted" && "⭐ Most Wanted"}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-semibold  mb-3">{data.title}</h3>

        <div className="text-zinc-400 text-sm leading-relaxed mb-6 whitespace-pre-line">
          {data.description}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-6">
          {data.price === 0 ? (
            <span className="text-3xl font-bold text-emerald-400">Free</span>
          ) : (
            <>
              <span className="text-3xl font-bold ">${data.price}</span>
              <span className="text-zinc-500">/month</span>
            </>
          )}
        </div>

        {/* Action Button */}
        <button
        onClick={handleSubscribe}
          className="w-full bg-red-600 hover:bg-red-500 active:bg-red-700 transition-all font-semibold py-4 rounded-2xl text-white text-lg shadow-lg shadow-red-500/30"
        >
        { isSubscribed === true ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
        </div>
    );
};

export default Card;