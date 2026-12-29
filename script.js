"use strict";

const players = [
  {
    number:"IT096", name:"LISHA PADHY", topic:"Introduction to Motivation and Employee Performance",
    color:"#c58f59", opening:'"Every successful organisation depends on employees who are willing to give their best."',
    points:[
      ["DRIVE","Motivation is the internal or external drive that encourages employees to work towards organisational goals."],
      ["PERFORMANCE","Employee performance refers to how effectively employees complete their duties."],
      ["TYPES","Motivation can be intrinsic or extrinsic."],
      ["ENCOURAGEMENT","Financial rewards, recognition, career growth and supportive leadership can encourage employees."],
      ["COMMITMENT","Motivated employees generally demonstrate greater commitment and enthusiasm."]
    ],
    example:"An employee who receives appreciation for completing a project successfully may feel encouraged to perform even better in future.",
    takeaway:'"Motivation gives employees a reason to perform, while good performance helps organisations grow."'
  },
  {
    number:"DS051", name:"VIDHI SINGH", topic:"Types of Motivation – Intrinsic and Extrinsic",
    color:"#d4b276", opening:'"Why do people work hard? Sometimes for personal satisfaction, and sometimes for rewards."',
    points:[
      ["INTRINSIC","Comes from within an individual; it is driven by interest, enjoyment and personal satisfaction."],
      ["INTRINSIC EXAMPLE","Learning a new skill because you genuinely enjoy learning."],
      ["EXTRINSIC","Comes from external rewards or consequences."],
      ["EXTRINSIC DRIVERS","Salary, bonuses, prizes or recognition can provide external motivation."],
      ["EXTRINSIC EXAMPLE","Working towards a bonus for achieving a target."]
    ],
    example:"Intrinsic motivation comes from personal satisfaction, while extrinsic motivation comes from rewards or recognition.",
    takeaway:'"Intrinsic motivation comes from within, while extrinsic motivation comes from outside."',
    visual:"two"
  },
  {
    number:"DS040", name:"AKSHAY SUBHASH YADAV", topic:"Maslow's Need Hierarchy Theory",
    color:"#6e9ba1", opening:'"Employees have different needs, and understanding these needs helps organisations motivate them."',
    points:[
      ["LEVEL 1 · PHYSIOLOGICAL","Basic survival needs such as food, water and salary."],
      ["LEVEL 2 · SAFETY","Job security, financial stability and workplace safety."],
      ["LEVEL 3 · SOCIAL","Friendship, teamwork and belongingness."],
      ["LEVEL 4 · ESTEEM","Recognition, appreciation, rewards and respect."],
      ["LEVEL 5 · SELF-ACTUALISATION","Personal growth, achieving potential and developing abilities."]
    ],
    example:"Physiological: timely salary · Safety: secure employment · Social: supportive team · Esteem: public appreciation · Self-actualisation: skill development.",
    takeaway:'"When employees\' needs are understood and fulfilled, their motivation can improve."',
    visual:"pyramid"
  },
  {
    number:"CS015", name:"AYUSH SUNDER IYYER", topic:"Herzberg's Two-Factor Theory",
    color:"#b8a06f", opening:'"Is a good salary enough to keep every employee motivated? Herzberg\'s theory explains why it isn\'t."',
    points:[
      ["HYGIENE · SALARY","Salary helps prevent dissatisfaction."],
      ["HYGIENE · SECURITY","Job security supports a stable workplace."],
      ["HYGIENE · ENVIRONMENT","Working conditions, company policies and colleague relationships prevent dissatisfaction."],
      ["MOTIVATION · ACHIEVEMENT","Achievement and recognition encourage job satisfaction."],
      ["MOTIVATION · GROWTH","Responsibility, promotion and career development increase motivation."]
    ],
    example:"A proper salary may prevent dissatisfaction, but recognition for completing an important project can encourage an employee to perform better.",
    takeaway:'"Preventing dissatisfaction and creating motivation require attention to different workplace factors."',
    visual:"split"
  },
  {
    number:"CS070", name:"SHUBHAM YADAV", topic:"Motivation Techniques in Organisations",
    color:"#7d9c92", opening:'"How can an organisation encourage its employees to perform better?"',
    points:[
      ["01 · FINANCIAL INCENTIVES","Bonuses, salary increments and performance incentives."],
      ["02 · REWARDS & RECOGNITION","Appreciating employees for their contributions."],
      ["03 · TRAINING & DEVELOPMENT","Improving employee skills and confidence."],
      ["04 · PARTICIPATION","Allowing employees to contribute ideas and decisions."],
      ["05 · WORK ENVIRONMENT","Creating a supportive workplace and suitable flexible arrangements."]
    ],
    example:"In a sales organisation, bonuses for achieving targets and recognition for strong performance can encourage employees to perform better.",
    takeaway:'"Different employees need different forms of motivation, so organisations should combine suitable techniques."'
  },
  {
    number:"CS039", name:"NADAR VASANTHRANA", topic:"Relationship Between Motivation and Employee Performance",
    color:"#c58f59", opening:'"Motivation matters, but does motivation alone guarantee excellent performance?"',
    points:[
      ["EFFORT","Motivation encourages employees to put effort into their work."],
      ["OUTPUT","It can improve productivity and quality."],
      ["INITIATIVE","It encourages initiative and new ideas."],
      ["COMMITMENT","It can improve employee commitment."],
      ["LIMIT","Motivation alone cannot guarantee good results."]
    ],
    formula:"PERFORMANCE = ABILITY × MOTIVATION × OPPORTUNITY",
    example:"A trained salesperson with clear targets and useful incentives is more likely to perform effectively.",
    takeaway:'"Great performance requires the right skills, motivation and opportunities."',
    visual:"formula"
  },
  {
    number:"IT043", name:"AKASH MANNA", topic:"Conclusion – Importance of Motivation",
    color:"#d4b276", opening:'"Motivation is more than an incentive; it is the force that helps people contribute with purpose."',
    points:[
      ["PRODUCTIVITY","Improves productivity."],
      ["SATISFACTION","Increases job satisfaction."],
      ["GOALS","Encourages goal achievement."],
      ["TEAMWORK","Improves teamwork."],
      ["CONFIDENCE","Builds employee confidence and supports a positive work environment."],
      ["GROWTH","Supports organisational growth."]
    ],
    example:"When a company appreciates an employee for completing a project successfully, the employee feels valued and becomes encouraged to perform well in future projects.",
    takeaway:'"Motivated employees build successful organisations."'
  },
  {
    number:"IT071", name:"MANISH SAHU", topic:"Conclusion – Strategies to Improve Employee Performance",
    color:"#789aa1", opening:'"Strong performance grows when organisations use clear, consistent strategies."',
    points:[
      ["01 · REWARD","Rewards and recognition encourage interest and dedication."],
      ["02 · DEVELOP","Training and development build skills and confidence."],
      ["03 · ENVIRONMENT","A positive work environment helps employees feel supported."],
      ["04 · GOALS","Clear goals show employees what success looks like."]
    ],
    example:"A combined strategy of recognition, skill development, supportive leadership and clear goals creates a productive workplace.",
    takeaway:'"To conclude, motivation plays an important role in improving employee performance."'
  }
];

const state = {
  current:0,
  transitioning:false,
  soundEnabled:false,
  audioContext:null
};

const app = document.getElementById("app");
const views = [...document.querySelectorAll(".view")];
const navButtons = [...document.querySelectorAll(".main-nav button")];
const curtain = document.getElementById("transitionCurtain");
const introStage = document.getElementById("introStage");
const playerStage = document.getElementById("playerStage");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function playTone(frequency=180, duration=.08) {
  if (!state.soundEnabled) return;
  try {
    state.audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = state.audioContext.createOscillator();
    const gain = state.audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency,state.audioContext.currentTime);
    gain.gain.setValueAtTime(.035,state.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,state.audioContext.currentTime+duration);
    oscillator.connect(gain).connect(state.audioContext.destination);
    oscillator.start();
    oscillator.stop(state.audioContext.currentTime+duration);
  } catch (_) { /* Audio is optional and may be blocked by the browser. */ }
}

function goTo(viewId, animate=true) {
  if (state.transitioning) return;
  const target = document.getElementById(viewId);
  if (!target) return;
  state.transitioning = true;
  const change = () => {
    views.forEach(v => v.classList.toggle("is-active",v.id===viewId));
    navButtons.forEach(b => b.classList.toggle("is-active",b.dataset.go===viewId));
    if (viewId==="credits") syncCredits();
    app.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  };
  if (animate) {
    curtain.classList.remove("animate");
    void curtain.offsetWidth;
    curtain.classList.add("animate");
    setTimeout(change,450);
    setTimeout(()=>state.transitioning=false,900);
  } else {
    change();
    state.transitioning=false;
  }
  playTone(viewId==="opening"?160:220,.12);
}

function renderRegistry() {
  const registry = document.getElementById("playerRegistry");
  registry.innerHTML = players.map((p,i)=>`
    <button class="player-card" type="button" data-player="${i}" style="--card-color:${p.color}">
      <span class="player-card-number">PLAYER ${p.number}</span>
      <h3>${p.name}</h3>
      <p>${p.topic}</p>
      <span class="card-action">VIEW PLAYER PROFILE →</span>
    </button>
  `).join("");
  registry.querySelectorAll("[data-player]").forEach(button=>{
    button.addEventListener("click",()=>{
      state.current=Number(button.dataset.player);
      beginPresentation(state.current,true);
    });
  });
}

function visualMarkup(player) {
  if (player.visual==="pyramid") {
    return '<div class="visual-ring" style="clip-path:polygon(50% 0,100% 100%,0 100%)"></div><div class="visual-ring"></div><div class="visual-ring"></div>';
  }
  if (player.visual==="formula") {
    return '<div class="visual-ring" style="inset:28%;border-radius:0;transform:rotate(45deg)"></div><div class="visual-ring" style="inset:38%;border-radius:0"></div><div class="visual-ring"></div>';
  }
  if (player.visual==="split") {
    return '<div class="visual-ring" style="inset:15% 55% 15% 15%;border-radius:0"></div><div class="visual-ring" style="inset:15% 15% 15% 55%;border-radius:0"></div><div class="visual-ring" style="inset:48% 10% 48% 10%;border-radius:0"></div>';
  }
  if (player.visual==="two") {
    return '<div class="visual-ring" style="inset:15% 52% 15% 15%;border-radius:0"></div><div class="visual-ring" style="inset:15% 15% 15% 52%;border-radius:0"></div><div class="visual-ring" style="inset:48% 10% 48% 10%;border-radius:0"></div>';
  }
  return '<div class="visual-ring"></div><div class="visual-ring"></div><div class="visual-ring"></div>';
}

function renderPlayer(index) {
  const p=players[index];
  document.getElementById("stagePlayer").textContent=`PLAYER ${p.number}`;
  document.getElementById("stageIndex").textContent=`${String(index+1).padStart(2,"0")} / 08`;
  document.getElementById("stageTopicLabel").textContent=p.topic;
  document.getElementById("presentationTitle").textContent=p.topic;
  document.getElementById("stageOpening").textContent=p.opening;
  document.getElementById("topicVisual").innerHTML=visualMarkup(p);
  document.getElementById("topicVisual").style.setProperty("--red",p.color);
  document.getElementById("stageDetails").innerHTML=p.points.map((point,i)=>`
    <div class="detail-card">
      <span class="detail-number">${String(i+1).padStart(2,"0")}</span>
      <h3>${point[0]}</h3>
      <p>${point[1]}</p>
    </div>
  `).join("");
  const example=document.getElementById("stageExample");
  example.innerHTML=`<strong>EXAMPLE</strong><br>${p.example}`;
  document.getElementById("stageTakeaway").textContent=p.takeaway;
  if (p.formula) {
    const formula=document.createElement("div");
    formula.className="formula";
    formula.textContent=p.formula;
    formula.style.cssText="grid-column:1/-1;padding:20px;border:1px solid #c58f59;color:#fff;text-align:center;font:800 clamp(19px,3vw,34px) 'Barlow Condensed';letter-spacing:1px";
    document.getElementById("stageDetails").appendChild(formula);
  }
  document.getElementById("previousPlayer").disabled=index===0;
  document.getElementById("previousPlayer").style.opacity=index===0?".35":"1";
  document.getElementById("nextPlayer").textContent=index===5?"ENTER FINAL ROUND →":index===7?"VIEW FINAL CREDITS →":"NEXT PLAYER →";
  document.title=`Player ${p.number} · ${p.name} · The Motivation Arena`;
  playTone(240+(index*18),.1);
}

function beginPresentation(index, fromRegistry=false) {
  if (state.transitioning) return;
  state.current=index;
  goTo("presentation",false);
  const p=players[index];
  introStage.classList.remove("is-hidden");
  playerStage.classList.add("is-hidden");
  document.getElementById("introNumber").textContent=p.number;
  document.getElementById("introName").textContent=p.name;
  document.getElementById("introTopic").textContent=p.topic;
  renderPlayer(index);
  introStage.setAttribute("aria-hidden","false");
  setTimeout(()=>{
    introStage.classList.add("is-hidden");
    playerStage.classList.remove("is-hidden");
    introStage.setAttribute("aria-hidden","true");
  },fromRegistry?2400:1900);
}

function syncCredits() {
  document.getElementById("creditsPlayers").innerHTML=players.map(p=>`<div><span>PLAYER ${p.number}</span>${p.name}</div>`).join("");
  document.querySelectorAll(".credit-host").forEach((node,i)=>{
    const host=document.querySelectorAll(".host-card h3")[i];
    node.textContent=host.textContent.trim()||"";
  });
}

function nextPlayer() {
  if (state.current===5) {
    goTo("final-round");
  } else if (state.current===7) {
    goTo("credits");
  } else {
    beginPresentation(state.current+1);
  }
}

function previousPlayer() {
  if (state.current===0) {
    goTo("players");
  } else {
    beginPresentation(state.current-1);
  }
}

function toggleSound() {
  state.soundEnabled=!state.soundEnabled;
  document.getElementById("soundToggle").setAttribute("aria-pressed",String(state.soundEnabled));
  document.getElementById("soundToggle").setAttribute("aria-label",state.soundEnabled?"Disable sound":"Enable sound");
  document.getElementById("soundLabel").textContent=state.soundEnabled?"SOUND ON":"SOUND OFF";
  if (state.soundEnabled) playTone(330,.15);
  showToast(state.soundEnabled?"SOUND ENABLED":"SOUND MUTED");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

document.querySelectorAll("[data-go]").forEach(button=>{
  button.addEventListener("click",()=>goTo(button.dataset.go));
});
document.getElementById("enterArena").addEventListener("click",()=>goTo("show"));
document.getElementById("beginShow").addEventListener("click",()=>beginPresentation(0));
document.getElementById("startFinalRound").addEventListener("click",()=>beginPresentation(6));
document.getElementById("nextPlayer").addEventListener("click",nextPlayer);
document.getElementById("previousPlayer").addEventListener("click",previousPlayer);
document.getElementById("registryReturn").addEventListener("click",()=>goTo("players"));
document.getElementById("restartShow").addEventListener("click",()=>{
  state.current=0;
  goTo("opening");
  document.title="The Motivation Arena";
});
document.getElementById("soundToggle").addEventListener("click",toggleSound);
document.getElementById("fullscreenToggle").addEventListener("click",toggleFullscreen);

document.addEventListener("keydown",event=>{
  if (event.key==="Escape" && document.fullscreenElement) document.exitFullscreen();
  if (event.key==="ArrowRight" && document.getElementById("presentation").classList.contains("is-active")) nextPlayer();
  if (event.key==="ArrowLeft" && document.getElementById("presentation").classList.contains("is-active")) previousPlayer();
});

renderRegistry();
syncCredits();
