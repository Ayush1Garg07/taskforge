import { useState, useEffect, useContext, createContext, useCallback } from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#0d0f14;--bg2:#161820;--bg3:#1e2029;--bg4:#252730;
    --border:#2a2d3a;--border2:#353847;
    --text:#e8eaf0;--text2:#9ba3b8;--text3:#5c6478;
    --blue:#4f8ef7;--blue2:#3a6fd8;--bluebg:#1a2340;
    --green:#3ddc84;--greenbg:#0f2e1a;
    --amber:#f5a623;--amberbg:#2a1f0a;
    --red:#f06060;--redbg:#2a1010;
    --purple:#a78bfa;--purplebg:#1e1535;
    --pink:#f472b6;
    --radius:8px;--radius2:12px;--radius3:16px;
  }
  body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);font-size:14px;line-height:1.5;min-height:100vh}
  h1,h2,h3,h4{font-family:'Syne',sans-serif;font-weight:600}
  input,textarea,select{font-family:'DM Sans',sans-serif;font-size:14px;background:var(--bg3);border:1px solid var(--border);color:var(--text);border-radius:var(--radius);padding:8px 12px;width:100%;outline:none;transition:border .2s}
  input:focus,textarea:focus,select:focus{border-color:var(--blue)}
  button{cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;border:none;border-radius:var(--radius);padding:8px 16px;transition:all .2s;display:inline-flex;align-items:center;gap:6px}
  .btn-primary{background:var(--blue);color:#fff;font-weight:500}
  .btn-primary:hover{background:var(--blue2)}
  .btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--border)}
  .btn-ghost:hover{background:var(--bg3);color:var(--text)}
  .btn-danger{background:var(--redbg);color:var(--red);border:1px solid var(--red)}
  .btn-danger:hover{background:var(--red);color:#fff}
  .btn-sm{padding:5px 12px;font-size:13px}
  .badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:12px;font-weight:500;white-space:nowrap}
  .badge-todo{background:#1e2029;color:var(--text2);border:1px solid var(--border)}
  .badge-progress{background:var(--amberbg);color:var(--amber);border:1px solid var(--amber)}
  .badge-done{background:var(--greenbg);color:var(--green);border:1px solid var(--green)}
  .badge-low{background:var(--greenbg);color:var(--green)}
  .badge-medium{background:var(--amberbg);color:var(--amber)}
  .badge-high{background:var(--redbg);color:var(--red)}
  .badge-admin{background:var(--purplebg);color:var(--purple)}
  .badge-member{background:var(--bluebg);color:var(--blue)}
  .card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius2);padding:20px}
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;z-index:100;backdrop-filter:blur(4px)}
  .modal{background:var(--bg2);border:1px solid var(--border2);border-radius:var(--radius3);padding:28px;width:100%;max-width:480px;max-height:85vh;overflow-y:auto}
  .sidebar{width:220px;min-height:100vh;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column;position:fixed;top:0;left:0;z-index:50}
  .main{margin-left:220px;min-height:100vh;padding:32px;background:var(--bg)}
  .nav-item{display:flex;align-items:center;gap:10px;padding:9px 16px;border-radius:var(--radius);cursor:pointer;color:var(--text2);transition:all .15s;margin:1px 8px;font-size:14px}
  .nav-item:hover{background:var(--bg3);color:var(--text)}
  .nav-item.active{background:var(--bluebg);color:var(--blue)}
  .stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius2);padding:20px;display:flex;flex-direction:column;gap:8px}
  .stat-num{font-family:'Syne',sans-serif;font-size:28px;font-weight:700}
  .progress-bar{height:4px;background:var(--bg4);border-radius:2px;overflow:hidden}
  .progress-fill{height:100%;background:var(--blue);border-radius:2px;transition:width .3s}
  .task-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius2);padding:16px;cursor:pointer;transition:all .15s}
  .task-card:hover{border-color:var(--border2);background:var(--bg3)}
  .avatar{width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;flex-shrink:0}
  .input-group{display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
  .label{font-size:13px;color:var(--text2);font-weight:500}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .divider{border:none;border-top:1px solid var(--border);margin:16px 0}
  .empty-state{text-align:center;padding:64px 32px;color:var(--text3)}
  .empty-state svg{margin:0 auto 16px;opacity:.3}
  .toast{position:fixed;bottom:24px;right:24px;background:var(--bg3);border:1px solid var(--border2);color:var(--text);padding:12px 20px;border-radius:var(--radius2);font-size:14px;z-index:200;animation:slideUp .3s ease;display:flex;align-items:center;gap:8px;max-width:320px}
  @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
  .kanban-col{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius2);padding:16px;min-height:400px;width:280px;flex-shrink:0}
  .kanban-board{display:flex;gap:16px;overflow-x:auto;padding-bottom:16px}
  .tag{display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:500;background:var(--bg4);color:var(--text2)}
  .search-bar{background:var(--bg3);border:1px solid var(--border);border-radius:var(--radius);padding:8px 12px 8px 36px;color:var(--text);width:280px}
  .dropdown{position:relative;display:inline-block}
  .dropdown-menu{position:absolute;right:0;top:calc(100%+4px);background:var(--bg3);border:1px solid var(--border2);border-radius:var(--radius2);min-width:160px;z-index:60;overflow:hidden}
  .dropdown-item{display:block;padding:9px 16px;color:var(--text2);cursor:pointer;font-size:13px}
  .dropdown-item:hover{background:var(--bg4);color:var(--text)}
  .tab{padding:8px 16px;cursor:pointer;border-radius:var(--radius);font-size:14px;color:var(--text2);transition:all .15s}
  .tab.active{background:var(--bluebg);color:var(--blue)}
  select option{background:var(--bg3)}
  ::-webkit-scrollbar{width:4px;height:4px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px}
`;

// ─── Context ──────────────────────────────────────────────────────────────────
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

// ─── Seed data ────────────────────────────────────────────────────────────────
const SEED_USERS = [
  { id: "u1", name: "Alex Rivera", email: "alex@team.io", password: "demo123", role: "admin", avatar: "#4f8ef7" },
  { id: "u2", name: "Sam Chen", email: "sam@team.io", password: "demo123", role: "member", avatar: "#3ddc84" },
  { id: "u3", name: "Maya Patel", email: "maya@team.io", password: "demo123", role: "member", avatar: "#a78bfa" },
  { id: "u4", name: "Jordan Lee", email: "jordan@team.io", password: "demo123", role: "admin", avatar: "#f5a623" },
];
const SEED_PROJECTS = [
  { id: "p1", title: "Website Redesign", description: "Overhaul the company website with new branding and improved UX.", adminId: "u1", members: ["u1","u2","u3"], deadline: "2025-09-30", status: "active", createdAt: "2025-06-01" },
  { id: "p2", title: "Mobile App v2", description: "Build the next-gen mobile experience for iOS and Android.", adminId: "u4", members: ["u4","u2","u1"], deadline: "2025-12-31", status: "active", createdAt: "2025-06-10" },
  { id: "p3", title: "Backend API Migration", description: "Migrate legacy REST APIs to GraphQL with improved performance.", adminId: "u1", members: ["u1","u3","u4"], deadline: "2025-08-15", status: "completed", createdAt: "2025-05-01" },
];
const SEED_TASKS = [
  { id: "t1", title: "Design new homepage layout", description: "Create wireframes and mockups for the redesigned homepage.", projectId: "p1", assignedTo: "u2", priority: "high", status: "in-progress", dueDate: "2025-07-15", createdBy: "u1", createdAt: "2025-06-02", comments: [{ id:"c1", userId:"u1", text:"Please use the new brand guidelines.", ts:"2025-06-03" }] },
  { id: "t2", title: "Write content for About page", description: "Draft and finalize copy for the About page.", projectId: "p1", assignedTo: "u3", priority: "medium", status: "todo", dueDate: "2025-07-20", createdBy: "u1", createdAt: "2025-06-03", comments: [] },
  { id: "t3", title: "Setup CI/CD pipeline", description: "Configure GitHub Actions for automated testing and deployment.", projectId: "p1", assignedTo: "u1", priority: "high", status: "done", dueDate: "2025-06-30", createdBy: "u1", createdAt: "2025-06-04", comments: [] },
  { id: "t4", title: "Implement auth screens", description: "Build login, signup, and password reset screens.", projectId: "p2", assignedTo: "u2", priority: "high", status: "in-progress", dueDate: "2025-07-25", createdBy: "u4", createdAt: "2025-06-11", comments: [] },
  { id: "t5", title: "Create onboarding flow", description: "Design and build the new user onboarding experience.", projectId: "p2", assignedTo: "u1", priority: "medium", status: "todo", dueDate: "2025-08-10", createdBy: "u4", createdAt: "2025-06-12", comments: [] },
  { id: "t6", title: "Migrate user service", description: "Port user management endpoints to new GraphQL schema.", projectId: "p3", assignedTo: "u3", priority: "high", status: "done", dueDate: "2025-07-01", createdBy: "u1", createdAt: "2025-05-05", comments: [] },
  { id: "t7", title: "Write API documentation", description: "Document all new endpoints with examples.", projectId: "p3", assignedTo: "u4", priority: "low", status: "done", dueDate: "2025-07-05", createdBy: "u1", createdAt: "2025-05-06", comments: [] },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);
const initials = (n) => n.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "–";
const isOverdue = (d, status) => d && status !== "done" && new Date(d) < new Date();
const pctDone = (tasks) => { if(!tasks.length) return 0; return Math.round(tasks.filter(t=>t.status==="done").length/tasks.length*100); };
const statusLabel = { "todo":"To Do", "in-progress":"In Progress", "done":"Done" };
const prioLabel = { "low":"Low", "medium":"Medium", "high":"High" };

// ─── Sub-components ───────────────────────────────────────────────────────────
function Avatar({user, size=28}) {
  return <div className="avatar" style={{width:size,height:size,fontSize:size*0.38,background:user?.avatar+"22",color:user?.avatar,border:`1.5px solid ${user?.avatar}55`}}>{initials(user?.name||"?")}</div>;
}

function Toast({msg,type}) {
  const col = type==="error"?"var(--red)":type==="success"?"var(--green)":"var(--blue)";
  return <div className="toast"><span style={{width:8,height:8,borderRadius:"50%",background:col,flexShrink:0}}/>{msg}</div>;
}

function PriorityBadge({p}) { return <span className={`badge badge-${p}`}>{prioLabel[p]}</span>; }
function StatusBadge({s}) {
  const cls = s==="todo"?"badge-todo":s==="in-progress"?"badge-progress":"badge-done";
  return <span className={`badge ${cls}`}>{statusLabel[s]}</span>;
}

function ProgressBar({pct}) {
  const col = pct===100?"var(--green)":pct>60?"var(--blue)":pct>30?"var(--amber)":"var(--red)";
  return <div className="progress-bar"><div className="progress-fill" style={{width:`${pct}%`,background:col}}/></div>;
}

function Modal({title, onClose, children}) {
  return (
    <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
      <div className="modal">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
          <h3 style={{fontSize:17}}>{title}</h3>
          <button className="btn-ghost btn-sm" onClick={onClose} style={{padding:"4px 8px"}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Auth Page ─────────────────────────────────────────────────────────────────
function AuthPage({onLogin}) {
  const [mode,setMode] = useState("login");
  const [form,setForm] = useState({name:"",email:"",password:"",confirm:""});
  const [err,setErr] = useState("");
  const [users,setUsers] = useState(()=>JSON.parse(localStorage.getItem("ttm_users")||JSON.stringify(SEED_USERS)));

  const up = k => e => setForm(f=>({...f,[k]:e.target.value}));

  function submit(e){
    e.preventDefault(); setErr("");
    if(mode==="login"){
      const u=users.find(u=>u.email===form.email&&u.password===form.password);
      if(!u){setErr("Invalid email or password.");return;}
      onLogin(u,users);
    } else {
      if(!form.name.trim()){setErr("Name is required.");return;}
      if(!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)){setErr("Enter a valid email.");return;}
      if(form.password.length<6){setErr("Password must be at least 6 characters.");return;}
      if(form.password!==form.confirm){setErr("Passwords do not match.");return;}
      if(users.find(u=>u.email===form.email)){setErr("Email already in use.");return;}
      const newUser={id:uid(),name:form.name,email:form.email,password:form.password,role:"member",avatar:"#9ba3b8"};
      const updated=[...users,newUser];
      localStorage.setItem("ttm_users",JSON.stringify(updated));
      setUsers(updated);
      onLogin(newUser,updated);
    }
  }

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:24}}>
      <div style={{width:"100%",maxWidth:400}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:10,marginBottom:12}}>
            <div style={{width:36,height:36,background:"var(--blue)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17 14v6M14 17h6"/></svg>
            </div>
            <span style={{fontFamily:"Syne",fontSize:22,fontWeight:700,letterSpacing:"-0.5px"}}>TaskForge</span>
          </div>
          <p style={{color:"var(--text3)",fontSize:13}}>{mode==="login"?"Welcome back — sign in to continue":"Create your account to get started"}</p>
        </div>

        <div className="card" style={{padding:28}}>
          {/* Demo creds hint */}
          <div style={{background:"var(--bluebg)",border:"1px solid var(--blue)30",borderRadius:"var(--radius)",padding:"10px 14px",marginBottom:20,fontSize:12,color:"var(--text2)"}}>
            <span style={{color:"var(--blue)",fontWeight:600}}>Demo: </span>alex@team.io / demo123 (Admin) · sam@team.io / demo123 (Member)
          </div>

          {err && <div style={{background:"var(--redbg)",border:"1px solid var(--red)40",borderRadius:"var(--radius)",padding:"10px 14px",marginBottom:16,fontSize:13,color:"var(--red)"}}>{err}</div>}

          <form onSubmit={submit}>
            {mode==="signup" && (
              <div className="input-group">
                <label className="label">Full Name</label>
                <input value={form.name} onChange={up("name")} placeholder="Alex Rivera" required/>
              </div>
            )}
            <div className="input-group">
              <label className="label">Email</label>
              <input type="email" value={form.email} onChange={up("email")} placeholder="you@company.com" required/>
            </div>
            <div className="input-group">
              <label className="label">Password</label>
              <input type="password" value={form.password} onChange={up("password")} placeholder="••••••••" required/>
            </div>
            {mode==="signup" && (
              <div className="input-group">
                <label className="label">Confirm Password</label>
                <input type="password" value={form.confirm} onChange={up("confirm")} placeholder="••••••••" required/>
              </div>
            )}
            <button type="submit" className="btn-primary" style={{width:"100%",justifyContent:"center",padding:"10px",marginTop:8}}>
              {mode==="login"?"Sign In":"Create Account"}
            </button>
          </form>
          <p style={{textAlign:"center",marginTop:16,fontSize:13,color:"var(--text3)"}}>
            {mode==="login"?"Don't have an account? ":"Already have an account? "}
            <span style={{color:"var(--blue)",cursor:"pointer"}} onClick={()=>{setMode(m=>m==="login"?"signup":"login");setErr("");}}>
              {mode==="login"?"Sign up":"Sign in"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({page,setPage,user,onLogout}) {
  const nav=[
    {id:"dashboard",icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="9" rx="1"/><rect x="14" y="14" width="7" height="9" rx="1"/></svg>,label:"Dashboard"},
    {id:"projects",icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7a2 2 0 012-2h2l2 2h9a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>,label:"Projects"},
    {id:"tasks",icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,label:"My Tasks"},
    {id:"team",icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,label:"Team"},
  ];
  return (
    <div className="sidebar">
      <div style={{padding:"20px 16px 16px",borderBottom:"1px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:30,height:30,background:"var(--blue)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17 14v6M14 17h6"/></svg>
          </div>
          <span style={{fontFamily:"Syne",fontWeight:700,fontSize:16}}>TaskForge</span>
        </div>
      </div>
      <nav style={{flex:1,paddingTop:12,paddingBottom:12}}>
        {nav.map(n=>(
          <div key={n.id} className={`nav-item ${page===n.id?"active":""}`} onClick={()=>setPage(n.id)}>
            {n.icon}{n.label}
          </div>
        ))}
      </nav>
      <div style={{padding:"12px 16px",borderTop:"1px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",marginBottom:8}}>
          <Avatar user={user} size={32}/>
          <div style={{minWidth:0}}>
            <div style={{fontSize:13,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</div>
            <div style={{fontSize:11,color:"var(--text3)"}}><span className={`badge badge-${user.role}`} style={{fontSize:10,padding:"1px 6px"}}>{user.role}</span></div>
          </div>
        </div>
        <button className="btn-ghost btn-sm" onClick={onLogout} style={{width:"100%",justifyContent:"center",fontSize:13}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>Sign Out
        </button>
      </div>
    </div>
  );
}

// ─── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({tasks,projects,users,user}) {
  const myTasks = tasks.filter(t=>t.assignedTo===user.id);
  const myProjects = projects.filter(p=>p.members.includes(user.id));
  const done = tasks.filter(t=>t.status==="done").length;
  const inProgress = tasks.filter(t=>t.status==="in-progress").length;
  const overdue = tasks.filter(t=>isOverdue(t.dueDate,t.status)).length;

  const stats = [
    {label:"Total Projects",val:myProjects.length,color:"var(--blue)",icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7a2 2 0 012-2h2l2 2h9a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>},
    {label:"My Tasks",val:myTasks.length,color:"var(--purple)",icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 12l2 2 4-4"/></svg>},
    {label:"Completed",val:done,color:"var(--green)",icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>},
    {label:"Overdue",val:overdue,color:"var(--red)",icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>},
  ];

  const recentTasks = [...tasks].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);

  return (
    <div>
      <div style={{marginBottom:28}}>
        <h1 style={{fontSize:22,marginBottom:4}}>Good day, {user.name.split(" ")[0]} 👋</h1>
        <p style={{color:"var(--text3)",fontSize:13}}>Here's what's happening across your projects today.</p>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
        {stats.map(s=>(
          <div key={s.label} className="stat-card">
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontSize:12,color:"var(--text3)",fontWeight:500,textTransform:"uppercase",letterSpacing:"0.5px"}}>{s.label}</span>
              <span style={{color:s.color,opacity:.7}}>{s.icon}</span>
            </div>
            <div className="stat-num" style={{color:s.color}}>{s.val}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
        {/* Project progress */}
        <div className="card">
          <h3 style={{fontSize:15,marginBottom:16}}>Project Progress</h3>
          {myProjects.length===0 && <p style={{color:"var(--text3)",fontSize:13}}>No projects yet.</p>}
          {myProjects.map(p=>{
            const pt=tasks.filter(t=>t.projectId===p.id);
            const pct=pctDone(pt);
            return (
              <div key={p.id} style={{marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <span style={{fontSize:13,fontWeight:500}}>{p.title}</span>
                  <span style={{fontSize:12,color:"var(--text3)"}}>{pct}%</span>
                </div>
                <ProgressBar pct={pct}/>
                <div style={{display:"flex",gap:8,marginTop:4}}>
                  <span style={{fontSize:11,color:"var(--text3)"}}>{pt.filter(t=>t.status==="done").length}/{pt.length} tasks</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Task breakdown */}
        <div className="card">
          <h3 style={{fontSize:15,marginBottom:16}}>Task Overview</h3>
          {[
            {label:"To Do",count:tasks.filter(t=>t.status==="todo").length,color:"var(--text2)",bg:"var(--bg3)"},
            {label:"In Progress",count:inProgress,color:"var(--amber)",bg:"var(--amberbg)"},
            {label:"Done",count:done,color:"var(--green)",bg:"var(--greenbg)"},
            {label:"Overdue",count:overdue,color:"var(--red)",bg:"var(--redbg)"},
          ].map(row=>(
            <div key={row.label} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",background:row.bg,borderRadius:"var(--radius)",marginBottom:8}}>
              <span style={{fontSize:13,color:row.color}}>{row.label}</span>
              <span style={{fontFamily:"Syne",fontWeight:700,fontSize:18,color:row.color}}>{row.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent tasks */}
      <div className="card">
        <h3 style={{fontSize:15,marginBottom:16}}>Recent Activity</h3>
        {recentTasks.map(t=>{
          const assignee=users.find(u=>u.id===t.assignedTo);
          const proj=projects.find(p=>p.id===t.projectId);
          return (
            <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
              <Avatar user={assignee} size={28}/>
              <div style={{flex:1,minWidth:0}}>
                <span style={{fontSize:13,fontWeight:500}}>{t.title}</span>
                <span style={{fontSize:11,color:"var(--text3)",marginLeft:8}}>{proj?.title}</span>
              </div>
              <StatusBadge s={t.status}/>
              <PriorityBadge p={t.priority}/>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Projects ──────────────────────────────────────────────────────────────────
function Projects({projects,tasks,users,user,setProjects,setTasks,setPage,setActiveProject,toast}) {
  const [showCreate,setShowCreate]=useState(false);
  const [editP,setEditP]=useState(null);
  const [search,setSearch]=useState("");

  const visible = projects
    .filter(p=>p.members.includes(user.id))
    .filter(p=>p.title.toLowerCase().includes(search.toLowerCase()));

  function saveProject(data){
    if(editP){
      setProjects(ps=>ps.map(p=>p.id===editP.id?{...p,...data}:p));
      toast("Project updated","success");
    } else {
      const np={id:uid(),...data,adminId:user.id,members:[user.id],createdAt:new Date().toISOString().slice(0,10)};
      setProjects(ps=>[...ps,np]);
      toast("Project created","success");
    }
    setShowCreate(false);setEditP(null);
  }

  function deleteProject(pid){
    if(!window.confirm("Delete this project and all its tasks?"))return;
    setProjects(ps=>ps.filter(p=>p.id!==pid));
    setTasks(ts=>ts.filter(t=>t.projectId!==pid));
    toast("Project deleted");
  }

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <h1 style={{fontSize:22}}>Projects</h1>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{position:"relative"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="2" style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input className="search-bar" style={{width:220}} placeholder="Search projects…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          {user.role==="admin" && <button className="btn-primary" onClick={()=>setShowCreate(true)}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>New Project</button>}
        </div>
      </div>

      {visible.length===0 && (
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7a2 2 0 012-2h2l2 2h9a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
          <p style={{fontSize:15,fontWeight:500,marginTop:8}}>No projects yet</p>
          <p style={{fontSize:13,marginTop:4}}>Create your first project to get started.</p>
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
        {visible.map(p=>{
          const pt=tasks.filter(t=>t.projectId===p.id);
          const pct=pctDone(pt);
          const admin=users.find(u=>u.id===p.adminId);
          const isAdmin=user.role==="admin"&&user.id===p.adminId;
          return (
            <div key={p.id} className="card" style={{cursor:"pointer",transition:"border .15s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor="var(--border2)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}
              onClick={()=>{setActiveProject(p.id);setPage("project-detail")}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <div>
                  <h3 style={{fontSize:15,marginBottom:4}}>{p.title}</h3>
                  <span className={`badge ${p.status==="completed"?"badge-done":"badge-progress"}`}>{p.status}</span>
                </div>
                {isAdmin && <div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>
                  <button className="btn-ghost btn-sm" style={{padding:"4px 8px"}} onClick={()=>setEditP(p)}>✎</button>
                  <button className="btn-ghost btn-sm" style={{padding:"4px 8px",color:"var(--red)"}} onClick={()=>deleteProject(p.id)}>✕</button>
                </div>}
              </div>
              <p style={{fontSize:12,color:"var(--text3)",marginBottom:14,lineHeight:1.6}}>{p.description}</p>
              <div style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                  <span style={{fontSize:11,color:"var(--text3)"}}>Progress</span>
                  <span style={{fontSize:11,color:"var(--text3)"}}>{pct}%</span>
                </div>
                <ProgressBar pct={pct}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <Avatar user={admin} size={22}/>
                  <span style={{fontSize:11,color:"var(--text3)"}}>{pt.length} tasks · {p.members.length} members</span>
                </div>
                <span style={{fontSize:11,color:new Date(p.deadline)<new Date()&&p.status!=="completed"?"var(--red)":"var(--text3)"}}>Due {fmtDate(p.deadline)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {(showCreate||editP) && <ProjectModal initial={editP} onSave={saveProject} onClose={()=>{setShowCreate(false);setEditP(null)}}/>}
    </div>
  );
}

function ProjectModal({initial,onSave,onClose}) {
  const [form,setForm]=useState({title:initial?.title||"",description:initial?.description||"",deadline:initial?.deadline||"",status:initial?.status||"active"});
  const up=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const submit=e=>{e.preventDefault();if(!form.title.trim())return;onSave(form);}
  return (
    <Modal title={initial?"Edit Project":"New Project"} onClose={onClose}>
      <form onSubmit={submit}>
        <div className="input-group"><label className="label">Title</label><input value={form.title} onChange={up("title")} placeholder="Project name" required/></div>
        <div className="input-group"><label className="label">Description</label><textarea value={form.description} onChange={up("description")} placeholder="What is this project about?" rows={3} style={{resize:"vertical"}}/></div>
        <div className="form-row">
          <div className="input-group"><label className="label">Deadline</label><input type="date" value={form.deadline} onChange={up("deadline")}/></div>
          <div className="input-group"><label className="label">Status</label>
            <select value={form.status} onChange={up("status")}><option value="active">Active</option><option value="completed">Completed</option><option value="on-hold">On Hold</option></select>
          </div>
        </div>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:8}}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">{initial?"Save Changes":"Create Project"}</button>
        </div>
      </form>
    </Modal>
  );
}

// ─── Project Detail (Kanban) ──────────────────────────────────────────────────
function ProjectDetail({projectId,projects,tasks,users,user,setProjects,setTasks,toast,setPage}) {
  const proj=projects.find(p=>p.id===projectId);
  const [showCreate,setShowCreate]=useState(false);
  const [editTask,setEditTask]=useState(null);
  const [viewTask,setViewTask]=useState(null);
  const [tab,setTab]=useState("kanban");
  const [comment,setComment]=useState("");

  if(!proj) return <div style={{color:"var(--text3)"}}>Project not found.</div>;

  const pt=tasks.filter(t=>t.projectId===projectId);
  const isAdmin=user.role==="admin"&&user.id===proj.adminId;
  const cols=["todo","in-progress","done"];

  function saveTask(data){
    if(editTask){
      setTasks(ts=>ts.map(t=>t.id===editTask.id?{...t,...data}:t));
      toast("Task updated","success");
    } else {
      const nt={id:uid(),...data,projectId,createdBy:user.id,createdAt:new Date().toISOString().slice(0,10),comments:[]};
      setTasks(ts=>[...ts,nt]);
      toast("Task created","success");
    }
    setShowCreate(false);setEditTask(null);
  }

  function deleteTask(tid){
    setTasks(ts=>ts.filter(t=>t.id!==tid));
    setViewTask(null);
    toast("Task deleted");
  }

  function moveTask(tid,status){
    setTasks(ts=>ts.map(t=>t.id===tid?{...t,status}:t));
  }

  function addMember(uid2){
    if(proj.members.includes(uid2)){toast("Already a member","error");return;}
    setProjects(ps=>ps.map(p=>p.id===projectId?{...p,members:[...p.members,uid2]}:p));
    toast("Member added","success");
  }

  function addComment(){
    if(!comment.trim()||!viewTask)return;
    const nc={id:uid(),userId:user.id,text:comment,ts:new Date().toISOString().slice(0,10)};
    setTasks(ts=>ts.map(t=>t.id===viewTask.id?{...t,comments:[...t.comments,nc]}:t));
    setViewTask(vt=>({...vt,comments:[...vt.comments,nc]}));
    setComment("");
  }

  const pct=pctDone(pt);

  return (
    <div>
      <button className="btn-ghost btn-sm" style={{marginBottom:16}} onClick={()=>setPage("projects")}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>Back to Projects
      </button>

      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:20}}>
        <div>
          <h1 style={{fontSize:22,marginBottom:4}}>{proj.title}</h1>
          <p style={{fontSize:13,color:"var(--text3)",maxWidth:500}}>{proj.description}</p>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,color:"var(--text3)"}}>Due {fmtDate(proj.deadline)}</span>
          {isAdmin && <button className="btn-primary btn-sm" onClick={()=>setShowCreate(true)}>+ Add Task</button>}
        </div>
      </div>

      {/* Progress */}
      <div className="card" style={{marginBottom:20,padding:"16px 20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
          <span style={{fontSize:13,color:"var(--text2)"}}>Project completion</span>
          <span style={{fontSize:13,fontWeight:600,color:pct===100?"var(--green)":"var(--text)"}}>{pct}%</span>
        </div>
        <ProgressBar pct={pct}/>
        <div style={{display:"flex",gap:16,marginTop:10,fontSize:12,color:"var(--text3)"}}>
          <span>{pt.filter(t=>t.status==="todo").length} todo</span>
          <span style={{color:"var(--amber)"}}>{pt.filter(t=>t.status==="in-progress").length} in progress</span>
          <span style={{color:"var(--green)"}}>{pt.filter(t=>t.status==="done").length} done</span>
          <span style={{color:"var(--red)"}}>{pt.filter(t=>isOverdue(t.dueDate,t.status)).length} overdue</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:6,marginBottom:20}}>
        {["kanban","list","members"].map(t=>(
          <div key={t} className={`tab ${tab===t?"active":""}`} onClick={()=>setTab(t)} style={{textTransform:"capitalize"}}>{t}</div>
        ))}
      </div>

      {/* Kanban */}
      {tab==="kanban" && (
        <div className="kanban-board">
          {cols.map(col=>{
            const colTasks=pt.filter(t=>t.status===col);
            return (
              <div key={col} className="kanban-col">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:8,height:8,borderRadius:"50%",background:col==="todo"?"var(--text3)":col==="in-progress"?"var(--amber)":"var(--green)",display:"inline-block"}}/>
                    <span style={{fontSize:13,fontWeight:600}}>{statusLabel[col]}</span>
                  </div>
                  <span style={{fontSize:12,color:"var(--text3)",background:"var(--bg4)",padding:"2px 7px",borderRadius:10}}>{colTasks.length}</span>
                </div>
                {colTasks.map(t=>{
                  const assignee=users.find(u=>u.id===t.assignedTo);
                  return (
                    <div key={t.id} className="task-card" style={{marginBottom:10}} onClick={()=>setViewTask(t)}>
                      <div style={{marginBottom:8}}>
                        <PriorityBadge p={t.priority}/>
                      </div>
                      <p style={{fontSize:13,fontWeight:500,marginBottom:8,lineHeight:1.4}}>{t.title}</p>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        {assignee?<Avatar user={assignee} size={22}/>:<span/>}
                        <span style={{fontSize:11,color:isOverdue(t.dueDate,t.status)?"var(--red)":"var(--text3)"}}>{fmtDate(t.dueDate)}</span>
                      </div>
                      {isAdmin && <div style={{display:"flex",gap:4,marginTop:8}} onClick={e=>e.stopPropagation()}>
                        {cols.filter(c=>c!==col).map(c=>(
                          <button key={c} className="btn-ghost btn-sm" style={{fontSize:10,padding:"2px 6px"}} onClick={()=>moveTask(t.id,c)}>→{statusLabel[c].split(" ")[0]}</button>
                        ))}
                      </div>}
                    </div>
                  );
                })}
                {isAdmin && <button className="btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",marginTop:4}} onClick={()=>{setShowCreate(true)}}>+ Add</button>}
              </div>
            );
          })}
        </div>
      )}

      {/* List */}
      {tab==="list" && (
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          {pt.length===0 && <div className="empty-state"><p>No tasks yet.</p></div>}
          {pt.map((t,i)=>{
            const assignee=users.find(u=>u.id===t.assignedTo);
            return (
              <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:i<pt.length-1?"1px solid var(--border)":"none",cursor:"pointer"}}
                onClick={()=>setViewTask(t)}>
                <div style={{width:8,height:8,borderRadius:"50%",background:t.status==="done"?"var(--green)":t.status==="in-progress"?"var(--amber)":"var(--text3)",flexShrink:0}}/>
                <span style={{flex:1,fontSize:13,fontWeight:500}}>{t.title}</span>
                <Avatar user={assignee} size={24}/>
                <PriorityBadge p={t.priority}/>
                <StatusBadge s={t.status}/>
                <span style={{fontSize:11,color:isOverdue(t.dueDate,t.status)?"var(--red)":"var(--text3)",width:80,textAlign:"right"}}>{fmtDate(t.dueDate)}</span>
                {isAdmin && <div style={{display:"flex",gap:4}} onClick={e=>e.stopPropagation()}>
                  <button className="btn-ghost btn-sm" style={{padding:"3px 8px"}} onClick={()=>setEditTask(t)}>✎</button>
                  <button className="btn-ghost btn-sm" style={{padding:"3px 8px",color:"var(--red)"}} onClick={()=>deleteTask(t.id)}>✕</button>
                </div>}
              </div>
            );
          })}
        </div>
      )}

      {/* Members */}
      {tab==="members" && (
        <div style={{maxWidth:520}}>
          <div className="card" style={{marginBottom:16}}>
            <h3 style={{fontSize:14,marginBottom:14}}>Team Members</h3>
            {proj.members.map(mid=>{
              const u2=users.find(u=>u.id===mid);
              if(!u2)return null;
              return (
                <div key={mid} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",borderBottom:"1px solid var(--border)"}}>
                  <Avatar user={u2} size={34}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{u2.name}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{u2.email}</div>
                  </div>
                  <span className={`badge badge-${u2.role}`}>{u2.role}</span>
                  {isAdmin && mid!==user.id && (
                    <button className="btn-ghost btn-sm" style={{color:"var(--red)",padding:"3px 8px"}}
                      onClick={()=>setProjects(ps=>ps.map(p=>p.id===projectId?{...p,members:p.members.filter(m=>m!==mid)}:p))}>Remove</button>
                  )}
                </div>
              );
            })}
          </div>
          {isAdmin && (
            <div className="card">
              <h3 style={{fontSize:14,marginBottom:12}}>Add Member</h3>
              <select defaultValue="" onChange={e=>{if(e.target.value)addMember(e.target.value);e.target.value=""}} style={{marginBottom:0}}>
                <option value="" disabled>Select user to add…</option>
                {users.filter(u=>!proj.members.includes(u.id)).map(u=>(
                  <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {(showCreate||editTask) && (
        <TaskModal initial={editTask} projectMembers={proj.members} users={users} user={user}
          onSave={saveTask} onClose={()=>{setShowCreate(false);setEditTask(null)}}/>
      )}

      {viewTask && (
        <TaskDetailModal task={viewTask} users={users} user={user} isAdmin={isAdmin}
          comment={comment} setComment={setComment} onAddComment={addComment}
          onEdit={()=>{setEditTask(viewTask);setViewTask(null)}}
          onDelete={()=>deleteTask(viewTask.id)}
          onClose={()=>setViewTask(null)}/>
      )}
    </div>
  );
}

function TaskModal({initial,projectMembers,users,user,onSave,onClose}) {
  const [form,setForm]=useState({title:initial?.title||"",description:initial?.description||"",priority:initial?.priority||"medium",status:initial?.status||"todo",dueDate:initial?.dueDate||"",assignedTo:initial?.assignedTo||""});
  const up=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  return (
    <Modal title={initial?"Edit Task":"New Task"} onClose={onClose}>
      <form onSubmit={e=>{e.preventDefault();if(!form.title.trim())return;onSave(form)}}>
        <div className="input-group"><label className="label">Title</label><input value={form.title} onChange={up("title")} placeholder="Task title" required/></div>
        <div className="input-group"><label className="label">Description</label><textarea value={form.description} onChange={up("description")} rows={3} style={{resize:"vertical"}} placeholder="Task details…"/></div>
        <div className="form-row">
          <div className="input-group"><label className="label">Priority</label>
            <select value={form.priority} onChange={up("priority")}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
          </div>
          <div className="input-group"><label className="label">Status</label>
            <select value={form.status} onChange={up("status")}><option value="todo">To Do</option><option value="in-progress">In Progress</option><option value="done">Done</option></select>
          </div>
        </div>
        <div className="form-row">
          <div className="input-group"><label className="label">Due Date</label><input type="date" value={form.dueDate} onChange={up("dueDate")}/></div>
          <div className="input-group"><label className="label">Assign To</label>
            <select value={form.assignedTo} onChange={up("assignedTo")}>
              <option value="">Unassigned</option>
              {projectMembers.map(mid=>{ const u=users.find(u=>u.id===mid); return u?<option key={mid} value={mid}>{u.name}</option>:null; })}
            </select>
          </div>
        </div>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">{initial?"Save":"Create Task"}</button>
        </div>
      </form>
    </Modal>
  );
}

function TaskDetailModal({task,users,user,isAdmin,comment,setComment,onAddComment,onEdit,onDelete,onClose}) {
  const assignee=users.find(u=>u.id===task.assignedTo);
  const creator=users.find(u=>u.id===task.createdBy);
  return (
    <Modal title={task.title} onClose={onClose}>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
        <StatusBadge s={task.status}/>
        <PriorityBadge p={task.priority}/>
        {isOverdue(task.dueDate,task.status)&&<span className="badge badge-high">Overdue</span>}
      </div>
      <p style={{fontSize:13,color:"var(--text2)",lineHeight:1.6,marginBottom:16}}>{task.description||"No description."}</p>
      <hr className="divider"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16,fontSize:13}}>
        <div><span style={{color:"var(--text3)"}}>Assigned to</span><br/>
          {assignee?<div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}><Avatar user={assignee} size={22}/><span>{assignee.name}</span></div>:<span>Unassigned</span>}
        </div>
        <div><span style={{color:"var(--text3)"}}>Due date</span><br/>
          <span style={{marginTop:4,display:"block",color:isOverdue(task.dueDate,task.status)?"var(--red)":"inherit"}}>{fmtDate(task.dueDate)}</span>
        </div>
        <div><span style={{color:"var(--text3)"}}>Created by</span><br/>
          <span style={{marginTop:4,display:"block"}}>{creator?.name||"Unknown"}</span>
        </div>
        <div><span style={{color:"var(--text3)"}}>Created</span><br/>
          <span style={{marginTop:4,display:"block"}}>{fmtDate(task.createdAt)}</span>
        </div>
      </div>
      <hr className="divider"/>
      <h4 style={{fontSize:13,marginBottom:10,color:"var(--text2)"}}>Comments ({task.comments?.length||0})</h4>
      <div style={{maxHeight:140,overflowY:"auto",marginBottom:10}}>
        {(task.comments||[]).map(c=>{
          const cu=users.find(u=>u.id===c.userId);
          return (
            <div key={c.id} style={{display:"flex",gap:8,marginBottom:10}}>
              <Avatar user={cu} size={24}/>
              <div style={{background:"var(--bg3)",borderRadius:"var(--radius)",padding:"8px 12px",flex:1}}>
                <div style={{fontSize:11,color:"var(--text3)",marginBottom:3}}>{cu?.name} · {fmtDate(c.ts)}</div>
                <div style={{fontSize:13}}>{c.text}</div>
              </div>
            </div>
          );
        })}
        {!(task.comments?.length)&&<p style={{fontSize:12,color:"var(--text3)"}}>No comments yet.</p>}
      </div>
      <div style={{display:"flex",gap:8}}>
        <input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add a comment…" onKeyDown={e=>e.key==="Enter"&&onAddComment()} style={{flex:1}}/>
        <button className="btn-primary btn-sm" onClick={onAddComment}>Post</button>
      </div>
      {isAdmin && <div style={{display:"flex",gap:8,marginTop:16,justifyContent:"flex-end"}}>
        <button className="btn-ghost btn-sm" onClick={onEdit}>Edit</button>
        <button className="btn-danger btn-sm" onClick={()=>{if(window.confirm("Delete this task?"))onDelete()}}>Delete</button>
      </div>}
    </Modal>
  );
}

// ─── My Tasks ──────────────────────────────────────────────────────────────────
function MyTasks({tasks,projects,users,user,setTasks,toast}) {
  const [filter,setFilter]=useState("all");
  const [sort,setSort]=useState("dueDate");
  const [search,setSearch]=useState("");
  const [editTask,setEditTask]=useState(null);

  let mine=tasks.filter(t=>t.assignedTo===user.id);
  if(filter!=="all") mine=mine.filter(t=>t.status===filter);
  if(search) mine=mine.filter(t=>t.title.toLowerCase().includes(search.toLowerCase()));
  mine=[...mine].sort((a,b)=>{
    if(sort==="dueDate") return new Date(a.dueDate||"9999")-new Date(b.dueDate||"9999");
    if(sort==="priority"){const o={high:0,medium:1,low:2};return o[a.priority]-o[b.priority];}
    return a.title.localeCompare(b.title);
  });

  function updateStatus(id,status){
    setTasks(ts=>ts.map(t=>t.id===id?{...t,status}:t));
    toast("Status updated","success");
  }

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <h1 style={{fontSize:22}}>My Tasks</h1>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <div style={{position:"relative"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="2" style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input className="search-bar" placeholder="Search tasks…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{width:130}}>
            <option value="dueDate">By Due Date</option>
            <option value="priority">By Priority</option>
            <option value="title">By Title</option>
          </select>
        </div>
      </div>

      <div style={{display:"flex",gap:6,marginBottom:20}}>
        {[{k:"all",l:"All"},{"k":"todo","l":"To Do"},{"k":"in-progress","l":"In Progress"},{"k":"done","l":"Done"}].map(f=>(
          <div key={f.k} className={`tab ${filter===f.k?"active":""}`} onClick={()=>setFilter(f.k)}>{f.l}</div>
        ))}
      </div>

      {mine.length===0 && (
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
          <p style={{fontSize:15,fontWeight:500,marginTop:8}}>No tasks</p>
          <p style={{fontSize:13,marginTop:4}}>Tasks assigned to you will appear here.</p>
        </div>
      )}

      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {mine.map(t=>{
          const proj=projects.find(p=>p.id===t.projectId);
          return (
            <div key={t.id} className="card" style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:14}}>
              <input type="checkbox" checked={t.status==="done"} onChange={()=>updateStatus(t.id,t.status==="done"?"todo":"done")}
                style={{width:16,height:16,accentColor:"var(--green)",cursor:"pointer",flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <span style={{fontSize:14,fontWeight:500,textDecoration:t.status==="done"?"line-through":"none",color:t.status==="done"?"var(--text3)":"var(--text)"}}>{t.title}</span>
                <div style={{display:"flex",gap:8,marginTop:4,alignItems:"center",flexWrap:"wrap"}}>
                  {proj&&<span className="tag">{proj.title}</span>}
                  <PriorityBadge p={t.priority}/>
                </div>
              </div>
              <StatusBadge s={t.status}/>
              <span style={{fontSize:12,color:isOverdue(t.dueDate,t.status)?"var(--red)":"var(--text3)",width:90,textAlign:"right",flexShrink:0}}>{fmtDate(t.dueDate)}</span>
              <select value={t.status} onChange={e=>updateStatus(t.id,e.target.value)} style={{width:120,flexShrink:0}}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          );
        })}
      </div>

      {editTask && <TaskModal initial={editTask} projectMembers={[user.id]} users={[user]} user={user}
        onSave={data=>{setTasks(ts=>ts.map(t=>t.id===editTask.id?{...t,...data}:t));toast("Task updated","success");setEditTask(null)}}
        onClose={()=>setEditTask(null)}/>}
    </div>
  );
}

// ─── Team ──────────────────────────────────────────────────────────────────────
function Team({users,tasks,projects,user,setUsers,toast}) {
  const [showInvite,setShowInvite]=useState(false);
  const [form,setForm]=useState({name:"",email:"",role:"member"});
  const [err,setErr]=useState("");

  function invite(e){
    e.preventDefault(); setErr("");
    if(!form.name.trim()||!form.email.trim()){setErr("Name and email required.");return;}
    if(users.find(u=>u.email===form.email)){setErr("Email already exists.");return;}
    const nu={id:uid(),name:form.name,email:form.email,password:"invite123",role:form.role,avatar:"#9ba3b8"};
    setUsers(us=>[...us,nu]);
    toast(`${form.name} invited!`,"success");
    setShowInvite(false);setForm({name:"",email:"",role:"member"});
  }

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <h1 style={{fontSize:22}}>Team</h1>
        {user.role==="admin"&&<button className="btn-primary" onClick={()=>setShowInvite(true)}>+ Invite Member</button>}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
        {users.map(u=>{
          const uTasks=tasks.filter(t=>t.assignedTo===u.id);
          const uProjects=projects.filter(p=>p.members.includes(u.id));
          const done=uTasks.filter(t=>t.status==="done").length;
          return (
            <div key={u.id} className="card">
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <Avatar user={u} size={44}/>
                <div>
                  <div style={{fontSize:14,fontWeight:600}}>{u.name}{u.id===user.id&&<span style={{fontSize:11,color:"var(--text3)",marginLeft:6}}>(you)</span>}</div>
                  <div style={{fontSize:12,color:"var(--text3)"}}>{u.email}</div>
                  <span className={`badge badge-${u.role}`} style={{marginTop:4}}>{u.role}</span>
                </div>
              </div>
              <hr className="divider" style={{margin:"12px 0"}}/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {[{l:"Projects",v:uProjects.length},{l:"Tasks",v:uTasks.length},{l:"Done",v:done}].map(s=>(
                  <div key={s.l} style={{textAlign:"center"}}>
                    <div style={{fontFamily:"Syne",fontWeight:700,fontSize:20}}>{s.v}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {showInvite && (
        <Modal title="Invite Team Member" onClose={()=>setShowInvite(false)}>
          <form onSubmit={invite}>
            {err&&<div style={{background:"var(--redbg)",color:"var(--red)",padding:"10px 14px",borderRadius:"var(--radius)",marginBottom:12,fontSize:13}}>{err}</div>}
            <div className="input-group"><label className="label">Full Name</label><input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Team member name" required/></div>
            <div className="input-group"><label className="label">Email</label><input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="email@company.com" required/></div>
            <div className="input-group"><label className="label">Role</label>
              <select value={form.role} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
              <button type="button" className="btn-ghost" onClick={()=>setShowInvite(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Send Invite</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ─── App Shell ─────────────────────────────────────────────────────────────────
export default function App() {
  const [users,setUsers]=useState(()=>{
    const saved=localStorage.getItem("ttm_users");
    return saved?JSON.parse(saved):SEED_USERS;
  });
  const [projects,setProjects]=useState(()=>{
    const saved=localStorage.getItem("ttm_projects");
    return saved?JSON.parse(saved):SEED_PROJECTS;
  });
  const [tasks,setTasks]=useState(()=>{
    const saved=localStorage.getItem("ttm_tasks");
    return saved?JSON.parse(saved):SEED_TASKS;
  });
  const [currentUser,setCurrentUser]=useState(()=>{
    const saved=localStorage.getItem("ttm_session");
    if(saved){
      const sess=JSON.parse(saved);
      const allUsers=JSON.parse(localStorage.getItem("ttm_users")||JSON.stringify(SEED_USERS));
      return allUsers.find(u=>u.id===sess.id)||null;
    }
    return null;
  });
  const [page,setPage]=useState("dashboard");
  const [activeProject,setActiveProject]=useState(null);
  const [toastMsg,setToastMsg]=useState(null);

  // Persist
  useEffect(()=>{ localStorage.setItem("ttm_users",JSON.stringify(users)); },[users]);
  useEffect(()=>{ localStorage.setItem("ttm_projects",JSON.stringify(projects)); },[projects]);
  useEffect(()=>{ localStorage.setItem("ttm_tasks",JSON.stringify(tasks)); },[tasks]);

  function toast(msg,type="info"){
    setToastMsg({msg,type});
    setTimeout(()=>setToastMsg(null),3000);
  }

  function handleLogin(u,allUsers){
    const fresh=allUsers.find(x=>x.id===u.id)||u;
    setCurrentUser(fresh);
    setUsers(allUsers);
    localStorage.setItem("ttm_session",JSON.stringify({id:u.id}));
    toast(`Welcome back, ${fresh.name.split(" ")[0]}!`,"success");
  }

  function handleLogout(){
    setCurrentUser(null);
    localStorage.removeItem("ttm_session");
    setPage("dashboard");
  }

  // Sync current user when users list changes
  useEffect(()=>{
    if(currentUser){
      const fresh=users.find(u=>u.id===currentUser.id);
      if(fresh&&JSON.stringify(fresh)!==JSON.stringify(currentUser)) setCurrentUser(fresh);
    }
  },[users]);

  if(!currentUser) return (
    <>
      <style>{CSS}</style>
      <AuthPage onLogin={handleLogin}/>
    </>
  );

  const sharedProps={projects,tasks,users,user:currentUser,setProjects,setTasks,setUsers,toast};

  return (
    <>
      <style>{CSS}</style>
      <div style={{display:"flex"}}>
        <Sidebar page={page} setPage={p=>{setPage(p);if(p!=="project-detail")setActiveProject(null)}} user={currentUser} onLogout={handleLogout}/>
        <main className="main">
          {page==="dashboard" && <Dashboard {...sharedProps}/>}
          {page==="projects" && <Projects {...sharedProps} setPage={setPage} setActiveProject={setActiveProject}/>}
          {page==="project-detail" && activeProject && <ProjectDetail {...sharedProps} projectId={activeProject} setPage={setPage}/>}
          {page==="tasks" && <MyTasks {...sharedProps}/>}
          {page==="team" && <Team {...sharedProps}/>}
        </main>
      </div>
      {toastMsg && <Toast msg={toastMsg.msg} type={toastMsg.type}/>}
    </>
  );
}
