import JSON5 from 'json5';
import {parseDocument} from 'yaml';
export const DIRECT_FORMATS='JSON, JSON5 or YAML';
export function parseDataDocument(text:string):any {
 if(typeof text!=='string'||text.length>5_000_000)throw Error('Source documents must be smaller than 5 MB.');
 const input=text.replace(/^\uFEFF/,'').trim();
 if(!input||input.startsWith('<')||input.includes('\u0000'))throw Error('Choose a valid JSON, JSON5 or YAML source document. Other extension families need a compatible engine.');
 let data:any;
 try{data=JSON.parse(input)}catch{
  try{data=JSON5.parse(input)}catch{
   try{const doc=parseDocument(input,{uniqueKeys:true,version:'1.2',maxAliasCount:50} as any);if(doc.errors.length)throw doc.errors[0];data=doc.toJS({maxAliasCount:50})}catch{throw Error('Choose a valid JSON, JSON5 or YAML source document. Executable extension packages belong in Compatibility.')}
  }
 }
 if(!data||typeof data!=='object')throw Error('The file must contain a source or repository, rather than plain text or executable code.');
 return data;
}
export function isAndroidPackage(name:string){return /\.(apk|jar)$/i.test(name)}
export function validatePackage(name:string,size:number){if(!isAndroidPackage(name))throw Error('This engine accepts Tachiyomi/Mihon APK and JAR extension packages. Other plugin families need their own engine.');if(!size||size>20_000_000)throw Error('Extension packages must be between 1 byte and 20 MB.');}
