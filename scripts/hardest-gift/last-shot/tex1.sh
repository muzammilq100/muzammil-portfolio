# one picture to one folder:   tex1.sh <name> <png> <tex|tex_l> <width px> <srgb|linear> <alpha 0|1> <rdo>
O=$(cd "$(dirname "$0")/../../.." && pwd)/static/rooms/hardest-gift   # needs the ktx tool from KTX-Software, and npm i sharp
node -e "const sharp=require('sharp');(async()=>{let i=sharp('$2');const m=await i.metadata(),k=Math.min(1,$4/m.width),w=Math.round(m.width*k/4)*4,h=Math.round(m.height*k/4)*4;i=i.resize(w,h,{fit:'fill',kernel:'lanczos3'});i=$6?i.ensureAlpha():i.removeAlpha();await i.toColourspace('srgb').png({compressionLevel:1}).toFile('/tmp/t1_$1.png')})()"
f=$([ $6 = 1 ] && echo R8G8B8A8_ || echo R8G8B8_)$([ $5 = srgb ] && echo SRGB || echo UNORM)
ktx create --format $f --assign-tf $5 --generate-mipmap --encode uastc --uastc-quality 2 --uastc-rdo --uastc-rdo-l $7 --zstd 18 /tmp/t1_$1.png $O/$3/$1.ktx2; ls -la $O/$3/$1.ktx2 | awk '{print $5,$9}'
