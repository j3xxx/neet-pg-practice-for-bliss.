// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: blue; icon-glyph: clock;
// BLISS Widgets 2.0 — personal Home Screen widget pack
// Widget parameter: bento|blue|kochi (see setup guide)
async function main(){
const cities={kochi:{name:'Kochi',code:'IND',lat:9.9312,lon:76.2673,zone:'Asia/Kolkata',offset:330},riyadh:{name:'Riyadh',code:'KSA',lat:24.7136,lon:46.6753,zone:'Asia/Riyadh',offset:180},dubai:{name:'Dubai',code:'DXB',lat:25.2048,lon:55.2708,zone:'Asia/Dubai',offset:240}};
const colors={blue:'#58B6F5',electric:'#2864F5',orange:'#FF932A',red:'#FF361C',yellow:'#FFDC00',white:'#EDEDEB',ice:'#A5C1CD',black:'#080808'};
const modes=['bento','weather','clock','world','calendar','wind','sunset','digital','duo','instrument','dateclock'];
const aliases={dashboard:'bento',dual:'world',analog:'clock'};
let p=String(args.widgetParameter||'').toLowerCase().split('|').map(s=>s.trim());
let mode=modes.includes(aliases[p[0]]||p[0])?(aliases[p[0]]||p[0]):'bento';
let theme=colors[p[1]]?p[1]:({clock:'black',world:'white',weather:'yellow',digital:'electric',calendar:'orange',wind:'orange',sunset:'black',duo:'white',instrument:'orange',dateclock:'black'}[mode]||'blue');
let city=cities[p[2]]||cities.kochi;
let family=config.widgetFamily||'medium';
if(config.runsInApp&&!args.widgetParameter){
 const a=new Alert();a.title='BLISS / Instruments';a.message='Choose a layout to preview';for(const m of modes)a.addAction(m[0].toUpperCase()+m.slice(1));a.addCancelAction('Cancel');let i=await a.presentSheet();if(i<0){Script.complete();return;}mode=modes[i];theme=({clock:'black',world:'white',weather:'yellow',digital:'electric',calendar:'orange',wind:'orange',sunset:'black',duo:'white',instrument:'orange',dateclock:'black'}[mode]||'blue');
 const b=new Alert();b.title='Widget size';for(const s of ['Small','Medium','Large'])b.addAction(s);b.addCancelAction('Cancel');let j=await b.presentSheet();if(j<0){Script.complete();return;}family=['small','medium','large'][j];
}
const now=new Date(), B='#050505', K='#101010', WHT='#EDEDEB', O=colors.orange, R=colors.red, BL=colors.blue, E=colors.electric, Y=colors.yellow, GR='#31EE79', edge='#343434';
const W=family==='small'?320:680,H=family==='large'?704:320;
const d=new DrawContext();d.size=new Size(W,H);d.opaque=true;d.respectScreenScale=false;
const C=s=>new Color(s), rect=(x,y,w,h)=>new Rect(x,y,w,h);
function box(x,y,w,h,r,fill,stroke=null,sw=2){let a=new Path();a.addRoundedRect(rect(x,y,w,h),r,r);d.addPath(a);d.setFillColor(C(fill));d.fillPath();if(stroke){d.addPath(a);d.setStrokeColor(C(stroke));d.setLineWidth(sw);d.strokePath();}}
function circ(x,y,r,fill,stroke=null,sw=2){let q=rect(x-r,y-r,2*r,2*r);d.setFillColor(C(fill));d.fillEllipse(q);if(stroke){d.setStrokeColor(C(stroke));d.setLineWidth(sw);d.strokeEllipse(q);}}
function poly(points,fill,stroke=null,sw=2){let a=new Path();a.move(new Point(...points[0]));for(const v of points.slice(1))a.addLine(new Point(...v));a.closeSubpath();d.addPath(a);d.setFillColor(C(fill));d.fillPath();if(stroke){d.addPath(a);d.setStrokeColor(C(stroke));d.setLineWidth(sw);d.strokePath();}}
function line(x1,y1,x2,y2,col,width=2){let a=new Path();a.move(new Point(x1,y1));a.addLine(new Point(x2,y2));d.addPath(a);d.setStrokeColor(C(col));d.setLineWidth(width);d.strokePath();}
function text(s,x,y,w,h,n,col=WHT,weight='regular',align='left'){if(w<=0||h<=0)return;d.setTextColor(C(col));d.setFont(weight==='bold'?Font.boldSystemFont(n):weight==='light'?Font.lightSystemFont(n):weight==='medium'?Font.mediumSystemFont(n):Font.systemFont(n));if(align==='center')d.setTextAlignedCenter();else if(align==='right')d.setTextAlignedRight();else d.setTextAlignedLeft();d.drawTextInRect(String(s),rect(x,y,w,h));}
function at(c){let z=new Date(now.getTime()+c.offset*60000);return {h:z.getUTCHours(),m:z.getUTCMinutes(),day:z.getUTCDate(),weekday:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][z.getUTCDay()],month:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][z.getUTCMonth()],year:z.getUTCFullYear()};}
const pad=n=>String(n).padStart(2,'0'),time=c=>{let t=at(c);return pad(t.h)+':'+pad(t.m);};
function offset(c){let a=Math.abs(c.offset);return 'UTC '+(c.offset>=0?'+':'−')+Math.floor(a/60)+(a%60?':'+pad(a%60):'');}
function ink(c){return [B,K,colors.black,'#0B213C','#182B45'].includes(c)?WHT:B;}
function tile(x,y,w,h,col){box(x,y,w,h,Math.min(43,h*.29,w*.24),col,ink(col)===WHT?edge:'#454545',2);}
function condition(code){if(code===0)return ['Clear sky','sun'];if(code===1||code===2)return ['Few clouds','cloudsun'];if(code===3)return ['Overcast','cloud'];if(code===45||code===48)return ['Fog','cloud'];if(code>=95)return ['Thunderstorm','rain'];if(code>=71&&code<=77||code===85||code===86)return ['Snow','snow'];if(code>=51)return ['Rain','rain'];return ['Weather','cloud'];}
function sun(x,y,s,col){circ(x+s*.5,y+s*.5,s*.19,col);for(let i=0;i<8;i++){let a=i*Math.PI/4;line(x+s*.5+Math.cos(a)*s*.29,y+s*.5+Math.sin(a)*s*.29,x+s*.5+Math.cos(a)*s*.40,y+s*.5+Math.sin(a)*s*.40,col,s*.045);}}
function symbol(kind,x,y,s,col){if(kind==='sun'){sun(x,y,s,col);return;}if(kind==='sunset'||kind==='sunrise'){let cx=x+s*.5,cy=y+s*.51;circ(cx,cy,s*.16,col);box(x+s*.12,y+s*.51,s*.76,s*.27,0,B);line(x+s*.12,y+s*.56,x+s*.88,y+s*.56,col,s*.035);line(x+s*.23,y+s*.70,x+s*.77,y+s*.70,col,s*.035);for(let i=0;i<5;i++){let a=Math.PI+i*Math.PI/4;line(cx+Math.cos(a)*s*.25,cy+Math.sin(a)*s*.25,cx+Math.cos(a)*s*.32,cy+Math.sin(a)*s*.32,col,s*.03);}let yy=y+s*.10;line(cx,yy-s*.08,cx,yy+s*.08,col,s*.028);let sign=kind==='sunset'?1:-1;line(cx,yy+sign*s*.08,cx-s*.06,yy+sign*s*.015,col,s*.028);line(cx,yy+sign*s*.08,cx+s*.06,yy+sign*s*.015,col,s*.028);return;}
 if(kind==='wind'){circ(x+s*.5,y+s*.5,s*.40,B,col,s*.05);poly([[x+s*.16,y+s*.48],[x+s*.84,y+s*.19],[x+s*.60,y+s*.85],[x+s*.47,y+s*.56]],col);return;}
 if(kind==='cloudsun')sun(x,y-s*.05,s*.73,col);if(kind==='snow'){for(let i=0;i<3;i++){let a=i*Math.PI/3;line(x+s*.5-Math.cos(a)*s*.34,y+s*.5-Math.sin(a)*s*.34,x+s*.5+Math.cos(a)*s*.34,y+s*.5+Math.sin(a)*s*.34,col,2);}return;}
 circ(x+s*.30,y+s*.64,s*.15,col);circ(x+s*.50,y+s*.48,s*.22,col);circ(x+s*.72,y+s*.64,s*.17,col);box(x+s*.17,y+s*.62,s*.71,s*.19,s*.08,col);if(kind==='rain')for(let i=0;i<3;i++)line(x+s*(.32+i*.2),y+s*.86,x+s*(.27+i*.2),y+s*.98,col,2);}
async function weather(c){const fm=FileManager.local(),file=fm.joinPath(fm.cacheDirectory(),'bliss-weather-'+c.code+'.json');let cached=null;try{if(fm.fileExists(file))cached=JSON.parse(fm.readString(file));}catch(e){}if(cached&&Date.now()-cached.saved<15*60000)return {...cached.data,stale:false};try{let u='https://api.open-meteo.com/v1/forecast?latitude='+c.lat+'&longitude='+c.lon+'&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&daily=sunrise,sunset&timezone='+encodeURIComponent(c.zone)+'&forecast_days=1';let req=new Request(u);req.timeoutInterval=8;let j=await req.loadJSON();if(!j.current||!Number.isFinite(j.current.temperature_2m))throw Error('Missing weather');let data={temp:j.current.temperature_2m,code:j.current.weather_code,wind:j.current.wind_speed_10m,dir:j.current.wind_direction_10m,sunset:j.daily?.sunset?.[0]?.slice(11,16)||'--:--',sunrise:j.daily?.sunrise?.[0]?.slice(11,16)||'--:--'};try{fm.writeString(file,JSON.stringify({saved:Date.now(),data}));}catch(e){}return {...data,stale:false};}catch(e){return cached&&Date.now()-cached.saved<24*3600000?{...cached.data,stale:true}:{temp:null,code:null,wind:null,sunset:'--:--',sunrise:'--:--',stale:true};}}

// Render at a common logical scale, matching the proportions of the reference.
function face(cx,cy,r,c,fill=B,fg=WHT,hand=GR,detail=false){
 circ(cx,cy,r,fill,fill===B?edge:null,2);const t=at(c);
 for(let i=0;i<60;i++){let a=i*Math.PI/30-Math.PI/2,inner=r*(i%5===0?.78:.88),outer=r*.96;line(cx+Math.cos(a)*inner,cy+Math.sin(a)*inner,cx+Math.cos(a)*outer,cy+Math.sin(a)*outer,fg,Math.max(.7,r*(i%5===0?.018:.008)));}
 if(detail){for(const [n,ang] of [[60,-Math.PI/2],[15,0],[30,Math.PI/2],[45,Math.PI]]){let rr=r*.68; text(n,cx+Math.cos(ang)*rr-r*.16,cy+Math.sin(ang)*rr-r*.085,r*.32,r*.25,r*.12,fg,'regular','center');}text(c.name,cx-r*.58,cy-r*.40,r*1.16,r*.20,r*.12,fg,'light','center');let q=at(c);box(cx-r*.37,cy+r*.19,r*.74,r*.25,r*.055,fill===B?'#A3A3A3':'#D7D7D7');text(q.day+' '+q.month,cx-r*.36,cy+r*.21,r*.72,r*.23,r*.16,B,'regular','center');}
 function handShape(a,l,width){let ux=Math.cos(a),uy=Math.sin(a),vx=-uy,vy=ux;let pt=(along,across)=>[cx+ux*r*along+vx*r*across,cy+uy*r*along+vy*r*across];poly([pt(-.08,0),pt(.10,width),pt(l-.15,width*.85),pt(l,0),pt(l-.15,-width*.85),pt(.10,-width)],fill,hand,Math.max(1.5,r*.018));line(...pt(.12,0),...pt(l-.13,0),hand,Math.max(.75,r*.012));}
 handShape((t.h%12+t.m/60)*Math.PI/6-Math.PI/2,.56,.064);handShape(t.m*Math.PI/30-Math.PI/2,.80,.042);circ(cx,cy,r*.055,fg);circ(cx,cy,r*.022,B);
}
function dateTile(x,y,w,h,c,col){tile(x,y,w,h,col);let t=at(c),fg=ink(col),n=Math.min(w*.33,h*.34);text(t.weekday,x+w*.10,y+h*.11,w*.84,h*.42,n,fg,'light');text(t.day,x+w*.10,y+h*.48,w*.84,h*.48,Math.min(w*.37,h*.40),fg,'light');}
function weatherTile(x,y,w,h,a,col,c=city){tile(x,y,w,h,col);let fg=ink(col),[label,kind]=a.temp==null?['Offline','cloud']:condition(a.code);let s=Math.min(h*.17,w*.15),n=Math.min(h*.08,w*.071);symbol(kind,x+w*.08,y+h*.075,s,fg);text(label,x+w*.08+s+8,y+h*.105,w*.83-s-8,h*.17,n,fg,'regular');text(a.temp==null?'—':Math.round(a.temp)+'°',x+w*.065,y+h*.30,w*.90,h*.51,Math.min(h*.42,w*.42),fg,'light');text(c.name,x+w*.085,y+h*.80,w*.84,h*.19,Math.min(h*.105,w*.12),fg);if(a.stale&&a.temp!=null)text('Cached',x+w*.07,y+h*.925,w*.86,h*.07,Math.min(h*.046,15),fg,'regular','right');}
function tempCircle(x,y,w,h,a,col){let r=Math.min(w,h)/2-2,cx=x+w/2,cy=y+h/2;circ(cx,cy,r,col,edge,2);text(a.temp==null?'—':Math.round(a.temp)+'°',cx-r*.93,cy-r*.41,r*1.86,r*.94,r*.65,ink(col),'light','center');}
function digital(x,y,w,h,c,col){tile(x,y,w,h,col);let n=Math.min(h*.77,w*.30);text(time(c),x+7,y+(h-n*1.14)/2,w-14,n*1.24,n,ink(col),'light','center');}
function zoneTile(x,y,w,h,c,col){tile(x,y,w,h,col);let fg=ink(col),t=at(c),r=Math.min(h*.43,w*.24),cx=x+w-r-8,cy=y+h/2,tw=w-2*r-22;face(cx,cy,r,c,col,fg,fg===WHT?R:'#171717');text(c.code,x+15,y+h*.12,tw-5,h*.35,Math.min(h*.33,tw*.33),fg,'bold');text(t.weekday+', '+t.month+' '+t.day,x+15,y+h*.47,tw-5,h*.22,Math.min(h*.16,tw*.115),fg);text(offset(c),x+15,y+h*.68,tw-5,h*.24,Math.min(h*.16,tw*.115),fg);}
function iconMetric(x,y,w,h,kind,value,col=B){tile(x,y,w,h,col);let fg=ink(col),s=Math.min(h*.55,w*.62);symbol(kind,x+(w-s)/2,y+h*.10,s,kind==='wind'?E:O);let n=Math.min(h*.24,w*.24);text(value,x+4,y+h*.61,w-8,h*.34,n,fg,'regular','center');}
function windNumber(x,y,w,h,a,col){tile(x,y,w,h,col);let value=a.wind==null?'—':Math.round(a.wind)+' km/h',n=Math.min(h*.62,(w-32)/(value.length*.60));text(value,x+10,y+(h-n*1.17)/2,w-20,n*1.26,n,ink(col),'light','center');}
function monthTile(x,y,w,h,c,col){tile(x,y,w,h,col);let t=at(c),fg=ink(col);text(t.day,x+12,y+h*.15,w*.42,h*.80,Math.min(h*.66,w*.28),col===B?R:fg,'light');text(t.month,x+w*.48,y+h*.17,w*.49,h*.30,h*.23,fg);text(t.year,x+w*.48,y+h*.48,w*.49,h*.48,h*.35,fg,'light');}
const a=['bento','weather','wind','sunset','digital','instrument','dateclock'].includes(mode)?await weather(city):null;
const accent=colors[theme],other=city.code==='KSA'?cities.kochi:cities.riyadh;
box(0,0,W,H,0,B);const m=17,g=13,ww=W-2*m,hh=H-2*m,h=(hh-g)/2,w=(ww-g)/2;
function bento(x,y,width,height){let l=width*.52,rx=x+l+g,rw=width-l-g,top=(height-g)/2,cell=(rw-g)/2;weatherTile(x,y,l,height,a,accent);dateTile(rx,y,cell,top,city,O);iconMetric(rx+cell+g,y,cell,top,'sunset',a.sunset);zoneTile(rx,y+top+g,rw,top,other,R);}
function smallDigital(x,y,width,height){let h1=(height-g)*.49,h2=height-h1-g,w1=(width-g)/2;digital(x,y,width,h1,city,B);dateTile(x,y+h1+g,w1,h2,city,O);tempCircle(x+w1+g,y+h1+g,w1,h2,a,theme==='electric'?'#0B213C':Y);}
function instrument(x,y,width,height){let top=(height-g)*.49,cell=(width-g)/2;face(x+cell/2,y+top/2,Math.min(cell,top)/2-2,city,B,WHT,R);dateTile(x+cell+g,y,cell,top,city,O);windNumber(x,y+top+g,width,height-top-g,a,accent===colors.black?R:accent);}
function dateClock(x,y,width,height){let ht=(height-g)/2,cw=(width-g)/2;face(x+cw/2,y+ht/2,Math.min(cw,ht)/2-2,city,R,B,B);dateTile(x+cw+g,y,cw,ht,city,O);digital(x,y+ht+g,width,ht,city,E);}
if(mode==='bento'){
 if(family==='small'){box(0,0,W,H,0,E);smallDigital(m,m,ww,hh);}
 else if(family==='large'){let t=286;bento(m,m,ww,t);zoneTile(m,m+t+g,w,155,city,colors.white);zoneTile(m+w+g,m+t+g,w,155,other,R);digital(m,m+t+g+155+g,ww,hh-t-155-2*g,city,B);}
 else bento(m,m,ww,hh);
}else if(mode==='weather'){box(0,0,W,H,0,accent);weatherTile(0,0,W,H,a,accent);}
else if(mode==='clock'){if(family==='small')face(W/2,H/2,143,city,B,WHT,GR,true);else{let r=Math.min(hh*.46,ww*.23);face(m+r+6,H/2,r,city,B,WHT,GR,true);digital(m+2*r+25,m,ww-2*r-25,hh,city,accent);}}
else if(mode==='world'||mode==='duo'){if(mode==='duo')box(0,0,W,H,0,accent);if(family==='small'){zoneTile(m,m,ww,h,city,mode==='duo'?B:colors.white);zoneTile(m,m+h+g,ww,h,other,R);}else if(family==='large'){zoneTile(m,m,ww,h,city,colors.white);zoneTile(m,m+h+g,ww,h,other,R);}else{zoneTile(m,m,w,hh,city,colors.white);zoneTile(m+w+g,m,w,hh,other,R);}}
else if(mode==='digital'){if(family==='small'){box(0,0,W,H,0,accent);smallDigital(m,m,ww,hh);}else{digital(m,m,ww,hh,city,accent);}}
else if(mode==='calendar'){if(family==='small'){zoneTile(m,m,ww,h,city,colors.white);monthTile(m,m+h+g,ww,h,city,B);}else monthTile(m,m,ww,hh,city,accent);}
else if(mode==='wind'){if(family==='small'){iconMetric(m,m,ww,h,'wind',a.wind==null?'—':Math.round(a.wind)+' km/h');windNumber(m,m+h+g,ww,h,a,accent);}else{iconMetric(m,m,w,hh,'wind',a.wind==null?'—':Math.round(a.wind)+' km/h');windNumber(m+w+g,m,w,hh,a,accent);}}
else if(mode==='sunset'){if(family==='small'){iconMetric(m,m,ww,h,'sunrise',a.sunrise);iconMetric(m,m+h+g,ww,h,'sunset',a.sunset);}else{iconMetric(m,m,w,hh,'sunrise',a.sunrise);iconMetric(m+w+g,m,w,hh,'sunset',a.sunset);}}
else if(mode==='instrument'||mode==='dateclock'){box(0,0,W,H,0,mode==='instrument'?O:B);let draw=mode==='instrument'?instrument:dateClock;if(family==='small')draw(m,m,ww,hh);else if(family==='medium'){draw(m,m,w,hh);weatherTile(m+w+g,m,w,hh,a,BL);}else{draw(m,m,w,300);weatherTile(m+w+g,m,w,300,a,BL);zoneTile(m,m+313,ww,hh-313,other,R);}}
const widget=new ListWidget();widget.setPadding(0,0,0,0);widget.backgroundColor=C(B);widget.backgroundImage=d.getImage();widget.refreshAfterDate=new Date(Date.now()+5*60000);
Script.setWidget(widget);
if(config.runsInApp){if(family==='small')await widget.presentSmall();else if(family==='large')await widget.presentLarge();else await widget.presentMedium();}
Script.complete();

}
await main();
