import "./swiper.scss"
import img from "../../img/Img.png"
import {Pagination} from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";


const SwiperSlid = () => {
    
return (
            <div className="cont">
            <Swiper className="container testimonials__container"
                modules={[Pagination]}
                spaceBetween={40}
                slidesPerView={1}
                pagination={{clickable: true}}
            >
                <SwiperSlide className="client">
                        <img src={img} alt="{namec} "/>
                        <div className="client-flex">
                        <p>Save 10 - 20 % off</p>
                        <h5 className="client__name">Best destination for your pets</h5>
                        <button>show nox</button>
                        </div>
                </SwiperSlide>
                <SwiperSlide className="client">
                        <img src={img} alt="{namec} "/>
                        <div className="client-flex">
                        <p>Save 10 - 20 % off</p>
                        <h5 className="client__name">jther text</h5>
                        <button>show nox</button>
                        </div>
                </SwiperSlide>
                <SwiperSlide className="client">
                        <img src={img} alt="{namec} "/>
                        <div className="client-flex">
                        <p>Save 10 - 20 % off</p>
                        <h5 className="client__name">more other tex</h5>
                        <button>show nox</button>
                        </div>
                </SwiperSlide>
            </Swiper>
            </div>
)
}
export default SwiperSlid;