const fs = require('fs')
const path = require('path')
const posts = require('../src/data/posts/index.json')

const base = 'https://yourdomain.com' // change to your domain
const urls = [
  base + '/',
  base + '/tools',
  base + '/blog'
]

posts.forEach(p => urls.push(base + '/blog/' + p.slug))
// add tools
const tools = ['emi','age-calculator','height-converter','bmi-calculator']
tools.forEach(t => urls.push(base + '/tools/' + t))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `
  <url>
    <loc>${u}</loc>
  </url>`).join('')}
</urlset>`

fs.writeFileSync(path.join(__dirname, '..', 'public', 'sitemap.xml'), sitemap)
console.log('Sitemap generated at public/sitemap.xml')