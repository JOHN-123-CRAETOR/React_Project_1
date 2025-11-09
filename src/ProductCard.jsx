import ProfilePic from './assets/original.jpeg'



function ProductCard(){



return( <div className="hotdog">
            <img src={ProfilePic}/>
            <p>PRODUCT: HOTDOG</p>
            <p>PRICE: GHc 10.00</p>
            <p className="des">DESCRIPTION</p>
            <p className="dis">Eggs, sausage, corn beef & Big bread</p>
            <p className="price">GHC 10.00</p>
            <button className="add-btn"> ADD +</button>
        </div>);
}
export default ProductCard;