import './favorits.scss'
import { Link } from 'react-router-dom';
import poducts from "../data.js"
import star from '../../img/star.svg'
import heart from '../../img/ion_heart.svg'
import heartFill from '../../img/heartFill.svg'
import { useState, useEffect } from 'react';

const Favorits = ({favr, setFavr, FavIds, Ids, mass}) => {
    const [Copy, SetCopy]=useState([])


    function DELETEALLHEARTS(){
        setFavr([])
    }

    useEffect(() => {
        SetCopy([...favr]);
    }, [])

    return ( <div className='container'>
    <div className="delete__container">
        <p style={{fontSize:"55px", textTransform: "uppercase"}}>Favorites</p>
            <button className='delete__container__buttons-btn' onClick={()=> DELETEALLHEARTS()}>remove all</button>
    </div>
    {
        favr.length===0?
        (
    <div className="center__container">
        <p style={{fontSize:"55px"}}>The chosen one is empty</p>
        <p style={{fontSize:"32px", color:"#DEAD6F"}}>Check out the main page — we've collected some products that you might like </p>
        <Link to="/" className='delete__container__buttons-btn'>Shopping</Link>
    </div>
        ):(
    <div className="products__catalog" style={{margin:"20px 10vw"}}>
        {
        Copy.slice().reverse().map((massElement) =>
        poducts.map((product) =>{
            if(product.id==massElement){
            const favExist=favr.includes(product.id)
            const val=mass.find(obj => obj.product === product.id && obj.value>0)
            return(
            <div>
                <div className="products__catalog-card relative-favorit" key={product.id}>
                    <div className="img-cont">
                        <img src={product.img} alt={product.title} />
                    </div>
                    <p style={{fontSize:"26px"}}>{product.title}</p>
                    <div className='flex'><img src={star} alt="" /><p style={{fontSize:"16px"}}>{product.rating}</p></div>
                    <p style={{fontSize:"26px", color: "#DEAD6F"}}>{product.price}</p>
                    {
                        favExist?
                        (
                            <button><img src={heartFill} alt="" className="products__catalog-card-button-fav absolute-favorit" onClick={() => FavIds(product.id)}/></button>
                        )
                        :
                        (
                            <button><img src={heart} alt="" className="products__catalog-card-button-fav absolute-favorit " onClick={() => FavIds(product.id)}/></button>
                        )
                    }
                </div>

                <div className="flex">
                    <button className="products__catalog-card-button" style={val?{background: "#DEAD6F"}:{background:"none"}} onClick={() => {Ids(product.id);}}>{val?"Remove cart":"Add to Card"}</button>
                </div>
            </div>
            )
        }
        }
        )
    
        )
        }
        
    </div>
        )
    }
     </div>);
}
 
export default Favorits;