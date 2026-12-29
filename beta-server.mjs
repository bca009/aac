// Node 22+. Local single-user preview only. Never expose this port to a network.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const host='127.0.0.1:8787';
const files={'/speakeasy.html':'text/html; charset=utf-8','/manifest.webmanifest':'application/manifest+json','/icon.svg':'image/svg+xml','/sw.js':'text/javascript'};
let busy=false, remaining=100;
createServer(async(req,res)=>{
  function reply(status,data='',type='text/plain'){
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff'});
    res.end(data);
  }
  if(req.headers.host!==host)return reply(403);
  if(req.method==='GET' && Object.hasOwn(files,req.url)){
    try{return reply(200,await readFile(new URL('.'+req.url,import.meta.url)),files[req.url]);}
    catch{return reply(404);}
  }
  if(req.method!=='POST'||req.url!=='/suggest')return reply(404);
  if(req.headers.origin!=='http://'+host || req.headers['content-type']!=='application/json')return reply(403);
  if(!process.env.OPENAI_API_KEY)return reply(503);
  if(busy||remaining<=0)return reply(429);
  busy=true;
  try{
    let body='';
    req.setEncoding('utf8');
    for await(const chunk of req){body+=chunk;if(body.length>8192)return reply(413);}
    const {draft}=JSON.parse(body);
    if(typeof draft!=='string'||!draft.trim()||draft.length>500)return reply(400);
    remaining--;
    const result=await fetch('https://api.openai.com/v1/responses',{
      method:'POST',signal:AbortSignal.timeout(12000),
      headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({model:'gpt-6-luna',store:false,max_output_tokens:320,
        instructions:'You are an AAC sentence completer. Expand the draft into three brief alternatives in the same language and tone. Preserve negation, names and directions. Do not invent symptoms or answer questions. Return only one unnumbered suggestion per line.',
        input:draft})
    });
    if(!result.ok)return reply(502);
    const response=await result.json();
    const choices=response.output.flatMap(x=>x.content||[]).filter(x=>x.type==='output_text')
      .flatMap(x=>x.text.split('\n')).map(x=>x.trim()).filter(Boolean).slice(0,3);
    if(!choices.length||response.status!=='completed')return reply(502);
    reply(200,JSON.stringify(choices),'application/json');
  }catch{reply(502);}finally{busy=false;}
}).listen(8787,'127.0.0.1',()=>console.log('http://'+host+'/speakeasy.html'));
