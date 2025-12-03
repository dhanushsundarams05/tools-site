import React from 'react'
import { useParams } from 'react-router-dom'
import EmiTool from './tools/EmiTool'
import AgeTool from './tools/AgeTool'

export default function ToolDetail(){
  const { slug } = useParams()
  if(slug === 'emi') return <EmiTool />
  if(slug === 'age-calculator') return <AgeTool />
  return <div><h2>Tool: {slug}</h2><p>Tool not implemented yet.</p></div>
}