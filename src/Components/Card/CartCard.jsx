import React from 'react';
import { toast } from 'react-toastify';

const CartCard = ({ cart, setCart }) => {
    
    // Total Price calculate korar logic, eita auto update hobe jokhon cart update hobe + and - both
    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    const handleDlt = (item)=>{
        const filterIt = cart.filter(c => c.id !== item.id)
        setCart(filterIt)
    }
const handlePayment=()=>{
    setCart([])
    toast.success("Payment successful!")
}
    return (
        <div className="w-full">
            {/* Ekhane Map hobe: Pura list-ta ekhane render hobe */}
            {cart.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white border border-zinc-200 rounded-2xl shadow-sm mb-4">
                    <div className="flex items-center gap-4">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-16 h-16 object-contain bg-zinc-100 rounded-lg p-2" 
                        />
                        <div>
                            <h3 className="font-bold text-lg text-black">{item.title}</h3>
                            <p className="text-emerald-500 font-semibold">${item.price}</p>
                        </div>
                    </div>
                    
                    {/* Remove Button Logic */}
                    <button 
                        onClick={()=> handleDlt(item)}
                        className="btn btn-ghost text-red-500 font-bold"
                    >
                        Remove
                    </button>
                </div>
            ))}

            {/* Total Price Section */}
            {cart.length > 0 ? (
                <div className="">
                <div className="flex justify-between bg-black text-white p-6 mt-5 rounded-2xl text-2xl font-bold">
                    <div>Total Price</div>
                    <div>${totalPrice}</div>
                </div>
                <button onClick={handlePayment} className=' w-full btn bg-red-500 mt-5 text-white text-2xl rounded-lg py-10'>Proceed to Checkout</button>
                </div>

            ) : (
                <div className="text-center py-10 text-zinc-500 text-xl font-medium border-2 border-dashed rounded-2xl">
                    Your cart is empty! 🛒
                </div>
            )}
            
        </div>
    );
};

export default CartCard;