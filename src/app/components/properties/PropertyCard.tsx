"use client";

import React from "react";
import Link from "next/link";

export default function PropertyCard(props: any) {
  // console.log("props",props)
  const property = props.property;
  // console.log("property:",property);

  return (
    <>
      <Link href={"/properties/" + property.id} key={property.id}>
        <div className="card" style={{ width: "18rem" }}>
          <img src="./" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{property.name}</h5>
            <p className="card-text">
              
            </p>
            <button  className="btn btn-primary">
              Details
            </button>
          </div>
        </div>
      </Link>
    </>
  );
}
