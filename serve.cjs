const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/index.html':'text/html; charset=utf-8','/assets/favicon.svg':'image/svg+xml','/assets/Maksym_Demchenko_QA_Resume.pdf':'application/pdf'};
http.createServer((req,res)=>{
 let url; try {url=new URL(req.url,'http://localhost').pathname;} catch {res.writeHead(400).end();return;}
 if(url==='/') url='/index.html';
 if(!Object.hasOwn(files,url)){res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':files[url]});
 if(req.method==='HEAD'){res.end();return;}
 fs.createReadStream(path.join(__dirname,url)).pipe(res);
}).listen(4173,'127.0.0.1',()=>console.log('Portfolio: http://127.0.0.1:4173'));
