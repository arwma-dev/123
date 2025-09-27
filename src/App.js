import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import "./App.css";
import Props from "./Props";
import State from "./State";
import Qustions from "./Qustions";
import Routing from "./Routing";
import Navbar from "./Navbar";
import Footer from "./Footer";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/Home" element={<Home />}></Route>
        <Route path="/Props" element={<Props />}></Route>
        <Route path="/State" element={<State />}></Route>
        <Route path="/Routing" element={<Routing />}></Route>
        <Route path="/Qustions" element={<Qustions />}></Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
