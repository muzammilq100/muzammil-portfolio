"""the clock on the mantel: five to six when the birthday starts, six when the knock comes"""
import cairocffi as C,math
def clock(h,m,f):
    S=1024; s=C.ImageSurface(C.FORMAT_RGB24,S,S); c=C.Context(s); c.set_source_rgb(236/255,226/255,207/255); c.paint(); c.set_line_cap(C.LINE_CAP_ROUND); ink=lambda: c.set_source_rgb(38/255,26/255,27/255); ink(); c.translate(512,512)
    for i in range(60): a=i*math.pi/30; r=(415,455) if i%5==0 else (442,455); c.set_line_width(11 if i%5==0 else 5); c.move_to(math.sin(a)*r[0],-math.cos(a)*r[0]); c.line_to(math.sin(a)*r[1],-math.cos(a)*r[1]); c.stroke()
    c.select_font_face('DejaVu Serif'); c.set_font_size(92)
    for i,t in enumerate('XII I II III IV V VI VII VIII IX X XI'.split()): a=i*math.pi/6; e=c.text_extents(t); c.move_to(math.sin(a)*352-e[2]/2-e[0],-math.cos(a)*352+33); c.show_text(t)
    for a,L,w in((2*math.pi*(h+m/60)/12,225,26),(2*math.pi*m/60,372,16)): c.set_line_width(w); c.move_to(-math.sin(a)*60,math.cos(a)*60); c.line_to(math.sin(a)*L,-math.cos(a)*L); c.stroke()
    c.arc(0,0,26,0,7); c.fill(); s.write_to_png('/tmp/c.png'); import cv2; cv2.imwrite(f'/home/claude/w/room/tex/{f}.jpg',cv2.imread('/tmp/c.png')[:,:,:3],[1,95])
clock(6,0,'clock'); clock(5,55,'clock555')
