setsid google-chrome --headless=new --remote-debugging-port=${1:-9333} --user-data-dir=/tmp/ch${1:-9333} --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist --no-sandbox --mute-audio --window-size=${2:-640,360} about:blank >/tmp/ch.log 2>&1 &
echo $! > /home/claude/w/chrome${1:-9333}.pid
