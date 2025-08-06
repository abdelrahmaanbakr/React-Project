import React from "react";
import { Link } from "react-router";

export default function Navbar() {
  return (
    <>
    <div className="container-flaud bg-info py-4">
         <ul class="nav justify-content-center">
        <li class="nav-item">
          <Link class="nav-link active text-white fs-3" aria-current="page" to="/">
            Home
          </Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link text-white fs-3" to="/regist">
            Regist
          </Link>
        </li>

    
      </ul>
    </div>
     
    </>
  );
}
