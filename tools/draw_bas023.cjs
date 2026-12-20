// BAS023 小畫家版。先畫在低解析度畫布，再以最近鄰放大。
const sharp = require("sharp");
const {resolve} = require("node:path");
const root = resolve(__dirname,"..");
const ink="#20201e", paper="#fffef8", gold="#ffce38", blue="#a7cddd";
const p=(d,f="none",w=3.5)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>';
const oval=(x,y,a,b,f=paper)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>';
const dot=(x,y,r=2)=>oval(x,y,r,r,ink);
const cat =
 p("M50 195Q48 159 66 143L130 145Q147 157 149 198L138 212 54 208Z","#f9aa52")+
 p("M33 116L40 45 73 77Q90 70 115 75L146 42 154 115Q163 157 97 154Q25 156 33 116Z","#f9aa52")+
 p("M79 76l4 14m11 -16 1 13m13 -12 -3 12M21 121l24 3m-21 12 20 -5m99 -6 25 -4m-24 10 22 5")+
 oval(68,112,16,8,"#9e7268")+oval(117,112,15,9,"#9e7268")+
 p("M51 103Q55 121 83 112L84 105ZM101 105Q104 122 132 114L133 102Z",paper)+
 dot(66,107,1)+dot(114,107,1)+p("M47 103L87 105M99 105L137 102M88 124l5 3 4 -3M84 136l17 1")+
 p("M5 191L315 194 316 224 6 221","#d6b68d")+
 p("M61 174Q65 202 83 201Q97 199 86 174M116 177Q114 206 131 201Q142 199 137 175","#f9aa52")+
 Array.from({length:6},(_,i)=>'<g transform="translate('+(181+[0,-9,5,8,-3,15][i])+' '+(175-i*18)+') rotate('+[1,-1,2,1,-3,6][i]+')">'+
 p("M0 1L103 0 101 17 1 18Z",[blue,"#ee8564",paper][i%3])+p("M12 3l1 13m8 -7h45","none",2)+'</g>').join("");
const panda =
 p("M101 222Q82 143 157 152Q222 146 225 220",paper)+
 oval(100,101,22,21,ink)+oval(208,92,21,22,ink)+
 p("M81 135Q74 82 152 80Q220 73 228 131Q233 181 150 178Q82 182 81 135Z",paper)+
 oval(121,129,18,19,ink)+oval(184,126,19,16,ink)+oval(122,128,8,8)+oval(183,126,8,8)+
 dot(121,129,0.8)+dot(185,123,0.8)+oval(152,139,5,3,ink)+oval(154,154,4,6)+
 p("M100 184q-14 42 18 29l8 -24M214 181q24 38 -10 34l-11 -26",ink)+
 p("M132 79Q145 65 128 51C105 7 198 4 177 50Q161 69 170 79Z",gold)+
 p("M144 75l-4 -30 10 10 13 -12 -6 33M130 75l43 -3",ink,2.5)+
 p("M102 59L80 52M105 35L87 19M199 30l19 -18M202 54l33 -7M153 10V4","none",5).replace("<path",'<path stroke="#edab00"');
function stick(x,y,pose) {
 return '<g transform="translate('+x+' '+y+')">'+
 p("M0 19L2 69 -14 100M2 69L17 98"+pose)+oval(0,0,17,19)+dot(-6,-3,.5)+dot(5,-3,.5)+p("M-7 4Q0 16 9 3","none",2.5)+'</g>';
}
const friends=stick(58,63,"M1 33L-23 4M1 33L28 22")+stick(111,53,"M0 36L-24 12M0 36L30 0")+
 stick(152,89,"M0 35L-27 21M0 35L20 8")+stick(89,99,"M1 32L-32 17M1 32L35 19")+stick(35,108,"M1 35L-19 10M1 35L27 12")+
 p("M262 144l-1 45 -9 26m9 -26 10 25M261 153l-9 29M262 153l9 30")+
 oval(261,124,20,21,gold)+dot(247,121,.6)+dot(259,120,.6)+p("M246 133h12","none",2)+
 p("M282 87l9 -8m-3 17 13 -3","none",2);
const bed=
 p("M20 202V69Q26 59 35 70L36 159 285 157 286 111Q300 102 301 117L299 202 285 202 284 179 36 180 34 202Z","#bc875c")+
 p("M40 154Q27 113 69 121L155 134 150 158Z",paper)+
 p("M96 94L49 90 76 74 46 45 89 61 94 30 112 74Z","#79ac49")+
 p("M69 110Q68 65 130 71Q178 74 173 128Q165 159 107 148Q67 144 69 110Z",gold)+
 p("M81 89l10 10m-3 -17 10 10m-17 4 13 -15M94 112l12 1m17 -5 13 -1m-29 16q7 4 13 -1","none",3)+
 p("M81 143Q145 138 152 93Q162 70 193 94Q220 107 255 117L283 137 284 179 89 176Z",blue)+
 p("M136 138q22 -9 31 -32M212 114l17 8","none",2.5)+
 p("M119 136q-15 19 4 20l20 -20",gold);
(async()=>{
 const tiles=[];
 for(const [i,art] of [cat,panda,friends,bed].entries()){
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 320 240"><rect width="320" height="240" fill="'+paper+'"/><g stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5">'+art+'</g></svg>';
   const input=await sharp(Buffer.from(svg)).resize(320,240,{kernel:"nearest"}).png().toBuffer();
   await sharp(input).toFile(resolve(root,"assets/reactions/BAS023_"+"ABCD"[i]+".png"));
   tiles.push({input,left:4+i%2*324,top:4+Math.floor(i/2)*244});
 }
 await sharp({create:{width:652,height:492,channels:3,background:"#244439"}}).composite(tiles).png().toFile(resolve(root,"screenshots/BAS023-preview.png"));
})();