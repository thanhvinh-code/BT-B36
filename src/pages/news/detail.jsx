import React from 'react';
import { useParams, Link } from 'react-router-dom';
import data from '../../data/news.json';

export default function NewsDetail() {
  const { id } = useParams();
  const item = data.find(n => n.id === id);
  if (!item) return <div className="py-10 text-center text-slate-500">Không tìm thấy bài viết</div>;

  return (
    <div className="py-8 max-w-3xl mx-auto">
      <Link to="/news" className="text-emerald-600">← Quay lại</Link>
      <h1 className="text-3xl font-bold mt-2">{item.title}</h1>
      <img src={item.thumbnail} alt={item.title} className="rounded-xl mt-4" />
      <article className="prose dark:prose-invert mt-4">{item.content}</article>
    </div>
  );
}
