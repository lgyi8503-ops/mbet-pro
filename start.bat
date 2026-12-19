@echo off
title mBet (မောင်ဒီ) Server
cd /d "%~dp0"
if not exist node_modules (
  echo Installing packages...
  npm install express
)
start http://localhost:3000
node server.js
pause