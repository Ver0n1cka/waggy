import './korzina.scss'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import poducts from "../data.js"
import star from '../../img/star.svg'
import korz from '../../img/Korzina.svg'
import heart from '../../img/ion_heart.svg'
import heartFill from '../../img/heartFill.svg'

const Korzina = ({mass, setMass, favr, setFavr, FavIds, coCard}) => {

    const [summ, setSumm]=useState(0)
    const [deleteOne, setDeleteOne]=useState(false)

    useEffect(() => {
        localStorage.setItem('massFav', JSON.stringify(favr)); 
    }, [favr])
    
    useEffect(() => {
        localStorage.setItem('massIds', JSON.stringify(mass)); 
    }, [mass])

    useEffect(() => {
        let uptMass=mass.filter(item => item.value!==0)
        setMass(uptMass)
    }, [])

    useEffect(() => {
        const total = mass.reduce((acc, massElement) => {
            const product = poducts.find(p => p.id === massElement.product);
            if (product) {
                return acc + (parseFloat(product.price.replace('$', '')) * massElement.value);
            }
            return acc;
        }, 0);
        setSumm(total);
    }, [mass]);
    
    function SetValue(id, newval){
        let uptMass = mass.map(item => item.product === id ? { ...item, value: newval } : item);
        setMass(uptMass);
    }

    
    function PlusValue(id){
        const  massExist= mass.find(obj => obj.product === id);
        let newval=massExist.value+1
        let uptMass = mass.map(item => item.product === id ? { ...item, value: newval } : item);
        setMass(uptMass);
    }

    
    function MinusValue(id){
        const  massExist= mass.find(obj => obj.product === id);
        if(massExist.value>0){
            let newval=massExist.value-1
            let uptMass = mass.map(item => item.product === id ? { ...item, value: newval } : item);
            setMass(uptMass);
        }
    }

    function DELETEALLPRODUCTS(){
        setMass([])
    }

    function DELETEspecialPRODUCTS(){
        setDeleteOne(!deleteOne)
    }
    function DELETEtoId(id){
        let uptMass=mass.filter(item => item.product!==id)
        setMass(uptMass)
    }





    return ( <div className='container'>
    <div className="delete__container">
        <p style={{fontSize:"55px", textTransform: "uppercase"}}>cart</p>
        <div className="delete__container__buttons">
            <button className='delete__container__buttons-btn' onClick={()=>DELETEspecialPRODUCTS()}>{deleteOne? "cancellation":"delete selected ones"}</button>
            <button className='delete__container__buttons-btn' onClick={()=>DELETEALLPRODUCTS()}>delete all products</button>
        </div>
    </div>
    {
        mass.length===0?
        (
    <div className="center__container">
        <img src={korz} alt="" className='center__container-img'/>
        <p style={{fontSize:"55px"}}>The shopping cart is empty for now </p>
        <p style={{fontSize:"32px", color:"#DEAD6F"}}>Check out the main page — we've collected some products that you might like </p>
        <Link to="/" className='delete__container__buttons-btn'>Shopping</Link>
    </div>
        ):(
    <>
    <div className="products__catalog" style={{margin:"20px 10vw"}}>
        {
        mass.slice().reverse().map((massElement) =>
        poducts.map((product) =>{
            if(product.id==massElement.product){
            const favExist=favr.includes(product.id)
            return(
            <div className={deleteOne? "shaide__card":""} onClick={()=>deleteOne ? DELETEtoId(product.id) : null}>
                <div className="products__catalog-card" key={product.id}>
                    <div className="img-cont">
                        <img src={product.img} alt={product.title} />
                    </div>
                    <p style={{fontSize:"26px"}}>{product.title}</p>
                    <div className='flex'><img src={star} alt="" /><p style={{fontSize:"16px"}}>{product.rating}</p></div>
                    <p style={{fontSize:"26px", color: "#DEAD6F"}}>{product.price}</p>
                </div>

                <div className="grid-corzina">
                    <button onClick={()=>MinusValue(product.id)}>-</button>
                    <input type="number" value={massElement.value} onChange={(e) => SetValue(product.id, Number(e.target.value))}/>
                    <button onClick={()=>PlusValue(product.id)}>+</button>
                
                
                {
                    favExist?
                (
                    <button><img src={heartFill} alt="" className="products__catalog-card-button-fav" onClick={() => FavIds(product.id)}/></button>
                )
                :
                (
                    <button><img src={heart} alt="" className="products__catalog-card-button-fav" onClick={() => FavIds(product.id)}/></button>
                )}
                </div>
            </div>
            )
        }
        }
        )
    
        )
        }
        
    </div>
    
    <div className="delete__container">
        <p style={{fontSize:"55px", textTransform: "uppercase"}}>Total: {coCard} products, <span>${summ}</span></p>
        <button className='delete__container__buttons-btn'>shop</button>
    </div>
    </>
        )
    }
     </div>);
}
 
export default Korzina;