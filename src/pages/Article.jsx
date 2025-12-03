import React from 'react'
import { useParams } from 'react-router-dom'
import posts from '../data/posts/index.json'

export default function Article(){
  const { slug } = useParams()
  const post = posts.find(p=>p.slug === slug)
  if(!post) return <div>Not found</div>
  return (
    <article>
      <h1>{post.title}</h1>
      <div className="card" style={{marginTop:12}}>
        <div dangerouslySetInnerHTML={{__html:post.content}} />
      </div>
    </article>
  )
}