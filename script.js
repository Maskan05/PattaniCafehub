/* Pattani Cafe Hub — front-end portfolio demo
   Data is sample content. Verify business details and image permissions before public launch. */
const cafes = [
 {id:1,name:"Blossom Microroastery Pattani",district:"สะบารัง",category:"กาแฟ",tags:["Specialty Coffee","Roastery"],address:"ซอยแวมิง ต.สะบารัง อ.เมืองปัตตานี",description:"คาเฟ่สายกาแฟที่เน้นเมล็ดกาแฟคั่วและเครื่องดื่มเอสเปรสโซ",image:"https://gangtravel.com/upload/2023/06/b7ae8dc17535b34.jpg",mapQuery:"Blossom Microroastery Pattani"},
 {id:2,name:"Sapakafe '36 Premium",district:"อาเนาะรู",category:"บรรยากาศดี",tags:["Riverside","Dessert"],address:"139 ถนนปัตตานีภิรมย์ ต.อาเนาะรู อ.เมืองปัตตานี",description:"คาเฟ่บรรยากาศสบาย มีเครื่องดื่มและขนม เหมาะกับการพักผ่อน",image:"https://ak-d.tripcdn.com/images/1mi19224x949qfqye2CB6_W_640_0_R5_Q80.jpg?proc=source%2Ftrip",mapQuery:"Sapakafe 36 Premium Pattani"},
 {id:3,name:"GACHAPON COFFEE HOUSE",district:"สะบารัง",category:"กาแฟ",tags:["Coffee","Art cafe"],address:"32 ถนนเดชา ต.สะบารัง อ.เมืองปัตตานี",description:"ร้านกาแฟสไตล์อาร์ตคาเฟ่ มีเมนูเครื่องดื่มหลากหลาย",image:"https://p16-lemon8-cross-sign.tiktokcdn.com/tos-alisg-v-a3e477-sg/oQJ6DYCnIATEEXe7ElA0TDJJAbe6Ugbb5AXneD~tplv-tej9nj120t-wap-logo%3AQHB1aXB1aWZhaTg%3D%3A1080%3A0.webp?lk3s=66c60501&source=wap_large_logo_image&x-expires=1796580000&x-signature=mhO5Kn36okGuSbV8bszILJ2%2FTlE%3D",mapQuery:"GACHAPON COFFEE HOUSE Pattani"},
 {id:4,name:"Rama Bistro & Cafe",district:"อาเนาะรู",category:"ถ่ายรูป",tags:["Bistro","Rooftop"],address:"19–30 ถนนพิพิธ ต.อาเนาะรู อ.เมืองปัตตานี",description:"คาเฟ่สไตล์มินิมอลในย่านเมืองเก่า มีเครื่องดื่ม เบเกอรี่ และอาหาร",image:"https://www.santisookmidtownpattani.com/images/43.jpg",mapQuery:"Rama Bistro & Cafe Pattani"},
 {id:5,name:"Soul will speak",district:"จะบังติกอ",category:"เบเกอรี่",tags:["Bakery","Coffee"],address:"99/10 ต.จะบังติกอ อ.เมืองปัตตานี",description:"คาเฟ่ที่มีทั้งกาแฟ เบเกอรี่ เค้ก และของหวาน",image:"https://room.baanlaesuan.com/app/uploads/2023/10/VDW_0025.jpg",mapQuery:"Soul will speak Pattani"},
 {id:6,name:"ว่าง cafe' & bistro",district:"อาเนาะรู",category:"กาแฟ",tags:["Coffee","Bistro"],address:"15 ถนนยะรัง ต.อาเนาะรู อ.เมืองปัตตานี",description:"คาเฟ่และบิสโทรในย่านเมืองปัตตานี เหมาะสำหรับแวะดื่มกาแฟ",image:"https://img.wongnai.com/p/1920x0/2025/07/31/95d49807db574be39f8c13da0d2550b2.jpg",mapQuery:"Wang Cafe Bistro Pattani"},
 {id:7,name:"ALL GOOD Coffee & Bakery",district:"อาเนาะรู",category:"เบเกอรี่",tags:["Bakery","Riverside"],address:"133 ถนนปัตตานีภิรมย์ ต.อาเนาะรู อ.เมืองปัตตานี",description:"คาเฟ่และเบเกอรี่ในย่านเมืองเก่า มีขนมและเครื่องดื่ม",image:"https://img.wongnai.com/p/1248x0/2022/08/21/3fb019c7877f4a289372962d11fa68e9.jpg",mapQuery:"ALL GOOD Coffee Bakery Pattani"},
 {id:8,name:"The RIP Cafe",district:"จะบังติกอ",category:"บรรยากาศดี",tags:["Coffee","Hangout"],address:"30 ถนนสันติสุข ต.จะบังติกอ อ.เมืองปัตตานี",description:"คาเฟ่บรรยากาศสบาย ๆ เหมาะสำหรับนั่งคุยกับเพื่อน",image:"https://static2.menufyy.com/the-rip-cafe-albums-1.jpg",mapQuery:"The RIP Cafe Pattani"},
 {id:9,name:"TheBakeHouse@Pattani",district:"สะบารัง",category:"เบเกอรี่",tags:["Bakery","Brunch"],address:"11/16 ถนนเจริญประดิษฐ์ ต.สะบารัง อ.เมืองปัตตานี",description:"ร้านเบเกอรี่และคาเฟ่ มีอาหาร ขนมปัง ของหวาน และเครื่องดื่ม",image:"https://ak-d.tripcdn.com/images/1mi6n224x8zisu6cz2737.jpg?proc=source%2Ftrip",mapQuery:"TheBakeHouse Pattani"},
 {id:10,name:"Once Upon A Time Cafe",district:"อาเนาะรู",category:"ถ่ายรูป",tags:["Cozy","Dessert"],address:"71 ถนนอุดมวิถี ต.อาเนาะรู อ.เมืองปัตตานี",description:"คาเฟ่บรรยากาศอบอุ่นในย่านเมืองเก่า เหมาะกับการนั่งจิบกาแฟ",image:"https://media-cdn.tripadvisor.com/media/photo-s/1c/49/3e/97/fb-img-1604698241759.jpg",mapQuery:"Once Upon A Time Cafe Pattani"},
 {id:11,name:"Pohsook Specialty Coffee",district:"สะบารัง",category:"กาแฟ",tags:["Specialty Coffee"],address:"ชุมชนหลังแขวง ถนนหนองจิก ซอย 4 ต.สะบารัง อ.เมืองปัตตานี",description:"ร้านกาแฟ Specialty ในตัวเมืองปัตตานี — รอเพิ่มภาพร้านจากเจ้าของภาพ",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",mapQuery:"Pohsook Specialty Coffee Pattani"},
 {id:12,name:"WYNN. What you need now",district:"บานา",category:"บรรยากาศดี",tags:["Cafe","Relax"],address:"ถนนนาเกลือ ต.บานา อ.เมืองปัตตานี",description:"คาเฟ่ในพื้นที่บานา เหมาะสำหรับแวะพักและใช้เวลาสบาย ๆ",image:"https://img.wongnai.com/p/1920x0/2024/05/13/3127bbb1204042e49a74c1638b2e0be3.jpg",mapQuery:"WYNN What you need now Pattani"}
];

const $ = s => document.querySelector(s);
const grid = $("#cafeGrid"), search = $("#searchInput"), district = $("#districtFilter"), sort = $("#sortFilter");
const STORAGE = {favorites:"pch-favorites-v2", users:"pch-user-cafes-v2", reviews:"pch-reviews-v2", theme:"pch-theme-v2"};
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let favorites = read(STORAGE.favorites, []);
let userCafes = read(STORAGE.users, []);
let reviews = read(STORAGE.reviews, {});
let activeCategory = "ทั้งหมด", showSaved = false, lastFocus = null;

function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function allCafes(){ return [...cafes, ...userCafes]; }
function isHttpUrl(value){
  try { const u = new URL(value); return u.protocol === "http:" || u.protocol === "https:"; } catch { return false; }
}
function mapLink(c){
  if (c.mapUrl && isHttpUrl(c.mapUrl)) return c.mapUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery || `${c.name} Pattani Thailand`)}`;
}
function imageMarkup(c, cls=""){
  const fallback = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80";
  return `<img class="${cls}" src="${escapeHTML(isHttpUrl(c.image) ? c.image : fallback)}" alt="${escapeHTML(c.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">`;
}
function filteredCafes(){
  const q = search.value.trim().toLocaleLowerCase();
  return allCafes().filter(c => {
    const fields = [c.name,c.district,c.address,c.category,...(c.tags||[])].join(" ").toLocaleLowerCase();
    const matchText = !q || fields.includes(q);
    const matchDistrict = !district.value || c.district === district.value;
    const matchCategory = activeCategory === "ทั้งหมด" || c.category === activeCategory ||
      (activeCategory === "กาแฟ" && (c.tags||[]).some(t=>t.toLowerCase().includes("coffee"))) ||
      (activeCategory === "เบเกอรี่" && (c.tags||[]).some(t=>t.toLowerCase().includes("bakery")));
    return matchText && matchDistrict && matchCategory && (!showSaved || favorites.includes(c.id));
  }).sort((a,b)=>sort.value==="name" ? a.name.localeCompare(b.name,"th") : 0);
}
function render(){
  const list = filteredCafes();
  $("#resultCount").textContent = `พบ ${list.length} ร้าน${showSaved ? "ที่บันทึกไว้" : ""}`;
  grid.innerHTML = list.map(c => `
    <article class="cafe-card" tabindex="0" role="button" aria-label="ดูรายละเอียด ${escapeHTML(c.name)}" data-card="${c.id}">
      <div class="cafe-image">${imageMarkup(c)}<span class="cafe-tag">${escapeHTML(c.category||"คาเฟ่")}</span>
        <button class="heart" data-fav="${c.id}" aria-label="${favorites.includes(c.id)?"นำออกจาก":"เพิ่มใน"}รายการโปรด">${favorites.includes(c.id)?"♥":"♡"}</button>
      </div>
      <div class="cafe-info"><div class="cafe-meta"><span>${escapeHTML(c.district||"ปัตตานี")} · PATTANI</span><span class="new-label">${c.userAdded?"COMMUNITY PICK":"LOCAL SPOT"}</span></div>
        <h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.address||"จังหวัดปัตตานี")}</p>
        <div class="card-bottom"><span>${escapeHTML((c.tags||[]).slice(0,2).join(" · "))}</span><span>VIEW DETAILS ↗</span></div>
      </div>
    </article>`).join("");
  $("#emptyState").hidden = list.length !== 0;
}
function toast(message){
  const el=$("#toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400);
}
function showModal(id){
  lastFocus=document.activeElement; const modal=$(id); modal.hidden=false;
  document.body.classList.add("modal-open"); modal.querySelector(".close")?.focus();
}
function closeModal(modal){
  if(!modal)return; modal.hidden=true;
  if($("#detailModal").hidden && $("#addModal").hidden) document.body.classList.remove("modal-open");
  lastFocus?.focus?.();
}
function renderDetail(id){
  const c=allCafes().find(x=>String(x.id)===String(id)); if(!c)return;
  const list=reviews[c.id]||[];
  const reviewHTML=list.length ? list.map(r=>`<div class="review-item"><b>${escapeHTML(r.name)}</b><span>${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</span><p>${escapeHTML(r.comment)}</p></div>`).join("") : `<p class="muted">ยังไม่มีรีวิว ลองเป็นคนแรกที่แบ่งปันประสบการณ์</p>`;
  $("#detailContent").innerHTML=`
    <div class="detail-image">${imageMarkup(c)}</div>
    <div class="detail-body"><span class="kicker">${escapeHTML(c.district||"ปัตตานี")} · PATTANI</span>
      <h2 id="detailTitle">${escapeHTML(c.name)}</h2>
      <span class="detail-category">${escapeHTML(c.category||"คาเฟ่")} · ${(c.tags||[]).map(escapeHTML).join(" · ")}</span>
      <p>${escapeHTML(c.description||"ร้านคาเฟ่ที่ได้รับการแนะนำจากชุมชน")}</p>
      <p class="address">⌖ ${escapeHTML(c.address||"จังหวัดปัตตานี")}</p>
      <div class="detail-actions"><a class="button button-primary" href="${escapeHTML(mapLink(c))}" target="_blank" rel="noopener noreferrer">เปิด Google Maps ↗</a>
      <button class="button button-outline" id="detailFav">${favorites.includes(c.id)?"♥ บันทึกแล้ว":"♡ บันทึกร้าน"}</button>
      <button class="button button-outline" id="shareCafe">แชร์ร้าน ↗</button></div>
      <div class="reviews"><h3>Community reviews <small>${list.length} รีวิว</small></h3><div class="review-list">${reviewHTML}</div>
        <form id="reviewForm" class="review-form"><label>ชื่อที่แสดง <input name="reviewer" maxlength="30" placeholder="ไม่ระบุชื่อก็ได้"></label>
          <label>คะแนน <select name="rating"><option value="5">★★★★★ ดีมาก</option><option value="4">★★★★☆ ดี</option><option value="3">★★★☆☆ ปานกลาง</option><option value="2">★★☆☆☆ พอใช้</option><option value="1">★☆☆☆☆ ควรปรับปรุง</option></select></label>
          <label>ความคิดเห็น <textarea name="comment" rows="2" maxlength="220" required placeholder="แบ่งปันประสบการณ์ของคุณ..."></textarea></label>
          <button class="button button-outline" type="submit">ส่งรีวิว</button>
        </form><small class="form-hint">รีวิวในเดโมนี้บันทึกเฉพาะเบราว์เซอร์เครื่องนี้ ยังไม่ได้ส่งขึ้นเซิร์ฟเวอร์</small>
      </div>
    </div>`;
  showModal("#detailModal");
  $("#detailFav").onclick=()=>{toggleFavorite(c.id);$("#detailFav").textContent=favorites.includes(c.id)?"♥ บันทึกแล้ว":"♡ บันทึกร้าน";};
  $("#shareCafe").onclick=()=>shareCafe(c);
  $("#reviewForm").addEventListener("submit",e=>{
    e.preventDefault(); const fd=new FormData(e.currentTarget);
    const comment=String(fd.get("comment")).trim(); if(!comment)return;
    reviews[c.id]=reviews[c.id]||[];
    reviews[c.id].unshift({name:String(fd.get("reviewer")).trim()||"ผู้ใช้งาน",rating:Number(fd.get("rating")),comment});
    localStorage.setItem(STORAGE.reviews,JSON.stringify(reviews)); renderDetail(c.id); toast("เพิ่มรีวิวในเครื่องนี้แล้ว");
  });
}
function toggleFavorite(id){
  favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
  localStorage.setItem(STORAGE.favorites,JSON.stringify(favorites)); render();
  toast(favorites.includes(id)?"บันทึกร้านนี้แล้ว":"นำร้านออกจากรายการบันทึกแล้ว");
}
async function shareCafe(c){
  const url=mapLink(c);
  try{
    if(navigator.share) await navigator.share({title:c.name,text:`ลองแวะ ${c.name} คาเฟ่ในปัตตานี`,url});
    else {await navigator.clipboard.writeText(url);toast("คัดลอกลิงก์แผนที่แล้ว");}
  }catch(err){ if(err.name!=="AbortError") toast("ไม่สามารถแชร์ได้ในเบราว์เซอร์นี้"); }
}
function openAdd(){showModal("#addModal");}
function resetFilters(){
  search.value="";district.value="";sort.value="recommended";activeCategory="ทั้งหมด";showSaved=false;
  document.querySelectorAll(".category").forEach(b=>b.classList.toggle("active",b.dataset.category==="ทั้งหมด"));
  render();
}
function applyTheme(theme){
  document.documentElement.dataset.theme=theme;
  localStorage.setItem(STORAGE.theme,theme);
  $("#themeToggle").textContent=theme==="dark"?"☀":"☾";
}
function init(){
  $("#year").textContent=new Date().getFullYear();
  applyTheme(read(STORAGE.theme,"light"));
  render();
  search.addEventListener("input",render); district.addEventListener("change",render); sort.addEventListener("change",render);
  document.querySelectorAll(".category").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");activeCategory=btn.dataset.category;showSaved=false;render();
  }));
  $("#clearFilters").onclick=$("#emptyReset").onclick=resetFilters;
  $("#showFavorites").onclick=()=>{showSaved=!showSaved;$("#showFavorites").classList.toggle("selected",showSaved);$("#showFavorites").innerHTML=showSaved?"♥ <span>ร้านที่บันทึก</span>":"♡ <span>ร้านที่บันทึก</span>";document.querySelector("#explore").scrollIntoView({behavior:"smooth"});render();};
  $("#addCafeOpen").onclick=$("#addCafeOpen2").onclick=openAdd;
  $("#themeToggle").onclick=()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
  $("#menuToggle").onclick=()=>{const open=$("#mainNav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));};
  $("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
  document.addEventListener("click",e=>{
    const fav=e.target.closest("[data-fav]"); if(fav){e.stopPropagation();const cafe=allCafes().find(c=>String(c.id)===fav.dataset.fav);if(cafe)toggleFavorite(cafe.id);return;}
    const card=e.target.closest("[data-card]");if(card)renderDetail(card.dataset.card);
    if(e.target.matches("[data-close]"))closeModal(e.target.closest(".backdrop"));
    if(e.target.classList.contains("backdrop"))closeModal(e.target);
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){document.querySelectorAll(".backdrop:not([hidden])").forEach(closeModal);}
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();$("#explore").scrollIntoView({behavior:"smooth"});}
    if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-card]")){e.preventDefault();renderDetail(e.target.dataset.card);}
  });
  $("#addCafeForm").addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(e.currentTarget);
    const name=String(fd.get("name")).trim();if(!name)return;
    const newCafe={id:`user-${Date.now()}`,name,district:String(fd.get("district")),category:String(fd.get("category")),
      address:String(fd.get("address")).trim(),image:String(fd.get("image")).trim()||"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
      mapUrl:String(fd.get("mapUrl")).trim(),description:String(fd.get("description")).trim(),tags:["Community pick"],userAdded:true};
    userCafes.unshift(newCafe);localStorage.setItem(STORAGE.users,JSON.stringify(userCafes));
    e.currentTarget.reset();closeModal($("#addModal"));render();toast("เพิ่มร้านคาเฟ่แล้ว");$("#explore").scrollIntoView({behavior:"smooth"});
  });
}
document.addEventListener("DOMContentLoaded",init);