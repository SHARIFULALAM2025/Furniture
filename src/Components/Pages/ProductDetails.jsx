import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hooks/useProducts';

const ProductDetails = () => {
    const { id } = useParams()

    const { product, loading,  } = useProducts()



    if (loading) {
      return <p>loading....</p>
    }

const productResult = product.find((item) => item.id === parseInt(id))
const { Image, name, description, price } = productResult
    const handel = () => {
      const existList = JSON.parse(localStorage.getItem('wishlist'))

      let updateListProduct = []
      if (existList) {
        updateListProduct = [...existList, productResult]
        const isDuplicate = existList.some((p) => p.id === productResult.id)
        if (isDuplicate) {
          return alert('add kora jabe na')
        }
      } else {
        updateListProduct.push(productResult)
      }
       localStorage.setItem('wishlist', JSON.stringify(updateListProduct))
    }
    return (
      <div>
        <div className="hero bg-base-200 ">
          <div className="hero-content flex-col lg:flex-row">
            <img src={Image} className="max-w-sm rounded-lg shadow-2xl" />
            <div>
              <h1 className="text-5xl font-bold">{name}</h1>
              <p className="py-6">{description}</p>
              <p className="">price:{price}</p>
              <button onClick={handel} className="btn btn-primary">add to wishlist</button>
            </div>
          </div>
        </div>
      </div>
    )
};

export default ProductDetails;