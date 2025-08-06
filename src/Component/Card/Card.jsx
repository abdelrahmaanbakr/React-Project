import React from "react";

export default function Card({ title, description, image }) {
  return (
    <div className="card h-100 shadow ">
      <img style={{width:'100%', height:'200px' , objectFit:'contain' , paddingTop:'5px'}} className="card-image w-100" src={image} alt={title} />
      <div className="card-body">
        <h3 className="card-title fw-bold">{title}</h3>
        <p className="card-text fs-4 ">
          {description.substring(0, 30)}...
        </p>
      </div>
      <div className="btn my-2">
        <button className="btn btn-danger ">Buy Now</button>
      </div>
    </div>
    
  );
}
