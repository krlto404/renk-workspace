import { useState, useEffect, useCallback } from "react";
import { store } from "./storage.js";

const SK="renk:v6",UK="renk:auth:v6";
const PWD="renk74";
const genId=()=>`${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
const fDate=d=>d?new Date(d).toLocaleDateString("fr-FR",{day:"2-digit",month:"short",year:"numeric"}):"—";
const fSize=b=>b<1024?`${b}o`:b<1048576?`${(b/1024).toFixed(1)} Ko`:`${(b/1048576).toFixed(1)} Mo`;
const sCol=s=>s>=80?"#00E8A0":s>=60?"#FFAA40":"#FF5F7E";
const GCOLS=["#00E8A0","#4D9EFF","#B78BFA","#FFAA40","#38CFB8","#FF9494"];
const gcol=n=>GCOLS[(n?.charCodeAt(0)??0)%GCOLS.length];
const ini=n=>n?.charAt(0).toUpperCase()||"?";
const LOGO="data:image/webp;base64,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";

const STATUS={
  prospect:{l:"Prospect",c:"#FFAA40",bg:"rgba(255,170,64,.1)"},
  actif:{l:"Actif",c:"#00E8A0",bg:"rgba(0,232,160,.08)"},
  pause:{l:"En pause",c:"#4D9EFF",bg:"rgba(77,158,255,.08)"},
  inactif:{l:"Inactif",c:"#3A5070",bg:"rgba(58,80,112,.08)"},
};
const PTYPES=["Locale","Hub","Catégorie","Service","Landing","Blog"];
const ATYPES=["SEO complet","AEO","SEO + AEO","Technique","Contenu","Performance","Concurrence"];
const PSTAT=["publiée","brouillon","en cours","archivée"];
const PSCOL={publiée:["#00E8A0","rgba(0,232,160,.08)"],brouillon:["#FFAA40","rgba(255,170,64,.08)"],"en cours":["#4D9EFF","rgba(77,158,255,.08)"],archivée:["#2A4060","rgba(42,64,96,.08)"]};
const FICONS={html:"🌐",htm:"🌐",css:"🎨",js:"⚡",json:"{}",pdf:"📋",docx:"📝",doc:"📝",xlsx:"📊",xls:"📊",png:"🖼",jpg:"🖼",jpeg:"🖼",gif:"🖼",webp:"🖼",svg:"🎭",zip:"📦",txt:"📄",md:"📝"};
const fIcon=n=>{const e=n?.split(".").pop()?.toLowerCase();return FICONS[e]||"📁";};

const GCSS=`
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;background:#040810}
::-webkit-scrollbar{width:3px;height:3px}::-webkit-scrollbar-thumb{background:#182030;border-radius:2px}
input,textarea,select{background:#070C18!important;border:1px solid #141E30!important;color:#EEF4FF!important;border-radius:10px!important;padding:10px 14px!important;font-family:'Plus Jakarta Sans',sans-serif!important;font-size:13px!important;outline:none!important;width:100%;transition:border-color .15s;-webkit-appearance:none}
input:focus,textarea:focus,select:focus{border-color:#00E8A0!important;box-shadow:0 0 0 3px rgba(0,232,160,.07)!important}
input::placeholder,textarea::placeholder{color:#1C2E40!important}
select option{background:#07091A;color:#EEF4FF}
label{font-size:10px;font-weight:700;color:#2A4060;margin-bottom:5px;display:block;text-transform:uppercase;letter-spacing:.7px;font-family:'Plus Jakarta Sans',sans-serif}
@keyframes fu{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes si{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
.fu{animation:fu .28s cubic-bezier(.22,1,.36,1) both}
.si{animation:si .2s cubic-bezier(.22,1,.36,1) both}
.bp{background:linear-gradient(135deg,#00E8A0,#00AAFF);color:#040810;border:none;padding:9px 20px;border-radius:10px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:13px;cursor:pointer;transition:opacity .15s,transform .12s;white-space:nowrap}
.bp:hover{opacity:.88;transform:translateY(-1px)}.bp:active{transform:translateY(0)}
.bg{background:transparent;border:1px solid #141E30;color:#3A5070;padding:8px 16px;border-radius:9px;font-size:13px;font-weight:500;cursor:pointer;transition:all .15s;font-family:'Plus Jakarta Sans',sans-serif}
.bg:hover{border-color:#1E3050;color:#A0B8D0}
.rtab{padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;border:none;transition:all .15s;background:transparent;color:#2A4060;white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif}
.rtab.on{background:#0D1B2E;color:#EEF4FF;font-weight:600}.rtab:hover:not(.on){color:#6A90B0}
.rnav{cursor:pointer;transition:all .15s;border-left:2px solid transparent;display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:0 8px 8px 0;font-size:13px;font-weight:500;font-family:'Plus Jakarta Sans',sans-serif;background:transparent;border-top:none;border-right:none;border-bottom:none;width:100%;text-align:left;color:#2A4060}
.rnav:hover{background:rgba(255,255,255,.03)!important}.rnav.on{background:rgba(0,232,160,.05)!important;border-left-color:#00E8A0!important;color:#EEF4FF!important}
.rcard{background:#080D1A;border:1px solid #141E30;border-radius:12px;padding:14px;transition:border-color .15s}
.rcard:hover{border-color:#1A2E40}
.rcc{cursor:pointer;transition:transform .18s,border-color .18s,box-shadow .18s}
.rcc:hover{transform:translateY(-2px);box-shadow:0 16px 40px rgba(0,0,0,.5)!important;border-color:#1E3050!important}
.rtr{transition:background .1s}.rtr:hover{background:rgba(255,255,255,.02)!important}
.rdz{border:2px dashed #1A2E40;border-radius:14px;transition:all .2s}
.rdz.ov{border-color:#00E8A0!important;background:rgba(0,232,160,.04)!important}
`;

function ScoreRing({score,size,sw}){
  size=size||68;sw=sw||5;
  const r=(size-sw*2)/2,ci=2*Math.PI*r,p=Math.min(100,Math.max(0,score))/100,c=sCol(score);
  return React.createElement("div",{style:{position:"relative",width:size,height:size,flexShrink:0}},
    React.createElement("svg",{width:size,height:size,style:{transform:"rotate(-90deg)",display:"block"}},
      React.createElement("circle",{cx:size/2,cy:size/2,r,fill:"none",stroke:c+"18",strokeWidth:sw}),
      React.createElement("circle",{cx:size/2,cy:size/2,r,fill:"none",stroke:c,strokeWidth:sw,strokeDasharray:`${p*ci} ${ci}`,strokeLinecap:"round",style:{transition:"stroke-dasharray 1s cubic-bezier(.22,1,.36,1)"}})
    ),
    React.createElement("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}},
      React.createElement("span",{style:{fontSize:size*.24,fontWeight:800,color:c,fontFamily:"'Bricolage Grotesque',sans-serif",lineHeight:1}},score),
      React.createElement("span",{style:{fontSize:size*.13,color:"rgba(238,244,255,.15)"}},"/100")
    )
  );
}

export default function App(){
  const[clients,setClients]=useState([]);
  const[loading,setLoading]=useState(true);
  const[auth,setAuth]=useState(false);
  const[pwIn,setPwIn]=useState("");
  const[pwErr,setPwErr]=useState(false);
  const[selId,setSelId]=useState(null);
  const[tab,setTab]=useState("overview");
  const[view,setView]=useState("dash");
  const[search,setSearch]=useState("");
  const[flt,setFlt]=useState("all");
  const[modal,setModal]=useState(null);
  const[editPage,setEditPage]=useState(null);
  const[editContent,setEditContent]=useState("");
  const[dragging,setDragging]=useState(false);
  const[mob,setMob]=useState(window.innerWidth<768);
  const[confirmDel,setConfirmDel]=useState(null);

  const EC={name:"",domain:"",status:"prospect",industry:"",city:"",cName:"",cEmail:"",cPhone:"",notes:""};
  const EP={title:"",url:"",type:"Locale",status:"publiée",kw:"",content:""};
  const EA={score:50,type:"SEO complet",summary:"",issues:0,opps:0};
  const[cF,setCF]=useState(EC);
  const[pF,setPF]=useState(EP);
  const[aF,setAF]=useState(EA);

  const sel=clients.find(c=>c.id===selId);
  const filtered=clients.filter(c=>(!search||[c.name,c.domain,c.city,c.industry].some(f=>f?.toLowerCase().includes(search.toLowerCase())))&&(flt==="all"||c.status===flt));
  const FG="'Bricolage Grotesque',sans-serif",FF="'Plus Jakarta Sans',sans-serif";

  useEffect(()=>{const el=document.createElement("style");el.textContent=GCSS;document.head.appendChild(el);return()=>document.head.removeChild(el);},[]);
  useEffect(()=>{const fn=()=>setMob(window.innerWidth<768);window.addEventListener("resize",fn);return()=>window.removeEventListener("resize",fn);},[]);
  useEffect(()=>{
    (async()=>{
      try{const a=await store.get(UK);if(a&&a.value==="ok")setAuth(true);}catch{}
      try{const r=await store.get(SK,true);if(r)setClients(JSON.parse(r.value));else setClients([]);}catch{setClients([]);}
      setLoading(false);
    })();
  },[]);
  useEffect(()=>{
    if(loading)return;
    const iv=setInterval(async()=>{try{const r=await store.get(SK,true);if(r)setClients(JSON.parse(r.value));}catch{}},20000);
    return()=>clearInterval(iv);
  },[loading]);

  const save=async nc=>{setClients(nc);try{await store.set(SK,JSON.stringify(nc),true);}catch{}};
  const doLogin=()=>{
    if(pwIn===PWD){setAuth(true);setPwErr(false);try{store.set(UK,"ok");}catch{}}
    else{setPwErr(true);setPwIn("");}
  };
  const doAddClient=()=>{if(!cF.name.trim()||!cF.domain.trim())return;save([...clients,{...cF,id:genId(),createdAt:new Date().toISOString().slice(0,10),createdBy:"Équipe",pages:[],audits:[],docs:[]}]);setSelId(null);setView("clients");setModal(null);setCF(EC);};
  const doAddPage=()=>{if(!pF.title.trim()||!sel)return;save(clients.map(c=>c.id===selId?{...c,pages:[...c.pages,{...pF,id:genId(),date:new Date().toISOString().slice(0,10)}]}:c));setModal(null);setPF(EP);};
  const doSaveContent=(pid,ct)=>save(clients.map(c=>c.id===selId?{...c,pages:c.pages.map(p=>p.id===pid?{...p,content:ct}:p)}:c));
  const doAddAudit=()=>{if(!sel)return;save(clients.map(c=>c.id===selId?{...c,audits:[{...aF,id:genId(),date:new Date().toISOString().slice(0,10),score:Math.min(100,Math.max(0,+aF.score||0)),issues:+aF.issues||0,opps:+aF.opps||0},...c.audits]}:c));setModal(null);setAF(EA);};
  const delPage=pid=>save(clients.map(c=>c.id===selId?{...c,pages:c.pages.filter(p=>p.id!==pid)}:c));
  const delAudit=aid=>save(clients.map(c=>c.id===selId?{...c,audits:c.audits.filter(a=>a.id!==aid)}:c));
  const delDoc=did=>save(clients.map(c=>c.id===selId?{...c,docs:(c.docs||[]).filter(d=>d.id!==did)}:c));
  const delClient=id=>{save(clients.filter(c=>c.id!==id));if(selId===id){setSelId(null);setView("clients");}setConfirmDel(null);};

  const handleDrop=useCallback(async e=>{
    e.preventDefault();setDragging(false);if(!selId)return;
    const nd=[];
    const pe=entry=>new Promise(r=>{
      if(entry.isFile)entry.file(f=>{nd.push({id:genId(),name:f.name,size:f.size,folder:entry.fullPath?.split("/").slice(1,-1).join("/")||"",date:new Date().toISOString().slice(0,10),addedBy:"Équipe"});r();},()=>r());
      else if(entry.isDirectory){const rd=entry.createReader();rd.readEntries(async es=>{for(const s of es)await pe(s);r();},()=>r());}
      else r();
    });
    for(let i=0;i<e.dataTransfer.items.length;i++){const en=e.dataTransfer.items[i].webkitGetAsEntry?.();if(en)await pe(en);else{const f=e.dataTransfer.items[i].getAsFile?.();if(f)nd.push({id:genId(),name:f.name,size:f.size,folder:"",date:new Date().toISOString().slice(0,10),addedBy:"Équipe"});}}
    if(nd.length)save(clients.map(c=>c.id===selId?{...c,docs:[...(c.docs||[]),...nd]}:c));
  },[selId,clients]);

  const totalPages=clients.reduce((s,c)=>s+c.pages.length,0);
  const allScores=clients.flatMap(c=>c.audits.map(a=>a.score));
  const avgSc=allScores.length?Math.round(allScores.reduce((a,b)=>a+b)/allScores.length):null;
  const curView=selId?"client":view;

  if(loading)return <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:"#040810",fontFamily:FF,color:"#1A2E40",fontSize:13}}>Chargement…</div>;

  // ── LOGIN ──
  if(!auth)return(
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:"#040810",fontFamily:FF}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 50% at 50% 0%,rgba(0,232,160,.05),transparent 70%)",pointerEvents:"none"}}/>
      <div className="si" style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:24,padding:mob?"32px 24px":"44px 40px",width:mob?"calc(100vw - 32px)":"380px",textAlign:"center",position:"relative",zIndex:1}}>
        <img src={LOGO} alt="renk" style={{height:42,objectFit:"contain",margin:"0 auto 20px",display:"block"}}/>
        <h2 style={{fontFamily:FG,fontWeight:800,fontSize:22,color:"#EEF4FF",marginBottom:8}}>Workspace SEO</h2>
        <p style={{color:"#2A4060",fontSize:13,marginBottom:26,lineHeight:"1.65"}}>Accès réservé à l'équipe renk.app</p>
        <input type="password" value={pwIn} onChange={e=>{setPwIn(e.target.value);setPwErr(false);}} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="Mot de passe…" style={{marginBottom:8,textAlign:"center",letterSpacing:2}}/>
        {pwErr&&<p style={{color:"#FF5F7E",fontSize:12,marginBottom:8}}>Mot de passe incorrect</p>}
        <button className="bp" onClick={doLogin} style={{width:"100%",padding:13,fontSize:14,marginTop:4}}>Accéder →</button>
      </div>
    </div>
  );

  const MS={background:"#080D1A",border:"1px solid #141E30",borderRadius:20,padding:mob?"22px 18px":"28px",width:mob?"calc(100vw - 28px)":"480px",maxHeight:"88vh",overflowY:"auto"};

  return(
    <div style={{display:"flex",height:"100vh",background:"#040810",overflow:"hidden",fontFamily:FF}}>
      <div style={{position:"fixed",inset:0,background:"radial-gradient(ellipse 80% 40% at 20% 0%,rgba(0,232,160,.025),transparent 60%),radial-gradient(ellipse 60% 40% at 80% 100%,rgba(77,158,255,.025),transparent 60%)",pointerEvents:"none",zIndex:0}}/>

      {/* ── SIDEBAR ── */}
      {!mob&&(
        <aside style={{width:228,minWidth:228,background:"#060A12",borderRight:"1px solid #0E1820",display:"flex",flexDirection:"column",overflow:"hidden",position:"relative",zIndex:10}}>
          <div style={{padding:"16px 16px 14px",borderBottom:"1px solid #0E1820"}}>
            <div style={{background:"white",borderRadius:10,padding:"7px 12px",marginBottom:14,display:"inline-block"}}>
              <img src={LOGO} alt="renk" style={{height:26,display:"block",objectFit:"contain"}}/>
            </div>
            <div style={{background:"#0A0F1A",border:"1px solid #0E1820",borderRadius:9,padding:"7px 10px",display:"flex",alignItems:"center",gap:7}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:"#00E8A0",flexShrink:0,boxShadow:"0 0 5px #00E8A055"}}/>
              <span style={{fontSize:12,color:"#2A4060",flex:1}}>renk.app</span>
              <button onClick={()=>{setAuth(false);try{store.set(UK,"");}catch{}}} style={{background:"none",border:"none",color:"#2A4060",cursor:"pointer",fontSize:11,fontFamily:FF,transition:"color .15s"}} onMouseEnter={e=>e.target.style.color="#FF5F7E"} onMouseLeave={e=>e.target.style.color="#2A4060"}>Déco</button>
            </div>
          </div>
          <div style={{padding:"10px 6px 4px"}}>
            {[{k:"dash",i:"⊞",l:"Dashboard"},{k:"clients",i:"◈",l:"Clients"}].map(item=>(
              <button key={item.k} className={`rnav${view===item.k&&!selId?" on":""}`} onClick={()=>{setView(item.k);setSelId(null);}}>
                <span style={{fontSize:13}}>{item.i}</span>{item.l}
              </button>
            ))}
          </div>
          <div style={{padding:"12px 12px 4px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <span style={{fontSize:9,fontWeight:700,color:"#1A2E40",textTransform:"uppercase",letterSpacing:"1px"}}>Clients ({clients.length})</span>
            <button onClick={()=>setModal("addClient")} style={{background:"none",border:"none",color:"#00E8A0",fontSize:22,cursor:"pointer",lineHeight:1,opacity:.75,transition:"opacity .15s"}} onMouseEnter={e=>e.target.style.opacity=1} onMouseLeave={e=>e.target.style.opacity=.75}>+</button>
          </div>
          <div style={{overflowY:"auto",flex:1,padding:"2px 6px 12px"}}>
            {clients.length===0&&<div style={{padding:"20px 10px",textAlign:"center",color:"#1A2E40",fontSize:12}}>Aucun client</div>}
            {clients.map(c=>{
              const la=[...c.audits].sort((a,b)=>b.date.localeCompare(a.date))[0],col=gcol(c.name);
              return(
                <div key={c.id} style={{display:"flex",alignItems:"center",padding:"8px 10px",borderRadius:8,marginBottom:1,gap:8,cursor:"pointer",transition:"background .12s",borderLeft:`2px solid ${selId===c.id?"#00E8A0":"transparent"}`,background:selId===c.id?"rgba(0,232,160,.05)":"transparent",position:"relative"}}
                  onMouseEnter={e=>{if(selId!==c.id)e.currentTarget.style.background="rgba(255,255,255,.03)";}} onMouseLeave={e=>{if(selId!==c.id)e.currentTarget.style.background="transparent";}}>
                  <div onClick={()=>{setSelId(c.id);setTab("overview");}} style={{display:"flex",alignItems:"center",gap:8,flex:1,overflow:"hidden"}}>
                    <div style={{width:27,height:27,borderRadius:7,background:`linear-gradient(135deg,${col}22,${col}08)`,border:`1px solid ${col}28`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FG,fontWeight:800,fontSize:11,color:col,flexShrink:0}}>{ini(c.name)}</div>
                    <div style={{flex:1,overflow:"hidden"}}>
                      <div style={{fontSize:12,fontWeight:500,color:"#A0B8CC",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                      <div style={{fontSize:10,color:"#1A2E40"}}>{c.domain}</div>
                    </div>
                    {la&&<span style={{fontSize:11,fontWeight:800,color:sCol(la.score),fontFamily:FG,flexShrink:0}}>{la.score}</span>}
                  </div>
                  <button onClick={e=>{e.stopPropagation();setConfirmDel(c.id);}} style={{background:"none",border:"none",color:"#1A2E40",cursor:"pointer",fontSize:15,lineHeight:1,flexShrink:0,padding:"2px",transition:"color .15s",marginLeft:2}} onMouseEnter={e=>e.target.style.color="#FF5F7E"} onMouseLeave={e=>e.target.style.color="#1A2E40"}>×</button>
                </div>
              );
            })}
          </div>
        </aside>
      )}

      {/* ── MAIN ── */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",position:"relative",zIndex:5}}>
        {mob&&(
          <div style={{background:"#060A12",borderBottom:"1px solid #0E1820",padding:"11px 16px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            {selId&&<button onClick={()=>setSelId(null)} style={{background:"none",border:"none",color:"#4A6A8A",fontSize:20,cursor:"pointer",lineHeight:1}}>←</button>}
            <img src={LOGO} alt="renk" style={{height:22,objectFit:"contain",background:"white",borderRadius:6,padding:"2px 6px"}}/>
            <span style={{fontFamily:FG,fontWeight:700,fontSize:15,color:"#EEF4FF",flex:1,marginLeft:4}}>{selId?sel?.name:view==="dash"?"Dashboard":"Clients"}</span>
            {!selId&&<button className="bp" onClick={()=>setModal("addClient")} style={{padding:"7px 14px",fontSize:12}}>+</button>}
          </div>
        )}

        <div style={{flex:1,overflowY:"auto"}}>

          {/* ══ DASHBOARD ══ */}
          {curView==="dash"&&(
            <div className="fu" style={{padding:mob?"20px 16px 90px":"30px 36px",maxWidth:1080,margin:"0 auto"}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:26,gap:12}}>
                <div>
                  <h1 style={{fontFamily:FG,fontWeight:800,fontSize:mob?20:26,color:"#EEF4FF",marginBottom:4}}>Dashboard</h1>
                  <p style={{color:"#2A4060",fontSize:13}}>{new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>
                </div>
                {!mob&&<button className="bp" onClick={()=>setModal("addClient")}>+ Nouveau client</button>}
              </div>

              {clients.length===0?(
                <div style={{textAlign:"center",padding:"80px 20px",background:"#080D1A",borderRadius:20,border:"1px dashed #141E30"}}>
                  <div style={{fontSize:48,marginBottom:16,opacity:.2}}>◈</div>
                  <h2 style={{fontFamily:FG,fontWeight:700,fontSize:18,color:"#EEF4FF",marginBottom:8}}>Aucun client pour l'instant</h2>
                  <p style={{color:"#2A4060",fontSize:13,marginBottom:20}}>Ajoutez votre premier client pour commencer à tracker vos performances SEO.</p>
                  <button className="bp" onClick={()=>setModal("addClient")}>+ Créer le premier client</button>
                </div>
              ):(
                <>
                  <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:12,marginBottom:28}}>
                    {[{l:"Clients",v:clients.length,c:"#4D9EFF"},{l:"Actifs",v:clients.filter(c=>c.status==="actif").length,c:"#00E8A0"},{l:"Pages générées",v:totalPages,c:"#FFAA40"},{l:"Score moyen",v:avgSc||"—",c:avgSc?sCol(avgSc):"#3A5070"}].map(s=>(
                      <div key={s.l} style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:16,padding:"18px"}}>
                        <div style={{fontFamily:FG,fontWeight:800,fontSize:34,color:s.c,lineHeight:1,marginBottom:6}}>{s.v}</div>
                        <div style={{fontSize:11,color:"#2A4060",fontWeight:600,textTransform:"uppercase",letterSpacing:".5px"}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                    <h2 style={{fontFamily:FG,fontWeight:700,fontSize:16,color:"#EEF4FF"}}>Pipeline clients</h2>
                    <button className="bg" onClick={()=>setView("clients")} style={{fontSize:12}}>Voir tout →</button>
                  </div>
                  <div style={{display:mob?"flex":"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,overflowX:mob?"auto":"unset",paddingBottom:mob?8:0}}>
                    {["prospect","actif","pause"].map(s=>{
                      const sc=clients.filter(c=>c.status===s),st=STATUS[s];
                      return(
                        <div key={s} style={{minWidth:mob?220:"unset",background:"#060A13",border:"1px solid #0E1820",borderRadius:16,padding:"14px 12px",flexShrink:0}}>
                          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                            <div style={{display:"flex",alignItems:"center",gap:6}}>
                              <div style={{width:6,height:6,borderRadius:"50%",background:st.c}}/>
                              <span style={{fontSize:10,fontWeight:700,color:st.c,textTransform:"uppercase",letterSpacing:".8px"}}>{st.l}</span>
                            </div>
                            <span style={{fontSize:11,color:"#1A2E40",background:"#0A0F1A",border:"1px solid #0E1820",borderRadius:20,padding:"1px 8px"}}>{sc.length}</span>
                          </div>
                          {sc.length===0&&<div style={{textAlign:"center",padding:"16px",color:"#1A2E40",fontSize:12}}>Vide</div>}
                          {sc.map(c=>{
                            const la=[...c.audits].sort((a,b)=>b.date.localeCompare(a.date))[0],col=gcol(c.name);
                            return(
                              <div key={c.id} onClick={()=>{setSelId(c.id);setTab("overview");}}
                                style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:10,padding:"10px",marginBottom:6,cursor:"pointer",transition:"all .15s"}}
                                onMouseEnter={e=>{e.currentTarget.style.borderColor="#1E3050";e.currentTarget.style.transform="translateY(-1px)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#141E30";e.currentTarget.style.transform="none";}}>
                                <div style={{display:"flex",alignItems:"center",gap:8}}>
                                  <div style={{width:28,height:28,borderRadius:7,background:`linear-gradient(135deg,${col}22,${col}08)`,border:`1px solid ${col}30`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FG,fontWeight:800,fontSize:12,color:col,flexShrink:0}}>{ini(c.name)}</div>
                                  <div style={{flex:1,overflow:"hidden"}}>
                                    <div style={{fontSize:12,fontWeight:600,color:"#C0D0E0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                                    <div style={{fontSize:10,color:"#1A2E40"}}>{c.domain}</div>
                                  </div>
                                  {la&&<span style={{fontSize:12,fontWeight:800,color:sCol(la.score),fontFamily:FG,flexShrink:0}}>{la.score}</span>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                  {allScores.length>0&&(
                    <>
                      <h2 style={{fontFamily:FG,fontWeight:700,fontSize:16,color:"#EEF4FF",marginTop:28,marginBottom:14}}>Derniers audits</h2>
                      <div style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:16,overflow:"hidden"}}>
                        {clients.flatMap(c=>c.audits.map(a=>({...a,cn:c.name,ci:c.id}))).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map((a,i,arr)=>(
                          <div key={a.id} className="rtr" onClick={()=>{setSelId(a.ci);setTab("audits");}}
                            style={{display:"flex",alignItems:"center",gap:12,padding:"12px 18px",borderBottom:i<arr.length-1?"1px solid #0A1220":"none",cursor:"pointer"}}>
                            <div style={{width:36,height:36,borderRadius:9,background:`${sCol(a.score)}12`,border:`1px solid ${sCol(a.score)}22`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                              <span style={{fontSize:13,fontWeight:800,color:sCol(a.score),fontFamily:FG}}>{a.score}</span>
                            </div>
                            <div style={{flex:1,overflow:"hidden"}}>
                              <div style={{fontSize:13,fontWeight:600,color:"#C0D0E0"}}>{a.cn} <span style={{color:"#2A4060",fontWeight:400}}>— {a.type}</span></div>
                              {a.summary&&<div style={{fontSize:11,color:"#2A4060",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{a.summary}</div>}
                            </div>
                            <span style={{fontSize:11,color:"#1A2E40",flexShrink:0}}>{fDate(a.date)}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {/* ══ CLIENTS LIST ══ */}
          {curView==="clients"&&(
            <div className="fu" style={{padding:mob?"20px 16px 90px":"30px 36px"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18,gap:12}}>
                <h1 style={{fontFamily:FG,fontWeight:800,fontSize:mob?18:22,color:"#EEF4FF"}}>Clients <span style={{color:"#1A2E40",fontSize:"55%",fontWeight:400}}>({clients.length})</span></h1>
                {!mob&&<button className="bp" onClick={()=>setModal("addClient")}>+ Nouveau client</button>}
              </div>
              {clients.length>0&&(
                <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:140}}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="⌕ Rechercher…"/></div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    {[["all","Tous"],["actif","Actifs"],["prospect","Prospects"],["pause","En pause"],["inactif","Inactifs"]].map(([k,l])=>(
                      <button key={k} onClick={()=>setFlt(k)} style={{padding:"9px 14px",borderRadius:9,fontSize:12,cursor:"pointer",fontWeight:flt===k?600:400,background:flt===k?"#0D1A2E":"transparent",border:`1px solid ${flt===k?"#1A3050":"#0E1820"}`,color:flt===k?"#A0C0E0":"#2A4060",transition:"all .15s"}}>{l}</button>
                    ))}
                  </div>
                </div>
              )}
              {clients.length===0
                ?<div style={{textAlign:"center",padding:"80px 20px",background:"#080D1A",borderRadius:20,border:"1px dashed #141E30"}}>
                  <div style={{fontSize:48,marginBottom:16,opacity:.2}}>◈</div>
                  <h2 style={{fontFamily:FG,fontWeight:700,fontSize:18,color:"#EEF4FF",marginBottom:8}}>Aucun client</h2>
                  <p style={{color:"#2A4060",fontSize:13,marginBottom:20}}>Commencez par ajouter votre premier client.</p>
                  <button className="bp" onClick={()=>setModal("addClient")}>+ Nouveau client</button>
                </div>
                :filtered.length===0
                  ?<div style={{textAlign:"center",padding:"60px",color:"#1A2E40",fontSize:14}}>Aucun résultat</div>
                  :<div style={{display:"grid",gridTemplateColumns:mob?"1fr":"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
                    {filtered.map(c=>{
                      const la=[...c.audits].sort((a,b)=>b.date.localeCompare(a.date))[0],st=STATUS[c.status]||STATUS.prospect,col=gcol(c.name),trend=c.audits.length>=2?c.audits[0].score-c.audits[1].score:null;
                      return(
                        <div key={c.id} className="rcc" style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:16,overflow:"hidden",position:"relative"}}>
                          <button onClick={e=>{e.stopPropagation();setConfirmDel(c.id);}} style={{position:"absolute",top:12,right:12,zIndex:2,background:"rgba(255,95,126,.08)",border:"1px solid rgba(255,95,126,.15)",color:"#FF5F7E",width:26,height:26,borderRadius:6,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}} onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,95,126,.2)";}} onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,95,126,.08)";}}>×</button>
                          <div onClick={()=>{setSelId(c.id);setTab("overview");}}>
                            <div style={{height:3,background:`linear-gradient(90deg,${col}CC,${col}30,transparent)`}}/>
                            <div style={{padding:"14px 14px 12px"}}>
                              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,marginBottom:11}}>
                                <div style={{display:"flex",alignItems:"center",gap:10,flex:1,overflow:"hidden"}}>
                                  <div style={{width:40,height:40,borderRadius:11,background:`linear-gradient(135deg,${col}22,${col}08)`,border:`1px solid ${col}28`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FG,fontWeight:800,fontSize:16,color:col,flexShrink:0}}>{ini(c.name)}</div>
                                  <div style={{overflow:"hidden"}}>
                                    <div style={{fontWeight:600,color:"#D0E0F0",fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                                    <div style={{fontSize:11,color:"#1E3050"}}>{c.domain}</div>
                                  </div>
                                </div>
                                {la&&<ScoreRing score={la.score} size={50} sw={4}/>}
                              </div>
                              <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:9}}>
                                <span style={{background:st.bg,color:st.c,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:600}}>{st.l}</span>
                                {c.industry&&<span style={{background:"rgba(255,255,255,.03)",color:"#3A5070",padding:"3px 10px",borderRadius:20,fontSize:11}}>{c.industry}</span>}
                              </div>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                <span style={{fontSize:11,color:"#2A4060"}}>📄 {c.pages.length} &nbsp;📎 {(c.docs||[]).length}</span>
                                {trend!==null&&<span style={{fontSize:12,fontWeight:700,color:trend>=0?"#00E8A0":"#FF5F7E",fontFamily:FG}}>{trend>0?"↑":"↓"}{Math.abs(trend)}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
              }
            </div>
          )}

          {/* ══ CLIENT DETAIL ══ */}
          {curView==="client"&&sel&&(()=>{
            const la=[...sel.audits].sort((a,b)=>b.date.localeCompare(a.date))[0],st=STATUS[sel.status]||STATUS.prospect,col=gcol(sel.name),trend=sel.audits.length>=2?sel.audits[0].score-sel.audits[1].score:null,docs=sel.docs||[];
            return(
              <div className="fu" style={{display:"flex",flexDirection:"column",height:"100%"}}>
                <div style={{background:`linear-gradient(160deg,${col}0C,transparent 60%)`,borderBottom:"1px solid #0E1820",padding:mob?"16px":"20px 36px 16px",flexShrink:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                    <button onClick={()=>setSelId(null)} style={{background:"#080D1A",border:"1px solid #141E30",color:"#3A5070",width:34,height:34,borderRadius:9,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .15s"}} onMouseEnter={e=>e.currentTarget.style.color="#A0C0E0"} onMouseLeave={e=>e.currentTarget.style.color="#3A5070"}>←</button>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                        <h1 style={{fontFamily:FG,fontWeight:800,fontSize:mob?18:22,color:"#EEF4FF"}}>{sel.name}</h1>
                        <span style={{background:st.bg,color:st.c,padding:"3px 12px",borderRadius:20,fontSize:11,fontWeight:600}}>{st.l}</span>
                        {trend!==null&&<span style={{fontSize:12,fontWeight:700,color:trend>=0?"#00E8A0":"#FF5F7E",fontFamily:FG}}>{trend>0?"↑":"↓"}{Math.abs(trend)} pts</span>}
                      </div>
                      <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                        <span style={{color:"#2A4060",fontSize:12}}>🔗 {sel.domain}</span>
                        {sel.city&&<span style={{color:"#1A2E40",fontSize:12}}>📍 {sel.city}</span>}
                      </div>
                    </div>
                    {la&&!mob&&<ScoreRing score={la.score} size={72} sw={5}/>}
                  </div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {[{l:"Pages",v:sel.pages.length},{l:"Audits",v:sel.audits.length},{l:"Docs",v:docs.length},{l:"Secteur",v:sel.industry||"—"},{l:"Ajouté",v:fDate(sel.createdAt)}].map(s=>(
                      <div key={s.l} style={{background:"rgba(0,0,0,.3)",border:"1px solid #0A1520",borderRadius:7,padding:"4px 10px"}}>
                        <span style={{fontSize:10,color:"#1A2E40",fontWeight:600,textTransform:"uppercase",letterSpacing:".4px"}}>{s.l} </span>
                        <span style={{fontSize:12,color:"#6A8AAA",fontWeight:600}}>{s.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{borderBottom:"1px solid #0E1820",background:"#060A12",display:"flex",gap:2,padding:"0 10px",flexShrink:0,overflowX:"auto"}}>
                  {[["overview","Aperçu"],["pages",`Pages (${sel.pages.length})`],["audits",`Audits (${sel.audits.length})`],["docs",`Documents (${docs.length})`]].map(([k,l])=>(
                    <button key={k} className={`rtab${tab===k?" on":""}`} onClick={()=>setTab(k)}>{l}</button>
                  ))}
                </div>
                <div style={{flex:1,overflowY:"auto",padding:mob?"16px 16px 20px":"20px 36px"}}>
                  {tab==="overview"&&(
                    <div>
                      <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:12,marginBottom:12}}>
                        <div className="rcard">
                          <div style={{fontSize:10,fontWeight:700,color:"#2A4060",textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>👤 Contact</div>
                          {[["Nom","cName"],["Email","cEmail"],["Téléphone","cPhone"]].map(([l,k])=>(
                            <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9,gap:8}}>
                              <span style={{fontSize:12,color:"#2A4060",flexShrink:0}}>{l}</span>
                              <span style={{fontSize:13,color:sel[k]?"#B0C8E0":"#1A2E40",textAlign:"right",wordBreak:"break-all"}}>{sel[k]||"—"}</span>
                            </div>
                          ))}
                        </div>
                        <div className="rcard">
                          <div style={{fontSize:10,fontWeight:700,color:"#2A4060",textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>📋 Infos</div>
                          {[["Secteur",sel.industry],["Ville",sel.city],["Statut",STATUS[sel.status]?.l],["Ajouté le",fDate(sel.createdAt)]].map(([l,v])=>(
                            <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:9}}>
                              <span style={{fontSize:12,color:"#2A4060"}}>{l}</span>
                              <span style={{fontSize:13,color:v?"#B0C8E0":"#1A2E40"}}>{v||"—"}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="rcard" style={{marginBottom:12}}>
                        <div style={{fontSize:10,fontWeight:700,color:"#2A4060",textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>📝 Notes</div>
                        <p style={{fontSize:13,color:sel.notes?"#7090A8":"#1A2E40",lineHeight:"1.75"}}>{sel.notes||"Aucune note."}</p>
                      </div>
                      {sel.audits.length>0&&(
                        <div className="rcard">
                          <div style={{fontSize:10,fontWeight:700,color:"#2A4060",textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>📈 Évolution score SEO</div>
                          <div style={{display:"flex",gap:8,alignItems:"flex-end",height:88}}>
                            {[...sel.audits].sort((a,b)=>a.date.localeCompare(b.date)).map(a=>{
                              const h=Math.max(14,(a.score/100)*80),c=sCol(a.score);
                              return(
                                <div key={a.id} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                                  <span style={{fontSize:11,fontWeight:800,color:c,fontFamily:FG}}>{a.score}</span>
                                  <div style={{width:"100%",background:`${c}10`,borderRadius:"5px 5px 0 0",height:`${h}px`,border:`1px solid ${c}20`,borderBottom:"none"}}/>
                                  <div style={{fontSize:9,color:"#1A2E40",textAlign:"center",lineHeight:"1.3"}}>{fDate(a.date)}</div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  {tab==="pages"&&(
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                        <span style={{fontSize:12,color:"#2A4060"}}>{sel.pages.length} page{sel.pages.length!==1?"s":""}</span>
                        <button className="bp" onClick={()=>setModal("addPage")}>+ Nouvelle page</button>
                      </div>
                      {sel.pages.length===0
                        ?<div style={{textAlign:"center",padding:"56px",background:"#080D1A",borderRadius:16,border:"1px dashed #141E30"}}>
                          <div style={{fontSize:40,marginBottom:12,opacity:.2}}>◫</div>
                          <div style={{color:"#1A2E40",fontSize:14,marginBottom:14}}>Aucune page générée</div>
                          <button className="bp" onClick={()=>setModal("addPage")}>Créer la première →</button>
                        </div>
                        :<div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:10}}>
                          {sel.pages.map(p=>{
                            const[pc,pbg]=PSCOL[p.status]||["#3A5070","rgba(58,80,112,.08)"],hasContent=p.content&&p.content.trim().length>0;
                            return(
                              <div key={p.id} className="rcard" style={{position:"relative"}}>
                                <button onClick={()=>delPage(p.id)} style={{position:"absolute",top:10,right:10,background:"none",border:"none",color:"#1A2E40",cursor:"pointer",fontSize:18,lineHeight:1,transition:"color .15s"}} onMouseEnter={e=>e.target.style.color="#FF5F7E"} onMouseLeave={e=>e.target.style.color="#1A2E40"}>×</button>
                                <div style={{display:"flex",gap:5,marginBottom:8,flexWrap:"wrap",paddingRight:20}}>
                                  <span style={{background:"rgba(77,158,255,.08)",color:"#4D9EFF",padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:500}}>{p.type}</span>
                                  <span style={{background:pbg,color:pc,padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:500}}>{p.status}</span>
                                  {hasContent&&<span style={{background:"rgba(0,232,160,.08)",color:"#00E8A0",padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:600}}>✓ Contenu</span>}
                                </div>
                                <div style={{fontWeight:600,color:"#C8D8EC",fontSize:13,marginBottom:4}}>{p.title}</div>
                                {p.url&&<div style={{fontSize:11,color:"#2A4060",marginBottom:3}}>🔗 {p.url}</div>}
                                {p.kw&&<div style={{fontSize:11,color:"#1A2E40",marginBottom:8}}>🏷 {p.kw}</div>}
                                {hasContent&&(
                                  <div style={{background:"#050910",borderRadius:7,padding:"7px 9px",marginBottom:8,maxHeight:55,overflow:"hidden",position:"relative"}}>
                                    <div style={{fontSize:10,color:"#3A5070",fontFamily:"'Courier New',monospace",lineHeight:"1.5"}}>{p.content.slice(0,140)}…</div>
                                    <div style={{position:"absolute",bottom:0,left:0,right:0,height:18,background:"linear-gradient(transparent,#050910)"}}/>
                                  </div>
                                )}
                                <button onClick={()=>{setEditContent(p.content||"");setEditPage(p.id);}}
                                  style={{width:"100%",padding:"7px",background:"rgba(0,232,160,.05)",border:"1px solid rgba(0,232,160,.12)",borderRadius:8,color:"#00E8A0",fontSize:12,cursor:"pointer",fontWeight:600,transition:"all .15s",fontFamily:FF}}
                                  onMouseEnter={e=>e.currentTarget.style.background="rgba(0,232,160,.1)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(0,232,160,.05)"}>
                                  {hasContent?"✏ Modifier le contenu":"+ Ajouter le contenu"}
                                </button>
                                <div style={{fontSize:10,color:"#142030",marginTop:8}}>{fDate(p.date)}</div>
                              </div>
                            );
                          })}
                        </div>
                      }
                    </div>
                  )}
                  {tab==="audits"&&(
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                        <span style={{fontSize:12,color:"#2A4060"}}>{sel.audits.length} audit{sel.audits.length!==1?"s":""}</span>
                        <button className="bp" onClick={()=>setModal("addAudit")}>+ Nouvel audit</button>
                      </div>
                      {sel.audits.length===0
                        ?<div style={{textAlign:"center",padding:"56px",background:"#080D1A",borderRadius:16,border:"1px dashed #141E30"}}>
                          <div style={{fontSize:40,marginBottom:12,opacity:.2}}>◎</div>
                          <div style={{color:"#1A2E40",fontSize:14,marginBottom:14}}>Aucun audit</div>
                          <button className="bp" onClick={()=>setModal("addAudit")}>Lancer le premier →</button>
                        </div>
                        :sel.audits.map((a,i)=>(
                          <div key={a.id} style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:14,padding:"16px",marginBottom:10,display:"flex",gap:mob?10:16,alignItems:"flex-start"}}>
                            {!mob&&<ScoreRing score={a.score} size={70} sw={5}/>}
                            <div style={{flex:1}}>
                              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:7}}>
                                {mob&&<span style={{fontSize:22,fontWeight:800,color:sCol(a.score),fontFamily:FG}}>{a.score}</span>}
                                <span style={{fontWeight:700,color:"#D0E0F0",fontSize:14}}>{a.type}</span>
                                {i===0&&<span style={{background:"rgba(0,232,160,.07)",color:"#00E8A0",padding:"2px 9px",borderRadius:6,fontSize:10,fontWeight:700}}>DERNIER</span>}
                                <span style={{fontSize:11,color:"#1A2E40",marginLeft:"auto"}}>{fDate(a.date)}</span>
                              </div>
                              {a.summary&&<p style={{fontSize:13,color:"#5A7A8A",lineHeight:"1.7",marginBottom:8}}>{a.summary}</p>}
                              <div style={{display:"flex",gap:14}}>
                                {a.issues>0&&<span style={{fontSize:12,color:"#FF5F7E",fontWeight:600}}>⚠ {a.issues} problème{a.issues>1?"s":""}</span>}
                                {a.opps>0&&<span style={{fontSize:12,color:"#00E8A0",fontWeight:600}}>✦ {a.opps} opportunité{a.opps>1?"s":""}</span>}
                              </div>
                            </div>
                            <button onClick={()=>delAudit(a.id)} style={{background:"none",border:"none",color:"#1A2E40",cursor:"pointer",fontSize:18,lineHeight:1,flexShrink:0,transition:"color .15s"}} onMouseEnter={e=>e.target.style.color="#FF5F7E"} onMouseLeave={e=>e.target.style.color="#1A2E40"}>×</button>
                          </div>
                        ))
                      }
                    </div>
                  )}
                  {tab==="docs"&&(
                    <div>
                      <div className={`rdz${dragging?" ov":""}`} style={{padding:"26px 20px",textAlign:"center",marginBottom:14,cursor:"default"}}
                        onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={handleDrop}>
                        <div style={{fontSize:32,marginBottom:8}}>{dragging?"📂":"📁"}</div>
                        <div style={{color:dragging?"#00E8A0":"#2A4060",fontSize:14,fontWeight:600,marginBottom:4}}>{dragging?"Lâchez pour importer":"Glissez fichiers ou dossiers ici"}</div>
                        <div style={{color:"#1A2E40",fontSize:12}}>HTML, PDF, images, dossiers entiers…</div>
                      </div>
                      {docs.length===0
                        ?<div style={{textAlign:"center",padding:"20px",color:"#1A2E40",fontSize:13}}>Aucun document importé.</div>
                        :Object.entries(docs.reduce((acc,d)=>{const f=d.folder||"";if(!acc[f])acc[f]=[];acc[f].push(d);return acc;},{})).map(([folder,files])=>(
                          <div key={folder||"root"}>
                            {folder&&<div style={{fontSize:10,fontWeight:700,color:"#2A4060",textTransform:"uppercase",letterSpacing:".8px",marginBottom:6,marginTop:4}}>📁 {folder}/</div>}
                            {files.map(d=>(
                              <div key={d.id} style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:10,padding:"10px 14px",display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
                                <span style={{fontSize:20,flexShrink:0}}>{fIcon(d.name)}</span>
                                <div style={{flex:1,overflow:"hidden"}}>
                                  <div style={{fontSize:13,fontWeight:500,color:"#C0D0E0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{d.name}</div>
                                  <div style={{fontSize:11,color:"#1A2E40"}}>{fSize(d.size)} · {fDate(d.date)}</div>
                                </div>
                                <button onClick={()=>delDoc(d.id)} style={{background:"none",border:"none",color:"#1A2E40",cursor:"pointer",fontSize:17,lineHeight:1,flexShrink:0,transition:"color .15s"}} onMouseEnter={e=>e.target.style.color="#FF5F7E"} onMouseLeave={e=>e.target.style.color="#1A2E40"}>×</button>
                              </div>
                            ))}
                          </div>
                        ))
                      }
                    </div>
                  )}
                </div>
                <div style={{padding:mob?"10px 16px":"10px 36px",borderTop:"1px solid #0A1220",background:"#06090F",display:"flex",justifyContent:"flex-end",flexShrink:0}}>
                  <button onClick={()=>setConfirmDel(sel.id)} style={{background:"rgba(255,95,126,.04)",border:"1px solid rgba(255,95,126,.1)",color:"#FF5F7E",padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:11,fontWeight:600,transition:"all .15s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,95,126,.08)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,95,126,.04)"}>Supprimer ce client</button>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Mobile bottom nav */}
      {mob&&(
        <div style={{position:"fixed",bottom:0,left:0,right:0,background:"rgba(6,10,18,.96)",borderTop:"1px solid #0E1820",display:"flex",zIndex:100,backdropFilter:"blur(12px)",paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
          {[{k:"dash",i:"⊞",l:"Home"},{k:"clients",i:"◈",l:"Clients"},{k:"add",i:"+",l:"Ajouter"}].map(item=>{
            const on=item.k!=="add"&&curView===item.k&&!selId;
            return(
              <button key={item.k} onClick={()=>item.k==="add"?setModal("addClient"):(()=>{setSelId(null);setView(item.k);})()}
                style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"11px 0 9px",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <span style={{fontSize:item.k==="add"?22:17,color:item.k==="add"?"#00E8A0":on?"#00E8A0":"#1E3050",lineHeight:1,fontWeight:item.k==="add"?700:400}}>{item.i}</span>
                <span style={{fontSize:9,color:item.k==="add"?"#00E8A0":on?"#00E8A0":"#1A2E40",fontWeight:600,textTransform:"uppercase",letterSpacing:".4px"}}>{item.l}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Confirm delete */}
      {confirmDel&&(
        <div style={{position:"fixed",inset:0,background:"rgba(4,8,16,.93)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:500,backdropFilter:"blur(10px)",fontFamily:FF}} onClick={e=>e.target===e.currentTarget&&setConfirmDel(null)}>
          <div className="si" style={{background:"#080D1A",border:"1px solid #1A2030",borderRadius:18,padding:"28px",width:mob?"calc(100vw - 40px)":"360px",textAlign:"center"}}>
            <div style={{fontSize:36,marginBottom:14}}>🗑</div>
            <h3 style={{fontFamily:FG,fontWeight:800,color:"#EEF4FF",fontSize:17,marginBottom:8}}>Supprimer ce client ?</h3>
            <p style={{color:"#3A5070",fontSize:13,marginBottom:22,lineHeight:"1.6"}}>Cette action supprimera le client, toutes ses pages, audits et documents. Elle est irréversible.</p>
            <div style={{display:"flex",gap:10,justifyContent:"center"}}>
              <button className="bg" onClick={()=>setConfirmDel(null)}>Annuler</button>
              <button onClick={()=>delClient(confirmDel)} style={{background:"#FF5F7E",color:"white",border:"none",padding:"9px 20px",borderRadius:10,fontFamily:FF,fontWeight:700,fontSize:13,cursor:"pointer",transition:"opacity .15s"}} onMouseEnter={e=>e.currentTarget.style.opacity=.85} onMouseLeave={e=>e.currentTarget.style.opacity=1}>Supprimer définitivement</button>
            </div>
          </div>
        </div>
      )}

      {/* Page editor */}
      {editPage&&sel&&(()=>{
        const pg=sel.pages.find(p=>p.id===editPage);
        if(!pg)return null;
        return(
          <div style={{position:"fixed",inset:0,background:"rgba(4,8,16,.95)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:400,fontFamily:FF}} onClick={e=>e.target===e.currentTarget&&setEditPage(null)}>
            <div className="si" style={{background:"#080D1A",border:"1px solid #141E30",borderRadius:18,width:mob?"calc(100vw - 20px)":"780px",maxHeight:"90vh",display:"flex",flexDirection:"column"}}>
              <div style={{padding:"20px 24px 14px",borderBottom:"1px solid #0A1520",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div>
                  <h3 style={{fontFamily:FG,fontWeight:800,fontSize:17,color:"#EEF4FF",marginBottom:3}}>{pg.title}</h3>
                  <div style={{display:"flex",gap:8}}>
                    <span style={{fontSize:11,color:"#2A4060"}}>{pg.type}</span>
                    {pg.url&&<span style={{fontSize:11,color:"#1A2E40"}}>• {pg.url}</span>}
                  </div>
                </div>
                <button onClick={()=>setEditPage(null)} style={{background:"none",border:"none",color:"#3A5070",cursor:"pointer",fontSize:22,lineHeight:1}}>×</button>
              </div>
              <div style={{flex:1,display:"flex",flexDirection:"column",padding:"12px 24px 0",minHeight:0}}>
                <label>Contenu (HTML / Texte SEO / Balises meta)</label>
                <textarea value={editContent} onChange={e=>setEditContent(e.target.value)} placeholder="Collez ici votre HTML, contenu SEO, balises meta…" style={{flex:1,minHeight:280,resize:"vertical",fontFamily:"'Courier New',monospace",fontSize:12,lineHeight:"1.7"}}/>
              </div>
              <div style={{padding:"14px 24px 20px",display:"flex",gap:10,justifyContent:"flex-end"}}>
                <button className="bg" onClick={()=>setEditPage(null)}>Annuler</button>
                <button className="bp" onClick={()=>{doSaveContent(pg.id,editContent);setEditPage(null);}}>Enregistrer</button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modals */}
      {modal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(4,8,16,.93)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:300,backdropFilter:"blur(10px)",fontFamily:FF}} onClick={e=>e.target===e.currentTarget&&setModal(null)}>
          {modal==="addClient"&&(
            <div className="si" style={{...MS,borderBottomLeftRadius:mob?0:20,borderBottomRightRadius:mob?0:20}}>
              <h3 style={{fontFamily:FG,fontWeight:800,color:"#EEF4FF",fontSize:19,marginBottom:5}}>Nouveau client</h3>
              <p style={{color:"#2A4060",fontSize:13,marginBottom:20}}>Ajouter un client au workspace renk.app</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                {[["Nom entreprise *","name"],["Domaine *","domain"],["Ville","city"],["Secteur","industry"],["Contact nom","cName"],["Téléphone","cPhone"]].map(([l,k])=>(
                  <div key={k}><label>{l}</label><input value={cF[k]} onChange={e=>setCF(f=>({...f,[k]:e.target.value}))} placeholder={l.replace(" *","")}/></div>
                ))}
              </div>
              <div style={{marginBottom:12}}><label>Email</label><input value={cF.cEmail} onChange={e=>setCF(f=>({...f,cEmail:e.target.value}))} placeholder="email@exemple.fr"/></div>
              <div style={{marginBottom:12}}><label>Statut</label><select value={cF.status} onChange={e=>setCF(f=>({...f,status:e.target.value}))}>{Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v.l}</option>)}</select></div>
              <div style={{marginBottom:20}}><label>Notes</label><textarea value={cF.notes} onChange={e=>setCF(f=>({...f,notes:e.target.value}))} placeholder="Contexte, objectifs…" style={{height:70,resize:"vertical"}}/></div>
              <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                <button className="bg" onClick={()=>setModal(null)}>Annuler</button>
                <button className="bp" onClick={doAddClient}>Créer le client</button>
              </div>
            </div>
          )}
          {modal==="addPage"&&(
            <div className="si" style={{...MS,borderBottomLeftRadius:mob?0:20,borderBottomRightRadius:mob?0:20}}>
              <h3 style={{fontFamily:FG,fontWeight:800,color:"#EEF4FF",fontSize:19,marginBottom:5}}>Nouvelle page</h3>
              <p style={{color:"#2A4060",fontSize:13,marginBottom:20}}>{sel?.name}</p>
              {[["Titre *","title"],["URL","url"],["Mots-clés cibles","kw"]].map(([l,k])=>(
                <div key={k} style={{marginBottom:12}}><label>{l}</label><input value={pF[k]} onChange={e=>setPF(f=>({...f,[k]:e.target.value}))} placeholder={l.replace(" *","")}/></div>
              ))}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div><label>Type</label><select value={pF.type} onChange={e=>setPF(f=>({...f,type:e.target.value}))}>{PTYPES.map(t=><option key={t}>{t}</option>)}</select></div>
                <div><label>Statut</label><select value={pF.status} onChange={e=>setPF(f=>({...f,status:e.target.value}))}>{PSTAT.map(s=><option key={s}>{s}</option>)}</select></div>
              </div>
              <div style={{marginBottom:20}}><label>Contenu (optionnel)</label><textarea value={pF.content} onChange={e=>setPF(f=>({...f,content:e.target.value}))} placeholder="HTML, texte SEO…" style={{height:72,resize:"vertical",fontFamily:"'Courier New',monospace",fontSize:11}}/></div>
              <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                <button className="bg" onClick={()=>setModal(null)}>Annuler</button>
                <button className="bp" onClick={doAddPage}>Ajouter</button>
              </div>
            </div>
          )}
          {modal==="addAudit"&&(
            <div className="si" style={{...MS,borderBottomLeftRadius:mob?0:20,borderBottomRightRadius:mob?0:20}}>
              <h3 style={{fontFamily:FG,fontWeight:800,color:"#EEF4FF",fontSize:19,marginBottom:5}}>Nouvel audit</h3>
              <p style={{color:"#2A4060",fontSize:13,marginBottom:20}}>{sel?.name}</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div><label>Score (0-100)</label><input type="number" min="0" max="100" value={aF.score} onChange={e=>setAF(f=>({...f,score:e.target.value}))}/></div>
                <div><label>Type</label><select value={aF.type} onChange={e=>setAF(f=>({...f,type:e.target.value}))}>{ATYPES.map(t=><option key={t}>{t}</option>)}</select></div>
                <div><label>Problèmes</label><input type="number" min="0" value={aF.issues} onChange={e=>setAF(f=>({...f,issues:e.target.value}))}/></div>
                <div><label>Opportunités</label><input type="number" min="0" value={aF.opps} onChange={e=>setAF(f=>({...f,opps:e.target.value}))}/></div>
              </div>
              <div style={{marginBottom:20}}><label>Résumé</label><textarea value={aF.summary} onChange={e=>setAF(f=>({...f,summary:e.target.value}))} placeholder="Conclusions, recommandations…" style={{height:72,resize:"vertical"}}/></div>
              <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                <button className="bg" onClick={()=>setModal(null)}>Annuler</button>
                <button className="bp" onClick={doAddAudit}>Enregistrer</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
