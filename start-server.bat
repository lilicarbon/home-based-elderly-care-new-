@echo off
chcp 65001 >nul
echo ========================================
echo   居家养老服务平台 - 服务器启动脚本
echo ========================================
echo.

REM 检查Python是否可用
python --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到Python，请先安装Python 3.8+
    echo 下载地址：https://www.python.org/downloads/
    pause
    exit /b 1
)

REM 检查项目结构
if not exist "dist\index.html" (
    echo [警告] 未找到dist/index.html文件
    echo 请先运行：npm run build
    echo.
)

REM 检查端口占用
netstat -ano | findstr ":3266 " >nul
if not errorlevel 1 (
    echo [信息] 端口3266已被占用
    echo 正在查找占用进程...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3266 "') do (
        tasklist /FI "PID eq %%a" 2>nul | findstr /v "信息" || echo PID %%a
    )
    echo.
    set /p choice="是否强制关闭并重启？(y/N): "
    if /i "%choice%"=="y" (
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3266 "') do (
            taskkill /F /PID %%a >nul 2>&1 && echo 已关闭进程PID: %%a
        )
        timeout /t 2 /nobreak >nul
    ) else (
        echo 操作取消
        pause
        exit /b 0
    )
)

REM 启动Python HTTP服务器
echo [信息] 正在启动Python HTTP服务器...
echo 端口：3266
echo 目录：dist
echo.

cd /d "%~dp0"
start "" python -m http.server 3266 --directory dist

echo [成功] 服务器已启动！
echo.
echo 访问地址：
echo 本地访问：http://localhost:3266
echo 网络访问：http://%COMPUTERNAME%:3266 （需防火墙放行）
echo.
echo 按任意键打开浏览器...
pause >nul
start http://localhost:3266

echo.
echo 如何让别人访问你的网站：
echo 1. 确保防火墙允许端口3266
echo 2. 获取你的IP地址：ipconfig
echo 3. 分享链接：http://你的IP:3266
echo.
echo 更复杂的部署方案请查看：DEPLOYMENT_GUIDE.md
pause