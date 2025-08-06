import React, { useEffect, useState } from "react";
import Card from "./Component/Card/Card";
import axios from "axios";
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router";
import Home, { loader } from "./Component/Home/Home";
import Regist from "./Component/Regist/Regist";
import NotFound from "./Component/NotFound/NotFound";
import Navbar from "./Component/Navbar/Navbar";
import Layout from "./Component/Layout/Layout";

export default function App() {
 

  const routes= createBrowserRouter([
    {path:'', element:<Layout/>, children:[
      {index:true, element: <Home/>, loader: loader },
      {path: 'regist', element:<Regist/>},
      {path: "*", element:<NotFound/>}
    ]}
  ])




  return (
    <>

    <RouterProvider router={routes}/>


    </>
    
  );
}
