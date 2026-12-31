@echo off
chcp 65001 >nul
echo ========================================================
echo   虚海纪年仪 · 本机免下载热更新服务（端口 18755）
echo   地址：http://127.0.0.1:18755/aether-chronicle-latest.js
echo   保持此窗口开启，酒馆刷新或点「立即原地热更新」即自动同步最新版！
echo ========================================================
"E:\env\node.exe" -e "const http=require('http'),fs=require('fs'),path=require('path');const root=__dirname;const mime={'.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.html':'text/html; charset=utf-8'};http.createServer((req,res)=>{res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Cache-Control','no-store');const clean=(req.url||'/').split('?')[0];const fp=path.join(root,clean==='/'?'preview.html':clean);fs.readFile(fp,(e,b)=>{if(e){res.writeHead(404);res.end('404');return;}res.writeHead(200,{'Content-Type':mime[path.extname(fp)]||'application/octet-stream'});res.end(b);});}).listen(18755,'127.0.0.1',()=>console.log('热更新服务运行中: http://127.0.0.1:18755/aether-chronicle-latest.js'));"
pause
