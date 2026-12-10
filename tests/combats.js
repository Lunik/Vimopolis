const fs=require("fs");const h=fs.readFileSync(process.argv[2],"utf8");
const m=h.match(/<script id="moteur">([\s\S]*?)<\/script>/)[1];
eval(m+`;globalThis.X={JEU,jeuReset,jeuTouche,combatDebut}`);const {JEU}=X;
X.jeuReset(); JEU.dlg=null; JEU.mode='monde'; JEU.r=6;JEU.c=6;X.jeuTouche('k'); while(JEU.mode==='dialogue')X.jeuTouche('j');
for(const k of ':q!') X.jeuTouche(k); X.jeuTouche('<CR>'); X.jeuTouche('<CR>'); console.log('fuite',JEU.mode,JEU.r,JEU.c,JEU.msg);
X.jeuTouche('k');X.jeuTouche('k'); while(JEU.mode==='dialogue')X.jeuTouche('j');
let i=0; while(!JEU.combat.fini && i++<60) X.jeuTouche('l'); console.log('défaite',JEU.combat.fini,JEU.pv,i); X.jeuTouche('<CR>'); while(JEU.mode==='dialogue')X.jeuTouche('j'); console.log(JEU.mode,JEU.r,JEU.c,JEU.pv);
X.jeuTouche('<Fleche>'); console.log(JEU.msg);
