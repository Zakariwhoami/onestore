import { useState } from 'react'
import '../App.css'


export default function Hero(){
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-15 items-center mt-20">
      <div className='text-left'>
        <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Upgrade your life with accurated gadgets & home essentials</h2>
        <p className="mt-4 text-gray-200 max-w-xl">Hand-picked international products that make everyday life easier. Designed landing pages, honest reviews, and direct links to the best deals.</p>
        <div className="mt-6 flex gap-3">
          <a href="#gadgets" className="px-5 py-3 bg-white text-blue-500 rounded-md shadow hover:rounded-3xl">Shop Gadgets</a>
          <a href="#home" className="px-5 py-3 border rounded-2xl hover:rounded-md hover:bg-gray-100 ">Shop Home Items</a>
        </div>
        <div className="mt-6 text-sm text-gray-200">No stock. We link to trusted international stores. Prices and shipping vary by seller.</div>
      </div>
      <div className="rounded-lg overflow-hidden bg-white shadow">
        <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=60" alt="hero" className="w-full h-80 object-cover" />
      </div>
    </section>
  );
}