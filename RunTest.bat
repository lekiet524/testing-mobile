@echo off
title HE THONG RUN AUTOMATION TEST - AWARE QA
color 0A
cls

echo =======================================================
echo     HE THONG TU DONG KICH HOAT AUTOMATION TEST
echo =======================================================
echo.
echo [*] Dang kiem tra va khoi dong Appium Server...
echo.
:: Dọn dẹp tiến trình cũ chống nghẹt cổng
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM appium >nul 2>&1
timeout /t 1 /nobreak >null

:: Tự động bật Appium Server ở một tiến trình ngầm (nếu chưa bật)
start /b appium --allow-insecure=*:chromedriver_autodownload

:: Chờ 5 giây để Appium khởi động ổn định
timeout /t 5 /nobreak >null

echo [*] Kich hoat giao dien Web nhan lenh tai cong 3000...
echo -------------------------------------------------------
echo [Chao mung] Giao dien cho QA da san sang!
echo [-] De test, QA truy cap vao link: http://localhost:3000
echo.
echo [!] LUU Y: KHONG DUOC DONG CUA SO NAY KHI DANG TEST
echo -------------------------------------------------------
echo.

:: Chạy file Web Server
node app.js

echo -------------------------------------------------------
echo [*] Test da chay xong! Dang tien hanh bien dich bao cao Allure...

echo.
echo =======================================================
echo       QUY TRINH HOAN THANH - CO THE DONG CUA SO NAY
echo =======================================================
pause