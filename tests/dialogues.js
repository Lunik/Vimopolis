const fs=require("fs");const h=fs.readFileSync(process.argv[2],"utf8");
const m=h.match(/<script id="moteur">([\s\S]*?)<\/script>/)[1];
eval(m+`;globalThis.X={JEU,jeuReset,jeuTouche,parler,PNJ,interagir}`);const {JEU}=X;
const lire=()=>{const out=[];let i=0;while(JEU.mode==='dialogue'&&i++<40){out.push(JEU.dlg.nom+': '+JEU.dlg.lignes[JEU.dlg.i].slice(0,70));X.jeuTouche('j');}return out;};
X.jeuReset(); lire(); JEU.cap.add('x'); JEU.cap.add('w'); JEU.vivants.c1=false; JEU.vus.add('doyenne');JEU.vus.add('passeur');JEU.vus.add('forge');
for (const id of ['doyenne','forge','passeur']) { const p=X.PNJ.find(q=>q.id===id); for(let k=0;k<3;k++){ X.parler(p); console.log(lire()[0]); } }
JEU.r=12;JEU.c=4;JEU.dir=[-2,-1]; JEU.M[10][3]='D'; JEU.r=10;JEU.c=3; X.interagir(); console.log(JEU.msg);
