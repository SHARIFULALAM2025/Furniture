import React, { useState } from 'react';
import useProducts from '../Hooks/useProducts';
import Card from '../ProductCard/Card';

const Product = () => {
    const { product } = useProducts()
    const [findData, setFindData] = useState('')

    const text = findData.trim().toLowerCase();
    const searchProduct = product.filter((item) => item.name.toLowerCase().includes(text))
   const result = text ? searchProduct : product

    return (
      <div className="">
        <div className="flex justify-between py-3">
          <h1 className="">
            Featured Product:{result.length}
            <span>product found</span>
          </h1>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              onChange={(e) => setFindData(e.target.value)}
              type="search"
              required
              placeholder="Search"
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {result.map((product, index) => (
            <Card key={index} product={product}></Card>
          ))}
        </div>
      </div>
    )
};

export default Product;