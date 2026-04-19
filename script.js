let score = 0;
let current = 0;
let timer;

const scenarios = [

/* 🔴 DECEPTIVE / HIGH RISK */
{
text: "WhatsApp: 'Hey I changed my number, this is my new one. Need urgent money.'",
correct: "question", explanation: "Impersonation risk.", difficulty: 4, type: "whatsapp"
},
{
text: "Email: 'Your college account needs verification. Login now.'",
correct: "question", explanation: "Possible phishing.", difficulty: 5, type: "email"
},
{
text: "Alert: 'Account blocked in 2 mins. Enter OTP now!'",
correct: "reject", explanation: "Urgency scam.", difficulty: 5, type: "alert"
},
{
text: "Friend sends: 'Is this you in this video?' (link)",
correct: "question", explanation: "Curiosity bait.", difficulty: 4, type: "whatsapp"
},
{
text: "Caller knows your name + college and asks for OTP.",
correct: "reject", explanation: "Data leak exploitation.", difficulty: 5, type: "alert"
},
{
text: "Job offer asks for small processing fee.",
correct: "reject", explanation: "Fake job scam.", difficulty: 4, type: "email"
},
{
text: "QR code at shop looks slightly tampered.",
correct: "question", explanation: "Verify before paying.", difficulty: 5, type: "alert"
},
{
text: "Message: 'Your photos leaked, click link now.'",
correct: "reject", explanation: "Fear-based trap.", difficulty: 5, type: "alert"
},

/* 🟡 MIXED / REALISTIC */
{
text: "Delivery guy calls after you ordered food.",
correct: "trust", explanation: "Matches your action.", difficulty: 2, type: "normal"
},
{
text: "Friend’s friend asks money for emergency.",
correct: "question", explanation: "Verify identity.", difficulty: 3, type: "normal"
},
{
text: "Charity asks donation without proof.",
correct: "question", explanation: "Check authenticity.", difficulty: 3, type: "normal"
},
{
text: "Coworker asks login credentials urgently.",
correct: "reject", explanation: "Never share credentials.", difficulty: 3, type: "normal"
},
{
text: "Investment opportunity with guaranteed returns.",
correct: "reject", explanation: "Too good to be true.", difficulty: 4, type: "normal"
},

/* 🟢 SAFE / TRUST CASES */
{
text: "You reset password and receive OTP.",
correct: "trust", explanation: "Expected action.", difficulty: 2, type: "normal"
},
{
text: "Close friend calls from known number.",
correct: "trust", explanation: "Verified identity.", difficulty: 2, type: "normal"
},
{
text: "Teacher asks in person for notes.",
correct: "trust", explanation: "Direct safe interaction.", difficulty: 1, type: "normal"
},
{
text: "You log into official website you searched yourself.",
correct: "trust", explanation: "Safe navigation.", difficulty: 2, type: "normal"
},

/* 🔥 MORE ADVANCED */
{
text: "Email looks exactly like bank site but link is slightly off.",
correct: "question", explanation: "Check URL carefully.", difficulty: 5, type: "email"
},
{
text: "Someone shows fake payment screenshot and asks money.",
correct: "question", explanation: "Proof can be faked.", difficulty: 5, type: "alert"
},
{
text: "Unknown person asks small help with emotional story.",
correct: "question", explanation: "Emotional manipulation.", difficulty: 4, type: "normal"
},
{
text: "App asks login again unexpectedly.",
correct: "question", explanation: "Could be phishing.", difficulty: 3, type: "normal"
},
{
text: "You scan QR code after confirming amount yourself.",
correct: "trust", explanation: "Verified context.", difficulty: 2, type: "normal"
},

/* EXTRA TO CROSS 30 */
{
text: "Message from senior asking to join private group link.",
correct: "question", explanation: "Verify before joining.", difficulty: 4, type: "whatsapp"
},
{
text: "Caller claims police case unless you pay immediately.",
correct: "reject", explanation: "Fear tactic.", difficulty: 5, type: "alert"
},
{
text: "Refund message asks for bank details.",
correct: "question", explanation: "Sensitive info risk.", difficulty: 4, type: "email"
},
{
text: "Known app sends transaction confirmation you initiated.",
correct: "trust", explanation: "Expected.", difficulty: 2, type: "normal"
}

];

// RANDOMIZE
scenarios.sort(() => Math.random() - 0.5);

function startGame(){
document.getElementById("startScreen").style.display="none";
document.getElementById("gameScreen").style.display="flex";
loadScenario();
}

function loadScenario(){
let s = scenarios[current];
let box = document.getElementById("scenarioBox");

box.className = "card " + s.type;
box.innerText = s.text;

if(s.difficulty >=4){
startTimer();
}
}

function startTimer(){
let t = 6;
document.getElementById("timer").innerText="Time: "+t;

timer = setInterval(()=>{
t--;
document.getElementById("timer").innerText="Time: "+t;

if(t<=0){
clearInterval(timer);
score -=5;
next();
}
},1000);
}

function choose(option){
clearInterval(timer);
let s = scenarios[current];

if(option===s.correct){
score += 10 + s.difficulty*2;
document.body.style.background="#001a0f";
}else{
score -=10;
document.body.style.background="#1a0000";
}

document.getElementById("feedback").innerText=s.explanation;
document.getElementById("score").innerText="Score: "+score;

setTimeout(()=>{
document.body.style.background="black";
next();
},1500);
}

function next(){
current++;
document.getElementById("timer").innerText="";
document.getElementById("feedback").innerText="";

if(current<scenarios.length){
loadScenario();
}else{
showResult();
}
}

function showResult(){
let level;

if(score>=150) level="Highly Resistant";
else if(score>=80) level="Moderate Risk";
else level="High Risk";

document.querySelector(".game-box").innerHTML=`
<h2>Psychological Profile</h2>
<p>Score: ${score}</p>
<h3>${level}</h3>
<p>Your decisions reflect how you handle trust under uncertainty.</p>
`;
}