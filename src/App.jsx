import { useState } from "react";

// ── WARM PROFESSIONAL PALETTE ─────────────────────────────────────────────────
const C = {
  bg:           "#FAF8F5",   // warm cream background
  surface:      "#FFFFFF",   // white cards
  surface2:     "#F5F1EC",   // warm off-white
  border:       "#E8E0D5",   // warm taupe border
  primary:      "#C17F4A",   // warm amber / terracotta
  primaryLight: "#F0E6D9",   // pale amber tint
  teal:         "#4A8C7F",   // sage teal
  tealLight:    "#E0EEEB",   // pale sage
  rose:         "#C46B72",   // dusty rose
  roseLight:    "#F5E6E7",   // pale rose
  gold:         "#B8963E",   // warm gold
  goldLight:    "#F5EDDB",   // pale gold
  lav:          "#7B6FAA",   // soft lavender
  lavLight:     "#ECEAF5",   // pale lavender
  green:        "#5A8A6A",   // muted green
  greenLight:   "#E3EEE7",   // pale green
  text:         "#2C2420",   // warm near-black
  textMid:      "#6B5E57",   // warm mid-brown
  textMuted:    "#A89B94",   // warm muted
};

// ── COURSE DATA ───────────────────────────────────────────────────────────────
const COURSES = [
  {
    id: 1,
    title: "AI Foundations for Clinicians",
    subtitle: "Start here — understand AI safely",
    tag: "Foundation",
    tagColor: C.teal, tagBg: C.tealLight,
    duration: "1.5 hrs", lessons: 6, price: 0, priceLabel: "Free",
    gradient: `linear-gradient(135deg,${C.teal} 0%,#2D6B5F 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.tealLight} 0%,#C8E0DB 100%)`,
    icon: "🧠", progress: 100, enrolled: true, rating: 4.9, students: 2341,
    modules: [
      { title: "How LLMs Work — Plain English", duration: "14 min", done: true },
      { title: "AI vs Clinical Decision Support", duration: "12 min", done: true },
      { title: "Hallucinations & Safety Risks", duration: "18 min", done: true },
      { title: "HIPAA & AI Compliance", duration: "22 min", done: true },
      { title: "Evaluating AI Tools", duration: "16 min", done: true },
      { title: "Your AI Policy Template", duration: "10 min", done: true },
    ],
  },
  {
    id: 2,
    title: "AI-Powered Documentation",
    subtitle: "Cut note time by 50% this week",
    tag: "High Impact",
    tagColor: C.primary, tagBg: C.primaryLight,
    duration: "2 hrs", lessons: 8, price: 97, priceLabel: "$97",
    gradient: `linear-gradient(135deg,${C.primary} 0%,#A0622E 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.primaryLight} 0%,#E5D0BB 100%)`,
    icon: "📋", progress: 62, enrolled: true, rating: 4.9, students: 1892,
    modules: [
      { title: "Ambient Scribes — Overview", duration: "10 min", done: true },
      { title: "Setting Up Abridge", duration: "18 min", done: true },
      { title: "Live Demo: Sully.ai", duration: "22 min", done: true },
      { title: "AI SOAP Note Generation", duration: "20 min", done: true },
      { title: "Discharge Letter Automation", duration: "14 min", done: false },
      { title: "Referral Letter Templates", duration: "16 min", done: false },
      { title: "Your Prompt Library", duration: "12 min", done: false },
      { title: "Integration with Epic/EHR", duration: "18 min", done: false },
    ],
  },
  {
    id: 3,
    title: "AI as Your Clinical Co-Pilot",
    subtitle: "Diagnostics, literature & decisions",
    tag: "Clinical",
    tagColor: C.green, tagBg: C.greenLight,
    duration: "2.5 hrs", lessons: 7, price: 97, priceLabel: "$97",
    gradient: `linear-gradient(135deg,${C.green} 0%,#3D6B4F 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.greenLight} 0%,#C5D9C9 100%)`,
    icon: "🩺", progress: 0, enrolled: false, rating: 4.8, students: 1456,
    modules: [
      { title: "Glass Health — Differentials", duration: "20 min", done: false },
      { title: "OpenEvidence for Literature", duration: "18 min", done: false },
      { title: "Drug Interaction Checking", duration: "14 min", done: false },
      { title: "Rare Disease Diagnostics", duration: "22 min", done: false },
      { title: "AI Second Opinion Workflow", duration: "16 min", done: false },
      { title: "Clinical Reasoning with AI", duration: "20 min", done: false },
      { title: "Safety & Oversight Framework", duration: "12 min", done: false },
    ],
  },
  {
    id: 4,
    title: "Automating the Admin Nightmare",
    subtitle: "Prior auth, coding & denials",
    tag: "Admin",
    tagColor: C.gold, tagBg: C.goldLight,
    duration: "2 hrs", lessons: 6, price: 97, priceLabel: "$97",
    gradient: `linear-gradient(135deg,${C.gold} 0%,#8C6E28 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.goldLight} 0%,#E8D9A8 100%)`,
    icon: "⚡", progress: 0, enrolled: false, rating: 4.9, students: 1203,
    modules: [
      { title: "Prior Auth Automation", duration: "24 min", done: false },
      { title: "Medical Coding with AI", duration: "20 min", done: false },
      { title: "Denial Appeal Letters", duration: "18 min", done: false },
      { title: "Patient Communication Drafts", duration: "14 min", done: false },
      { title: "Scheduling Optimisation", duration: "16 min", done: false },
      { title: "ROI Measurement", duration: "12 min", done: false },
    ],
  },
  {
    id: 5,
    title: "Patient Engagement with AI",
    subtitle: "Education, follow-ups & care plans",
    tag: "Patient Care",
    tagColor: C.rose, tagBg: C.roseLight,
    duration: "1.5 hrs", lessons: 5, price: 97, priceLabel: "$97",
    gradient: `linear-gradient(135deg,${C.rose} 0%,#A34F56 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.roseLight} 0%,#E8C8CC 100%)`,
    icon: "💬", progress: 0, enrolled: false, rating: 4.7, students: 987,
    modules: [
      { title: "Patient Education Generation", duration: "18 min", done: false },
      { title: "Post-Visit Summaries", duration: "14 min", done: false },
      { title: "Chronic Disease Coaching Tools", duration: "20 min", done: false },
      { title: "Mental Health Support Apps", duration: "16 min", done: false },
      { title: "Consent & Communication", duration: "12 min", done: false },
    ],
  },
  {
    id: 6,
    title: "Monetising Your AI Expertise",
    subtitle: "Consulting, courses & income streams",
    tag: "Career",
    tagColor: C.lav, tagBg: C.lavLight,
    duration: "2 hrs", lessons: 6, price: 97, priceLabel: "$97",
    gradient: `linear-gradient(135deg,${C.lav} 0%,#5A4F8A 100%)`,
    gradientSoft: `linear-gradient(160deg,${C.lavLight} 0%,#D4D0EC 100%)`,
    icon: "💰", progress: 0, enrolled: false, rating: 4.9, students: 1678,
    modules: [
      { title: "Healthcare AI Consulting Basics", duration: "20 min", done: false },
      { title: "Building Your Personal Brand", duration: "18 min", done: false },
      { title: "LinkedIn for Clinicians", duration: "16 min", done: false },
      { title: "Creating Your Own Course", duration: "22 min", done: false },
      { title: "Hospital Workshop Pricing", duration: "14 min", done: false },
      { title: "Scaling to Six Figures", duration: "18 min", done: false },
    ],
  },
];

const BUNDLES = [
  { id:"starter", name:"Starter Bundle", desc:"2 courses · perfect to begin", price:97, originalPrice:194, color:C.teal, bg:C.tealLight, popular:false },
  { id:"pro", name:"Pro Clinician", desc:"5 courses · transform your practice", price:297, originalPrice:485, color:C.primary, bg:C.primaryLight, popular:true },
  { id:"elite", name:"Elite + Income", desc:"All 6 courses · build income too", price:497, originalPrice:582, color:C.gold, bg:C.goldLight, popular:false },
];

// ── SMALL COMPONENTS ──────────────────────────────────────────────────────────
function Ring({ pct, size=56, stroke=5, color=C.primary }) {
  const r = (size - stroke*2) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{transform:"rotate(-90deg)",flexShrink:0}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={`${(pct/100)*circ} ${circ}`} strokeLinecap="round"
        style={{transition:"stroke-dasharray 0.9s cubic-bezier(.4,0,.2,1)"}}/>
    </svg>
  );
}

const Stars = ({n=5}) => <span style={{color:C.gold,fontSize:11}}>{"★".repeat(Math.floor(n))}{"☆".repeat(5-Math.floor(n))}</span>;

const Chip = ({label,color,bg}) => (
  <span style={{background:bg,color,fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:100,letterSpacing:"0.06em",textTransform:"uppercase",whiteSpace:"nowrap"}}>
    {label}
  </span>
);

const Sec = ({title,action,onAction}) => (
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
    <span style={{fontFamily:"'Syne',sans-serif",fontSize:16,fontWeight:800,color:C.text}}>{title}</span>
    {action && <button onClick={onAction} style={{background:"none",border:"none",color:C.primary,fontSize:13,fontWeight:700,cursor:"pointer",padding:0}}>{action}</button>}
  </div>
);

// ── STRIPE PAYMENT MODAL ─────────────────────────────────────────────────────
// PRODUCTION SETUP INSTRUCTIONS:
// 1. Create account at stripe.com
// 2. Replace STRIPE_PUBLISHABLE_KEY below with your real key from stripe.com/dashboard
// 3. Create Price IDs in Stripe dashboard for each course/bundle
// 4. Replace priceId values in COURSES & BUNDLES with your real Stripe Price IDs
// 5. Deploy a backend endpoint /create-checkout-session (see stripe-backend.js)
// ─────────────────────────────────────────────────────────────────────────────

const STRIPE_PUBLISHABLE_KEY = "pk_test_REPLACE_WITH_YOUR_STRIPE_KEY";

// Maps item IDs to Stripe Price IDs — replace with real IDs from your Stripe dashboard
const STRIPE_PRICE_IDS = {
  course_2:  "price_REPLACE_course2",
  course_3:  "price_REPLACE_course3",
  course_4:  "price_REPLACE_course4",
  course_5:  "price_REPLACE_course5",
  course_6:  "price_REPLACE_course6",
  starter:   "price_REPLACE_starter_bundle",
  pro:       "price_REPLACE_pro_bundle",
  elite:     "price_REPLACE_elite_bundle",
};

async function redirectToStripeCheckout(item) {
  // Option A: Stripe Checkout (hosted page — easiest, most secure)
  // Uncomment when you have a backend:
  //
  // const priceId = item.id
  //   ? STRIPE_PRICE_IDS[`course_${item.id}`]
  //   : STRIPE_PRICE_IDS[item.id];
  //
  // const res = await fetch("/api/create-checkout-session", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ priceId, itemName: item.title || item.name }),
  // });
  // const { url } = await res.json();
  // window.location.href = url;

  // Option B: Demo simulation (active now — replace with Option A for production)
  return new Promise(resolve => setTimeout(resolve, 2200));
}

function PayModal({item, onClose, onSuccess}) {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({name:"", email:"", card:"", exp:"", cvc:""});
  const [err, setErr] = useState({});
  const [payMethod, setPayMethod] = useState("card");

  const validate = () => {
    if(payMethod !== "card") return {};
    const e = {};
    if(!form.name.trim()) e.name = "Required";
    if(!form.email.includes("@")) e.email = "Valid email required";
    if(form.card.replace(/\s/g,"").length < 16) e.card = "Enter 16-digit number";
    if(!form.exp.match(/^\d{2}\/\d{2}$/)) e.exp = "MM/YY";
    if(form.cvc.length < 3) e.cvc = "3–4 digits";
    return e;
  };

  const pay = async () => {
    const e = validate();
    if(Object.keys(e).length) { setErr(e); return; }
    setStep("loading");
    await redirectToStripeCheckout(item);
    setStep("done");
  };

  const fmt = (v, t) => {
    if(t==="card") return v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
    if(t==="exp") { const d=v.replace(/\D/g,"").slice(0,4); return d.length>2?d.slice(0,2)+"/"+d.slice(2):d; }
    return v;
  };

  const inp = key => ({
    width:"100%", background:C.surface2, border:`1.5px solid ${err[key]?C.rose:C.border}`,
    borderRadius:12, padding:"13px 15px", color:C.text, fontSize:15, outline:"none",
    boxSizing:"border-box", fontFamily:"'Nunito',sans-serif",
  });

  const payMethods = [
    { id:"card",   label:"💳 Card",        desc:"Visa · Mastercard · Amex" },
    { id:"apple",  label:" Apple Pay",   desc:"Touch ID or Face ID" },
    { id:"google", label:"G Pay",         desc:"Google Pay" },
  ];

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(44,36,32,0.5)",zIndex:999,display:"flex",alignItems:"flex-end",justifyContent:"center",backdropFilter:"blur(6px)"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:C.surface,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:480,padding:"28px 24px 44px",boxShadow:"0 -8px 40px rgba(44,36,32,0.12)"}}>

        {/* ── SUCCESS ── */}
        {step==="done" && (
          <div style={{textAlign:"center",padding:"20px 0"}}>
            <div style={{width:76,height:76,borderRadius:22,background:C.tealLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,margin:"0 auto 18px",boxShadow:`0 4px 20px ${C.teal}20`}}>🎉</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:800,color:C.text,marginBottom:8}}>Payment Successful!</div>
            <div style={{color:C.textMid,fontSize:14,marginBottom:6}}><b style={{color:C.text}}>{item.name||item.title}</b> is now unlocked.</div>
            <div style={{color:C.textMuted,fontSize:12,marginBottom:28}}>A receipt has been sent to your email.</div>
            <button onClick={onSuccess} style={{width:"100%",background:`linear-gradient(135deg,${C.teal},#2D6B5F)`,color:"#fff",border:"none",borderRadius:14,padding:"15px",fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:16,cursor:"pointer",boxShadow:`0 6px 20px ${C.teal}35`}}>
              Start Learning Now →
            </button>
            <div style={{color:C.textMuted,fontSize:11,marginTop:10}}>Check your email for your receipt from Stripe</div>
          </div>
        )}

        {/* ── LOADING ── */}
        {step==="loading" && (
          <div style={{textAlign:"center",padding:"44px 0"}}>
            <div style={{width:54,height:54,border:`4px solid ${C.primaryLight}`,borderTop:`4px solid ${C.primary}`,borderRadius:"50%",margin:"0 auto 20px",animation:"spin 0.8s linear infinite"}}/>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:17,fontWeight:700,color:C.text}}>
              {payMethod==="apple" ? "Waiting for Apple Pay…" : payMethod==="google" ? "Waiting for Google Pay…" : "Processing payment…"}
            </div>
            <div style={{color:C.textMuted,fontSize:13,marginTop:6}}>Secured by Stripe · Please wait</div>
          </div>
        )}

        {/* ── PAYMENT FORM ── */}
        {step==="form" && (
          <>
            {/* Header */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
              <div>
                <div style={{fontFamily:"'Syne',sans-serif",fontSize:19,fontWeight:800,color:C.text}}>Complete Enrolment</div>
                <div style={{color:C.textMuted,fontSize:13,marginTop:2}}>{item.name||item.title}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Syne',sans-serif",fontSize:26,fontWeight:900,color:C.primary}}>${item.price}</div>
                {item.originalPrice && (
                  <div style={{color:C.textMuted,fontSize:11,textDecoration:"line-through",marginTop:1}}>${item.originalPrice}</div>
                )}
              </div>
            </div>

            {/* Trust badge */}
            <div style={{background:C.tealLight,border:`1px solid ${C.teal}25`,borderRadius:10,padding:"9px 14px",fontSize:12,color:C.teal,display:"flex",alignItems:"center",gap:8,marginBottom:18,fontWeight:600}}>
              🔒 Secured by Stripe · 256-bit SSL · 30-day money-back guarantee
            </div>

            {/* Payment method tabs */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:20}}>
              {payMethods.map(m=>(
                <button key={m.id} onClick={()=>setPayMethod(m.id)}
                  style={{background:payMethod===m.id?C.primaryLight:C.surface2,border:`1.5px solid ${payMethod===m.id?C.primary:C.border}`,borderRadius:12,padding:"10px 8px",cursor:"pointer",textAlign:"center",transition:"all 0.18s"}}>
                  <div style={{fontSize:13,fontWeight:800,color:payMethod===m.id?C.primary:C.textMid}}>{m.label}</div>
                  <div style={{fontSize:9,color:C.textMuted,marginTop:2,letterSpacing:"0.02em"}}>{m.desc}</div>
                </button>
              ))}
            </div>

            {/* Apple Pay button */}
            {payMethod==="apple" && (
              <div style={{marginBottom:16}}>
                <button onClick={pay}
                  style={{width:"100%",background:"#000",color:"#fff",border:"none",borderRadius:14,padding:"16px",fontSize:17,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,fontWeight:600,letterSpacing:"0.02em"}}>
                   Pay with Apple Pay
                </button>
                <div style={{textAlign:"center",color:C.textMuted,fontSize:11,marginTop:8}}>
                  Uses Touch ID or Face ID · Powered by Stripe
                </div>
              </div>
            )}

            {/* Google Pay button */}
            {payMethod==="google" && (
              <div style={{marginBottom:16}}>
                <button onClick={pay}
                  style={{width:"100%",background:"#fff",color:"#3c4043",border:"1.5px solid #dadce0",borderRadius:14,padding:"15px",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,fontWeight:600,boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>
                  <span style={{fontWeight:700}}>G</span> Pay with Google Pay
                </button>
                <div style={{textAlign:"center",color:C.textMuted,fontSize:11,marginTop:8}}>
                  Uses your saved Google payment method · Powered by Stripe
                </div>
              </div>
            )}

            {/* Card form */}
            {payMethod==="card" && (
              <>
                {[
                  {k:"name", l:"Full Name", p:"Dr N Ike Tetteh", t:"text"},
                  {k:"email", l:"Email Address", p:"drniketetteh@email.com", t:"email"},
                  {k:"card", l:"Card Number", p:"4242 4242 4242 4242", t:"text"},
                ].map(f=>(
                  <div key={f.k} style={{marginBottom:13}}>
                    <div style={{fontSize:11,color:C.textMid,marginBottom:4,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{f.l}</div>
                    <input type={f.t} placeholder={f.p} value={form[f.k]}
                      onChange={e=>{setForm(p=>({...p,[f.k]:fmt(e.target.value,f.k)}));setErr(p=>({...p,[f.k]:""}));}}
                      style={inp(f.k)}/>
                    {err[f.k]&&<div style={{color:C.rose,fontSize:11,marginTop:3}}>{err[f.k]}</div>}
                  </div>
                ))}

                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
                  {[{k:"exp",l:"Expiry",p:"MM/YY"},{k:"cvc",l:"CVC",p:"123"}].map(f=>(
                    <div key={f.k}>
                      <div style={{fontSize:11,color:C.textMid,marginBottom:4,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{f.l}</div>
                      <input type="text" placeholder={f.p} value={form[f.k]}
                        onChange={e=>{setForm(p=>({...p,[f.k]:fmt(e.target.value,f.k)}));setErr(p=>({...p,[f.k]:""}));}}
                        style={inp(f.k)}/>
                      {err[f.k]&&<div style={{color:C.rose,fontSize:11,marginTop:3}}>{err[f.k]}</div>}
                    </div>
                  ))}
                </div>

                <button onClick={pay}
                  style={{width:"100%",background:`linear-gradient(135deg,${C.primary},#A0622E)`,color:"#fff",border:"none",borderRadius:14,padding:"16px",fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:16,cursor:"pointer",boxShadow:`0 8px 24px ${C.primary}35`,letterSpacing:"0.01em"}}>
                  Pay ${item.price} — Enrol Now
                </button>
              </>
            )}

            {/* Stripe branding + guarantees */}
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:16,marginTop:16,flexWrap:"wrap"}}>
              <div style={{display:"flex",alignItems:"center",gap:5,color:C.textMuted,fontSize:11}}>
                <span>🔒</span><span>Powered by Stripe</span>
              </div>
              <div style={{color:C.border,fontSize:11}}>·</div>
              <div style={{color:C.textMuted,fontSize:11}}>30-day guarantee</div>
              <div style={{color:C.border,fontSize:11}}>·</div>
              <div style={{color:C.textMuted,fontSize:11}}>Instant access</div>
            </div>

            {/* Accepted cards */}
            <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:12,opacity:0.5}}>
              {["VISA","MC","AMEX","DISCOVER"].map(c=>(
                <div key={c} style={{background:C.surface2,border:`1px solid ${C.border}`,borderRadius:5,padding:"2px 7px",fontSize:9,fontWeight:800,color:C.textMid,letterSpacing:"0.06em"}}>{c}</div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── COURSE DETAIL VIEW ────────────────────────────────────────────────────────
function CourseDetail({course,onBack,onEnroll}) {
  const done = course.modules.filter(m=>m.done).length;
  return (
    <div style={{minHeight:"100vh",background:C.bg,paddingBottom:100}}>
      {/* Soft hero */}
      <div style={{background:course.gradientSoft,padding:"56px 24px 28px"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.75)",border:`1px solid ${C.border}`,borderRadius:10,color:C.textMid,padding:"8px 16px",fontSize:13,fontWeight:700,cursor:"pointer",marginBottom:20}}>
          ← Back
        </button>
        <Chip label={course.tag} color={course.tagColor} bg={"rgba(255,255,255,0.65)"}/>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:900,marginTop:10,lineHeight:1.2,color:C.text}}>{course.icon} {course.title}</div>
        <div style={{color:C.textMid,fontSize:14,marginTop:6}}>{course.subtitle}</div>
        <div style={{display:"flex",gap:18,marginTop:14,flexWrap:"wrap"}}>
          {[`⏱ ${course.duration}`,`📚 ${course.lessons} lessons`,`👥 ${course.students.toLocaleString()} enrolled`].map(t=>(
            <span key={t} style={{color:C.textMid,fontSize:13}}>{t}</span>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:7,marginTop:10}}>
          <Stars n={course.rating}/><span style={{color:C.textMuted,fontSize:12}}>{course.rating}</span>
        </div>
      </div>

      <div style={{padding:"0 20px"}}>
        {/* Progress */}
        {course.enrolled&&(
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:16,padding:"18px",margin:"20px 0",boxShadow:"0 2px 12px rgba(44,36,32,0.06)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:C.text}}>Your Progress</span>
              <span style={{fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:20,color:course.tagColor}}>{course.progress}%</span>
            </div>
            <div style={{background:C.surface2,borderRadius:100,height:8,overflow:"hidden"}}>
              <div style={{width:`${course.progress}%`,height:"100%",background:course.gradient,borderRadius:100,transition:"width 1s ease"}}/>
            </div>
            <div style={{color:C.textMuted,fontSize:12,marginTop:8}}>{done} of {course.modules.length} lessons completed</div>
          </div>
        )}

        <div style={{fontFamily:"'Syne',sans-serif",fontSize:16,fontWeight:800,margin:"24px 0 14px",color:C.text}}>Course Curriculum</div>
        {course.modules.map((m,i)=>{
          const locked=!course.enrolled&&i>0;
          return (
            <div key={i} style={{background:C.surface,border:`1px solid ${m.done?course.tagColor+"30":C.border}`,borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:14,opacity:locked?0.5:1,boxShadow:m.done?`0 1px 8px ${course.tagColor}15`:"none"}}>
              <div style={{width:34,height:34,borderRadius:10,background:m.done?course.gradient:C.surface2,border:`1px solid ${m.done?"transparent":C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0,fontWeight:800,color:m.done?"#fff":C.textMuted}}>
                {m.done?"✓":locked?"🔒":i+1}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:600,color:locked?C.textMuted:C.text}}>{m.title}</div>
                <div style={{fontSize:12,color:C.textMuted,marginTop:2}}>{m.duration}</div>
              </div>
              {!locked&&<div style={{color:C.border,fontSize:15}}>▶</div>}
            </div>
          );
        })}

        {!course.enrolled&&(
          <div style={{background:C.primaryLight,border:`1px solid ${C.primary}22`,borderRadius:20,padding:"24px 20px",marginTop:24,textAlign:"center"}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:900,color:C.text,marginBottom:6}}>Unlock Full Access</div>
            <div style={{color:C.textMid,fontSize:13,marginBottom:20}}>Lifetime access · {course.lessons} lessons · All updates</div>
            <button onClick={onEnroll} style={{width:"100%",background:`linear-gradient(135deg,${C.primary},#A0622E)`,color:"#fff",border:"none",borderRadius:14,padding:"16px",fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:16,cursor:"pointer",boxShadow:`0 8px 24px ${C.primary}35`}}>
              Enrol for {course.priceLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab,setTab] = useState("home");
  const [courses,setCourses] = useState(COURSES);
  const [view,setView] = useState(null);       // course detail
  const [payTarget,setPayTarget] = useState(null);
  const [toast,setToast] = useState(null);
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("All");

  const pop = (msg,color=C.teal) => { setToast({msg,color}); setTimeout(()=>setToast(null),3200); };

  const enroll = c => {
    if(c.price===0){
      setCourses(cs=>cs.map(x=>x.id===c.id?{...x,enrolled:true}:x));
      pop("🎉 Enrolled! Start learning →");
    } else setPayTarget(c);
  };

  const paid = () => {
    if(!payTarget) return;
    const id=payTarget.id;
    setCourses(cs=>cs.map(x=>x.id===id?{...x,enrolled:true}:x));
    pop("🎉 Course unlocked! Welcome aboard.");
    setPayTarget(null);
    setView(prev=>prev?.id===id?{...prev,enrolled:true}:prev);
  };

  const enrolled = courses.filter(c=>c.enrolled);
  const avgProg = enrolled.length ? Math.round(enrolled.reduce((s,c)=>s+c.progress,0)/enrolled.length) : 0;
  const hrs = enrolled.reduce((s,c)=>s+parseFloat(c.duration)*(c.progress/100),0).toFixed(1);
  const lessons = enrolled.reduce((s,c)=>s+c.modules.filter(m=>m.done).length,0);

  const tags = ["All",...Array.from(new Set(COURSES.map(c=>c.tag)))];
  const filtered = courses.filter(c=>{
    const q=search.toLowerCase();
    return (c.title.toLowerCase().includes(q)||c.subtitle.toLowerCase().includes(q))&&(filter==="All"||c.tag===filter);
  });

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&family=Nunito:wght@300;400;500;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{background:${C.bg};color:${C.text};font-family:'Nunito',sans-serif;-webkit-font-smoothing:antialiased;}
    ::-webkit-scrollbar{display:none;}
    input{font-family:'Nunito',sans-serif;}
    input::placeholder{color:${C.textMuted};}
    @keyframes spin{to{transform:rotate(360deg);}}
    @keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes tin{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}
    .tap{transition:transform 0.15s,box-shadow 0.15s;cursor:pointer;}
    .tap:active{transform:scale(0.974);}
  `;

  // Course detail screen
  if(view){
    const live=courses.find(c=>c.id===view.id);
    return(
      <>
        <style>{css}</style>
        <CourseDetail course={live} onBack={()=>setView(null)} onEnroll={()=>setPayTarget(live)}/>
        {payTarget&&<PayModal item={payTarget} onClose={()=>setPayTarget(null)} onSuccess={()=>{paid();setView(null);}}/>}
        {toast&&<div style={{position:"fixed",top:24,left:"50%",transform:"translateX(-50%)",background:toast.color,color:"#fff",padding:"11px 22px",borderRadius:100,fontWeight:800,fontSize:13,zIndex:9999,whiteSpace:"nowrap",animation:"tin 0.3s ease",boxShadow:`0 4px 20px ${toast.color}50`}}>{toast.msg}</div>}
      </>
    );
  }

  return (
    <>
      <style>{css}</style>
      <div style={{maxWidth:480,margin:"0 auto",minHeight:"100vh",background:C.bg,animation:"up 0.35s ease"}}>

        {/* ════════════ HOME ════════════ */}
        {tab==="home"&&(
          <div style={{paddingBottom:96}}>
            {/* Header */}
            <div style={{background:`linear-gradient(160deg,${C.primaryLight} 0%,${C.bg} 80%)`,padding:"54px 24px 24px",borderBottom:`1px solid ${C.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{color:C.primary,fontSize:12,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4}}>Welcome back 👋</div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:27,fontWeight:900,lineHeight:1.15,color:C.text}}>Dr Tetteh</div>
                  <div style={{color:C.textMuted,fontSize:13,marginTop:5}}>AI-Powered Clinician™ · Keep learning</div>
                </div>
                <div style={{width:54,height:54,borderRadius:16,background:`linear-gradient(135deg,${C.primary},#A0622E)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontFamily:"'Syne',sans-serif",fontWeight:900,color:"#fff",letterSpacing:"0.02em",boxShadow:`0 4px 16px ${C.primary}30`}}>NIT</div>
              </div>
              {/* Stat strip */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:20}}>
                {[
                  {l:"Enrolled",v:`${enrolled.length}/${courses.length}`,c:C.primary,bg:C.primaryLight},
                  {l:"Progress",v:`${avgProg}%`,c:C.teal,bg:C.tealLight},
                  {l:"Hrs Learned",v:hrs,c:C.gold,bg:C.goldLight},
                ].map(s=>(
                  <div key={s.l} style={{background:s.bg,border:`1px solid ${s.c}18`,borderRadius:14,padding:"14px 10px",textAlign:"center"}}>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:900,color:s.c}}>{s.v}</div>
                    <div style={{color:C.textMuted,fontSize:10,marginTop:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{padding:"24px 20px 0"}}>
              {/* Continue learning */}
              {enrolled.filter(c=>c.progress>0&&c.progress<100).length>0&&(
                <div style={{marginBottom:28}}>
                  <Sec title="Continue Learning"/>
                  {enrolled.filter(c=>c.progress>0&&c.progress<100).map(c=>(
                    <div key={c.id} className="tap" onClick={()=>setView(c)}
                      style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:18,padding:"16px",marginBottom:12,display:"flex",gap:14,alignItems:"center",boxShadow:"0 2px 12px rgba(44,36,32,0.06)"}}>
                      <div style={{width:54,height:54,borderRadius:15,background:c.gradient,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{c.icon}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"'Syne',sans-serif",fontSize:14,fontWeight:700,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.title}</div>
                        <div style={{background:C.surface2,borderRadius:100,height:5,marginTop:8,overflow:"hidden"}}>
                          <div style={{width:`${c.progress}%`,height:"100%",background:c.gradient,borderRadius:100}}/>
                        </div>
                        <div style={{color:C.textMuted,fontSize:11,marginTop:5}}>{c.progress}% · {c.modules.filter(m=>m.done).length}/{c.modules.length} lessons</div>
                      </div>
                      <Ring pct={c.progress} size={44} stroke={4} color={c.tagColor}/>
                    </div>
                  ))}
                </div>
              )}

              {/* Bundles */}
              <div style={{marginBottom:28}}>
                <Sec title="🎁 Bundle & Save"/>
                <div style={{display:"flex",gap:12,overflowX:"auto",paddingBottom:6}}>
                  {BUNDLES.map(b=>(
                    <div key={b.id} className="tap" onClick={()=>setPayTarget(b)}
                      style={{background:C.surface,border:`1.5px solid ${b.popular?b.color:C.border}`,borderRadius:18,padding:"18px 16px",minWidth:175,flexShrink:0,position:"relative",boxShadow:b.popular?`0 4px 20px ${b.color}20`:"0 2px 8px rgba(44,36,32,0.05)"}}>
                      {b.popular&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:b.color,color:"#fff",fontSize:9,fontWeight:900,padding:"4px 12px",borderRadius:100,letterSpacing:"0.08em",whiteSpace:"nowrap",textTransform:"uppercase"}}>Most Popular</div>}
                      <div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:800,color:C.text,marginBottom:4}}>{b.name}</div>
                      <div style={{color:C.textMuted,fontSize:11,marginBottom:14}}>{b.desc}</div>
                      <div style={{display:"flex",alignItems:"baseline",gap:8}}>
                        <span style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:900,color:b.color}}>${b.price}</span>
                        <span style={{color:C.textMuted,fontSize:12,textDecoration:"line-through"}}>${b.originalPrice}</span>
                      </div>
                      <div style={{color:C.green,fontSize:11,marginTop:4,fontWeight:700}}>Save ${b.originalPrice-b.price}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* All courses */}
              <div>
                <Sec title="All Courses" action="See all →" onAction={()=>setTab("explore")}/>
                {courses.map(c=>(
                  <div key={c.id} className="tap" onClick={()=>setView(c)}
                    style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:18,padding:"16px",marginBottom:12,display:"flex",gap:14,alignItems:"center",boxShadow:"0 1px 8px rgba(44,36,32,0.05)"}}>
                    <div style={{width:52,height:52,borderRadius:14,background:c.gradientSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{c.icon}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:5,flexWrap:"wrap"}}>
                        <Chip label={c.tag} color={c.tagColor} bg={c.tagBg}/>
                        {c.enrolled&&<span style={{color:C.green,fontSize:10,fontWeight:700}}>✓ ENROLLED</span>}
                      </div>
                      <div style={{fontFamily:"'Syne',sans-serif",fontSize:14,fontWeight:700,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.title}</div>
                      <div style={{color:C.textMuted,fontSize:12,marginTop:2}}>{c.duration} · {c.lessons} lessons</div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:900,color:c.price===0?C.green:C.primary,fontSize:15}}>{c.priceLabel}</div>
                      <div style={{color:C.border,fontSize:14,marginTop:2}}>›</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════ EXPLORE ════════════ */}
        {tab==="explore"&&(
          <div style={{padding:"56px 20px 96px"}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:900,color:C.text,marginBottom:20}}>Explore Courses</div>

            <div style={{position:"relative",marginBottom:14}}>
              <span style={{position:"absolute",left:16,top:"50%",transform:"translateY(-50%)",color:C.textMuted,fontSize:15}}>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search courses…"
                style={{width:"100%",background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:14,padding:"13px 16px 13px 44px",color:C.text,fontSize:15,outline:"none"}}/>
            </div>

            <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4,marginBottom:22}}>
              {tags.map(t=>(
                <button key={t} onClick={()=>setFilter(t)}
                  style={{background:filter===t?C.primary:C.surface,color:filter===t?"#fff":C.textMid,border:`1.5px solid ${filter===t?C.primary:C.border}`,borderRadius:100,padding:"7px 16px",fontSize:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,transition:"all 0.18s"}}>
                  {t}
                </button>
              ))}
            </div>

            {filtered.length===0&&(
              <div style={{textAlign:"center",padding:"60px 0",color:C.textMuted}}>
                <div style={{fontSize:40,marginBottom:12}}>🔍</div>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:C.text,fontSize:16}}>No courses found</div>
                <div style={{fontSize:13,marginTop:6}}>Try a different term or filter</div>
              </div>
            )}

            {filtered.map(c=>(
              <div key={c.id} className="tap" onClick={()=>setView(c)}
                style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:20,overflow:"hidden",marginBottom:16,boxShadow:"0 2px 12px rgba(44,36,32,0.06)"}}>
                <div style={{background:c.gradientSoft,padding:"22px 20px 16px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontSize:30,marginBottom:8}}>{c.icon}</div>
                      <Chip label={c.tag} color={c.tagColor} bg={"rgba(255,255,255,0.65)"}/>
                      <div style={{fontFamily:"'Syne',sans-serif",fontSize:17,fontWeight:900,color:C.text,marginTop:8,lineHeight:1.2}}>{c.title}</div>
                      <div style={{color:C.textMid,fontSize:13,marginTop:4}}>{c.subtitle}</div>
                    </div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:900,color:c.price===0?C.green:C.primary,flexShrink:0,marginLeft:12}}>{c.priceLabel}</div>
                  </div>
                </div>
                <div style={{padding:"12px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${C.border}`}}>
                  <div style={{display:"flex",gap:14}}>
                    <span style={{color:C.textMuted,fontSize:12}}>⏱ {c.duration}</span>
                    <span style={{color:C.textMuted,fontSize:12}}>📚 {c.lessons} lessons</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <Stars n={c.rating}/><span style={{color:C.textMuted,fontSize:11}}>{c.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ════════════ MY LEARNING ════════════ */}
        {tab==="learning"&&(
          <div style={{padding:"56px 20px 96px"}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:900,color:C.text,marginBottom:4}}>My Learning</div>
            <div style={{color:C.textMuted,fontSize:13,marginBottom:24}}>{enrolled.length} course{enrolled.length!==1?"s":""} enrolled</div>

            <div style={{background:`linear-gradient(135deg,${C.primaryLight},${C.tealLight})`,border:`1px solid ${C.primary}18`,borderRadius:20,padding:"22px",marginBottom:24,boxShadow:`0 4px 20px ${C.primary}10`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{color:C.textMid,fontSize:11,textTransform:"uppercase",letterSpacing:"0.09em",marginBottom:6,fontWeight:700}}>Overall Progress</div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:38,fontWeight:900,color:C.primary,lineHeight:1}}>{avgProg}%</div>
                  <div style={{color:C.textMid,fontSize:13,marginTop:6}}>{hrs} hrs · {lessons} lessons done</div>
                </div>
                <Ring pct={avgProg} size={72} stroke={6} color={C.primary}/>
              </div>
              <div style={{background:"rgba(255,255,255,0.55)",borderRadius:100,height:8,marginTop:18,overflow:"hidden"}}>
                <div style={{width:`${avgProg}%`,height:"100%",background:`linear-gradient(90deg,${C.primary},${C.teal})`,borderRadius:100,transition:"width 1s ease"}}/>
              </div>
            </div>

            {enrolled.length===0&&(
              <div style={{textAlign:"center",padding:"60px 0"}}>
                <div style={{fontSize:52,marginBottom:16}}>📚</div>
                <div style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:800,color:C.text,marginBottom:8}}>No courses yet</div>
                <div style={{color:C.textMuted,fontSize:14,marginBottom:24}}>Start with the free foundations course</div>
                <button onClick={()=>setTab("explore")} style={{background:`linear-gradient(135deg,${C.primary},#A0622E)`,color:"#fff",border:"none",borderRadius:14,padding:"14px 28px",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:14,cursor:"pointer",boxShadow:`0 6px 20px ${C.primary}30`}}>
                  Browse Courses
                </button>
              </div>
            )}

            {enrolled.map(c=>(
              <div key={c.id} className="tap" onClick={()=>setView(c)}
                style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:18,padding:"18px",marginBottom:14,boxShadow:"0 2px 10px rgba(44,36,32,0.06)"}}>
                <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:14}}>
                  <div style={{width:50,height:50,borderRadius:14,background:c.gradient,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{c.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:14,fontWeight:800,color:C.text}}>{c.title}</div>
                    <div style={{color:C.textMuted,fontSize:12,marginTop:2}}>{c.lessons} lessons · {c.duration}</div>
                  </div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:900,color:c.tagColor}}>{c.progress}%</div>
                </div>
                <div style={{background:C.surface2,borderRadius:100,height:6,overflow:"hidden"}}>
                  <div style={{width:`${c.progress}%`,height:"100%",background:c.gradient,borderRadius:100,transition:"width 1s ease"}}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
                  <span style={{color:C.textMuted,fontSize:11}}>{c.modules.filter(m=>m.done).length}/{c.modules.length} lessons done</span>
                  {c.progress===100
                    ?<span style={{color:C.green,fontSize:11,fontWeight:700}}>✓ Completed</span>
                    :<span style={{color:C.primary,fontSize:11,fontWeight:700}}>Continue →</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ════════════ PROFILE ════════════ */}
        {tab==="profile"&&(
          <div style={{padding:"56px 20px 96px"}}>
            <div style={{textAlign:"center",marginBottom:28}}>
              <div style={{width:88,height:88,borderRadius:26,background:`linear-gradient(135deg,${C.primary},#A0622E)`,border:`3px solid ${C.primary}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontFamily:"'Syne',sans-serif",fontWeight:900,color:"#fff",margin:"0 auto 14px",boxShadow:`0 6px 24px ${C.primary}30`,letterSpacing:"0.02em"}}>NIT</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:900,color:C.text}}>Dr N Ike Tetteh</div>
              <div style={{color:C.primary,fontSize:13,fontWeight:700,marginTop:4}}>Naturopathic Doctor · Mental Health Nurse · Trainer</div>
              <div style={{color:C.textMuted,fontSize:12,fontWeight:500,marginTop:2}}>Founder · AI-Powered Clinician™</div>
              <div style={{display:"inline-flex",alignItems:"center",gap:6,background:C.goldLight,border:`1px solid ${C.gold}28`,borderRadius:100,padding:"5px 14px",marginTop:10}}>
                <span style={{color:C.gold,fontSize:12}}>⭐</span>
                <span style={{color:C.gold,fontSize:12,fontWeight:700}}>Active Learner</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:8,marginTop:12}}>
                {["🌿 Naturopathic Doctor","🧠 Mental Health Nurse","🎓 Trainer"].map(badge=>(
                  <div key={badge} style={{background:C.tealLight,border:`1px solid ${C.teal}25`,borderRadius:100,padding:"5px 14px",fontSize:11,fontWeight:700,color:C.teal}}>
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            <Sec title="Achievements"/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:28}}>
              {[
                {icon:"🎓",label:"Enrolled",earned:enrolled.length>0,c:C.teal,bg:C.tealLight},
                {icon:"⚡",label:"Fast Starter",earned:avgProg>20,c:C.primary,bg:C.primaryLight},
                {icon:"🏆",label:"Completionist",earned:enrolled.some(c=>c.progress===100),c:C.gold,bg:C.goldLight},
                {icon:"💡",label:"AI Literate",earned:enrolled.length>=2,c:C.lav,bg:C.lavLight},
                {icon:"🔥",label:"On a Roll",earned:avgProg>50,c:C.rose,bg:C.roseLight},
                {icon:"⭐",label:"Expert",earned:enrolled.length===courses.length,c:C.gold,bg:C.goldLight},
              ].map(a=>(
                <div key={a.label} style={{background:a.earned?a.bg:C.surface2,border:`1px solid ${a.earned?a.c+"28":C.border}`,borderRadius:14,padding:"14px 8px",textAlign:"center",opacity:a.earned?1:0.45,transition:"all 0.2s"}}>
                  <div style={{fontSize:24,marginBottom:6}}>{a.icon}</div>
                  <div style={{fontSize:10,color:a.earned?a.c:C.textMuted,fontWeight:700,letterSpacing:"0.04em"}}>{a.label}</div>
                </div>
              ))}
            </div>

            <Sec title="Your Stats"/>
            {[
              {l:"Courses Enrolled",v:`${enrolled.length} of ${courses.length}`,icon:"📚",c:C.teal,bg:C.tealLight},
              {l:"Hours Learned",v:`${hrs} hrs`,icon:"⏱",c:C.primary,bg:C.primaryLight},
              {l:"Overall Progress",v:`${avgProg}%`,icon:"📈",c:C.gold,bg:C.goldLight},
              {l:"Lessons Completed",v:`${lessons}`,icon:"✅",c:C.green,bg:C.greenLight},
            ].map(s=>(
              <div key={s.l} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"15px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:14,boxShadow:"0 1px 6px rgba(44,36,32,0.04)"}}>
                <div style={{width:40,height:40,borderRadius:11,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{s.icon}</div>
                <div style={{flex:1}}>
                  <div style={{color:C.textMuted,fontSize:12}}>{s.l}</div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:C.text,marginTop:2}}>{s.v}</div>
                </div>
                <div style={{color:s.c,fontSize:16}}>›</div>
              </div>
            ))}

            <div style={{marginTop:24}}>
              <Sec title="Settings"/>
              {["🔔 Notifications","⬇️ Download for Offline","🔒 Privacy & Data","💬 Help & Support","ℹ️ About"].map(item=>(
                <div key={item} className="tap" style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"15px 16px",marginBottom:9,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:14,color:C.textMid}}>{item}</span>
                  <span style={{color:C.border,fontSize:16}}>›</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════ BOTTOM NAV ════════════ */}
        <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:"rgba(250,248,245,0.97)",backdropFilter:"blur(20px)",borderTop:`1px solid ${C.border}`,padding:"10px 0 22px",zIndex:50,display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",boxShadow:"0 -4px 24px rgba(44,36,32,0.07)"}}>
          {[
            {id:"home",icon:"🏠",label:"Home"},
            {id:"explore",icon:"🔍",label:"Explore"},
            {id:"learning",icon:"📚",label:"Learning"},
            {id:"profile",icon:"👤",label:"Profile"},
          ].map(n=>(
            <button key={n.id} onClick={()=>setTab(n.id)}
              style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 0"}}>
              <span style={{fontSize:22,filter:tab===n.id?"none":"grayscale(1) opacity(0.3)",transition:"filter 0.2s"}}>{n.icon}</span>
              <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.05em",color:tab===n.id?C.primary:C.textMuted,textTransform:"uppercase",transition:"color 0.2s"}}>{n.label}</span>
              {tab===n.id&&<div style={{width:22,height:3,background:C.primary,borderRadius:100,marginTop:1}}/>}
            </button>
          ))}
        </div>

        {payTarget&&<PayModal item={payTarget} onClose={()=>setPayTarget(null)} onSuccess={paid}/>}

        {toast&&(
          <div style={{position:"fixed",top:24,left:"50%",transform:"translateX(-50%)",background:toast.color,color:"#fff",padding:"11px 22px",borderRadius:100,fontWeight:800,fontSize:13,zIndex:9999,whiteSpace:"nowrap",animation:"tin 0.3s ease",boxShadow:`0 4px 20px ${toast.color}50`}}>
            {toast.msg}
          </div>
        )}
      </div>
    </>
  );
}
