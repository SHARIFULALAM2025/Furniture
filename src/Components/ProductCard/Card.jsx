import React from 'react';
import { NavLink } from 'react-router';

const Card = ({ product }) => {

  const { Image, price, category,id } = product
  return (
    <div className="card bg-base-100  shadow-sm">
      <figure className="h-48 overflow-hidden">
        <img src={Image} alt={Image} className="w-full object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Card Title</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <p className="">{price}</p>
        <p className="">{category}</p>
        <div className="card-actions justify-end">
          <NavLink to={`/ProductDetails/${id}`} className="btn btn-primary">
            Buy Now
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Card;