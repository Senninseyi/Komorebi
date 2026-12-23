export type RequestOptions={method?:'GET'|'POST';body?:string;bodyBase64?:string;contentType?:string;engine?:boolean};
export function allowedURL(raw:string,engine=false){let url:URL;try{url=new URL(raw)}catch{throw Error('Enter a complete server URL.')}const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);if(url.username||url.password||(url.protocol!=='https:'&&!(engine&&local&&url.protocol==='http:')))throw Error(engine?'Use HTTPS, or HTTP for a server on localhost.':'Use an HTTPS URL without embedded credentials.');url.hash='';return url.href}
let serial=0;
export async function requestText(raw:string,options:RequestOptions={}):Promise<string>{
 const url=allowedURL(raw,options.engine);
 const native=(globalThis as any).window?.webkit?.messageHandlers?.sourceRequest;
 if(native)return new Promise((resolve,reject)=>{
  const id=`request-${++serial}`;const w=window as any;const pending=w.__komorebiRequests||(w.__komorebiRequests={});
  const timer=setTimeout(()=>{delete pending[id];reject(Error('The source took too long to respond. Try again.'))},65000);
  pending[id]=(body:string,error:string)=>{clearTimeout(timer);delete pending[id];error?reject(Error(error)):resolve(body)};
  w.__komorebiSourceReply=(id:string,body:string,error:string)=>pending[id]?.(body,error);
  native.postMessage({id,url,method:options.method||'GET',body:options.body||'',bodyBase64:options.bodyBase64||'',contentType:options.contentType||'',engine:options.engine?'true':'false'});
 });
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),60000);
 try{
  let body:any=options.body;
  if(options.bodyBase64){const binary=atob(options.bodyBase64);body=Uint8Array.from(binary,c=>c.charCodeAt(0))}
  const response=await fetch(url,{method:options.method||'GET',body:options.method==='POST'?body:undefined,headers:options.contentType?{'Content-Type':options.contentType}:{},signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error(response.status===401||response.status===403?'This server requires authentication or additional permissions. This connection currently supports servers that grant this client access without a login.':`The source returned HTTP ${response.status}.`);
  const text=await response.text();if(text.length>5_000_000)throw Error('Source responses must be smaller than 5 MB.');return text;
 }catch(e:any){if(e.name==='AbortError')throw Error('The source took too long to respond. Try again.');if(e instanceof TypeError)throw Error('Could not reach the server. Check its address and that it is running. Browser previews also require cross-origin access.');throw e}finally{clearTimeout(timer)}
}
