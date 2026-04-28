
import './App.css';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Main from './components/main/Main';
import Korzina from './components/korzina/Korzina';
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { useState, useEffect } from 'react';
import Favorits from './components/favorites/Favorits';
import CookieConsent from "react-cookie-consent";

function App() {
  const [coCard, setCoCard] = useState(0)

  const [mass, setMass] = useState(() => {
    const saved = localStorage.getItem('massIds');
    return saved ? JSON.parse(saved) : [];
  })

  const [favr, setFavr] = useState(() => {
    const savedfavr = localStorage.getItem('massFav');
    return savedfavr ? JSON.parse(savedfavr) : [];
  })

  useEffect(() => {
    localStorage.setItem('massFav', JSON.stringify(favr)); 
  }, [favr])

  

  useEffect(() => {
    localStorage.setItem('massIds', JSON.stringify(mass)); 
    setCoCard(mass.length)
  }, [mass])


  
    function Ids(id){
        // const  massExist= mass.find(obj => obj.product === id);
        // if(massExist){
        //     massExist.value += 1;
        //     let uptMass=mass.filter(item => item.product!==id)
        //     uptMass=[...uptMass, massExist]
        //     setMass(uptMass);
        // }else{
        //     setMass(prevMass => [...prevMass,{product: id, value: 1}]);
        // }
      const  massExist= mass.find(obj => obj.product === id);
        if(massExist){
          let uptMass=mass.filter(item => item.product!==id)
          setMass(uptMass)
        }else{
          setMass(prevMass => [...prevMass,{product: id, value: 1}]);
        }
    }
  
    function FavIds(id){
        const favExist=favr.includes(id)
        if(favExist){
            setFavr(favr.filter(item => item !== id));
        }else{
            setFavr(setFavr => [...setFavr, id]);
        }
    }

  return (
   <Router>
      <Header coCard={coCard}/>
      <Routes>
        <Route path="/" element={<Main mass={mass} setMass={setMass} favr={favr} setFavr={setFavr} FavIds={FavIds} Ids={Ids}/>} />
        <Route path="/korzina" element={<Korzina  mass={mass} setMass={setMass}  favr={favr} setFavr={setFavr} FavIds={FavIds} coCard={coCard}/> } />
        <Route path="/favorits" element={<Favorits  favr={favr} setFavr={setFavr} FavIds={FavIds} Ids={Ids}  mass={mass} />} />
      </Routes>
          <CookieConsent
        location="bottom"
        buttonText="I agree"
        cookieName="myAppCookieConsent"
        style={{ background: "#F7EEE4", color:"#000"}}
        buttonStyle={{ background: "#DEAD6F",  color: "#F7EEE4", fontSize: "13px" }}
        expires={150}
      >
        This website uses cookies to enhance the user
experience.
      </CookieConsent>
      <Footer/>
    </Router>
  );
}

export default App;
