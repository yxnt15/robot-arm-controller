// Run:  npm i ws   then   node relay.js
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const srv=http.createServer((q,r)=>{
  const name=path.basename(q.url.split('?')[0])||'index.html';
  fs.readFile(path.join(__dirname,name),(e,d)=>{
    if(e){r.writeHead(404);return r.end('not found')}
    r.writeHead(200,{'Content-Type':'text/html'});r.end(d)})});
const wss=new WebSocketServer({server:srv});
wss.on('connection',ws=>ws.on('message',d=>{
  for(const c of wss.clients) if(c!==ws&&c.readyState===1) c.send(d.toString())}));
srv.listen(8765,'0.0.0.0',()=>console.log('Relay running on port 8765'));
