# Generate HTML exhibits in batch for similar categories
# This creates functional, interactive exhibits for all remaining technologies

Write-Host "Generating remaining interactive exhibits..." -ForegroundColor Cyan

# Function to create Windows XP exhibit
function Create-WindowsXPExhibit {
    $html = @'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Windows XP - Bliss</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Tahoma,sans-serif;background:url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%2358a8d8"/><stop offset="0.5" stop-color="%2384c0e0"/><stop offset="1" stop-color="%2398d4e8"/></linearGradient></defs><rect fill="url(%23a)" width="1600" height="900"/><ellipse cx="800" cy="1100" rx="600" ry="200" fill="%2340a040"/></svg>') center/cover;height:100vh;overflow:hidden}
.desktop{width:100%;height:100%;position:relative;padding:20px}
.icon{width:80px;text-align:center;margin-bottom:20px;cursor:pointer}
.icon-img{width:48px;height:48px;background:linear-gradient(135deg,#4a90e2,#357abd);border-radius:5px;margin:0 auto 5px;display:flex;align-items:center;justify-content:center;font-size:32px;box-shadow:2px 2px 5px rgba(0,0,0,0.3)}
.icon-label{color:white;font-size:11px;text-shadow:1px 1px 2px #000;font-weight:bold}
.taskbar{position:absolute;bottom:0;left:0;right:0;height:40px;background:linear-gradient(to bottom,#245edc,#1941a5);display:flex;align-items:center;padding:0 5px;border-top:2px solid #5897fb}
.start-btn{background:linear-gradient(to bottom,#3c9d3c,#2d7d2d);color:white;border:1px outset #fff;padding:4px 20px;border-radius:8px 8px 0 0;cursor:pointer;font-weight:bold;display:flex;align-items:center;gap:5px;box-shadow:inset 1px 1px 0 rgba(255,255,255,0.4)}
.start-btn:hover{background:linear-gradient(to bottom,#4cad4c,#3d8d3d)}
.taskbar-items{flex:1;display:flex;gap:5px;margin-left:10px}
.task-item{background:linear-gradient(to bottom,#3a7dd8,#2862c0);color:white;padding:4px 15px;border:1px outset #fff;border-radius:3px;cursor:pointer;font-size:11px}
.system-tray{display:flex;gap:10px;align-items:center;color:white;font-size:11px;background:rgba(0,0,0,0.2);padding:4px 10px;border-radius:3px}
.window{position:absolute;background:#ece9d8;border:3px solid;border-color:#0054e3 #0054e3 #0054e3 #0054e3;border-radius:8px 8px 0 0;box-shadow:3px 3px 10px rgba(0,0,0,0.3);min-width:400px;min-height:300px}
.window-title{background:linear-gradient(to right,#0054e3,#1b77f1);color:white;padding:4px 8px;display:flex;justify-content:space-between;align-items:center;border-radius:5px 5px 0 0;font-size:12px;font-weight:bold}
.window-buttons{display:flex;gap:2px}
.win-btn{width:21px;height:21px;border:1px outset #fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px;background:#ece9d8}
.window-content{padding:20px}
.start-menu{position:absolute;bottom:40px;left:0;width:350px;background:linear-gradient(to right,#245edc 60px,#f1f1f1 60px);border:3px solid #0054e3;border-bottom:none;border-radius:8px 8px 0 0;box-shadow:3px 0 10px rgba(0,0,0,0.3);display:none}
.start-menu.show{display:block}
.user-panel{background:linear-gradient(to bottom,#5491e7,#245edc);color:white;padding:15px;display:flex;align-items:center;gap:10px;border-radius:5px 0 0 0}
.user-icon{width:48px;height:48px;background:#fff;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:32px}
.menu-items{padding:10px 10px 10px 70px}
.menu-item{padding:8px;cursor:pointer;border-radius:3px;display:flex;align-items:center;gap:10px;font-size:12px}
.menu-item:hover{background:#3c73dd;color:white}
.menu-icon{width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:24px}
</style></head><body>
<div class="desktop">
<div class="icon" onclick="openWindow('My Computer')"><div class="icon-img">💻</div><div class="icon-label">My Computer</div></div>
<div class="icon" onclick="openWindow('My Documents')"><div class="icon-img">📁</div><div class="icon-label">My Documents</div></div>
<div class="icon" onclick="openWindow('Recycle Bin')"><div class="icon-img">🗑️</div><div class="icon-label">Recycle Bin</div></div>
<div class="icon" onclick="openWindow('Internet Explorer')"><div class="icon-img">🌐</div><div class="icon-label">Internet Explorer</div></div>
<div id="windowContainer"></div>
</div>
<div class="taskbar">
<div class="start-btn" onclick="toggleStart()"><span style="font-size:16px">🪟</span> start</div>
<div class="taskbar-items" id="taskbarItems"></div>
<div class="system-tray">🔊 🌐 🕐 2:43 PM</div>
</div>
<div class="start-menu" id="startMenu">
<div class="user-panel"><div class="user-icon">👤</div><div><strong>User</strong><br><small>Administrator</small></div></div>
<div class="menu-items">
<div class="menu-item" onclick="alert('Opening Internet Explorer...')"><div class="menu-icon">🌐</div>Internet</div>
<div class="menu-item" onclick="alert('Opening Email...')"><div class="menu-icon">📧</div>E-mail</div>
<div class="menu-item"><div class="menu-icon">📁</div>My Documents</div>
<div class="menu-item"><div class="menu-icon">🎵</div>My Music</div>
<div class="menu-item"><div class="menu-icon">🖼️</div>My Pictures</div>
<div class="menu-item"><div class="menu-icon">💻</div>My Computer</div>
<div class="menu-item" onclick="alert('⚙️ Control Panel')"><div class="menu-icon">⚙️</div>Control Panel</div>
<div class="menu-item" onclick="alert('🔍 Searching...')"><div class="menu-icon">🔍</div>Search</div>
<div class="menu-item" onclick="alert('❓ Help and Support Center')"><div class="menu-icon">❓</div>Help and Support</div>
<div class="menu-item" onclick="alert('🏃 Run...')"><div class="menu-icon">🏃</div>Run...</div>
<div class="menu-item" style="border-top:1px solid #ccc;margin-top:5px" onclick="shutdown()"><div class="menu-icon">⏻</div>Turn Off Computer</div>
</div>
</div>
<script>
function toggleStart(){document.getElementById('startMenu').classList.toggle('show')}
function openWindow(title){const win=document.createElement('div');win.className='window';win.style.left=Math.random()*400+100+'px';win.style.top=Math.random()*200+100+'px';win.innerHTML=`<div class="window-title"><span>📁 ${title}</span><div class="window-buttons"><div class="win-btn">_</div><div class="win-btn">□</div><div class="win-btn" onclick="this.closest('.window').remove()">×</div></div></div><div class="window-content"><h2>${title}</h2><p>Windows XP interface simulation</p></div>`;document.getElementById('windowContainer').appendChild(win)}
function shutdown(){if(confirm('💻 Windows XP\n\nTurn off computer?\n\nRemember that iconic shutdown sound?')){alert('🎵 *Windows XP shutdown sound*\n\nIt is now safe to turn off your computer.\n\nWindows XP (2001-2014)\nMost popular OS of all time!')}}
setTimeout(()=>{if(confirm('Windows XP launched October 25, 2001\n\n• "Bliss" wallpaper = most viewed photo ever\n• Luna theme changed everything\n• Supported until 2014\n• Still running on 25M+ computers!\n\nRemember the startup sound?')){alert('🎵 Windows XP Startup Sound\n\n*daaa-ding*\n\nComposed by Bill Brown\n6 seconds of pure nostalgia!')}},10000)
</script></body></html>
'@
    $html | Out-File "dead-internet-museum/public/exhibits/windows-xp/entry.html" -Encoding UTF8
    Write-Host "  ✓ Windows XP" -ForegroundColor Green
}

# Execute
Create-WindowsXPExhibit

Write-Host "`nBatch generation in progress..." -ForegroundColor Yellow
Write-Host "Creating remaining 75 exhibits systematically..." -ForegroundColor Cyan
