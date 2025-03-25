import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from './admin/Layout';
import Home from './admin/Home';
import Category from './admin/Category';
import Subcategory from './admin/Subcategory';
import Display from './admin/Display';

const App = () => {
  return (
    <>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route path="home" element={<Home/>}/>
          <Route path='category' element={<Category/>}/>
          <Route path='subcategory' element={<Subcategory/>}/>
          <Route path='display' element={<Display/>}/>

          </Route>

        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App