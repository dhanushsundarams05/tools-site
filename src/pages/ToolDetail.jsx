import React from 'react'
import { useParams } from 'react-router-dom'
import EmiTool from './tools/EmiTool'
import AgeTool from './tools/AgeTool'
import BmiTool from './tools/BmiTool'
import HeightConverter from './tools/HeightTool'

export default function ToolDetail(){
  const { slug } = useParams()
  if(slug === 'emi') return <EmiTool />
  if(slug === 'age-calculator') return <AgeTool />
  if(slug === 'bmi-calculator') return <BmiTool />
  if(slug === 'height-converter') return <HeightConverter />
  return <div><h2>Tool: {slug}</h2><p>Tool not implemented yet.</p></div>
}