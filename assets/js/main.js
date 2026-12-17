var ICONS = {
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
  book:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1z"/><path d="M5 19a1 1 0 0 1 1-1h13M9 8h6M9 11h4"/>',
  percent:'<path d="M18 5L6 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  receipt:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6"/>',
  people:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.7 2.4 2.2 2.7 4.7"/>',
  shield:'<path d="M12 3l7 2.6v5.2c0 4.8-3 8.4-7 10.2-4-1.8-7-5.4-7-10.2V5.6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  office:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6M12 17v4M7 9.5h6M7 13h4"/>'
};

var SERVICES = [
  {id:"business-setup", icon:"building", title:"Business Setup",
   text:"Start your company in Bangladesh the right way. From RJSC incorporation, trade licence, TIN and VAT/BIN registration to bank account support, we make the launch smooth and compliant.",
   items:["Private limited company registration (RJSC)","Trade licence & company TIN","VAT / BIN registration","Memorandum & articles preparation","Bank account opening support"]},
  {id:"financial-advisory", icon:"chart", title:"Financial Advisory",
   text:"Make decisions with clear numbers. Budgeting, forecasting and practical financial planning that strengthen your business and support steady, sustainable growth.",
   items:["Budgeting & cash-flow planning","Financial forecasting","Cost and profitability review","Business plans for banks & investors","Growth and expansion advice"]},
  {id:"accounting", icon:"book", title:"Client Accounting Services",
   text:"Stay on top of your numbers with accurate, timely records. We manage bookkeeping and reporting so your business stays audit-ready all year.",
   items:["Monthly bookkeeping","Bank reconciliation","Management & financial reports","Year-end accounts preparation","Audit support and coordination"]},
  {id:"tax", icon:"percent", title:"Tax",
   text:"Simplify tax compliance in Bangladesh. We handle tax planning, NBR filings and returns, helping you pay what is due — and avoid penalties.",
   items:["Company & personal tax returns","e-TIN registration","Withholding tax (TDS) support","Tax planning and advice","NBR notices and assessments"]},
  {id:"vat", icon:"receipt", title:"VAT",
   text:"Handle VAT in Bangladesh with ease. Registration, regular returns and proper registers, kept compliant with NBR rules so operations run smoothly.",
   items:["VAT / BIN registration","Monthly VAT returns","Mushak forms & registers","VAT refund and adjustment support","VAT audit assistance"]},
  {id:"employment", icon:"people", title:"Employment Solution",
   text:"Manage your team without the admin burden. Payroll, HR documentation and labour-law compliance, kept aligned with the Bangladesh Labour Act.",
   items:["Monthly payroll & salary sheets","Appointment letters & HR files","Provident fund & gratuity guidance","Labour law compliance","Employer support for remote teams"]},
  {id:"corporate-secretarial", icon:"shield", title:"Corporate Secretarial",
   text:"Keep your company governance streamlined and compliant — board papers, statutory filings and RJSC submissions, all on schedule.",
   items:["Annual returns to RJSC","Board resolutions & minutes","Share transfer & director changes","Statutory registers","Company amendments"]},
  {id:"virtual-office", icon:"office", title:"Virtual Office",
   text:"Build a credible presence in Bangladesh without renting a full office — a professional business address and document handling for your company.",
   items:["Professional business address","Mail & document handling","Registered office support","Record and book storage","Meeting coordination"]}
];

var grid = document.getElementById("serviceGrid");
SERVICES.forEach(function(s, index){
  var card = document.createElement("article");
  var number = String(index + 1).padStart(2, "0");
  card.className = "service";
  card.id = s.id;
  card.innerHTML =
    '<div class="service-top"><span class="service-number">'+number+'</span>' +
    '<span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[s.icon]+'</svg></span></div>' +
    "<h3>"+s.title+"</h3><p>"+s.text+"</p>" +
    "<ul>"+s.items.map(function(i){return "<li>"+i+"</li>"}).join("")+"</ul>" +
    '<div class="more"><button type="button" aria-expanded="false">Read More <span aria-hidden="true">+</span></button></div>';
  var btn = card.querySelector("button");
  btn.addEventListener("click", function(){
    var open = card.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.innerHTML = open ? 'Show Less <span aria-hidden="true">−</span>' : 'Read More <span aria-hidden="true">+</span>';
  });
  grid.appendChild(card);
});

var sel = document.getElementById("serviceSelect");
SERVICES.forEach(function(s){
  var o = document.createElement("option");
  o.textContent = s.title;
  sel.appendChild(o);
});
var other = document.createElement("option");
other.textContent = "Not sure — please advise";
sel.appendChild(other);

document.getElementById("footServices").innerHTML =
  SERVICES.slice(0,6).map(function(s){return '<a href="#'+s.id+'">'+s.title+"</a>"}).join("");

document.getElementById("year").textContent = new Date().getFullYear();

var burger = document.getElementById("burger"), nav = document.getElementById("nav");
burger.addEventListener("click", function(){
  var open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.addEventListener("click", function(e){
  if(e.target.tagName === "A"){
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded","false");
    burger.setAttribute("aria-label","Open menu");
  }
});

document.getElementById("enquiry").addEventListener("submit", function(e){
  e.preventDefault();
  var f = new FormData(e.target);
  var lines = ["Free consultation enquiry — salamabdus.com", ""];
  lines.push("Name: " + (f.get("name") || ""));
  if(f.get("business")) lines.push("Business: " + f.get("business"));
  if(f.get("phone")) lines.push("Phone / WhatsApp: " + f.get("phone"));
  lines.push("Service needed: " + f.get("service"));
  if(f.get("message")){ lines.push(""); lines.push(f.get("message")); }
  document.getElementById("outText").textContent = lines.join("\n");
  document.getElementById("out").classList.add("show");
  document.getElementById("copyNote").textContent = "Copy this message and send it to us — we will reply with the next steps.";
  document.getElementById("out").scrollIntoView({behavior:"smooth", block:"nearest"});
});

document.getElementById("copyBtn").addEventListener("click", function(){
  var text = document.getElementById("outText").textContent;
  function done(){ document.getElementById("copyNote").textContent = "Copied. Paste it into WhatsApp or email and send it to us."; }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try{ document.execCommand("copy"); done(); }catch(err){}
    ta.remove();
  }
});
