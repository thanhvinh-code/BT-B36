import React from 'react';
import { Link } from 'react-router-dom';
import data from '../../data/news.json';

export default function NewsPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-6">Tin tức</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map(item => (
          <Link key={item.id} to={`/news/${item.id}`} className="card overflow-hidden hover:-translate-y-0.5 transition block">
            <img src={item.thumbnail} alt={item.title} className="h-48 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold line-clamp-2">{item.title}</h3>
              <p className="text-slate-500 line-clamp-2 mt-1">{item.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
