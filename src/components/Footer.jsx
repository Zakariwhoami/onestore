import { useState } from 'react'
import '../App.css'


export default function Footer(){
  return (
    <footer className="mt-16 bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-start justify-between gap-6">
        <div>
          <h4 className="font-bold">OneStore</h4>
          <p className="mt-2 text-sm text-gray-600 max-w-xs">Curated gadgets & home items from trusted international sellers. We may earn a commission from links on this site.</p>
        </div>
        <div className="flex gap-8">
          <div>
            <h5 className="font-semibold">Shop</h5>
            <ul className="mt-2 text-sm text-gray-600">
              <li>Gadgets</li>
              <li>Home Items</li>
              <li>Best Deals</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold">Support</h5>
            <ul className="mt-2 text-sm text-gray-600">
              <li>Contact</li>
              <li>Privacy</li>
              <li>Affiliate Disclosure</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 text-gray-500 text-sm py-3 text-center">© {new Date().getFullYear()} OneStore — Built by Zakariya</div>
    </footer>
  );
}
