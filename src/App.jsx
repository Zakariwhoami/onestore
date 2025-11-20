import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react';
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import imgproduct from './assets/images.jpg'

const products = [
  {
    id: 1,
    title: 'Portable Bluetooth Speaker',
    price: 'N2,900',
    category: 'Gadgets',
    img: imgproduct,
    affiliate: 'AFFILIATE_LINK_1'
  },
  {
    id: 2,
    title: 'Rechargeable Handheld Vacuum',
    price: 'N5600',
    category: 'Home Items',
    img: imgproduct,
    affiliate: 'AFFILIATE_LINK_2'
  },
  {
    id: 3,
    title: 'Smart LED Strip Lights',
    price: 'N1,200',
    category: 'Home Items',
    img: imgproduct,
    affiliate: 'AFFILIATE_LINK_3'
  },
  {
    id: 4,
    title: 'Wireless Charger Stand',
    price: 'N2,400',
    category: 'Gadgets',
    img: imgproduct,
    affiliate: 'AFFILIATE_LINK_4'
  }
];

const blogPosts = [
  { id: 1, title: 'Top 10 Must-Have Home Gadgets in 2025', excerpt: 'A quick guide to small gadgets that improve everyday life.' },
  { id: 2, title: 'How to Choose LED Lights for Your Room', excerpt: 'Make your room pop with the right lighting choices.' },
  { id: 3, title: 'Affordable Tech Gifts Under 3,000', excerpt: 'Gift ideas that look premium but cost less.' }
];

export default function OneStoreApp() {
  return (
    // <div className="isolate bg-white">

    // </div>
    <div className="absolute inset-x-0 top-0 z-10 bg-gray-50 text-gray-800  mx-auto bg-gradient-to-br from-gray-900 to-gray-700">
      <Header />
      <main className="max-w-6xl text-white mx-auto px-4 py-10">
        <Hero />
        <Categories />
        <Featured products={products} />
        <Blog posts={blogPosts} />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}



function Categories(){
  const cats = [
    { title: 'Smart Watches', desc: 'Stay connected on the go' },
    { title: 'Kitchen Tools', desc: 'Faster cooking, less mess' },
    { title: 'LED Lighting', desc: 'Mood & ambiance' },
    { title: 'Cleaning Gadgets', desc: 'Save time on chores' }
  ];
  return (
    <section className="mt-25">
      <h3 className="text-2xl font-semibold mb-4">Top Categories</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {cats.map((c, i) => (
          <div key={i} className="bg-gray-700 p-4 rounded-lg shadow-sm">
            <div className="h-40 bg-gradient-to-br from-indigo-50 to-blue-50 rounded flex items-center justify-center text-xl font-semibold text-indigo-700">{c.title}</div>
            <p className="mt-3 text-sm text-gray-200">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Featured({products}){
  return (
    <section id="deals" className="mt-25">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold">Featured Products</h3>
        <a href="#" className="text-sm text-indigo-600">See all</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({product}){
  return (
    <div className="bg-blue-100 text-gray-800 rounded-lg shadow-sm overflow-hidden">
      <img src={product.img} alt={product.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h4 className="font-semibold">{product.title}</h4>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-bold">{product.price}</div>
          <a href={product.affiliate} rel="noopener noreferrer" target="_blank" className="px-3 py-1 bg-gray-200 shadow-sm text-white rounded text-sm">Buy now</a>
        </div>
        <div className="mt-3 text-xs text-gray-800">Category: {product.category}</div>
      </div>
    </div>
  );
}

function Blog({posts}){
  return (
    <section id="blog" className="mt-25">
      <h3 className="text-2xl font-semibold mb-4">From the blog</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map(p => (
          <article key={p.id} className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="mt-2 text-sm text-gray-600">{p.excerpt}</p>
            <a href="#" className="mt-3 inline-block text-indigo-600 text-sm">Read more →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA(){
  return (
    <section className="mt-16 bg-gradient-to-r from-gray-600 to-blue-200 text-white rounded-lg p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-bold">Start saving time with smart gadgets</h3>
        <p className="mt-3">Follow our guides and hand-picked lists to find tools that make life easier.</p>
        <div className="mt-6 flex justify-center gap-3">
          <a href="#blog" className="px-6 py-3 bg-white justify-items-center text-indigo-600 rounded font-semibold">Read guides</a>
          <a href="#deals" className="px-6 py-3 bg-gray-300 border rounded">See deals</a>
        </div>
      </div>
    </section>
  );
}


