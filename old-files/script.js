const PHONE = "01120958207"; // حط رقمك هنا
const brands = [
 ["samsung","سامسونج","#1428a0","Galaxy A07:9,700|Galaxy A17:18,399|Galaxy A37 5G:23,899|Galaxy A57 5G:30,490|Galaxy S26:45,399|Galaxy S26 Ultra:73,199"],
 ["apple","آيفون","#333","iPhone 17:68,988|iPhone 17 Pro:82,000|iPhone 18 Pro:99,990|iPhone 18 Pro Max:107,500"],
 ["xiaomi","شاومي","#e85d00","Redmi A7 Pro:8,599|Redmi 17:14,399|Redmi Note 15 Pro:26,499"],
 ["oppo","أوبو","#067a46","Oppo A6:13,999|Oppo Reno16 F:29,999"],
 ["realme","ريلمي","#8a6d00","Realme C100:8,999|Realme C100i:10,799|Realme C85:14,920"],
 ["honor","هونر","#0067a8","Honor X5c Plus:8,880|Honor X9d:20,999"],
 ["vivo","فيفو","#3355d1","Vivo Y31d:14,999"],
 ["infinix","إنفينكس","#2c7a1f","Infinix Smart 20:7,999|Infinix Hot 70:10,599|Infinix GT 50 Pro:29,999"]
];

const $ = s => document.querySelector(s);
const btn = (label, item) =>
  `<a class="btn" target="_blank" href="https://wa.me/${PHONE}?text=${encodeURIComponent("عاوز أطلب: " + item)}">${label}</a>`;
const add = (selector, html) => $(selector).insertAdjacentHTML("beforeend", html);

// الموبايلات
brands.forEach(([id, name, color, list]) => {
  add(".chips", `<a href="#${id}">${name}</a>`);
  const items = list.split("|").map(x => {
    const [model, price] = x.split(":");
    const file = model.toLowerCase().replaceAll(" ", "-");
    return `<article class="card" data-name="${model.toLowerCase()} ${name}">
      <div class="photo" style="--img:url('images/${file}.jpg')"></div>
      <h4 dir="ltr">${model}</h4><p class="price">${price} ج.م</p>${btn("اطلب على واتساب", model)}</article>`;
  }).join("");
  add("#brands", `<div class="brand"><h3 id="${id}">${name}</h3><div class="grid" style="--brand:${color}">${items}</div></div>`);
});

// كروت الشحن
[["فودافون","#c40000"],["أورنج","#d35400"],["e& (اتصالات)","#5b7d00"],["WE","#5c2d91"]].forEach(([n, c]) => {
  add("#cards .grid", `<article class="card recharge" style="--brand:${c}"><h4>${n}</h4>
    <ul>${[10,15,25,50,100].map(v => `<li>${v} ج</li>`).join("")}</ul>${btn("اطلب كارت", "كارت " + n)}</article>`);
});

// الصيانة
["تغيير الشاشة","تغيير البطارية","مدخل الشحن","سوفت وير","أضرار المياه","الكاميرا والسماعة"].forEach(t => {
  add("#repair .grid", `<article class="card"><h4>${t}</h4><p class="price">السعر بعد الفحص</p>${btn("احجز صيانة", t)}</article>`);
});

// الإكسسوارات (الأسعار أمثلة)
[["🔌","شاحن سريع",350],["➰","كابل شحن",120],["🎧","سماعة سلك",150],["🎵","سماعة بلوتوث",600],["🔋","باور بانك",750],["🛡️","جراب حماية",150],["📱","اسكرينة زجاج",100],["🚗","حامل سيارة",200],["⌚","ساعة ذكية",1200],["🔊","سبيكر بلوتوث",500],["💾","كارت ميموري",250],["🤳","عصا سيلفي",220]].forEach(([i, t, p]) => {
  add("#accessories .grid", `<article class="card"><span class="icon">${i}</span><h4>${t}</h4><p class="price">${p} ج.م</p>${btn("اطلب", t)}</article>`);
});

// طرق الدفع
$(".pay").innerHTML = ["كاش عند الاستلام","Visa","Mastercard","ميزة","InstaPay","فودافون كاش","أورنج كاش","e& cash","WE Pay","فوري","valU","أمان","Sympl","كونتكت","حالا","تحويل بنكي"]
  .map(x => `<li>${x}</li>`).join("");

// التاسك بار المتحرك
const run = brands.map(b => `<a href="#${b[0]}">📱 ${b[1]}</a>`).join("")
  + `<a href="#accessories">⌚ ساعات</a><a href="#accessories">🎧 سماعات</a>`;
$(".track").innerHTML = `<div>${run}</div><div>${run}</div>`;

// البحث
$(".chips").insertAdjacentHTML("beforebegin",
  `<input id="search" type="search" placeholder="ابحث عن موبايل..." style="width:100%;padding:10px;margin-bottom:10px;border:1px solid #cbd6e2;border-radius:10px;font:inherit">`);

$("#search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll(".brand").forEach(group => {
    let found = 0;
    group.querySelectorAll(".card").forEach(card => {
      const match = card.dataset.name.includes(q);
      card.style.display = match ? "" : "none";
      if (match) found++;
    });
    group.style.display = found ? "" : "none";
  });
});