document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const communityContent = {
  'zh-CN': {
    eyebrow: 'WHATSAPP 社群', title: '加入社群，<br />获取相关资讯。',
    first: 'NTS / EP / SP / WP 群', second: 'CMP / Construction Job with BCA 群', button: '加入 WhatsApp 社群 ↗'
  },
  en: {
    eyebrow: 'WHATSAPP GROUPS', title: 'Join a group.<br />Stay connected.',
    first: 'NTS / EP / SP / WP Group', second: 'CMP / Construction Job with BCA Group', button: 'Join WhatsApp group ↗'
  },
  my: {
    eyebrow: 'WHATSAPP GROUPS', title: 'အဖွဲ့သို့ဝင်ပါ။<br />အဆက်အသွယ်ရှိနေပါ။',
    first: 'NTS / EP / SP / WP Group', second: 'CMP / Construction Job with BCA Group', button: 'WhatsApp အဖွဲ့သို့ဝင်ရန် ↗'
  },
  bn: {
    eyebrow: 'WHATSAPP GROUPS', title: 'গ্রুপে যোগ দিন,<br />সংযুক্ত থাকুন।',
    first: 'NTS / EP / SP / WP Group', second: 'CMP / Construction Job with BCA Group', button: 'WhatsApp গ্রুপে যোগ দিন ↗'
  },
  hi: {
    eyebrow: 'WHATSAPP GROUPS', title: 'समूह से जुड़ें,<br />जानकारी से जुड़े रहें।',
    first: 'NTS / EP / SP / WP Group', second: 'CMP / Construction Job with BCA Group', button: 'WhatsApp समूह से जुड़ें ↗'
  }
};

if (!document.querySelector('.community')) {
  const language = communityContent[document.documentElement.lang] || communityContent.en;
  const community = document.createElement('section');
  community.className = 'community section-shell';
  community.innerHTML = `<div class="community-copy"><p class="eyebrow"><span></span>${language.eyebrow}</p><h2>${language.title}</h2></div><div class="community-links"><a href="https://chat.whatsapp.com/CbPmrIiTow2Kah14c2mWSd" target="_blank" rel="noreferrer"><span>${language.first}</span><b>${language.button}</b></a><a href="https://chat.whatsapp.com/Kdoyk0EjxFeLRxz1g9u42L" target="_blank" rel="noreferrer"><span>${language.second}</span><b>${language.button}</b></a></div>`;
  document.querySelector('.closing').before(community);
}

if (!document.getElementById('community-styles')) {
  const style = document.createElement('style');
  style.id = 'community-styles';
  style.textContent = '.community{padding-top:100px;padding-bottom:105px;display:grid;grid-template-columns:.8fr 1.2fr;gap:90px;border-top:1px solid rgba(16,42,49,.17)}.community h2{margin:0;font-size:clamp(34px,4vw,53px);line-height:1.15;letter-spacing:-.06em;font-weight:600}.community-links{border-top:1px solid rgba(16,42,49,.17)}.community-links a{display:flex;align-items:center;justify-content:space-between;gap:25px;padding:27px 2px;border-bottom:1px solid rgba(16,42,49,.17);text-decoration:none;color:#102a31;transition:padding .2s}.community-links a:hover{padding-left:10px}.community-links span{font-size:16px;font-weight:600}.community-links b{font-size:12px;white-space:nowrap;color:#587075}@media(max-width:700px){.community{display:block;padding-top:72px;padding-bottom:74px}.community-links{margin-top:37px}.community-links a{display:block;padding:20px 1px}.community-links span,.community-links b{display:block}.community-links span{font-size:14px}.community-links b{margin-top:8px;font-size:11px}}';
  document.head.append(style);
}

if (!document.getElementById('blue-theme-styles')) {
  const theme = document.createElement('style');
  theme.id = 'blue-theme-styles';
  theme.textContent = ':root{--ink:#0b1f3a;--paper:#f5f8fc;--cream:#e8eff8;--lime:#52b7ee;--line:rgba(11,31,58,.16);--muted:#526b87}body{background:#f5f8fc}.page-glow{opacity:.22}.glow-one{background:#9bd7ff}.glow-two{background:#b9c9ff}.site-header{border-bottom:1px solid rgba(11,31,58,.1)}.brand-logo img{filter:drop-shadow(0 1px 0 rgba(11,31,58,.08))}.kiyo-wordmark{border-color:rgba(11,31,58,.3);color:#0b1f3a}.hero-art{background:#dce9f7}.grid-lines{background-image:linear-gradient(rgba(11,31,58,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(11,31,58,.09) 1px,transparent 1px)}.orbital{border-color:rgba(11,31,58,.28)}.art-card-bottom{background:#315d91}.status-dot{background:#398bd2}.value-section{background:#0b1f3a}.eyebrow.light{color:#9ddcff}.testimonial-placeholder{background:#e7eef7}.quote-mark{color:#4d8fc5}.closing-inner{background:linear-gradient(135deg,#123b6c,#1d6da4)}.closing-inner:after{border-color:rgba(183,224,255,.3);box-shadow:0 0 0 50px rgba(183,224,255,.07),0 0 0 100px rgba(183,224,255,.04)}.button-light{background:#65c5f5}.whatsapp-float{background:#0b1f3a;box-shadow:0 10px 28px rgba(11,31,58,.24)}.whatsapp-float svg{color:#65c5f5}.community-links a:hover{background:#edf5fc}.language-links a[aria-current="page"]{color:#0b1f3a}.language-picker select{color:#0b1f3a;border-color:rgba(11,31,58,.55)}';
  document.head.append(theme);
}
