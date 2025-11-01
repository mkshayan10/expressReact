import React from "react";
import AddEmployee from "./components/Addemployee";
import Getemployee from "./components/getemployee";
import Details from "./components/Details";
import {BrowserRouter, Routes, Route} from "react-router-dom"


function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path ='/' element={<Getemployee/>}/>
      <Route path ='/add' element={<AddEmployee/>}/>
      <Route path ='/details/:id' element={<Details/>}/>



      
      </Routes>
          </BrowserRouter>
    
    </>
  );
}

export default App;
