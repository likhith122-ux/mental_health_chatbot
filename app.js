/* app.js
   Support-first chatbot:
   - First: chat & suggest exercises/coping tips
   - Track user response & severity
   - Only after repeated "not helped" or severe signals: ask for district and suggest doctors from DOCTORS (Karnataka)
   - Immediate-risk phrases show national helpline immediately
*/

/* ---------- Doctor DB (Karnataka district HQs) ---------- */
const DOCTORS = {
  bagalkot: [
    {name:"Dr. N. R. Mutalik", clinic:"Kerudi Hospital, Bagalkot", specialty:"General psychiatry"},
    {name:"Nirmal Hospital & De-addiction Centre", clinic:"Nirmal Hospital & De-addiction Centre, Bagalkot", specialty:"De-addiction & substance use"}
  ],
  ballari: [
    {name:"Dr. Sevanth Potluri", clinic:"Geeta Neuro Care", specialty:"Neurology + Psychiatry"},
    {name:"Dr. Nishanth M. Hulagi", clinic:"Private Clinic", specialty:"General psychiatry"}
  ],
  belagavi: [
    {name:"Dr. Chandrashekhar T. R.", clinic:"Abhaya Hospital", specialty:"General psychiatry"},
    {name:"Sumana Psychiatry Center", clinic:"Sumana Psychiatry Center, Belagavi", specialty:"Counselling & de-addiction"}
  ],
  bengalururural: [
    {name:"Apollo Clinic psychiatrists", clinic:"Apollo Clinic (Bengaluru Rural)", specialty:"General psychiatry"},
    {name:"DocGenie / Practo clinics", clinic:"Various clinics (DocGenie/Practo)", specialty:"General psychiatry"}
  ],
  bengaluruurban: [
    {name:"Dr. Shekhar P. Seshadri", clinic:"NIMHANS", specialty:"Child & Adolescent Psychiatry"},
    {name:"Dr. Harsha G. T.", clinic:"Rajajinagar Clinic", specialty:"General psychiatry"}
  ],
  bidar: [
    {name:"Dr. Abhijeet Patil", clinic:"Utage Neuro & Psychiatry Centre", specialty:"Neuropsychiatry / General psychiatry"},
    {name:"Psychiatry Unit", clinic:"Bidar District Hospital", specialty:"General psychiatry"}
  ],
  vijayapura: [
    {name:"Dr. S. P. Chaukimath", clinic:"Private Psychiatric Practice", specialty:"General psychiatry"},
    {name:"Nirmal Hospital & De-addiction Centre", clinic:"Nirmal Hospital & De-addiction Centre, Vijayapura", specialty:"De-addiction"}
  ],
  chamarajanagar: [
    {name:"Dr. Rajesh M. N.", clinic:"Private Psychiatric Practice", specialty:"General psychiatry"},
    {name:"G. Madegowda Superspeciality Hospital", clinic:"G. Madegowda Superspeciality Hospital", specialty:"Various psychiatric services"}
  ],
  chikkaballapur: [
    {name:"Dr. D. N. Kishore", clinic:"Private Clinic", specialty:"General psychiatry"},
    {name:"Psychiatry Unit", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  chikkamagaluru: [
    {name:"Dr. K. S. Vinay Kumar", clinic:"DMHP", specialty:"General psychiatry (DMHP)"},
    {name:"Dr. H. S. Ashwath Babu", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  chitradurga: [
    {name:"Dr. R. Manjunath", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Chandrashekhar Kambalimath", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  dakshinakannada: [
    {name:"Dr. Aniruddha Shetty", clinic:"DMHP (Mangaluru)", specialty:"General psychiatry"},
    {name:"Dr. Rathnakar", clinic:"DMHP (Mangaluru)", specialty:"Counselling & de-addiction"}
  ],
  dharwad: [
    {name:"Dr. Vaishali N. Hegde", clinic:"DMHP Dharwad", specialty:"General psychiatry"},
    {name:"Dr. Shashi Patil", clinic:"DMHP Dharwad", specialty:"General psychiatry"}
  ],
  gadag: [
    {name:"Dr. Shivanand B. Hatti", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Renuka Koravannavar", clinic:"DMHP", specialty:"General psychiatry"}
  ],
  kalaburagi: [
    {name:"Dr. Namdev Chawan", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. D. M. Srikanth", clinic:"DMHP", specialty:"General psychiatry"}
  ],
  hassan: [
    {name:"Dr. K. S. Suneetha", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. R. C. Venugopal", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  haveri: [
    {name:"Dr. B. Vijaya Kumar", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Chanabasayya Viraktamath", clinic:"DMHP", specialty:"General psychiatry"}
  ],
  kodagu: [
    {name:"Dr. Davin Linekar Karkada", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. N. Anand", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  kolar: [
    {name:"Dr. S. Pavana", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Shilpashri", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  mandya: [
    {name:"Dr. K. S. Gopal", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Pushpalatha", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  mysuru: [
    {name:"Dr. Arti Behl", clinic:"Apollo BGS Hospital", specialty:"General psychiatry / counselling / de-addiction"},
    {name:"Dr. Manjushree M. S.", clinic:"Apollo Clinic", specialty:"General psychiatry"}
  ],
  raichur: [
    {name:"Dr. Prakash K", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. R. Raghavendra", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  tumakuru: [
    {name:"Dr. Harshitha G. S.", clinic:"Sri Siddhartha Medical College", specialty:"General psychiatry"},
    {name:"DMHP Psychiatrist", clinic:"Tumakuru DMHP", specialty:"General psychiatry"}
  ],
  ramanagara: [
    {name:"Dr. Kavitha R.", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Psychiatry Unit", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  davanagere: [
    {name:"Dr. Gangam Sidda Reddy", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. P. D. Muralidhar", clinic:"DMHP", specialty:"General psychiatry"}
  ],
  uttarakannada: [
    {name:"Dr. V. S. Naik", clinic:"District Hospital, Karwar", specialty:"General psychiatry"},
    {name:"Dr. Harish S.", clinic:"DMHP", specialty:"General psychiatry"}
  ],
  yadgir: [
    {name:"Dr. Sharanappa", clinic:"DMHP", specialty:"General psychiatry"},
    {name:"Dr. Mahesh G.", clinic:"District Hospital", specialty:"General psychiatry"}
  ],
  national: [
    {name:"National Suicide Helpline (India)", clinic:"24/7 National Helpline", phone:"9152987821", specialty:"Crisis Hotline"},
    {name:"Emergency Services", clinic:"Emergency (Police/Ambulance)", phone:"112", specialty:"Emergency"}
  ]
};

/* ---------- Simple lexicons, stopwords & helper intents ---------- */
const STOP = new Set(['i','am','a','the','is','it','to','and','of','in','on','with','for','my','me','you','your','do','does','that','this','im','i\'m','cant','cannot']);
const POS = ['good','better','happy','relieved','ok','okay','fine','calm','relaxed'];
const NEG = ['sad','depressed','anxious','anxiety','stress','stressed','panic','suicide','hopeless','lonely'];

const SUPPORT_EXERCISES = [
  {id:'breathing', title:'4-6 Breathing', steps:[
    "Breathe in slowly for 4 seconds… (inhale) — 1…2…3…4",
    "Hold for 1-2 seconds.",
    "Breathe out slowly for 6 seconds… — 1…2…3…4…5…6",
    "Repeat this cycle 3 times and notice how your body feels."
  ]},
  {id:'grounding', title:'5-4-3-2-1 Grounding', steps:[
    "Name 5 things you can SEE around you.",
    "Name 4 things you can TOUCH.",
    "Name 3 things you can HEAR.",
    "Name 2 things you can SMELL.",
    "Name 1 thing you can TASTE (or sip water)."
  ]},
  {id:'stretch', title:'Quick Movement / Stretch', steps:[
    "Stand up and stretch your arms overhead slowly.",
    "Roll your shoulders gently 5 times each direction.",
    "Take a slow walk for 2–5 minutes and breathe deeply."
  ]},
  {id:'selfcare', title:'Micro Self-care', steps:[
    "Drink a glass of water.",
    "Step outside for 1–2 minutes of fresh air.",
    "Do one small pleasant activity (listen to a song, pet, or stretch)."
  ]}
];

/* ---------- UI refs & state ---------- */
const messagesEl = document.getElementById('messages');
const inputBox = document.getElementById('inputBox');
const sendBtn = document.getElementById('sendBtn');
const refreshBtn = document.getElementById('refreshBtn');
const saveBtn = document.getElementById('saveBtn');
const aboutLink = document.getElementById('aboutLink');
const aboutModal = document.getElementById('aboutModal');
const closeAboutBtn = document.getElementById('closeAboutBtn');

let conversation = [];
let userDistrict = null;        // only requested when escalation happens
let supportAttempts = 0;        // counts how many times user said "not helped" or similar
let escalated = false;          // whether bot asked to escalate
let lastExerciseOffered = null; // id
let lastContactsText = null;
let waitingSavePrompt = false;  // <-- single declaration only

/* ---------- Start conversation: ask how they feel ---------- */
window.addEventListener('DOMContentLoaded', ()=> {
  addBotMessage("Hello — I'm here to listen. How are you feeling right now? You can write anything — I will suggest short exercises and coping tips first.");
});

/* ---------- Events ---------- */
sendBtn.addEventListener('click', ()=> { const t = inputBox.value.trim(); if(t) handleUserMessage(t); });
inputBox.addEventListener('keydown', (e)=> { if(e.key === 'Enter'){ e.preventDefault(); const t = inputBox.value.trim(); if(t) handleUserMessage(t); }});
refreshBtn.addEventListener('click', ()=> { if(confirm('Reset conversation?')) location.reload(); });
saveBtn.addEventListener('click', downloadChat);
aboutLink.addEventListener('click', (e)=>{ e.preventDefault(); showAbout(); });
closeAboutBtn && closeAboutBtn.addEventListener('click', closeAbout);
window.quick = (t) => { inputBox.value = t; handleUserMessage(t); };

/* ---------- Main handler ---------- */
function handleUserMessage(textRaw){
  const text = (textRaw||'').trim();
  appendMessage(text,'user');
  inputBox.value = '';

  // immediate urgent check (suicide/harm) — show helpline immediately and ask if they'd like emergency contacts
  if(urgentCheck(text)) return;

  // If we are waiting to download saved contacts: handle that simple flow
  if(waitingSavePrompt){
    waitingSavePrompt = false;
    if(text.toLowerCase().startsWith('y')) {
      saveLastContacts();
    } else {
      addBotMessage("Okay — contacts won't be saved. If you need them later, ask 'I need a doctor'.");
    }
    return;
  }

  // If user previously asked for doctors and we have asked for district, capture district now
  if(escalated && !userDistrict && shouldAskDistrict()){
    const key = normalizeDistrict(text);
    if(key){
      userDistrict = key;
      addBotMessage(`Thanks — recorded district as: ${displayNameFor(userDistrict)}. Here are suggested clinicians for your reported concern:`);
      showDoctorsForLastIssue();
    } else {
      addBotMessage("Sorry, I couldn't identify that district. Please type district HQ name exactly (e.g., Mysuru, Bagalkot, Belagavi).");
    }
    return;
  }

  // Normal supportive flow
  const tag = detectSymptom(text);
  if(tag === 'unknown'){
    // user may be giving a status update like "Not helped" or "Still not well"
    if(userSaysNotHelped(text)){
      supportAttempts++;
      if(supportAttempts >= 2){
        // escalate: offer doctor suggestion only after offering more self-help and confirming user still not improved
        escalateToOfferDoctors("I hear you — I'm sorry the exercises didn't help enough.");
      } else {
        // offer a different exercise or coping tip
        suggestAnotherExercise();
      }
      return;
    }
    // if user asks directly for doctor early: we still try to encourage support first
    if(text.toLowerCase().includes('doctor') || text.toLowerCase().includes('psychiatrist') || text.toLowerCase().includes('therapist')){
      addBotMessage("I can suggest doctors, but first would you like to try a short grounding or breathing exercise? Many people find it helps a little right away.");
      offerExerciseButtons();
      return;
    }
    // fallback supportive prompt
    addBotMessage("Thanks for sharing. Could you tell me a bit more (what's the main feeling — anxious, sad, panic, trouble sleeping)?");
    return;
  }

  // If tag found (anxiety, depression, panic, sleep, deaddiction)
  // Offer tailored exercise & coping tips first
  addBotMessage(supportIntroTextFor(tag));
  offerExerciseButtons(tag);
}

/* ---------- Detect symptom from text ---------- */
function detectSymptom(text){
  if(!text) return 'unknown';
  const t = text.toLowerCase();
  // immediate severe
  if(t.includes('suicide') || t.includes('kill myself') || t.includes('end my life') || t.includes('want to die')) return 'suicide';
  if(t.includes('panic') || t.includes('panic attack') || t.includes('hypervent')) return 'panic';
  if(t.includes('anx') || t.includes('worry') || t.includes('nervous')) return 'anxiety';
  if(t.includes('depress') || t.includes('hopeless') || t.includes('no interest') || t.includes('feeling low')) return 'depression';
  if(t.includes('sleep') || t.includes('insomnia') || t.includes('cant sleep')) return 'sleep';
  if(t.includes('addict') || t.includes('de-add') || t.includes('alcohol') || t.includes('drug')) return 'deaddiction';
  // check short status replies
  if(t.includes('better') || t.includes('ok') || t.includes('improved')) return 'improved';
  if(t.includes('not') && (t.includes('help') || t.includes('better') || t.includes('well') || t.includes('improve'))) return 'nothelped';
  return 'unknown';
}

/* ---------- Offer & run exercises ---------- */
function supportIntroTextFor(tag){
  if(tag==='anxiety') return "I hear anxiety — let's try a short grounding or breathing exercise that often gives quick relief.";
  if(tag==='depression') return "I hear low mood — small, gentle activities and short routines can help. Let's try a micro self-care or grounding step.";
  if(tag==='panic') return "Panic feels frightening. If you can, sit and try a slow breathing exercise with me. If physical symptoms are severe call emergency services.";
  if(tag==='sleep') return "Sleep trouble — I'll offer a short relaxation step you can try tonight.";
  if(tag==='deaddiction') return "Substance use concerns — I can offer coping ideas and support options, and if you'd like, clinicians too.";
  return "Okay — here are a few short exercises you can try right now.";
}

function offerExerciseButtons(tag){
  const container = document.createElement('div');
  container.style.display='flex';
  container.style.gap='8px';
  container.style.marginTop='8px';
  // give up to 3 helpful options
  const exs = SUPPORT_EXERCISES.slice(0,3);
  exs.forEach(e=>{
    const b = document.createElement('button');
    b.className='secondary';
    b.textContent = e.title;
    b.onclick = ()=> {
      lastExerciseOffered = e.id;
      runExercise(e);
      container.remove();
    };
    container.appendChild(b);
  });
  // also add "Coping tips" and "Not helped"
  const tips = document.createElement('button');
  tips.className='secondary';
  tips.textContent = 'Coping tips';
  tips.onclick = ()=> { container.remove(); showCopingTips(); };
  container.appendChild(tips);

  const noth = document.createElement('button');
  noth.className='secondary';
  noth.textContent = "Didn't help";
  noth.onclick = ()=> { container.remove(); userSaidNotHelpedFlow(); };
  container.appendChild(noth);

  messagesEl.appendChild(container);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function runExercise(ex){
  addBotMessage(`Starting exercise: ${ex.title}\n\nFollow these steps:`);
  let i=0;
  const intv = setInterval(()=>{
    if(i < ex.steps.length){
      addBotMessage(ex.steps[i]);
      i++;
    } else {
      clearInterval(intv);
      addBotMessage("Done. How do you feel now? (Reply 'better' / 'a little better' / 'not yet')");
    }
  }, 2600);
}

function showCopingTips(){
  const tips = [
    "Try 5–10 deep belly breaths (in 4s, out 6s).",
    "Drink a glass of water and step outside for a minute.",
    "Write one small thing you can do now (stretch, call someone).",
    "Use grounding: name 5 things you see, 4 you can touch, 3 you hear."
  ];
  addBotMessage("Here are quick coping tips:\n\n" + tips.map((t,i)=>`${i+1}. ${t}`).join("\n"));
  addBotMessage("If you try one, tell me if you felt even a little better — or say 'not helped' if it didn't.");
}

/* ---------- When user says not helped ---------- */
function userSaysNotHelped(text){
  const t = (text||'').toLowerCase();
  const phrases = ['not helped','not enough','didn\'t help','still not','still bad','not better','didnt help','no improvement','nothing changed','no change','worse','not yet'];
  return phrases.some(p => t.includes(p));
}
function userSaidNotHelpedFlow(){
  supportAttempts++;
  if(supportAttempts < 2){
    addBotMessage("I'm sorry it didn't help. Let's try a different short exercise — try this next.");
    suggestAnotherExercise();
  } else {
    escalateToOfferDoctors("I hear that things are still difficult — I'm sorry. If you'd like, I can suggest clinicians who specialize in this in your area. Would you like that? (yes/no)");
  }
}
function suggestAnotherExercise(){
  // pick a different exercise than lastExerciseOffered
  const next = SUPPORT_EXERCISES.find(e => e.id !== lastExerciseOffered) || SUPPORT_EXERCISES[0];
  lastExerciseOffered = next.id;
  addBotMessage(`Let's try: ${next.title}`);
  runExercise(next);
}

/* ---------- Escalation: offer doctors only after support attempts or high severity ---------- */
function escalateToOfferDoctors(prompt){
  escalated = true;
  addBotMessage(prompt);
  // present Yes / No buttons
  const row = document.createElement('div');
  row.style.display='flex'; row.style.gap='8px'; row.style.marginTop='8px';
  const yes = document.createElement('button'); yes.className='secondary'; yes.textContent='Yes, please';
  const no = document.createElement('button'); no.className='secondary'; no.textContent='No, not now';
  yes.onclick = ()=> {
    row.remove();
    addBotMessage("Okay — to suggest local clinicians I need your district/city (e.g., Mysuru, Bagalkot). Please type it now.");
    // now we'll ask for district next
  };
  no.onclick = ()=> { row.remove(); addBotMessage("Okay — I won't suggest doctors now. If you change your mind, say 'I need a doctor' or 'suggest doctors' later."); escalated=false; supportAttempts=0; };
  row.appendChild(yes); row.appendChild(no);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

/* ---------- When user gives district after escalation: show doctors ---------- */
function shouldAskDistrict(){
  // we consider asking district if escalated and userDistrict isn't set
  return escalated && !userDistrict;
}

function showDoctorsForLastIssue(){
  // For simplicity, we try to detect symptom from recent messages; if none, show all district psychiatrists
  const lastSymptom = inferRecentSymptom() || 'general';
  const cityKey = userDistrict;
  const cityArray = DOCTORS[cityKey];
  if(!cityArray || cityArray.length===0){
    addBotMessage("I don't have clinician details for your district in this list. Showing national helpline & emergency contacts instead.");
    showNationalHelpline();
    return;
  }
  // Format list
  let text = `Clinicians in ${displayNameFor(cityKey)} (suggested for ${lastSymptom}):\n\n`;
  cityArray.forEach(d=>{
    text += `• ${d.name} — ${d.specialty}\n  ${d.clinic}${d.phone? ' • ' + d.phone: ''}\n\n`;
  });
  text += "Please verify details before contacting. Type 'save' to download these contacts or 'no' to skip.";
  addBotMessage(text);
  // store last contacts text for save feature
  lastContactsText = text;
  waitingSavePrompt = true;
}

/* ---------- Infer recent symptom from conversation (look back messages) ---------- */
function inferRecentSymptom(){
  for(let i = conversation.length - 1; i >= 0; i--){
    const m = conversation[i];
    if(m.from==='user'){
      const tag = detectSymptom(m.text);
      if(tag && tag !== 'unknown' && tag !== 'improved' && tag !== 'nothelped') return tag;
    }
  }
  return null;
}

/* ---------- National helpline ---------- */
function showNationalHelpline(){
  const list = DOCTORS['national'] || [];
  let text = "National / Emergency contacts:\n\n";
  list.forEach(d => { text += `• ${d.name} — ${d.specialty}\n  ${d.clinic}${d.phone? ' • ' + d.phone: ''}\n\n`; });
  addBotMessage(text);
}

/* ---------- Detect urgent phrases ---------- */
function urgentCheck(text){
  const t = text.toLowerCase();
  const urgentWords = ['suicide','kill myself','end my life','want to die','i will die','hurt myself'];
  for(const w of urgentWords){
    if(t.includes(w)){
      addBotMessage("I detect you may be at immediate risk. If you are in danger, please call emergency services (112) now. Here are crisis contacts:");
      showNationalHelpline();
      return true;
    }
  }
  return false;
}

/* ---------- District normalization & mapping ---------- */
function normalizeDistrict(input){
  if(!input) return null;
  const t = input.toLowerCase().trim();
  const mapping = {
    'bagalkot':'bagalkot','bagalkote':'bagalkot',
    'ballari':'ballari','bellary':'ballari',
    'belagavi':'belagavi','belgaum':'belagavi',
    'bengaluru rural':'bengalururural',
    'bengaluru urban':'bengaluruurban','bengaluru':'bengaluruurban','bangalore':'bengaluruurban',
    'bidar':'bidar',
    'vijayapura':'vijayapura','bijapur':'vijayapura',
    'chamarajanagar':'chamarajanagar',
    'chikkaballapur':'chikkaballapur','chikkaballapura':'chikkaballapur',
    'chikkamagaluru':'chikkamagaluru','chikmagalur':'chikkamagaluru',
    'chitradurga':'chitradurga',
    'dakshina kannada':'dakshinakannada','mangaluru':'dakshinakannada','mangalore':'dakshinakannada',
    'dharwad':'dharwad','hubli':'dharwad','hubballi':'dharwad',
    'gadag':'gadag',
    'kalaburagi':'kalaburagi','gulbarga':'kalaburagi',
    'hassan':'hassan',
    'haveri':'haveri',
    'kodagu':'kodagu','madikeri':'kodagu',
    'kolar':'kolar',
    'mandya':'mandya',
    'mysuru':'mysuru','mysore':'mysuru',
    'raichur':'raichur',
    'tumakuru':'tumakuru','tumkur':'tumakuru',
    'ramanagara':'ramanagara',
    'davanagere':'davanagere',
    'uttara kannada':'uttarakannada','karwar':'uttarakannada',
    'yadgir':'yadgir'
  };
  for(const k in mapping){
    if(t.includes(k)) return mapping[k];
  }
  const token = t.split(/\s+/)[0];
  if(mapping[token]) return mapping[token];
  return null;
}
function displayNameFor(key){
  if(!key) return '';
  const pretty = { bengalururural:'Bengaluru Rural', bengaluruurban:'Bengaluru Urban', dakshinakannada:'Dakshina Kannada', uttarakannada:'Uttara Kannada' };
  return pretty[key] || capitalize(key);
}

/* ---------- Save contacts & reset ---------- */
function saveLastContacts(){
  if(!lastContactsText) { addBotMessage("No contacts found to save."); return; }
  const blob = new Blob([lastContactsText], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'contacts.txt'; a.click(); URL.revokeObjectURL(url);
  addBotMessage("Contacts downloaded as contacts.txt. Verify details before use.");
}

function downloadChat(){
  const nodes = Array.from(messagesEl.querySelectorAll('.message'));
  const text = nodes.map(n => n.innerText.replace(/\u2028/g,'\n')).join("\n\n");
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'chat_log.txt'; a.click(); URL.revokeObjectURL(url);
}

/* ---------- Utilities & UI ---------- */
function appendMessage(text, who='bot', sentimentClass=''){
  const wrapper = document.createElement('div');
  wrapper.className = 'message ' + (who==='user' ? 'msg-user' : 'msg-bot');
  if(sentimentClass) wrapper.classList.add(sentimentClass);
  wrapper.innerHTML = `<div>${escapeHtml(text)}</div><div class="meta">${who==='user' ? 'You' : 'Therapist Bot'} • ${new Date().toLocaleTimeString()}</div>`;
  messagesEl.appendChild(wrapper);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  conversation.push({from:who, text});
}
function addBotMessage(t){ appendMessage(t,'bot'); }
function addUserMessage(t){ appendMessage(t,'user'); }
function addBotTyping(){ const t = document.createElement('div'); t.className='message msg-bot typing-bubble'; t.id='typingBubble'; t.innerHTML=`<div class="typing" aria-hidden="true"></div><div class="meta">Therapist Bot • typing…</div>`; messagesEl.appendChild(t); messagesEl.scrollTop = messagesEl.scrollHeight; }
function removeBotTyping(){ const t = document.getElementById('typingBubble'); if(t) t.remove(); }
function sample(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function capitalize(s){ if(!s) return s; return s.charAt(0).toUpperCase() + s.slice(1); }
function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; }); }

/* ---------- Symptom detection helper ---------- */
function detectSymptomQuick(text){
  if(!text) return null;
  const t = text.toLowerCase();
  if(t.includes('anx')||t.includes('worry')||t.includes('nerv')) return 'anxiety';
  if(t.includes('depress')||t.includes('hopeless')||t.includes('sad')) return 'depression';
  if(t.includes('panic')) return 'panic';
  if(t.includes('sleep')||t.includes('insomnia')) return 'sleep';
  if(t.includes('addict')||t.includes('drug')||t.includes('alcohol')) return 'deaddiction';
  return null;
}

/* wrapper for detectSymptom used earlier */
function detectSymptom(text){ return detectSymptomQuick(text); }

/* ---------- Modal about ---------- */
function showAbout(){ if(aboutModal) aboutModal.style.display='flex'; }
function closeAbout(){ if(aboutModal) aboutModal.style.display='none'; }

/* ---------- small interception: when bot asks to save contacts, set flag ---------- */
(function patchAppend(){
  const orig = appendMessage;
  appendMessage = function(text, who='bot', sentimentClass=''){
    orig(text, who, sentimentClass);
    if(who==='bot' && text.toLowerCase().includes("type 'save'")) waitingSavePrompt = true;
    if(who==='bot' && text.toLowerCase().includes('contacts downloaded')) waitingSavePrompt = false;
  };
})();

/* End of script */




