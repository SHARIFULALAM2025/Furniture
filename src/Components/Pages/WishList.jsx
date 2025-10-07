import React, { useEffect, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const WishList = () => {
  const [wish, setWishlist] = useState([])
  console.log(wish)

  const [order, setOrder] = useState('none')
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem('wishlist'))
    if (savedList) {
      setWishlist(savedList)
    }
  }, [])
    if (!wish.length) {
        return <p> data nit found</p>
    }
  const sortItem = (() => {
    if (order === 'price-asc') {
      return [...wish].sort((a, b) => a.price - b.price)
    } else if (order === 'price-desc') {
      return [...wish].sort((a, b) => b.price - a.price)
    } else {
      return wish
    }
  })()
  const removeHandel = (id) => {
    const existList = JSON.parse(localStorage.getItem('wishlist'))

    let updateListProduct = existList.filter((item) => item.id !== id)
    setWishlist((prev) => prev.filter((item) => item.id !== id))
    localStorage.setItem('wishlist', JSON.stringify(updateListProduct))
    }
    // chart
  const totalCategory = {}
  wish.forEach((item) => {
    const category = item.category
    totalCategory[category] = (totalCategory[category] || 0) + item.price
  })
  const chartData = Object.keys(totalCategory).map((category) => ({
    category,
    total: totalCategory[category],
  }))
    console.log(chartData)

  return (
    <div className="">
      <div className="flex justify-between">
        <h1 className="">wishlist:{sortItem.length}</h1>
        <select
          className="bg-black text-white"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="none">sort by price</option>
          <option value="price-asc">low-&gt;High</option>
          <option value="price-desc">High-&gt;low</option>
        </select>
      </div>
      <div className="grid grid-cols-3">
        {sortItem.map((singleData, index) => (
          <div key={index} className="card bg-base-100 w-96 shadow-sm">
            <figure>
              <img src={singleData.Image} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{singleData.name}</h2>
              <p>{singleData.description}</p>
              <p className="">price: {singleData.price}</p>
              <div className="card-actions justify-end">
                <button
                  onClick={() => removeHandel(singleData.id)}
                  className="btn btn-lg badge-outline"
                >
                  remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">wish list summary</h1>
        <div className="bg-base-100  border rounded-xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="total"
                fill="#8884d8"
                activeBar={<Rectangle fill="pink" stroke="blue" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default WishList
