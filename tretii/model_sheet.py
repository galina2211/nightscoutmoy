import cairo, sys
sys.path.insert(0, '.')
from characters import draw_character, Pose
W,H=2800,1500
s=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H); c=cairo.Context(s)
c.set_source_rgb(0.85,0.83,0.8); c.paint()
specs=[("MARK",Pose(expr="neutral")),("MARK",Pose(expr="shock",arms="phone",hold="phone")),("EVA",Pose(expr="laugh",legs="sit",arms="table")),("ARTEM",Pose(expr="worried",arms="cuffed")),("EVA",Pose(expr="smirk")),("VICTOR",Pose()),("COP",Pose())]
c.select_font_face("Oswald",0,1); c.set_font_size(48)
for i,(w,p) in enumerate(specs):
    c.save(); c.translate(220+i*390, 1380); c.scale(1.25,1.25); draw_character(c,w,p); c.restore()
    c.set_source_rgb(0,0,0); c.move_to(140+i*390,1460); c.show_text(w)
s.write_to_png(sys.argv[1] if len(sys.argv)>1 else 'model_sheet.png')
