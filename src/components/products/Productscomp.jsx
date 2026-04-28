import './products.scss'
import poducts from "../data.js"
import { useEffect, useState } from 'react';

import star from '../../img/star.svg'
import heart from '../../img/ion_heart.svg'
import heartFill from '../../img/heartFill.svg'




const Productscomp = ({mass, favr, setMass, setFavr, FavIds, Ids}) => {

    const [catFil, setCatFil] = useState('all')




    const filteredCat = () => {
        if (catFil=='all'){
            return poducts
        }else{
            return poducts.filter(product =>product.category==catFil)
        }
    }




    return ( 
        <section className="products">
            <div className="products__top">
                <p style={{fontSize: "55px"}}>products</p>
                <div className="products__top__filtr">
                    <label htmlFor="all"  className={catFil=="all"?  "actInp" : ""} >all<input type="radio" name="an" id="all"onClick={e => setCatFil(e.target.id)}/></label>
                    <label htmlFor="dog" className={catFil=="dog"? "actInp" : ""} >dog<input type="radio" name="an" id="dog" onClick={e => setCatFil(e.target.id)}/></label>
                    <label htmlFor="cat" className={catFil=="cat"? "actInp" : ""}  >cat<input type="radio" name="an" id="cat"onClick={e => setCatFil(e.target.id)}/></label>
                    <label htmlFor="bird" className={catFil=="bird"?  "actInp" : ""}  >bird<input type="radio" name="an" id="bird"onClick={e => setCatFil(e.target.id)}/></label>
                </div>
                <button className="products__catalog-card-button">shop all</button>
            </div>
            <div className="products__catalog">
                {filteredCat().map((product) =>{
                    const favExist=favr.includes(product.id)
                    const val=mass.find(obj => obj.product === product.id && obj.value>0)
                    return(
                        <div className="products__catalog-card" key={product.id}>
                            {/* {setImg(`../../img/product${product.id}.png`)} */}
                            <div className="img-cont">
                                <img src={product.img} alt={product.title} />
                            </div>
                            <p style={{fontSize:"26px"}}>{product.title}</p>
                            <div className='flex'><img src={star} alt="" /><p style={{fontSize:"16px"}}>{product.rating}</p></div>
                            <p style={{fontSize:"26px", color: "#DEAD6F"}}>{product.price}</p>
                            <div className="flex">
                                <button className="products__catalog-card-button" style={val?{background: "#DEAD6F"}:{background:"none"}} onClick={() => {Ids(product.id);}}>{val?"Remove cart":"Add to Card"}</button>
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
                )
                }
            </div>

        </section>
     );
}
 
export default Productscomp;