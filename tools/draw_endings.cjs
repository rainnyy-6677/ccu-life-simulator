// Source for the standalone 640×480 SVG ending cards. No external images or fonts required.
const fs = require("node:fs"), path = require("node:path");
const dir = path.resolve(__dirname, "../assets/endings");
fs.mkdirSync(dir,{recursive:true});
const ink="#183936", jade="#468875", mint="#92d5ac", sun="#ffca54", orange="#ed9041", red="#e95e51", pink="#f9a492", white="#fff5ce", skin="#ffcb92", sky="#8acacc", blue="#47789b", plum="#765986", dark="#263758", brown="#a55a38", none="none";
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const shape=(type,attrs,c,w=1.8)=>'<'+type+' '+attrs+' fill="'+c+'" stroke-width="'+w+'"/>';
const box=(x,y,w,h,c,r=0,line)=>shape("rect",`x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`,c,line);
const dot=(x,y,r,c,h=r,w)=>shape("ellipse",`cx="${x}" cy="${y}" rx="${r}" ry="${h}"`,c,w);
const p=(d,c=none,w)=>shape("path",'d="'+d+'"',c,w);
const g=(x,y,s,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${art}</g>`;
const label=(x,y,s,t,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" stroke="none" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="${s}">${t}</text>`;
const shine=(x,y,s=1)=>g(x,y,s,p("M0-8L2-2 7 0 2 2 0 8 -2 2 -7 0 -2-2Z",white,1));
const heart=p("M0 8C-19-3-5-12 0-5C6-12 18-3 0 8Z",red);
const rays=p("M-8 0l-8-8M0-4V-16M8 0l9-8",none,3);
const shadow=(x,y,r)=>dot(x,y,r,"#36685b",4,0);
const star=p("M0-12L4-4 13-3 6 3 8 12 0 8 -8 12 -6 3 -13-3 -4-4Z",sun);
const face=(m="happy")=>dot(-10,3,3,pink,1.6,0)+dot(10,3,3,pink,1.6,0)+
 (m==="dead"?p("M-9-4l6 6m0-6l-6 6M3-4l6 6m0-6L3 2"):
 m==="cool"?p("M-14-4H14L11 2H4L0-3 -4 2H-11Z",ink):
 m==="calm"?p("M-10-1q3 3 6 0M4-1q3 3 6 0"):
 dot(-7,-1,1.55,ink,2.5,0)+dot(7,-1,1.55,ink,2.5,0))+
 (m==="wow"?dot(0,6,2.6,ink,3):m==="sad"||m==="dead"?p("M-3 7q3-4 6 0"):p("M-3 4q3 5 6 0"));
function head(m="happy",hair=ink){
 return dot(0,0,17,skin,15)+p("M-17 1L-20-9 -16-8Q-16-18-6-18L-8-22 3-19Q17-20 18-10L20-3 16 1 12-8 4-6 5-10 -5-6 -4-10 -13-6Z",hair)+face(m);
}
function kid(x,y,s=1,m="happy",shirt=jade,pose="up",angle=0,hair=ink){
 const raised=pose==="up", run=pose==="run";
 return g(x,y,s,p(run?"M-5 31L-13 38 -20 34M5 31L14 35 18 43":"M-6 32V42H-10M6 32V42H10",none,6)+
 p(raised?"M-8 19L-23 9M8 19L23 9":run?"M-8 18L-21 26M8 19L22 15":"M-10 18L-15 30M10 18L15 30",none,6)+
 dot(raised?-23:run?-21:-15,raised?9:run?26:30,3.5,skin)+dot(raised?23:run?22:15,raised?9:run?15:30,3.5,skin)+
 p("M-9 12H9L13 34H-13Z",shirt)+p("M-5 14L0 22 5 14",white)+head(m,hair),angle);
}
const hat=p("M-13-3H13V4Q0 11-13 4Z",dark)+p("M-21-5L0-13 21-5 0 2Z",ink)+p("M14-3V8")+dot(14,9,2,sun);
const paper=(x,y,s=1,a=0,t="")=>g(x,y,s,box(-14,-18,28,36,white,2)+p("M-9-11H8M-9-6H5M-9 12H10",none,1)+(t?label(0,8,13,t,red):p("M-8 0H7M-8 5H2")),a);
const desk=box(-3,86,166,38,brown)+box(-3,84,166,9,orange,2)+p("M12 102H41M126 110H150M70 99H82",none,1);
const coin=(x,y,s=1)=>g(x,y,s,dot(0,0,10,sun)+dot(0,0,7,orange,7,0)+label(0,5,14,"$",white));
const pot=(x,y,s=1)=>g(x,y,s,p("M-20 0H20Q17 16 0 16Q-17 16-20 0Z",white)+p("M-15 6H15")+dot(0,0,20,orange,4));
const steam=(x,y)=>g(x,y,1,p("M-6 0q4-5 0-9t0-9M4-2q5-4 1-9t0-8",none,1.4));
const plant=(x,y,s)=>g(x,y,s,p("M0 0Q-17-3-14-19Q-3-18 0-8Q-1-21 11-26Q15-13 5-5Q12-14 19-10Q15 0 0 0Z",mint)+p("M-10 0H10L7 14H-7Z",orange));
const ghost=(x,y,s)=>g(x,y,s,p("M-15 17V-3A15 15 0 0 1 15-3V17L7 10 0 17 -7 10Z",white)+face("wow")+dot(0,-23,10,sun,3));
const earth=dot(0,0,24,sky)+p("M-21-11L-11-19 0-18 -4-11 3-6 -3 1 -13-1ZM-7 3L6 4 9 10 -3 21ZM13-15L20-9 22 4 16 6 9-4Z",mint,1.3);
const ufo=dot(0,0,25,jade,8)+dot(0,-5,15,sky,14)+dot(0,-7,9,mint,8)+dot(-4,-7,2,ink,3)+dot(4,-7,2,ink,3)+dot(0,2,27,orange,6)+repeat(5,i=>dot(-20+i*10,2,2,white));
const books=(x,y,n)=>repeat(n,i=>box(x+i%2*3,y-6*i,32,6,[red,sky,sun,white][i%4],1)+box(x+5+i%2*3,y-6*i+2,24,2,white,0,0));
const cap=(x,y,s=1)=>g(x,y,s,hat);
const lamp=(x,y)=>g(x,y,1,p("M0-18V18")+box(-9,-13,18,26,red,7)+box(-5,-16,10,4,sun)+box(-5,12,10,4,sun)+p("M0-10V10",none,1));
const train=box(0,0,42,48,white,8)+box(4,6,34,18,sky,4)+box(1,27,40,6,red,0,0)+dot(9,39,3,sun)+dot(33,39,3,sun);
const clock=(x,y,h=0)=>g(x,y,1,dot(0,0,14,white)+p("M0-10V0L"+h+" 7",none,2.5)+dot(0,0,1,red));
const mic=(x,y,s=1)=>g(x,y,s,box(-3,0,6,19,ink)+dot(0,0,7,white)+p("M-6-2H6M-6 2H6",none,1),25);
const phone=box(-15,-25,30,50,ink,5)+box(-12,-20,24,37,white,2)+dot(0,21,1.4,sun);
const grad=(x,y,s)=>kid(x,y,s,"happy",dark)+cap(x,y-16*s,s);
const tree=box(-2,0,4,24,brown)+dot(0,-4,12,jade,17)+dot(-4,-9,6,mint,9,0);
function background(mode,i){
 const night=mode==="night"||mode==="space", interior=mode==="room"||mode==="lab";
 const base=box(0,0,160,120,night?dark:interior?"#efd6a1":[sky,"#ffb178","#a8dacb"][i%3],0,0);
 if(mode==="burst") return base+repeat(14,j=>g(80,63,1,p("M0 0L-14-115H14Z",sun,0),j*360/14))+dot(80,63,48,white,48,0);
 if(interior)return base+repeat(10,j=>box(j*18,0,1,94,"#e5bd86",0,0))+box(7,8,146,68,brown,2)+box(10,11,140,62,mode==="room"?"#377163":sky)+
 (mode==="room"?p("M18 23h27M18 30h10M122 57h18",none,1)+box(111,70,12,2,white,0,0):p("M44 11V73M80 11V73M116 11V73M10 40H150",none,2))+
 box(-1,84,162,37,"#d39761")+repeat(5,j=>p("M"+(j*40)+" 85l"+(j*10-20)+" 37",none,.7));
 const skyArt=night?repeat(32,j=>dot((j*47+i*11)%160,j*31%117,j%3?.65:1.2,white,1,0)):dot(i%2?124:34,27,18,white,18,0)+
 repeat(3,j=>g(j*68-5,14+((j+i)%3)*12,1,p("M0 0h8v-4h10v-3h12v7h9v4H0Z",white,0)));
 if(mode==="space")return base+skyArt;
 return base+skyArt+p("M0 73L25 44 50 67 92 34 141 71 160 53V120H0Z",night?plum:jade,0)+
 box(0,78,160,42,night?"#436977":mint,0,0)+
 g(i%2?12:130,48,.72,box(-25,0,62,46,white)+p("M-31 0L6-19 43 0Z",red)+repeat(4,j=>box(-18+j*14,8,7,28,blue)))+
 g(6,59,1.2,tree)+g(153,58,1.15,tree)+p("M0 99h30M116 91h44M21 112h40M99 109h27",none,1);
}
const scenes=[];
const scene=(id,mode,art)=>scenes.push([typeof id==="number"?"END"+String(id).padStart(3,"0"):id,mode,art]);

// Health and sports
scene(1,"night",shadow(79,100,53)+kid(53,79,1.35,"dead",jade,"down",-90)+ghost(86,34,1.1)+p("M5 49h24l6-14 6 23 5-9h17M109 49h48",none,2)+shine(127,22));
scene(2,"lab",box(16,96,61,11,white)+box(21,20,51,76,"#a7dcca",4)+kid(46,46,1.08,"calm",white,"down")+p("M26 36l11-11M58 90l10-10")+kid(115,58,1.05,"wow",white,"up",0,"#929e91")+label(93,32,24,"?")+g(110,78,.6,paper(0,0)));
scene(3,"lab",box(12,15,71,66,white)+box(39,22,14,41,red,1,0)+box(25,35,42,14,red,1,0)+kid(96,52,1.4,"cool",white)+box(81,24,31,12,white,2)+label(97,35,14,"+",red)+mic(63,80,1.35)+mic(132,84)+shine(130,22));
scene(4,"night",g(80,76,1,box(-59,-11,118,36,brown,5)+box(-53,-26,106,36,white,7)+box(-43,-36,38,21,sky,8)+box(-20,-30,77,44,jade,6)+repeat(3,i=>p("M"+(i*20-5)+"-28v40",none,1))+g(-28,-19,1.2,head("calm"))+g(21,-6,.9,face("happy")))+label(83,32,14,"Z",white)+label(98,20,20,"Z",white)+ghost(130,37,.61));
scene(5,"day",box(8,95,144,26,white)+box(56,79,48,42,sun)+label(80,110,22,"1")+kid(80,42,.85,"happy",red)+dot(80,64,7,sun)+p("M72 54L80 59 88 54")+g(32,44,1.2,star)+g(129,33,1,star)+repeat(5,i=>dot(60+i*10,12+(i%2)*6,5,none)));
scene(6,"day",p("M-10 120L76 70H107L170 120Z","#698684")+repeat(4,i=>box(7,51+i*9,52-i*6,3,white,1,0))+kid(88,52,1.25,"cool",orange,"run",13)+g(119,67,.72,train)+label(41,31,12,"CCU")+p("M19 36h41l-7-6",none,3)+shine(131,17));
scene(7,"day",kid(45,49,1.26,"happy",red)+box(10,50,72,4,ink)+dot(14,52,6,ink,14)+dot(77,52,6,ink,14)+kid(120,56,1.1,"wow",blue,"down",0,"#c9c7b6")+box(97,83,32,23,brown,3)+box(106,79,12,6,none)+g(110,21,.72,rays));
scene(8,"room",kid(58,53,1.55,"cool",red)+g(21,65,1,box(-3,-14,6,28,white)+box(-11,-17,22,7,ink)+box(-11,10,22,7,ink),32)+g(119,55,1.68,phone+g(0,-7,.91,heart)+label(0,12,11,"1M"),9)+shine(84,17));
// Campus life and academic disasters
scene(9,"day",grad(26,48,.64)+grad(132,49,.67)+shadow(80,108,34)+kid(78,57,1.1,"sad",jade,"down")+g(79,82,1,box(-19,-10,38,25,white,2)+box(-19,-11,38,6,red)+label(0,10,16,"+1"))+clock(80,19,7));
scene(10,"lab",kid(65,46,1.27,"calm",orange)+desk+g(34,75,1,box(-24,-13,44,31,white,2)+repeat(10,i=>box(-20+i*3.6,-9,i%2?1:2.6,22,ink,0,0)))+g(105,57,1,box(-6,0,12,28,ink,2)+box(-19,-9,38,16,blue,4)+box(-18,-5,5,8,red),24)+p("M88 48L51 69",none,2)+label(122,23,12,"BEEP",red));
scene(11,"room",kid(111,43,1.1,"happy",blue)+cap(111,26,1)+p("M87 55L53 31",none,2.6)+label(41,32,17,"101",white)+kid(45,70,1.45,"sad",jade,"down",0,"#c3c9b5")+desk+books(88,85,4));
scene(12,"room",box(36,12,88,84,sky,4)+p("M46 58Q40 18 81 20T114 68L104 93H51Z","#aa8861")+kid(79,45,1,"calm","#ca9e67","down",0,brown)+p("M48 30l12 7 -9 9 9 7M95 80l12-9 -7-7")+box(28,92,104,19,ink)+label(80,106,11,"CCU MUSEUM",sun)+p("M40 26l10-10M106 86l12-12")+shine(130,34));
scene(13,"room",kid(75,49,1.4,"wow",jade,"up")+desk+paper(36,54,1.34,-16,"59")+paper(121,51,1.4,17,"59")+paper(78,87,1.2,5,"59")+label(115,22,15,"?!",white));
scene(14,"room",kid(124,49,.95,"calm",white,"up",0,"#aab9a9")+box(48,67,7,41,brown)+box(83,67,7,41,brown)+box(36,25,65,53,orange,10)+box(31,70,75,13,red,5)+box(41,35,55,22,white,2)+label(69,51,14,"VIP")+cap(69,23,.8)+shine(26,48)+shine(104,17));
scene(15,"day",box(15,39,130,41,brown)+box(59,14,42,66,red)+clock(80,33,5)+repeat(6,i=>box(18+22*i,48,10,23,white,4))+grad(45,60,1.03)+g(108,72,1.35,paper(0,0,1,0,"NTU"),10)+shine(130,21));
scene(16,"night",dot(80,39,34,white)+box(27,34,106,41,white)+repeat(8,i=>box(32+i*13,39,6,33,sky))+box(24,32,112,6,white)+grad(111,60,1.1)+paper(49,68,1.52,-15,"MIT")+shine(26,20)+shine(131,13));
scene(17,"lab",kid(115,50,1,"cool",orange,"run",12,"#bbc3ad")+box(125,78,24,21,red,4)+kid(43,55,1.25,"wow",white)+g(77,65,1,dot(0,-13,12,sun)+dot(0,-13,5,white)+p("M-4-2H4V15H13V22H-4Z",sun),23)+label(77,24,12,"LAB"));
scene(18,"room",kid(116,46,1.14,"sad",blue,"up",0,"#cdd1be")+kid(40,50,1.17,"cool",jade)+desk+paper(89,77,1.6,15,"A+")+g(55,73,1,p("M-4-19H4V16L0 25 -4 16Z",red),-38)+books(116,99,3));
scene(19,"space",g(84,63,2,earth)+paper(78,50,1.55,-10,"CCU")+kid(29,72,.93,"wow",orange)+mic(122,68,1.5)+g(135,23,.8,rays)+shine(37,19)+shine(127,47));
scene(20,"night",box(10,91,140,23,brown,3)+box(15,84,130,13,white,5)+dot(79,75,41,sun,8)+dot(79,45,29,white,33,0)+kid(79,36,.88,"calm",orange)+p("M29 9L17 42H31L19 75 47 31H32L46 9ZM119 6L108 37H121L113 70 143 25H128L140 6Z",sun)+shine(49,53)+shine(105,64));
scene(21,"lab",g(80,62,1,box(-66,-43,132,86,brown,4)+box(-62,-40,62,80,white)+box(0,-40,62,80,white)+repeat(6,i=>{const x=(i%3)*39-40,y=i<3?-18:18;return box(x-14,y-15,28,30,sky)+ (i===4?label(x,y+6,18,"?"):g(x,y,.59,head("happy",i%2?ink:brown)))}),-5)+g(136,97,1,head("sad")));
scene(22,"day",box(33,15,43,19,ink,4)+label(54,29,13,"NPC",sun)+kid(55,55,1.02,"calm","#879f94","down",0,"#758c7b")+repeat(6,i=>box(30,46+i*8,52,2,white,0,0))+kid(114,63,1.3,"happy",red,"run",8)+p("M126 14L146 31 134 32 128 42Z",white));
scene(23,"night",kid(39,59,1.18,"sad",jade,"down")+g(107,61,1.8,phone+label(0,3,19,"0",red)+p("M-7 8H7",none,2),8)+g(69,21,.8,head("cool"))+p("M53 9l30 25",none,3));
scene(24,"day",kid(77,39,1.1,"happy",jade)+p("M65 54L88 73 84 80 60 59Z",red)+box(46,73,66,36,jade,3)+g(79,89,1,star)+mic(99,61)+repeat(6,i=>g(7+30*i,115-(i%2)*7,.91,head("happy",i%2?ink:brown)))+g(128,38,.8,rays));
scene(25,"day",kid(41,54,1.11,"happy",jade)+g(108,71,1.42,dot(0,9,16,orange,16)+dot(-20,8,6,white,9)+p("M-17 3L-20-21 -6-14Q0-16 7-14L20-21 16 4Q0 25-17 3Z",orange)+dot(0,5,11,white,7,0)+face("happy")+dot(0,1,3,ink,2))+g(82,29,.92,heart)+g(123,21,.72,rays));
scene(26,"burst",kid(79,58,1.2,"wow",red)+p("M60 40L56 19 70 27 78 12 88 27 102 18 98 40Z",sun)+dot(79,32,4,red)+dot(29,50,15,orange)+p("M14 50H44M29 35V65M19 39Q37 50 19 61M39 39Q21 50 39 61")+mic(120,48,1.5)+books(10,104,4)+g(132,91,1,star));
scene(27,"lab",g(78,22,1.6,heart)+kid(34,56,1.1,"cool",dark)+mic(53,69,1.1)+kid(98,72,.75,"happy",white)+kid(131,72,.75,"happy",dark)+g(111,37,.9,heart)+g(32,19,.65,rays)+shine(144,49));
scene(28,"room",kid(80,47,1.27,"happy",orange)+g(28,53,.93,head("happy",brown))+g(130,47,.94,head())+desk+pot(38,86,1.17)+pot(119,86)+steam(40,77)+paper(79,87,1,-6,"$0"));

// Stress, money, graduation and the four event endings
scene(29,"space",g(114,76,1.45,earth)+g(43,37,1.4,ufo,-14)+p("M46 52L59 102 111 56Z","#ffda63",1)+kid(68,65,.57,"calm",jade,"up",-33)+shine(107,17));
const pineapple=g(0,0,1,p("M-6-6L-15-19 -5-15 0-26 5-15 14-20 6-6Z",jade)+dot(0,3,11,sun,14)+p("M-9-3l15 15M-9 5l8 9M-3-9L9 3M9-3L-6 12M9 5L1 14M3-9L-9 3",none,1));
scene(30,"day",repeat(8,i=>g(5+22*i,74,.95,pineapple))+g(75,55,1.55,head("happy")+box(-15,-6,30,10,sky,5)+p("M12 0H18V-23H23",none,3),-11)+p("M24 86Q47 62 70 85T125 80",none,4)+repeat(7,i=>g(3+26*i,102,1.2,pineapple,i%2?12:-10)));
scene(31,"lab",paper(79,28,1.26)+box(34,35,92,54,jade,9)+box(40,40,80,37,white,7)+g(80,51,1.1,face("wow"))+box(48,65,64,8,ink,3)+dot(115,82,3,sun)+p("M57 69H101L111 108H66Z",white)+p("M66 77h31M69 84h23M71 91h30M74 99h12")+books(7,102,4)+books(121,104,8));
scene(32,"day",p("M4 41Q37 42 80 8Q123 42 156 41L139 55H19Z",red)+box(22,52,116,41,brown)+box(43,52,75,41,ink)+lamp(32,59)+lamp(128,59)+dot(80,51,31,sun)+kid(80,54,1.12,"calm",orange,"down",0,brown)+repeat(7,i=>dot(62+i*6,76+Math.sin(i*.53)*8,3.1,brown))+pot(79,96,.83));
scene(33,"day",box(0,70,160,50,sky,0,0)+dot(80,88,60,13,mint,12,0)+dot(79,75,42,brown,20)+g(69,54,1.2,dot(-19,-17,6,brown)+dot(14,-16,6,brown)+box(-25,-18,50,43,"#ce8657",17)+box(-10,1,36,22,"#f4af72",10)+p("M-17-4h8M6-4h8M-3 8h2M12 8h2M3 10v6h7"))+dot(68,24,11,orange,10)+p("M69 14Q77 3 84 10Q80 17 69 14Z",jade)+steam(124,66)+p("M10 90h37M64 103h43M113 86h36",none,2));
scene(34,"lab",clock(31,32)+kid(91,46,1.2,"calm",jade,"down")+desk+plant(137,79,.92)+g(55,83,1,dot(17,-4,9,none,9,3)+p("M-12 0L-29-15 -23-16 -5-10Z",jade)+dot(0,-3,16,jade,12)+box(-10,-18,20,5,sun,2)+dot(0,-21,3,brown))+pot(99,92,.65)+steam(98,83));
scene(35,"space",g(36,28,.75,earth)+kid(91,55,1.3,"calm",jade)+g(85,61,1,shape("ellipse",'rx="67" ry="16"',none,1.4),-21)+paper(132,29,.84,14,"?")+g(25,92,1,star)+shine(65,14)+shine(127,78));
scene(36,"space",g(37,93,1.35,earth)+ghost(73,37,1.11)+paper(119,63,1.65,22,"?!")+p("M57 62q-12-12-3-23M61 66q-5-7-2-13")+shine(135,17)+shine(94,99));
scene(37,"day",kid(44,53,1.16,"wow",jade,"run",20)+p("M96 36L109 30 122 36 138 30 151 41 144 57 137 54V93H96V54L87 57 80 41Z",white)+p("M109 30L122 45 138 30M122 45V92")+dot(126,52,1,ink)+dot(126,64,1,ink)+paper(74,80,.93,-18,"!")+label(63,23,21,"?!",red));
scene(38,"day",g(116,38,1.08,train)+p("M86 96h74M87 102h73")+box(9,6,100,20,ink,3)+label(59,20,12,"MINXIONG",sun)+kid(48,55,1.1,"sad",jade,"down")+pot(67,91,1.08)+coin(67,83,.55));
scene(39,"lab",repeat(4,i=>box(11+37*i,15,28,44,[pink,orange,mint,sky][i],1))+kid(86,51,1.37,"cool",dark)+desk+repeat(3,i=>pot(26+53*i,91,.83)+dot(26+53*i,84,7,orange)+p("M"+(26+53*i)+" 81l5-12"))+g(39,42,1,star)+g(126,32,1,star)+g(82,14,.77,star));
scene(40,"night",dot(80,57,51,plum)+dot(80,57,45,none)+kid(80,54,1.22,"sad",blue)+g(39,50,1,p("M-6 15V-23L0-33 6-23V15Z",white)+box(-15,14,30,6,sun)+box(-3,20,6,17,brown),16)+g(123,75,1,p("M-20-20H20V1L0 24 -20 1Z",sun)+label(0,5,14,"$"),10)+paper(122,36,.83,-12,"x12")+shine(27,91));
scene(41,"space",g(80,72,1.21,box(-40,-23,80,52,brown,7)+box(-37,-19,74,44,orange,5)+box(21,-3,23,13,brown,4)+dot(33,3,3,sun),-10)+g(74,60,1.2,dot(0,0,34,plum,20)+dot(0,0,26,ink,14)+dot(0,0,39,none,9,2),-22)+coin(25,36,.83)+coin(119,18,.61)+kid(97,39,.58,"wow",jade,"up",42)+shine(139,47));
const bottle=box(-4,-18,8,8,white,2)+box(-6,-21,12,5,jade,1)+box(-9,-11,18,32,sky,5)+box(-9,-4,18,13,white)+p("M-4 12v4M-4-8v2",none,1);
scene(42,"day",box(99,20,47,75,white)+repeat(3,i=>box(106,29+19*i,32,10,sky))+kid(70,50,1.22,"cool",jade)+g(27,67,1.68,bottle,-15)+g(118,85,1,bottle,20)+g(143,90,.9,bottle,-10)+p("M11 104h132",none,3)+coin(36,21,.8));
scene(43,"day",grad(80,52,1.25)+g(44,73,1,box(-7,-23,14,46,white,4)+box(-9,-4,18,8,red,1)+dot(0,0,4,sun),-24)+g(126,33,1.22,hat,25)+repeat(16,i=>g((i*47)%160,6+i*37%104,.75,box(0,0,4,9,[sun,white,red][i%3],0,0),i*17))+shine(34,28)+shine(120,87));
scene(44,"burst",g(105,59,1.95,phone+g(0,-8,.55,head("happy","#c8cbba"))+label(0,12,10,"67"),12)+kid(40,64,1.02,"wow",jade,"down",-8)+g(52,24,1.22,heart)+coin(144,83,.82)+coin(74,96,.95));
scene(45,"day",kid(76,47,1.14,"wow",orange)+g(36,66,1,box(-3,-33,6,56,brown)+box(-9,-38,18,10,none,3)+p("M-11 20H11V32L0 42 -11 32Z",blue),-22)+p("M0 79L45 90 73 83 116 69 160 76V120H0Z",brown)+repeat(8,i=>g(58+i*12,102-(i%3)*9,1,p("M-10 5L-6-9 4-13 11 5Z",sun),i*13))+shine(115,53)+shine(67,81)+shine(142,75));
scene("FOD001-B1","night",kid(80,50,1.37,"cool",dark)+p("M61 27L57 9 71 16 80 3 90 16 103 9 99 27Z",sun)+repeat(13,i=>coin(8+i*12,102-(i%3)*7,1.15))+g(29,37,1,box(-17,-13,34,26,ink,4)+label(0,9,24,"?",sun),-15)+g(130,51,1.12,box(-17,-13,34,26,ink,4)+label(0,9,24,"?",sun),13)+shine(114,18));
scene("SPE001-C","burst",p("M0 0H35Q34 39 0 67ZM160 0H125Q126 39 160 67Z",red)+dot(80,100,51,dark,12)+dot(80,93,51,red,10)+p("M60 64L39 49M100 64L120 45M72 78L65 93M89 79L96 93",none,4)+dot(80,54,31,orange,30)+dot(77,50,26,sun,25,0)+g(80,55,1.45,face("cool"))+mic(114,41,.96)+g(80,18,1,star)+steam(48,33)+shine(35,70)+shine(126,77));
scene("CAM003-A","night",g(115,26,1.1,ufo,12)+p("M30 43L20 21M62 43L71 21",none,3)+dot(20,20,5,mint)+dot(71,20,5,mint)+g(46,62,1.6,dot(0,0,21,mint,19)+dot(-9,-2,5,ink,8)+dot(9,-2,5,ink,8)+p("M-3 10q3 4 6 0"))+g(117,81,1.27,head("wow"),19)+shine(90,49));
scene("CAM010-B","day",box(0,31,72,13,red)+box(9,42,13,58,brown)+box(57,42,13,58,brown)+box(18,19,39,17,white,2)+label(38,31,10,"CCU")+kid(110,58,1.08,"wow",jade,"run",26)+g(94,19,.91,hat,29)+paper(48,82,1.05,-15,"X")+p("M61 59h26M72 66h11M53 109h75",none,2));
const patron = g(0,0,1,
  p("M-21 36L-19 20Q0 7 19 20L22 36Z",dark)+p("M-11 16L0 34 11 16",white)+p("M-3 16H3L2 21 4 26 0 32 -4 26 -2 21Z",sun)+
  dot(0,0,16,ink,17)+label(0,9,22,"?",white)+box(-14,-27,28,16,dark,2)+box(-14,-17,28,5,sun)+box(-22,-12,44,4,ink));
const wad = box(-12,-6,24,12,jade)+box(-12,-8,24,10,mint)+dot(0,-3,4,jade)+box(-2,-8,4,14,sun,0,1);
const scent = box(-6,-24,12,13,sun)+box(-8,-28,20,5,ink)+box(9,-27,5,3,white,0,1)+
  box(-18,-14,36,36,orange,6)+box(-15,-7,30,26,"#c4d755",4,1)+
  p("M-6 0l-2-6 6 2 4-5 2 6 5-2 -3 7Z",red)+dot(0,6,9,white)+dot(-3,4,1,ink)+dot(3,4,1,ink)+p("M-4 8H4L0 12Z",orange,1);
scene("DOR003-C","burst",
  g(33,51,1.02,patron,-7)+kid(122,46,1.14,"wow",jade,"up",8)+
  g(77,34,1,p("M-7 0l-5-6 6-4 -6-6 5-8M2 -2l5-6 -5-7 4-6",none,3).replace("<path",'<path stroke="#64862d"'))+
  g(80,72,1.27,scent,-6)+
  repeat(5,j=>repeat(5-j,i=>g(10+i*22,112-j*8,.92,wad,j%2?4:-3)))+
  repeat(4,j=>repeat(4-j,i=>g(151-i*21,111-j*8,.91,wad,j%2?-6:4)))+
  g(77,108,1.2,wad,8)+coin(106,93,.82)+coin(52,81,.77)+shine(101,21)+shine(20,70)+shine(144,17));
const limo = p("M-39 0L-30-9H-15L-5-19H19L30-9 41-6V6H-39Z",sun)+
  p("M-10-9L-3-16H16L24-9Z",blue)+p("M6-16v7M-36-2h73",none,1)+
  repeat(2,i=>dot(-24+i*49,6,7,ink)+dot(-24+i*49,6,3,white))+box(32,-5,7,4,white);
scene("SOC006-B","day",
  dot(80,102,101,"#7fbd60",30,0)+dot(36,97,30,mint,10,0)+dot(19,96,6,ink,2)+
  p("M19 96V26")+p("M19 26l24 7 -24 8Z",red)+
  g(124,50,.94,patron,4)+g(119,91,.94,limo)+
  shadow(63,107,19)+kid(63,65,.99,"cool",plum,"up")+
  p("M52 72l11 12 10-12",none,2).replace("<path",'<path stroke="#ffca54"')+coin(63,84,.48)+
  p("M42 69L29 103l9 3",none,2.6)+dot(43,105,3,white)+
  p("M50 43l-4-14 11 7 6-12 6 12 12-8 -5 15Z",sun)+
  g(92,64,.55,p("M0-9L12-1 0 12 -12-1Z",sky)+box(-3,11,6,15,sun)+p("M2 23h9",none,4),-32)+
  shine(91,34)+shine(145,73,.7)+shine(99,103,.8));
if(scenes.length!==51 || new Set(scenes.map(([id])=>id)).size!==51) throw Error("Duplicate or missing scene");
scenes.forEach(([id,mode,art],index)=>{
 if(process.argv.length>2 && !process.argv.slice(2).includes(id)) return;
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 160 120" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${background(mode,index)}${art}</svg>\n`;
 fs.writeFileSync(path.join(dir,id+".svg"),svg);
});
