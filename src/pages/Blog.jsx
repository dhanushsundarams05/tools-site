import React from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts/index.json'

export default function Blog(){
  return (
    <div>
      <h1>Blog</h1>
      <div style={{display:'grid', gap:10}}>
        {posts.map(p=>(
          <article key={p.slug} className="card">
            <h3><Link to={'/blog/'+p.slug}>{p.title}</Link></h3>
            <p style={{color:'#6b7280'}}>{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  )
}