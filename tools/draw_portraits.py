"""Draw original 64px campus portraits. Run with Python and Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/portraits"
INK, CREAM, WHITE = "#202c32","#fff1c4","#fffaf0"
GOLD, ORANGE, RUST = "#ffca4f","#ee9043","#ae5034"
GREEN, TEAL, MINT = "#235346","#398574","#8bd09a"
RED, PINK, ROSE = "#c64442","#f28b7b","#ef7379"
NAVY, BLUE, SKY = "#324463","#547fa5","#91d9e1"
BROWN, TAN, PLUM = "#804633","#ce8550","#79466a"
BLACK, GREY = "#303341","#8899a2"

def mix(color, target, f):
    return "#" + "".join(f"{round(int(color[i:i+2],16)*(1-f)+int(target[i:i+2],16)*f):02x}" for i in (1,3,5))


def rect(x,y,w,h,c,r=0,edge=None):
    d.rounded_rectangle((x,y,x+w-1,y+h-1),r,c,edge,2)


def oval(x,y,w,h,c,edge=None):
    d.ellipse((x-w,y-h,x+w,y+h),c,edge,2)


def line(c,*pts,w=2):
    d.line(pts,c,w,joint="curve")


def poly(c,*pts,edge=INK):
    d.polygon(pts,c)
    if edge:
        line(edge,*pts,*pts[:2])


def star(x,y,c=WHITE):
    rect(x-2,y,5,1,c)
    rect(x,y-2,1,5,c)


def base():
    global image,d
    image=Image.new("RGB",(64,64),"#efd899")
    d=ImageDraw.Draw(image)
    rect(0,38,64,26,"#e7c67c")
    rect(0,50,64,14,"#d5ab65")
    for x,y in [(6,17),(56,9),(58,44),(8,48)]:
        star(x,y,CREAM)
    for x,y in [(4,28),(53,14),(10,10),(59,36),(5,52)]:
        rect(x,y,2,2,"#cc9f55")


def shirt(c,style):
    shade=mix(c,INK,.38)
    light=mix(c,WHITE,.32)
    poly(c,5,66,7,58,12,54,24,50,39,50,51,54,56,58,58,66)
    poly(shade,40,52,51,55,55,59,56,65,48,65,46,59,46,65,39,65,edge=None)
    line(light,10,59,13,56,20,54)
    line(shade,16,59,16,64)
    if style in ("varsity","strap","hood"):
        poly(CREAM,20,51,43,51,36,66,27,66)
    else:
        oval(31,51,10,8,shade,INK)
    if style=="varsity":
        for x in (11,48):
            rect(x,56,4,8,CREAM)
            rect(x,56,2,8,shade)
    if style=="hood":
        for x in (22,40):
            rect(x,56,2,7,WHITE)
            rect(x,61,2,2,INK)
        line(shade,12,53,18,58,29,60)
    if style=="strap":
        line(INK,49,53,35,65,w=6)
        line(TAN,48,53,34,65,w=3)
        rect(41,57,4,3,GOLD)
    if style=="tie":
        poly(WHITE,16,52,31,55,47,52,39,62,31,57,24,62)
        poly(RED,28,57,35,57,32,60,34,65,29,65,31,60,edge=None)
    if style=="stripe":
        rect(9,60,45,2,CREAM)
    if style=="overalls":
        for x in (17,42):
            rect(x,54,5,10,NAVY)
            rect(x+1,59,2,2,GOLD)
        rect(17,62,30,2,NAVY)


def eyes(m,y=33,x=22,ink=INK):
    for k,cx in enumerate((x,63-x)):
        if m=="joy" or (m=="wink" and k):
            line(ink,cx-3,y+1,cx-1,y-2,cx+1,y-2,cx+3,y+1)
        elif m in ("sleep","zen"):
            line(ink,cx-3,y,cx-2,y+1,cx+2,y+1,cx+3,y)
        elif m in ("tired","bored","grump"):
            rect(cx-3,y-1,7,2,ink)
            rect(cx-1,y,3,3,ink)
            if m=="tired": rect(cx-2,y+4,5,1,BROWN)
        elif m=="dot":
            rect(cx-1,y,3,3,ink)
        else:
            rect(cx-2,y-3,5,8 if m=="wow" else 7,ink,2)
            rect(cx-1,y-2,2,2,WHITE)
        if m in ("grump","focus"):
            line(ink,cx-3,y-(4 if k else 6),cx+3,y-(6 if k else 4))
        elif m=="worried":
            line(ink,cx-3,y-(7 if k else 5),cx+3,y-(5 if k else 7))


def mouth(m,y=42):
    if m in ("joy","open","wink"):
        rect(27,y-1,10,6,INK,2)
        rect(29,y+2,6,2,ROSE)
    elif m in ("wow","sleep","dot"):
        oval(31,y+1,2,2,INK)
    elif m in ("grump","worried"):
        line(INK,28,y+2,30,y,33,y,35,y+2)
    elif m in ("focus","bored","tired"):
        rect(29,y+1,6,2,INK)
    elif m=="smirk":
        line(INK,30,y+1,34,y+1,37,y-1)
    else:
        line(INK,28,y,30,y+2,33,y+2,35,y)


def blush(y=39):
    for x in (15,43):
        rect(x,y,6,2,PINK,1)


def glasses(kind):
    if kind not in ("round","square","shades","gold"): return
    color=BROWN if kind=="gold" else INK
    for x in (11,30,49): rect(x,31,4,2,color)
    # Bridge and outer temples only; retain the original expression behind lenses.
    for cx in (22,41):
        if kind=="shades":
            rect(cx-8,28,17,11,INK,4)
            line(SKY,cx-4,35,cx,30)
        elif kind=="square":
            rect(cx-8,28,17,11,None,2,color)
        else:
            oval(cx,33,8,7,None,color)


# Each fringe is an individual hairline across the forehead, from left to right.
FRINGE = {
    "windswept":[(13,34),(19,22),(19,27),(34,18),(31,24),(43,20),(49,30)],
    "part":[(14,31),(25,25),(31,17),(36,23),(45,26),(49,32)],
    "straight":[(14,38),(15,24),(22,24),(24,20),(24,24),(38,24),(40,21),(40,24),(48,24),(49,39)],
    "messy":[(13,31),(18,22),(20,26),(26,20),(30,28),(36,21),(41,26),(44,20),(50,32)],
    "crop":[(14,27),(17,19),(21,19),(24,16),(27,19),(39,19),(43,17),(48,23),(50,28)],
    "wave":[(13,36),(16,26),(25,23),(30,25),(39,16),(44,25),(47,27),(50,36)],
    "zig":[(13,30),(17,19),(23,25),(26,19),(32,25),(37,18),(43,24),(47,20),(50,30)],
    "sweep":[(13,33),(17,24),(22,16),(26,21),(37,26),(35,22),(46,26),(49,35)],
    "fluff":[(14,30),(18,25),(23,25),(27,21),(30,24),(35,24),(39,20),(42,23),(48,24),(50,31)],
    "buzz":[(13,30),(17,18),(46,18),(50,30)],
    "split":[(14,36),(19,23),(27,25),(31,19),(34,25),(40,22),(46,27),(50,33)],
    "asym":[(13,40),(17,26),(25,26),(37,20),(42,17),(46,24),(49,29)],
}
TOP = {
    "regular":[(11,19),(15,12),(22,8),(38,7),(47,11),(52,19)],
    "tuft":[(11,18),(16,12),(15,7),(24,9),(30,4),(34,8),(44,7),(52,17)],
    "punk":[(10,17),(15,17),(13,8),(21,11),(25,3),(30,9),(37,3),(36,9),(48,6),(46,12),(54,12),(51,19)],
    "wave":[(10,19),(14,12),(23,9),(32,5),(45,5),(43,8),(50,11),(54,20)],
    "neat":[(11,20),(14,13),(21,9),(42,9),(49,13),(52,21)],
    "flat":[(11,20),(11,12),(14,9),(49,9),(52,12),(52,20)],
    "low":[(12,23),(15,15),(22,10),(41,10),(49,16),(51,23)],
}
skins=["#ffdaab","#efb27e","#b8704f","#ffd1a0","#d58960","#93563e"]
hues=[BLACK,"#884936","#315957","#925875","#3a4367","#d88e38","#b85436","#827473","#55403d","#528687","#694e79","#d4baa1"]
# top, bangs, headwear or hair silhouette, eyewear, expression, skin, hair, garment
humans=[
 ("tuft","messy","phones","-","open",1,0,RED,"hood"),
 ("regular","part","-","round","calm",0,1,TEAL,"tie"),
 ("low","crop","cap","-","wink",4,0,BLUE,"varsity"),
 ("wave","asym","bob","-","tired",3,3,NAVY,"stripe"),
 ("punk","zig","-","-","grump",2,5,MINT,"strap"),
 ("regular","fluff","curl","-","joy",5,0,GOLD,"overalls"),
 ("neat","straight","-","square","bored",0,2,PLUM,"tie"),
 ("low","split","beanie","-","dot",1,8,RED,"stripe"),
 ("wave","windswept","-","-","smirk",4,4,TEAL,"varsity"),
 ("neat","sweep","bun","gold","happy",3,0,WHITE,"overalls"),
 ("regular","messy","bucket","-","wow",0,1,TEAL,"strap"),
 ("flat","buzz","-","-","focus",5,8,ORANGE,"varsity"),
 ("tuft","part","clip","-","joy",1,9,RED,"strap"),
 ("regular","wave","bob","round","worried",2,6,CREAM,"hood"),
 ("punk","crop","band","-","open",0,0,BLUE,"stripe"),
 ("low","asym","-","shades","smirk",1,11,RED,"tie"),
 ("regular","straight","beret","-","zen",3,4,ORANGE,"overalls"),
 ("wave","fluff","phones","square","tired",0,5,GREEN,"hood"),
 ("low","buzz","backcap","-","happy",4,0,PLUM,"stripe"),
 ("tuft","windswept","scarf","-","wink",0,6,NAVY,"strap"),
 ("regular","crop","curl","round","wow",2,8,BLUE,"varsity"),
 ("neat","zig","pins","-","grump",3,10,CREAM,"tie"),
 ("wave","part","long","-","zen",4,0,GOLD,"hood"),
 ("tuft","fluff","sprout","-","dot",0,2,MINT,"overalls"),
 ("flat","straight","mask","-","bored",1,7,NAVY,"strap"),
 ("punk","messy","-","square","happy",3,6,TEAL,"stripe"),
 ("regular","wave","pom","-","sleep",0,0,PLUM,"hood"),
 ("wave","sweep","-","gold","open",5,11,ORANGE,"tie"),
 ("regular","split","tails","-","wink",1,1,BLUE,"overalls"),
 ("low","buzz","phones","-","zen",2,9,CREAM,"stripe"),
 ("neat","asym","bucket2","round","dot",3,0,RED,"varsity"),
 ("tuft","zig","bandana","-","focus",4,4,GOLD,"strap"),
 ("neat","part","bun","-","sleep",1,3,TEAL,"hood"),
 ("wave","windswept","clip","square","joy",0,8,PLUM,"stripe"),
 ("punk","split","scarf","-","wow",3,11,GREEN,"varsity"),
]


def human(top,bangs,extra,spec,m,skin,h,c,style):
    base()
    hair=hues[h]
    light=mix(hair,CREAM,.3)
    tone=skins[skin]
    shadow=mix(tone,BROWN,.32)
    if extra in ("bob","long"):
        rect(8,11,48,43 if extra=="bob" else 55,hair,15,INK)
        rect(6,28,52,23 if extra=="bob" else 32,hair,6,INK)
    if extra=="bun":
        oval(43,11,11,10,hair,INK)
        line(light,38,7,42,5,46,5)
        rect(32,12,17,3,GOLD)
    if extra=="tails":
        for x in (11,52):
            oval(x,33,8,14,hair,INK)
            rect(x-3,21,7,4,RED)
    shirt(c,style)
    rect(25,43,14,15,shadow,6,INK)
    for x in (12,51):
        oval(x,35,5,6,tone,INK)
        rect(x-1,33,3,4,shadow)
    rect(11,11,42,43,shadow,17,INK)
    rect(13,13,36,37,tone,14)
    rect(16,27,2,7,mix(tone,WHITE,.33))
    outline=FRINGE[bangs]+TOP[top][::-1]
    poly(hair,*[v for point in outline for v in point])
    line(light,16,16,20,13,27,12,w=2)
    rect(30,11,4,2,light)
    if extra=="curl":
        for x,y in [(12,21),(16,15),(22,11),(29,11),(36,10),(43,13),(50,19),(49,23)]:
            oval(x,y,7,7,INK)
        for x,y in [(12,21),(16,15),(22,11),(29,11),(36,10),(43,13),(50,19),(49,23)]:
            oval(x,y,5,5,hair)
            line(light,x-3,y-2,x,y-4,x+2,y-4)
    if extra in ("clip","pins"):
        line(GOLD,14,24,20,17,w=3)
        line(RED,18,25,23,19)
        if extra=="pins":star(46,19,CREAM)
    if extra=="sprout":
        line(GREEN,32,12,32,5)
        oval(27,5,5,3,MINT,INK)
        oval(37,4,5,3,MINT,INK)
    if extra=="phones":
        d.arc((7,3,56,46),180,360,INK,5)
        d.arc((8,4,55,45),185,355,c,2)
        for x in (6,49):
            rect(x,26,9,16,INK,4)
            rect(x+2,29,5,10,c,2)
            rect(x+3,30,2,5,CREAM)
    if extra in ("beanie","pom"):
        if extra=="pom":oval(31,6,6,6,CREAM,INK)
        rect(10,6,44,21,c,10,INK)
        rect(8,16,48,10,c,3,INK)
        for x in range(13,53,5):rect(x,18,2,6,mix(c,INK,.24))
        rect(39,18,9,6,CREAM)
        rect(42,19,3,4,GOLD)
    if extra in ("cap","backcap","bucket","bucket2"):
        rect(11,5,42,22,c,11,INK)
        rect(20,8,6,2,CREAM)
        if extra=="cap":
            rect(29,3,6,3,INK)
            poly(GOLD,10,17,48,17,58,23,54,26,28,23,10,23)
            star(32,12)
        elif extra=="backcap":
            rect(24,13,16,11,hair,5,INK)
            rect(9,20,46,6,c,2,INK)
            rect(27,21,12,3,GOLD)
            rect(4,22,9,4,INK)
        else:
            rect(12,14,40,4,GOLD)
            poly(c,10,17,53,17,60,26,59,28,42,24,21,24,4,28,3,26)
            line(mix(c,WHITE,.42),10,22,17,20,36,20)
    if extra=="beret":
        oval(30,13,24,10,RED,INK)
        rect(32,1,4,6,INK)
        line(RUST,12,18,44,16,48,14,w=3)
        star(18,11,GOLD)
    if extra in ("band","bandana"):
        rect(10,17,44,7,WHITE if extra=="band" else RED,2,INK)
        if extra=="bandana":
            poly(RED,51,18,60,11,57,20,62,25,52,23)
            for x in range(15,50,7): rect(x,19,2,2,WHITE)
    eyes(m)
    if m not in ("tired","bored","grump","focus","worried"):
        line(hair,19,27,24,27,w=1)
        line(hair,39,27,44,27,w=1)
    if skin in (0,1,3):blush()
    rect(30,37,3,2,shadow)
    mouth(m)
    glasses(spec)
    if extra=="mask":
        poly(SKY,13,37,31,39,50,37,46,47,39,52,24,52,17,47)
        line(WHITE,21,43,42,43)
        line(BLUE,25,47,39,47,w=1)
    if extra=="scarf":
        rect(14,48,36,11,c,4,INK)
        rect(38,54,9,12,c,2,INK)
        for x in (18,27,36,44):rect(x,50,3,6,GOLD)



def ears(c,inside,cat=False):
    for flip in (False,True):
        def pt(*coords):
            return [63-v if flip and i%2==0 else v for i,v in enumerate(coords)]
        poly(c,*pt(9,28,9,7,12,5,27,17))
        poly(inside,*pt(12,22,12,10,21,18),edge=None)


def animal(c,low=None):
    oval(31,33,24,21,low or c,INK)
    if low:oval(30,31,21,17,c)


def muzzle(c=CREAM,y=42):
    oval(26,y,8,6,c)
    oval(37,y,8,6,c)
    oval(31,y-3,7,6,c)
    rect(28,y-6,8,5,INK,2)
    line(INK,31,y-3,31,y,28,y+2,25,y+1,w=1)
    line(INK,31,y,35,y+2,38,y+1,w=1)


def tongue():
    rect(28,43,8,9,INK,4)
    rect(30,44,4,6,ROSE,2)


def dog(n):
    c=[ORANGE,GOLD,BLUE][n-1]
    if n!=2:ears(c,PINK)
    animal(c,mix(c,BROWN,.35))
    if n==2:
        for x in (10,53):
            oval(x,32,7,14,TAN,INK)
            rect(x-3,25,2,10,ORANGE)
        poly(GOLD,19,18,27,9,28,13,36,8,35,13,41,16,edge=None)
        line(INK,19,17,27,9,28,13,36,8,35,13,41,16)
        eyes("joy",32)
    else:
        for x in (20,43):
            oval(x,40,10,8,CREAM)
            if n==3:
                oval(x,33,7,11,WHITE)
        if n==1:
            rect(18,24,6,3,CREAM,1)
            rect(39,24,6,3,CREAM,1)
            eyes("happy",32,21)
        else:
            poly(WHITE,19,24,27,29,31,35,36,28,44,24,41,45,23,45,edge=None)
            for x in (21,42):
                oval(x,32,4,5,SKY,INK)
                rect(x,30,2,4,BLUE)
            line(INK,16,25,25,28)
            line(INK,38,28,47,25)
    muzzle(WHITE if n==3 else CREAM)
    if n in (2,3): tongue()
    else:blush(37)
    if n==1:oval(31,56,4,4,GOLD,INK)


def cat(n):
    c=[ORANGE,BLACK,WHITE][n-4]
    ears(ORANGE if n==6 else c,PINK,True)
    if n==6:
        poly(BLACK,40,16,52,5,54,6,54,28)
        poly(PINK,44,17,51,10,51,20,edge=None)
    animal(c,mix(c,BROWN,.2))
    if n==4:
        for x in (23,31,39):
            poly(RUST,x-2,16,x+2,16,x,25 if x==31 else 21,edge=None)
        for x in (10,49):
            rect(x,31,5,2,RUST)
            rect(x,35,5,2,RUST)
        eyes("zen",32)
    if n==5:
        for x in (21,42):
            oval(x,32,6,7,GOLD)
            rect(x-1,27,3,11,INK,1)
            rect(x-3,28,2,2,WHITE)
        star(31,21,GOLD)
    if n==6:
        oval(22,26,11,10,ORANGE)
        oval(42,27,10,10,BLACK)
        oval(41,31,3,4,MINT)
        rect(40,28,2,6,INK)
        rect(20,28,4,7,INK,2)
        rect(21,29,2,2,WHITE)
    if n!=5:
        muzzle(WHITE)
    else:
        line(CREAM,26,42,29,44,31,42,34,44,37,42,w=1)
    rect(29,37,5,3,PINK,1)
    for y in (38,42):
        line(INK,4,y-1,16,y,w=1)
        line(INK,47,y,59,y-1,w=1)
    if n==5:
        poly(RED,31,56,22,52,22,61,31,57,41,61,41,52)
        rect(29,54,5,5,GOLD,1)


def special(n):
    base()
    shirt([GREEN,BLUE,RED,NAVY,PLUM,TEAL,CREAM,BLUE,RED,MINT,GOLD,TEAL,PLUM,GREEN,NAVY][n-1],
          ["varsity","hood","stripe","overalls","tie","strap"][(n-1)%6])
    if n<=3:dog(n)
    elif n<=6:cat(n)
    elif n==7: # Capybara, with a mandarin
        for x in (14,49): oval(x,20,6,6,BROWN,INK)
        rect(10,15,44,40,TAN,15,INK)
        rect(17,29,8,2,INK)
        rect(38,29,8,2,INK)
        rect(18,33,28,19,BROWN,8)
        for x in (25,37):rect(x,36,3,4,INK)
        line(INK,31,40,31,45,37,45)
        oval(31,12,8,6,ORANGE,INK)
        rect(27,9,3,2,GOLD)
        oval(37,5,5,2,GREEN)
    elif n==8:
        rect(10,9,44,47,BLACK,20,INK)
        oval(24,34,11,15,WHITE)
        oval(39,34,11,15,WHITE)
        oval(31,43,15,10,WHITE)
        eyes("happy",32)
        poly(GOLD,25,39,31,36,38,39,31,44)
        blush(39)
        rect(12,48,40,9,RED,3,INK)
        rect(20,50,4,5,CREAM)
        rect(38,50,4,5,CREAM)
        rect(40,55,8,9,RED,1,INK)
    elif n==9:
        for x in (15,48):oval(x,17,10,10,BLACK,INK)
        animal(WHITE,CREAM)
        for x in (21,42):
            oval(x,32,7,8,BLACK)
            rect(x-1,30,3,4,WHITE,1)
        muzzle(WHITE,44)
        line(GREEN,47,38,33,61,w=3)
        poly(MINT,43,45,43,30,48,35,47,41,58,35,55,42,edge=GREEN)
    elif n==10:
        for x in (14,49):
            oval(x,19,8,8,TAN,INK)
            oval(x,19,5,5,PINK)
        animal(TAN)
        oval(31,37,10,14,CREAM)
        for x in (17,46):
            oval(x,41,12,11,INK)
            oval(x,41,10,9,CREAM)
            oval(x,40,5,3,PINK)
        eyes("happy",30)
        rect(29,35,5,3,BROWN,2)
        rect(28,40,8,5,WHITE,1,INK)
        oval(31,50,6,9,BROWN,INK)
        line(CREAM,31,43,31,56)
        for x in (23,39):oval(x,51,4,4,CREAM,INK)
    elif n==11:
        oval(31,36,25,18,MINT,INK)
        for x in (18,45):
            oval(x,23,11,12,MINT,INK)
            oval(x,23,8,8,WHITE)
            oval(x,22,4,5,INK)
            rect(x-2,19,2,2,WHITE)
        oval(31,45,17,7,CREAM)
        line(INK,13,38,19,41,43,41,50,38)
        blush(36)
        rect(28,34,2,2,GREEN)
        rect(34,34,2,2,GREEN)
    elif n==12:
        animal(GOLD,ORANGE)
        poly(GOLD,24,15,24,6,31,10,39,5,37,15,edge=None)
        line(INK,24,15,24,6,31,10,39,5,37,14)
        eyes("dot",30)
        blush(37)
        rect(18,36,28,12,ORANGE,6,INK)
        rect(20,41,24,2,RUST)
        rect(26,38,2,2,RUST)
        rect(35,38,2,2,RUST)
        poly(BLUE,9,21,14,11,29,8,39,12,34,20)
        rect(12,18,29,5,NAVY,2,INK)
    elif n==13:
        for x in (17,46):
            line(INK,x,7,30 if x<30 else 33,24,w=3)
            oval(x,7,4,4,GOLD,INK)
        oval(31,32,22,21,MINT,INK)
        for x in (21,42):
            oval(x,31,7,9,INK)
            oval(x-2,28,2,2,WHITE)
            rect(x+2,34,2,2,SKY)
        mouth("zen")
        star(31,20)
        rect(17,51,30,6,PLUM,3,INK)
        rect(27,53,9,2,SKY)
    elif n==14:
        poly(TEAL,21,22,10,9,24,14,21,4,29,10,32,1,37,13,46,5,43,15,54,10,42,24)
        line(MINT,31,20,26,12)
        line(MINT,35,20,39,14)
        rect(11,18,42,37,ORANGE,15,INK)
        rect(13,20,37,31,GOLD,13)
        for x,y in [(22,24),(32,22),(42,24),(17,40),(46,40),(23,46),(40,46)]:
            line(TAN,x-3,y-1,x,y+1,x+3,y-1)
        glasses("shades")
        mouth("open",40)
        star(45,30)
    else:
        poly(WHITE,10,54,11,28,13,21,19,15,25,12,38,12,45,15,51,22,53,30,54,48,58,55,48,53,43,58,36,54,28,58,20,53,12,58,6,54)
        line(SKY,47,21,50,28,50,44,52,50,w=3)
        eyes("wow",31)
        mouth("wow",39)
        blush(37)
        oval(31,7,13,4,GOLD,INK)
        oval(31,7,8,1,"#efd899")
        star(10,28)
        star(54,19)


def build():
    OUT.mkdir(exist_ok=True)
    previews=[]
    for group,count in [("human",35),("special",15)]:
        for i in range(1,count+1):
            if group=="human":human(*humans[i-1])
            else:special(i)
            image.save(OUT/f"{group}_{i:03}.png")
            previews.append(image)
    assert len({im.tobytes() for im in previews})==50
    board=Image.new("RGB",(5*144+8,10*144+8),INK)
    for i,portrait in enumerate(previews):
        x,y=16+i%5*144,16+i//5*144
        ImageDraw.Draw(board).rectangle((x-2,y-2,x+129,y+129),outline=GOLD,width=2)
        board.paste(portrait.resize((128,128),Image.Resampling.NEAREST),(x,y))
    board.save(ROOT/"screenshots/portraits.png")


if __name__=="__main__":
    build()
