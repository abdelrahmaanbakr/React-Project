import React, { useEffect, useState } from "react";
import Card from "../Card/Card";
import Navbar from "../Navbar/Navbar";
import axios from "axios";
import { useLoaderData } from "react-router";


  export async function loader() {
    const options = {
      url: "https://fakestoreapi.com/products",
      method: "GET",
    };
    const {data}= await axios.request(options)
    return data
  }



export default function Home() {

  const product= useLoaderData()

 


  return (
    <>
    {/* <Navbar/> */}
      <div className="container my-5 py-5 text-center">
        <div className="row g-5">
          {product.map((item) => (
            <div className="col-md-3 col-sm-6  " key={item.id}>
              <Card
                title={item.title}
                description={item.description}
                image={item.image}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
