import g1 from "../../img/gallery1.jpg"
import g2 from "../../img/gallery2.png"
import g3 from "../../img/gallery3.png"
import g4 from "../../img/gallery4.jpg"
import g5 from "../../img/gallery5.jpg"
import g6 from "../../img/gallery6.png"
import './images.scss'

const Images = () => {
 const galery = [g1, g2, g3, g4, g5, g6]

    return ( 
    <section className="gallery">
      <div className="gallery__grid">
        {
            galery.map((gal, index) =>(
                <img src={gal} alt="gal" key={index}/>
            ))
        }
        </div>
        </section>
     );
}
 
export default Images;