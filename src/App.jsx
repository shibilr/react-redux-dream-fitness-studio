import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import Home from './Pages/Home'
import Membership from './Pages/Membership'
import Signup from './Pages/Signup'
import Fitbrowse from './Pages/Fitbrowse'
import Creatine from './Pages/SupplementsList/Creatine'
import MassGainer from './Pages/SupplementsList/MassGainer'
import Omega from './Pages/SupplementsList/Omega'
import Preworkout from './Pages/SupplementsList/Preworkout'
import ProtienPowder from './Pages/SupplementsList/ProtienPowder'
import Footer from './Components/Footer'
import Cart from './Components/Cart'

function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/fitbrowse" element={<Fitbrowse />} />
                <Route path='/creatine' element={<Creatine/>}/>
                <Route path='/massgainer' element={<MassGainer/>}/>
                <Route path='/omega' element={<Omega/>}/>
                <Route path='/preworkout' element={<Preworkout/>}/>
                <Route path='/proteinpowder' element={<ProtienPowder/>}/>
                <Route path="/membership" element={<Membership />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>
            <Footer/>
        </>

    )

}

export default App