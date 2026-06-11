import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Bienvenida from "./pages/bienvenida/Bienvenida";
import Historia from "./pages/historia/Historia";
import Personajes from "./pages/personajes/Personajes";
import Feriado from "./pages/feriado/Feriado";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Navbar from "./componentes/Navbar";
import Pie from "./componentes/Pie"

function App() {
  return(
    <div>
    
      <BrowserRouter>
        <Navbar/> 
        <Routes>
          <Route path="/" element={<Bienvenida/>}/>
          <Route path="/historia" element={<Historia/>}/>
          <Route path="/personajes" element={<Personajes/>}/>
          <Route path="/feriado" element={<Feriado/>}/>

        </Routes>
        <Pie/>
      </BrowserRouter>
    </div>
  );
}

export default App
