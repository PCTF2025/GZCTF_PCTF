#!/usr/bin/env bash
# 在 Windows 侧（.NET 10 SDK）编译 GZCTF，产物供部署使用。
#
# 路径统一约定（2026-11 起）：
#   编译目录  D:\Coding\GZCTF_PCTF\src      源码暂存
#   发布产物  D:\Coding\GZCTF_PCTF\publish  dotnet publish 输出
#
# 用法：bash tools/build-gzctf.sh [--with-frontend]
set -euo pipefail

REPO_ROOT="$(cd "$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)" && pwd)"
WIN_ROOT_D='D:\Coding\GZCTF_PCTF'
D_ROOT='/mnt/d/Coding/GZCTF_PCTF'
PS='/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe'
WITH_FRONTEND=0
[[ "${1:-}" == "--with-frontend" ]] && WITH_FRONTEND=1

echo "== 1/4 同步源码到 $WIN_ROOT_D\\src"
mkdir -p "$D_ROOT/src/GZCTF"
rsync -a --delete \
  --exclude 'node_modules' --exclude 'build' --exclude 'wwwroot' \
  --exclude 'ClientApp/node_modules' --exclude 'ClientApp/build' \
  "$REPO_ROOT/src/GZCTF/" "$D_ROOT/src/GZCTF/"

# 中央包管理与解决方案文件（缺了会 NU1015 还原失败）
for f in src/Directory.Packages.props src/GZCTF.slnx src/GZCTF.slnx.DotSettings; do
  [ -e "$REPO_ROOT/$f" ] && cp -a "$REPO_ROOT/$f" "$D_ROOT/$(dirname "$f")/"
done
for f in LICENSE.txt LICENSE_ADDENDUM.txt; do
  [ -e "$REPO_ROOT/$f" ] && cp -a "$REPO_ROOT/$f" "$D_ROOT/"
done
[ -d "$REPO_ROOT/assets" ] && rsync -a --delete "$REPO_ROOT/assets/" "$D_ROOT/assets/"

if [[ $WITH_FRONTEND -eq 1 ]]; then
  echo "== 2/4 构建前端"
  ( cd "$REPO_ROOT/src/GZCTF/ClientApp" && rm -rf build && npx vite build )
  rm -rf "$D_ROOT/src/GZCTF/wwwroot/static" "$D_ROOT/src/GZCTF/wwwroot/index.html"
  mkdir -p "$D_ROOT/src/GZCTF/wwwroot"
  cp -r "$REPO_ROOT/src/GZCTF/ClientApp/build/." "$D_ROOT/src/GZCTF/wwwroot/"
else
  echo "== 2/4 跳过前端构建（--with-frontend 可开启）"
fi

echo "== 3/4 还原"
"$PS" -NoProfile -Command "Set-Location '$WIN_ROOT_D'; dotnet restore src\\GZCTF\\GZCTF.csproj --nologo 2>&1 | Select-Object -Last 1"

echo "== 4/4 发布 -> $WIN_ROOT_D\\publish"
rm -rf "$D_ROOT/publish"
"$PS" -NoProfile -Command "Set-Location '$WIN_ROOT_D'; dotnet publish src\\GZCTF\\GZCTF.csproj -c Release -r linux-x64 --self-contained false -o '$WIN_ROOT_D\\publish' --nologo -p:SkipFrontendBuild=true 2>&1 | Select-String -Pattern 'error CS' | Select-Object -First 5; Write-Output '---DONE---'"

[[ -f "$D_ROOT/publish/GZCTF.dll" ]] || { echo "发布失败：找不到 GZCTF.dll"; exit 1; }
echo "✅ 完成：$WIN_ROOT_D\\publish"
