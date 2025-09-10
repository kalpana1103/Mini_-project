import React, { useEffect, useState } from 'react'
import "../App.css"
import { Link } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Menu = () => {
  const allitems = [
    // 🍛 Biryani
    { id: 1, name: 'Chicken Biryani', price: 149, category: 'Biryani', rating: 4.5, image: 'https://tse4.mm.bing.net/th/id/OIP.BizhTGChJySKWrx_315PUQHaFc?pid=Api&P=0' },
    { id: 2, name: 'Mutton Biryani', price: 249, category: 'Biryani', rating: 4.6, image: 'https://tse1.mm.bing.net/th/id/OIP.U0FpGU0O5tjypciZ_fzTIAHaFP?pid=Api&P=0' },
    { id: 3, name: 'Mushroom Biryani', price: 199, category: 'Biryani', rating: 4.2, image: 'https://tse2.mm.bing.net/th/id/OIP.v-Wt-vK8zE9Pb12IzLwxdAHaFh?pid=Api&P=0' },
    { id: 4, name: 'Veg Biryani', price: 129, category: 'Biryani', rating: 4.0, image: 'https://tse4.mm.bing.net/th/id/OIP.-LXtptVthvAyI37kpe_siQHaEK?pid=Api&P=0' },

    // 🥘 Tiffins
    { id: 5, name: 'Idly (2 pcs)', price: 39, category: 'Tiffins', rating: 4.3, image: 'https://tse2.mm.bing.net/th/id/OIP.nPgMgK6-NGyBbBckZNI2ywHaFb?pid=Api&P=0' },
    { id: 6, name: 'Masala Dosa', price: 49, category: 'Tiffins', rating: 4.5, image: 'https://tse2.mm.bing.net/th/id/OIP.VgFbXYxHaBNZEnKbSR_YtAHaE8?pid=Api&P=0' },
    { id: 7, name: 'Puri Bhaji', price: 59, category: 'Tiffins', rating: 4.2, image: 'https://tse1.mm.bing.net/th/id/OIP.R_GssMKFujR2T8kHNtEVmQHaEc?pid=Api&P=0' },
    { id: 8, name: 'Upma', price: 45, category: 'Tiffins', rating: 4.1, image: 'https://tse1.mm.bing.net/th/id/OIP.DQopwJS6h8QSDyCIWwhC_AHaEJ?pid=Api&P=0&h=180' },

    // 🍹 Drinks
    { id: 9, name: 'Mango Juice', price: 79, category: 'Drinks', rating: 4.4, image: 'https://tse1.mm.bing.net/th/id/OIP.wRohALHEqKUUIzeI5V8ZzQHaEK?pid=Api&P=0&h=180' },
    { id: 10, name: 'Lemon Soda', price: 49, category: 'Drinks', rating: 4.3, image: 'https://tse1.mm.bing.net/th/id/OIP.Zm5f0wi3-bhMR2YMFMwWqQHaHa?pid=Api&P=0&h=180' },
    { id: 11, name: 'Cold Coffee', price: 99, category: 'Drinks', rating: 4.6, image: 'https://tse2.mm.bing.net/th/id/OIP.MfY96cuWweupvCJExXXeZQHaFM?pid=Api&P=0&h=180' },
    { id: 12, name: 'Soft Drink', price: 59, category: 'Drinks', rating: 4.0, image: 'https://tse3.mm.bing.net/th/id/OIP.UkTwJV2zYvtuiKKpbabdPwHaE8?pid=Api&P=0' },

    // 🍰 Bakery Items
    { id: 13, name: 'Chocolate Cake', price: 199, category: 'Bakeryitems', rating: 4.7, image: 'https://tse3.mm.bing.net/th/id/OIP.hEGYYu2qIX0J5Qa_VrU5TgHaFc?pid=Api&P=0' },
    { id: 14, name: 'Cup Cake', price: 79, category: 'Bakeryitems', rating: 4.2, image: 'https://tse4.mm.bing.net/th/id/OIP.d16oGcE-q4R0v09Hwa_C-wHaEK?pid=Api&P=0&h=180' },
    { id: 15, name: 'Croissant', price: 89, category: 'Bakeryitems', rating: 4.3, image: 'https://tse2.mm.bing.net/th/id/OIP.XVePMtsdZ-Lk5lcec84fhgHaFj?pid=Api&P=0&h=180' },
    { id: 16, name: 'Donut', price: 99, category: 'Bakeryitems', rating: 4.5, image: 'https://tse4.mm.bing.net/th/id/OIP.caUGn0QNE-FaInu7s1-zjQHaE6?pid=Api&P=0&h=180' },

    // 🍨 Desserts
    { id: 17, name: 'Ice Cream', price: 129, category: 'Desserts', rating: 4.6, image: 'https://tse3.mm.bing.net/th/id/OIP.Q4-hYySsPGNtUGw8WgtfNQHaEK?pid=Api&P=0&h=180' },
    { id: 18, name: 'Chocolate Brownie', price: 149, category: 'Desserts', rating: 4.7, image: 'https://tse2.mm.bing.net/th/id/OIP.cwF8T2LNri01U4DsOd4kBAHaHa?pid=Api&P=0&h=180' },
    { id: 19, name: 'Fruit Salad', price: 119, category: 'Desserts', rating: 4.2, image: 'https://tse1.mm.bing.net/th/id/OIP.Wlh7V7OhMKngqczR7GSJVAHaEO?pid=Api&P=0&h=180' },
    { id: 20, name: 'Gulab Jamun', price: 99, category: 'Desserts', rating: 4.5, image: 'https://tse1.mm.bing.net/th/id/OIP.cGtriqjpxSk9X3889yfxgwHaE8?pid=Api&P=0&h=180' },
  ]

  const [items, setItems] = useState(allitems)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [sortOrder, setSortOrder] = useState("")

useEffect(() => {
  let filtered = allitems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || item.category.toLowerCase() === category.toLowerCase())
  )

  if (sortOrder === "high") {
    filtered = filtered.sort((a, b) => b.price - a.price)
  } else if (sortOrder === "low") {
    filtered = filtered.sort((a, b) => a.price - b.price)
  }

  setItems(filtered)

  // ✅ Save all items to localStorage for Single_page
  localStorage.setItem("items", JSON.stringify(allitems))
}, [search, category, sortOrder])

  return (
    <div>
      <Navbar />

      {/* 🔎 Search + Sort */}
      <div className='mt-5 ml-2 font-bold'>
        <input
          className='border px-2 py-1'
          placeholder='Search items'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className='bg-sky-200 px-4 ml-2' onClick={() => setSortOrder("high")}>High</button>
        <button className='bg-sky-200 px-4 ml-2' onClick={() => setSortOrder("low")}>Low</button>
      </div>

      {/* 📂 Categories */}
      <div className='ml-2 mt-4'>
        <h2 className='font-bold'>Selected Category :</h2>
        <select className="border px-2 py-1 rounded" onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Biryani">Biryani</option>
          <option value="Desserts">Desserts</option>
          <option value="Tiffins">Tiffins</option>
          <option value="Bakeryitems">Bakeryitems</option>
          <option value="Drinks">Drinks</option>
        </select>
      </div>

      {/* 🛒 Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {items.length > 0 ? (
          items.map((item) => (
            <div className='card border p-2 shadow-md rounded' key={item.id}>
              <Link to={`/Single_page/${item.id}`}>
                <img src={item.image.trim()} alt={item.name} className='w-full h-40 object-cover rounded' />
              </Link>
              <h2 className='font-bold mt-2'>{item.name}</h2>
              <p>Price: ₹{item.price}</p>
              <p>Category: {item.category}</p>
              <p>Rating: ⭐ {item.rating}/5</p>
            </div>
          ))
        ) : (
          <p className="ml-2 mt-4 text-red-500">No items found 😞</p>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Menu
