import React,{useEffect,useState} from 'react';
import {View,Image,Text,Pressable} from 'react-native';
export default function ReaderPage({uri,width,index,onPosition}:{uri:string;width:number;index:number;onPosition:(index:number,y:number)=>void}){
 const [ratio,setRatio]=useState(1050/760),[failed,setFailed]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;setFailed(false);setRatio(1050/760);Image.getSize(uri,(w,h)=>{if(active&&w>0&&h>0)setRatio(h/w)},()=>{if(active)setFailed(true)});return()=>{active=false}},[uri,retry]);
 return <View onLayout={e=>onPosition(index,e.nativeEvent.layout.y)} style={{width}}>{failed?<View style={{minHeight:250,backgroundColor:'#1b211a',alignItems:'center',justifyContent:'center',padding:25,gap:20}}><Text style={{color:'#ddd'}}>Page {index+1} could not load.</Text><Pressable accessibilityRole="button" onPress={()=>{setFailed(false);setRetry(n=>n+1)}} style={{padding:14,backgroundColor:'#d2edaa',borderRadius:6}}><Text>Retry page</Text></Pressable></View>:<Image key={`${uri}-${retry}`} accessibilityLabel={`Comic page ${index+1}`} source={{uri}} onError={()=>setFailed(true)} resizeMode="contain" style={{width,height:width*ratio}}/>}</View>
}
