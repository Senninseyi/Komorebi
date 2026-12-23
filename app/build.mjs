import {build} from 'esbuild';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
fs.mkdirSync('dist',{recursive:true});
await build({entryPoints:['index.tsx'],bundle:true,outfile:'dist/app.js',minify:true,define:{'process.env.NODE_ENV':'"production"'},alias:{'react-native':'react-native-web'}});
fs.copyFileSync('index.html','dist/index.html');
if(process.platform==='darwin'){
 fs.mkdirSync('.swift-cache',{recursive:true});
 execFileSync('xcrun',['swiftc','DesktopHost.swift','-o','Komorebi','-module-cache-path','.swift-cache','-framework','Cocoa','-framework','WebKit'],{stdio:'inherit'});
 const bundle='dist/mac-arm64/Komorebi.app/Contents';
 fs.mkdirSync(bundle+'/MacOS',{recursive:true});
 fs.mkdirSync(bundle+'/Resources/dist',{recursive:true});
 fs.copyFileSync('Komorebi',bundle+'/MacOS/Komorebi');
 for(const name of ['index.html','app.js']){
  fs.copyFileSync('dist/'+name,bundle+'/Resources/dist/'+name);
 }

 fs.writeFileSync(bundle+'/Info.plist',`<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>CFBundleExecutable</key><string>Komorebi</string><key>CFBundleIdentifier</key><string>org.komorebi.reader</string><key>CFBundleName</key><string>Komorebi</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleVersion</key><string>1.0</string><key>NSHighResolutionCapable</key><true/><key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict></dict></plist>`);
}
console.log('Reader built successfully.');
