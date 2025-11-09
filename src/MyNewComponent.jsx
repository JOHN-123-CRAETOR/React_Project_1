
import React, {useState} from 'react';

function MyNewComponent(){

const [name, setName] = useState("Guest");
const [quantity, setQuantity] = useState(1);
const [comment, setComment] = useState();
const [payment, setPayment] = useState("");
const [shipping, setShipping] = useState("Delivery");


function handleNameChange(event){
    setName(event.target.value);
}

    function handleQuantityChange(event){
        setQuantity(event.target.value);
}

        function handleCommentChange(event){
            setComment(event.target.value)
        }

            function handlePaymentChange(event){
                setPayment(event.target.value);
            }

                function handleShippingMethod(event){
                    setShipping(event.target.value);
                }


    return(  <div>
       
                <input value={name} onChange={handleNameChange} type="string"/>
                <p onChange={handleNameChange}>Name: {name}</p><br/>
        
                    <input value={quantity} onChange={handleQuantityChange} type="number"/>
                    <p onChange={handleQuantityChange}>Quantity: {quantity}</p><br/>

                        <textarea value={comment} onChange={handleCommentChange}
                        placeholder="Type a comment"/>
                        <p onChange={handleCommentChange}>Comment: {comment}</p>

                            <select onChange={handlePaymentChange} value={payment}>
                                <option value="">Select a payment option</option>
                                <option value="visa">Visa</option>
                                <option value="MasterCard">MasterCard</option>
                                <option value="GiftCard">GiftCard</option>
                            </select>
                            <p>Payment Method: {payment}</p><br/>

                                    <input type="radio" onChange={handleShippingMethod} value="Pick up"
                                checked={shipping === "Pick up"}/>
                                <label>Pick up</label><br/>
                                    <input type="radio" value="Delivery" onChange={handleShippingMethod}
                                    checked={shipping === "Delivery"}/>
                                    <label>Delivery</label>

                                <p >Shipping Method: {shipping}</p>

             </div>);

}
export default MyNewComponent