import React from 'react';

import Card from '../ProductCard/Card';
import useProducts from '../Hooks/useProducts';

const Home = () => {
    const { product, loading, error } = useProducts()
    

    const featuresProduct = product.slice(0, 6)



    return (
      <div>
        <div className="flex justify-between py-3">
          <h1 className="">Featured Product</h1>
          <button className="btn btn-outline">All product</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {featuresProduct.map((product, index) => (
            <Card key={index} product={product}></Card>
          ))}
        </div>
      </div>
    )
};

export default Home;