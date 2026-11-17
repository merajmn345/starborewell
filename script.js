
/* ===== EDIT THESE FIVE LINES ===== */
const BUSINESS = "Star Borewell.";
const PHONE    = "917903080692";          // country code 91 + number, no + or spaces
const TOWNS    = ["Ranchi","Namkum","Ormanjhi","Kanke","Bundu","Ratu","Angara","Tamar"];
const SERVICE_AREA = "Ranchi, Jharkhand";
const WA_MESSAGE = { en:"Hello, I need a borewell quote.", hi:"नमस्ते, मुझे बोरवेल का रेट जानना है।" };
/* ================================= */

const T = {
  en:{h1:"Borewell drilling in Ranchi and 40 km around",sub:"Water survey, drilling, pump fitting and repair. Call or message us and we will visit your site.",call:"Call now",wa:"WhatsApp us",
    hServ:"What we do",s1:"Borewell drilling",s1d:"Drilling to the depth your land needs.",s2:"Water survey",s2d:"We check the site before drilling, so you do not waste money.",s3:"Motor and pump",s3d:"Fitting, replacing and servicing submersible pumps.",s4:"Flushing and repair",s4d:"Bring a weak or silted borewell back to life.",
    hHow:"How it works",p1:"Call or WhatsApp us with your location.",p2:"We visit, check the site and give a clear price.",p3:"We drill, fit the pipe and test the water.",
    hArea:"Where we work",areaP:"Ranchi city and every town within about 40 km. Not sure if we reach you? Just ask.",hWork:"Our work",ph:"Add a photo here",btn:"हिंदी",
    hQ:"Get a quick quote",qP:"Tap what you need. WhatsApp opens with your message ready.",qA:"What do you need?",n1:"New borewell",n2:"Motor and pump",n3:"Flushing or repair",qB:"It is for",u1:"Home",u2:"Farm",u3:"Factory or business",qGo:"Send on WhatsApp",
    hFaq:"Common questions",f1q:"How deep will you drill?",f1a:"It depends on your area and the water level. We check the site first and tell you before we start.",f2q:"How much will it cost?",f2a:"The price depends on depth and soil. After the site visit, you get a clear price with no surprises.",f3q:"Do you work outside Ranchi city?",f3a:"Yes, we cover towns within about 40 km of Ranchi. Message us your location to confirm."},
  hi:{h1:"रांची और 40 किमी के आसपास बोरवेल ड्रिलिंग",sub:"पानी की जाँच, ड्रिलिंग, पंप फिटिंग और मरम्मत। हमें कॉल या मैसेज करें, हम आपकी साइट पर आएंगे।",call:"अभी कॉल करें",wa:"व्हाट्सऐप करें",
    hServ:"हमारी सेवाएँ",s1:"बोरवेल ड्रिलिंग",s1d:"आपकी ज़मीन की ज़रूरत के हिसाब से गहराई तक ड्रिलिंग।",s2:"पानी की जाँच",s2d:"ड्रिलिंग से पहले साइट देखते हैं, ताकि आपका पैसा बेकार न जाए।",s3:"मोटर और पंप",s3d:"सबमर्सिबल पंप लगाना, बदलना और सर्विस करना।",s4:"फ्लशिंग और मरम्मत",s4d:"कमज़ोर या गाद भरे बोरवेल को फिर से चालू करें।",
    hHow:"काम कैसे होता है",p1:"अपनी लोकेशन के साथ हमें कॉल या व्हाट्सऐप करें।",p2:"हम साइट देखकर साफ़ रेट बताते हैं।",p3:"हम ड्रिलिंग, पाइप फिटिंग और पानी की टेस्टिंग करते हैं।",
    hArea:"हम कहाँ काम करते हैं",areaP:"रांची शहर और लगभग 40 किमी के भीतर हर कस्बा। पक्का नहीं है? बस पूछ लीजिए।",hWork:"हमारा काम",ph:"यहाँ फोटो लगाएँ",btn:"English",
    hQ:"जल्दी रेट पूछें",qP:"अपनी ज़रूरत चुनें। व्हाट्सऐप में आपका मैसेज तैयार मिलेगा।",qA:"आपको क्या चाहिए?",n1:"नया बोरवेल",n2:"मोटर और पंप",n3:"फ्लशिंग या मरम्मत",qB:"यह किसके लिए है",u1:"घर",u2:"खेत",u3:"फैक्ट्री या दुकान",qGo:"व्हाट्सऐप पर भेजें",
    hFaq:"आम सवाल",f1q:"कितनी गहराई तक ड्रिलिंग होगी?",f1a:"यह आपके इलाके और पानी के लेवल पर निर्भर है। हम पहले साइट देखते हैं और शुरू करने से पहले बता देते हैं।",f2q:"कितना खर्च आएगा?",f2a:"रेट गहराई और मिट्टी पर निर्भर है। साइट देखने के बाद आपको साफ़ रेट मिलता है, कोई छुपा खर्च नहीं।",f3q:"क्या आप रांची शहर के बाहर भी काम करते हैं?",f3a:"हाँ, रांची से लगभग 40 किमी के कस्बों में हम काम करते हैं। पक्का करने के लिए अपनी लोकेशन भेजें।"}
};

let lang = "en";
const $ = s => document.querySelectorAll(s);

function setLinks(){
  $("[data-call]").forEach(a => a.href = "tel:+" + PHONE);
  if (typeof updateQuote === "function") updateQuote();
  $("[data-wa]").forEach(a => a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(WA_MESSAGE[lang]));
}
function render(){
  $("[data-t]").forEach(el => { const v = T[lang][el.dataset.t]; if (v) el.textContent = v; });
  document.getElementById("langBtn").textContent = T[lang].btn;
  document.documentElement.lang = lang;
  setLinks();
}
document.getElementById("brand").textContent = BUSINESS;
document.getElementById("towns").innerHTML = TOWNS.map(t => "<li>" + t + "</li>").join("");
document.getElementById("foot").textContent = BUSINESS + " · " + SERVICE_AREA;
document.getElementById("langBtn").addEventListener("click", () => { lang = lang === "en" ? "hi" : "en"; render(); });

/* depth marker follows scroll, like a drill going down */
const dot = document.getElementById("dot"), hero = document.querySelector(".hero");
function moveDot(){
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, scrollY / max) : 0;
  dot.style.top = "calc(" + (p * 100) + "% - " + (p * 15) + "px)";
}
addEventListener("scroll", moveDot, {passive:true}); moveDot();

/* quick quote: chips build a ready WhatsApp message */
const sel = {};
function updateQuote(){
  const t = T[lang], parts = [];
  if (sel.need) parts.push(t[sel.need]);
  if (sel.use) parts.push(t[sel.use]);
  const hello = lang === "en" ? "Hello, I need a quote. " : "नमस्ते, मुझे रेट चाहिए। ";
  document.getElementById("quoteBtn").href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(hello + parts.join(", "));
}
$(".chips button").forEach(b => b.addEventListener("click", () => {
  const group = b.parentElement;
  sel[group.dataset.group] = b.dataset.t;
  group.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  updateQuote();
}));
render();
