@echo off
chcp 65001 >nul
echo ========================================
echo   GitHub同步设置脚本
echo ========================================
echo.

REM 检查Git是否安装
where git >nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到Git，请先安装Git
    echo.
    echo 安装步骤：
    echo 1. 访问 https://git-scm.com/download/win
    echo 2. 下载Windows版Git安装程序
    echo 3. 安装时勾选"Add to PATH"
    echo 4. 重新运行此脚本
    echo.
    echo 是否打开下载页面？(Y/n)
    set /p choice=
    if /i "%choice%"=="" set choice=y
    if /i "%choice%"=="y" start https://git-scm.com/download/win
    pause
    exit /b 1
)

REM 检查是否在项目目录
if not exist "package.json" (
    echo [错误] 请在项目根目录运行此脚本
    pause
    exit /b 1
)

echo [步骤1/6] 检查Git配置
echo.
git config --global user.name >nul 2>&1
if errorlevel 1 (
    echo 检测到Git用户信息未配置
    set /p git_username="请输入GitHub用户名："
    set /p git_email="请输入GitHub注册邮箱："
    git config --global user.name "%git_username%"
    git config --global user.email "%git_email%"
    echo 用户信息已配置
) else (
    echo 用户名：%git config --global user.name%
    echo 邮箱：%git config --global user.email%
)
echo.

echo [步骤2/6] 初始化Git仓库
if exist ".git" (
    echo Git仓库已存在，跳过初始化
) else (
    git init
    echo Git仓库初始化完成
)
echo.

echo [步骤3/6] 添加文件到暂存区
git add .
echo 文件已添加到暂存区
echo.

echo [步骤4/6] 提交更改
set commit_message=初始提交：居家养老服务平台项目
git commit -m "%commit_message%"
echo 提交完成
echo.

echo [步骤5/6] 配置远程仓库
echo 请先在GitHub创建仓库：
echo 1. 访问 https://github.com
echo 2. 点击"New repository"
echo 3. 仓库名：home-based-elderly-care
echo 4. 不要勾选"Initialize with README"
echo 5. 点击"Create repository"
echo.
echo 创建完成后，复制仓库HTTPS地址
echo 例如：https://github.com/用户名/home-based-elderly-care.git
echo.
set /p github_url="请输入GitHub仓库URL："
if "%github_url%"=="" (
    echo 未输入URL，跳过远程仓库配置
    goto :skip_remote
)

git remote add origin "%github_url%" 2>nul
if errorlevel 1 (
    git remote set-url origin "%github_url%"
)
echo 远程仓库配置完成
echo.

:skip_remote
echo [步骤6/6] 推送代码到GitHub
echo 即将推送代码到远程仓库...
echo 按Ctrl+C取消，或按任意键继续...
pause >nul

git branch -M main
git push -u origin main

if errorlevel 1 (
    echo.
    echo [错误] 推送失败，可能的原因：
    echo 1. 网络连接问题
    echo 2. 认证失败（需要输入用户名密码）
    echo 3. 远程仓库不存在或无权限
    echo.
    echo 解决方案：
    echo 1. 检查网络连接
    echo 2. 使用Personal Access Token代替密码
    echo    - 访问 GitHub Settings → Developer settings → Personal access tokens
    echo    - 生成token，复制保存
    echo    - 推送时使用token作为密码
    echo 3. 检查远程仓库URL是否正确
    echo.
    set /p retry="重试？(y/N): "
    if /i "%retry%"=="y" (
        git push -u origin main
    )
) else (
    echo.
    echo [成功] 代码已推送到GitHub！
    echo 仓库地址：%github_url%
    echo.
    
    REM 获取GitHub Pages地址
    for /f "tokens=2 delims=/" %%a in ("%github_url%") do set username=%%a
    for /f "tokens=3 delims=/" %%b in ("%github_url%") do set reponame=%%b
    set reponame=%reponame:.git=%
    
    echo 启用GitHub Pages部署：
    echo 1. 访问 https://github.com/%username%/%reponame%/settings/pages
    echo 2. 在"Source"部分选择"Deploy from a branch"
    echo 3. 分支选择"main"，文件夹选择"/ (root)"
    echo 4. 点击"Save"
    echo 5. 等待几分钟后访问：
    echo    https://%username%.github.io/%reponame%/
    echo.
)

echo ========================================
echo   已完成GitHub同步设置
echo ========================================
echo.
echo 其他有用的命令：
echo git status              - 查看仓库状态
echo git log --oneline       - 查看提交历史
echo git pull                - 拉取远程更新
echo git push                - 推送本地更新
echo.
echo 后续更新代码：
echo 1. git add .
echo 2. git commit -m "提交说明"
echo 3. git push
echo.
pause