// import logo from '../../../public/img/logo.svg'
import logo from '../../img/logo.svg'
import search from '../../img/ion_search.svg'
import './header.scss'
import { useEffect, useState } from 'react'
import poducts from "../data"

import {Link} from 'react-router-dom';
import {NavLink} from 'react-router-dom'
import person from '../../img/ion_person.svg'
import heart from '../../img/ion_heart.svg'
import cart from '../../img/ion_cart.svg'

import heartfill from '../../img/heartFill.svg'
import cartfill from '../../img/ion_cart_active.svg'


import 'swiper/css'
import 'swiper/css/pagination'


const Header = ({coCard}) => {

  const [filterText, setFilterText] = useState('');
  
    const activeLinc = 'nav-list__link nav-list__link--active';
    const normalLinc = 'nav-list__link';


  const filtered = () =>{
    const matchText = poducts.filter(product =>product.title.toLowerCase().includes(filterText.toLowerCase()))
  console.log(matchText)
    return matchText;
  }


    return ( 
    <header className="header">
            <nav className='nav'>
                <div className="nav__top">
                    <Link to="/"><img src={logo} alt="logo" /></Link>
                    <div className="">
                        <div className="nav__top__input">
                            <input className="nav__top__input-input" type="text" placeholder='Search for more than 10,000 poducts'
                            value={filterText}
                            onChange={e => setFilterText(e.target.value)}/>
                            <img className="nav__top__input-img" src={search} alt="search" />
                        </div>
                        <div className="">
                            {filterText.length>0?
                                filtered().length>0 ? 
                                    filtered().map((product) => (
                                        <p>{product.title}</p>
                                    ))
                                : <p>ничего не найдено</p>
                            : ""
                            }
                        </div>
                    </div>
                    <div className="nav__top__phone">
                        <p className='tity'>Phone</p>
                        <p>+980-34-984-089</p>
                    </div>
                    <div className="nav__top__email">
                        <p className='tity'>Email</p>
                        <p>waggy@gmail.com</p>
                    </div>
                </div>
                <div className="nav__bottom">
                    <div className="nav__bottom__text">
                        <NavLink to="/" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Home</NavLink>
                        <NavLink to="/h" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Page</NavLink>
                        <NavLink to="/h" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Shop</NavLink>
                        <NavLink to="/h" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Blog</NavLink>
                        <NavLink to="/h" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Contact</NavLink>
                        <NavLink to="/h" className={({ isActive }) => isActive ? activeLinc : normalLinc}>Offers</NavLink>
                    </div>
                    <div className="nav__bottom__icons korz">
                        <NavLink to="/h"><img src={person} alt="" className="nav__bottom__icons__img" /></NavLink>
                        <NavLink to="/favorits">{({ isActive }) => (<img src={isActive ? heartfill : heart} alt="" className="nav__bottom__icons__img" />)}</NavLink>
                         <NavLink to="/korzina">{({ isActive }) => (<><img src={isActive ? cartfill : cart} alt="" className="nav__bottom__icons__img" /><p className='abs'>{coCard}</p></>)}</NavLink>
                    </div>
                </div>
            </nav>



        </header>
     );
}
 
export default Header;