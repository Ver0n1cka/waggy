import Form from '../form/Form';
import Productscomp from '../products/Productscomp';
import './main.scss'
import Images from '../images/Images';
import SwiperSlid from '../swiper/Swiper';

const Main = ({mass, favr, setMass, setFavr, FavIds, Ids}) => {
    return ( 
        <>
        <SwiperSlid/>
        <Productscomp mass={mass} setMass={setMass} favr={favr} setFavr={setFavr} FavIds={FavIds}  Ids={Ids}/>
        <Form/>
        <Images/>
        </>
     );
}
 
export default Main;