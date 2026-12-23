"""Hoja de contacto: python hoja.py <carpeta> <salida.jpg> [columnas]"""
import sys,glob,re
from PIL import Image,ImageDraw
fs=sorted([f for f in glob.glob(sys.argv[1]+'/frame-*.png')],key=lambda f:float(re.search(r'at-([\d.]+)s',f).group(1))); fs=[f for f in fs if '-at-57.95s' not in f]
c=int(sys.argv[3]) if len(sys.argv)>3 else 5; w,h=384,683; r=-(-len(fs)//c); o=Image.new('RGB',(c*w,r*h))
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB').resize((w-6,h-6)); ImageDraw.Draw(im).text((6,6),re.search(r'at-([\d.]+)s',f).group(1),fill='red'); o.paste(im,((i%c)*w,(i//c)*h))
o.save(sys.argv[2],quality=88)
