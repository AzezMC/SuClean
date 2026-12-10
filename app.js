const $ = s => document.querySelector(s), vnd = n => n.toLocaleString("vi-VN") + " đ";
let cart = { a: 0, b: 0, c: 0 };
try { cart = Object.assign(cart, JSON.parse(localStorage.getItem("cart")) || {}); } catch (e) {}

/* 1. Demo quy trình 5 bước pha chai xịt 500 ml */
const glass = $("#glass"), bub = $("#bub"), msg = $("#msg"), drop = $("#drop"), NS = "http://www.w3.org/2000/svg";
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let iv, currentScent = "Sả chanh", scentColor = "#CBEAD7";

const dots = [...document.querySelectorAll("#stepDots i")];
function setStep(step) {
  dots.forEach((d, idx) => {
    d.classList.toggle("on", idx < step);
    d.classList.toggle("now", idx === step - 1);
  });
}

document.documentElement.style.setProperty("--wt", "#D8EFF7");
document.documentElement.style.setProperty("--wt2", scentColor);

document.querySelectorAll(".scents button").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".scents button").forEach(b => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    currentScent = btn.dataset.name;
    scentColor = btn.dataset.color;

    glass.classList.remove("go");
    bub.textContent = "";
    clearInterval(iv);
    setStep(0);
    drop.disabled = false;
    drop.textContent = "Thả viên vào nước";
    document.documentElement.style.setProperty("--wt2", scentColor);
    msg.textContent = `Đã chọn hương ${currentScent}. Bấm “Thả viên vào nước” để xem quy trình pha.`;
  };
});

drop.onclick = () => {
  glass.classList.remove("go"); bub.textContent = ""; clearInterval(iv); setStep(0);
  document.documentElement.style.setProperty("--wt2", scentColor);

  const demoBox = glass.closest(".stage") || glass;
  demoBox.scrollIntoView({ behavior: "smooth", block: "center" });

  if (calm) { glass.classList.add("go"); setStep(5); msg.textContent = `Chai xịt ${currentScent} 500 ml đã sẵn sàng.`; return; }
  void glass.getBoundingClientRect();
  glass.classList.add("go"); drop.textContent = "Thử lại"; drop.disabled = true;

  setStep(1);
  msg.textContent = "1. Vặn mở nắp vòi xịt chai 500 ml nước ấm…";
  const t0 = Date.now();
  iv = setInterval(() => {
    const elapsed = Date.now() - t0;
    if (elapsed >= 3500 && elapsed < 3700) { setStep(2); msg.textContent = "2. Bẻ viên nén (nếu không vừa cổ chai)…"; }
    if (elapsed >= 7000 && elapsed < 7200) { setStep(3); msg.textContent = "3. Thả vào nước…"; }
    if (elapsed >= 10500 && elapsed < 10700) { setStep(4); msg.textContent = `4. Đậy hờ nắp thoát khí CO₂ khi viên ${currentScent} đang hòa tan…`; }
    if (elapsed >= 14000 && elapsed < 14200) { setStep(5); msg.textContent = "5. Viên đã tan hết — vặn chặt nắp vòi xịt!"; }

    if (elapsed > 10300 && elapsed < 14000) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", 88 + Math.random() * 64); c.setAttribute("cy", 332); c.setAttribute("r", 2 + Math.random() * 4);
      c.setAttribute("fill", "none"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", "1.5");
      c.setAttribute("class", "bb"); c.style.setProperty("--d", (0.8 + Math.random() * 1.1) + "s");
      bub.appendChild(c); setTimeout(() => c.remove(), 2200);
    }
    if (elapsed >= 17500) {
      clearInterval(iv); drop.disabled = false;
      dots.forEach(d => { d.classList.add("on"); d.classList.remove("now"); });
      msg.textContent = `Hoàn tất! Chai xịt ${currentScent} 500 ml (0,4% SLS) sẵn sàng sử dụng.`;
    }
  }, 110);
};

/* 2. Hướng dẫn cách dùng */
let cur = 0; const tabs = $("#tabs");
USES.forEach((u, i) => {
  const b = document.createElement("button"); b.role = "tab"; b.textContent = u.n;
  b.onclick = () => { cur = i; $("#vol").value = u.ml / 1000; showUse(); };
  tabs.appendChild(b);
});
function showUse() {
  const u = USES[cur];[...tabs.children].forEach((b, i) => b.setAttribute("aria-selected", i === cur));
  $("#ratio").innerHTML = `${u.r}<small>${u.sub}</small>`;
  $("#steps").innerHTML = u.s.map(x => "<li>" + x + "</li>").join(""); $("#tip").textContent = u.t; calcNeed();
}
function calcNeed() {
  const v = +$("#vol").value, u = USES[cur];
  $("#volv").textContent = v.toLocaleString("vi-VN") + " lít";
  const n = Math.ceil(v * 1000 / u.ml);
  $("#need").textContent = cur === 1 ? `Pha ${n} viên (chiết dùng cho ~${Math.round(v * 1000 / 50)} lần rửa)` : `Cần ${n} viên`;
}
$("#vol").oninput = calcNeed; $("#vol").value = .5; showUse();

/* 3. Bảng thành phần */
const tot = ING.reduce((a, x) => a + x[1], 0);
$("#seg").innerHTML = ING.map(x => `<i style="width:${x[1] / tot * 100}%;background:${x[2]}"></i>`).join("");
$("#ing").innerHTML = ING.map(x => `<tr><td><span class="dot" style="background:${x[2]}"></span>${x[0]}</td><td>${x[1].toFixed(1).replace(".", ",")} g (${(x[1] / tot * 100).toFixed(1).replace(".", ",")}%)</td><td>${x[3]}</td></tr>`).join("");

/* 4. Ước lượng tiết kiệm chi phí & nhựa theo định mức sử dụng thực tế */
function est() {
  const g = id => Math.max(0, +$(id).value || 0);
  const wKitchen = g("#a1"); // Số lần xịt lau bếp / tuần (~30 ml/lần lau bếp & tường bếp)
  const dDish = g("#a2");    // Số lần rửa chén / ngày (chiết 50 ml/lần theo định mức dự án)
  const wFloor = g("#a3");   // Số lần lau nhà / tuần (1 viên / xô 4 lít)

  // Lượng dung dịch SuCleans tiêu thụ mỗi tháng (lít)
  const kitchenLiters = (wKitchen * 4.3 * 30) / 1000;
  const dishLiters = (dDish * 30 * 50) / 1000;
  const floorBuckets = wFloor * 4.3;

  const rawTabs = (kitchenLiters + dishLiters) / 0.5 + floorBuckets;
  const n = rawTabs === 0 ? 0 : Math.ceil(rawTabs);
  const boxes = Math.ceil(n / 6);
  const unitPrice = Math.round(PRODUCTS[0].price / 6); // 14.833 đ / viên
  const sucleanMonthlyCost = n * unitPrice;

  // So sánh với sản phẩm thương mại ngoài thị trường theo cùng tần suất sử dụng:
  // - Chai xịt lau bếp (500 ml ~ 34.000 đ, dùng ~30 ml/lần)
  // - Nước rửa chén Sunlight/Mỹ Hảo (chai 750 ml ~ 32.000 đ, dùng ~20 ml/lần rửa)
  // - Nước lau sàn Sunlight/Gift (chai 1.000 ml ~ 34.000 đ, dùng ~40 ml/xô 4L)
  const marketKitchenBottles = kitchenLiters / 0.5;
  const marketDishBottles = (dDish * 30 * 20) / 750;
  const marketFloorBottles = (floorBuckets * 40) / 1000;

  const marketCost = Math.round(
    marketKitchenBottles * 34000 +
    marketDishBottles * 32000 +
    marketFloorBottles * 34000
  );
  const totalBottles = Math.round((marketKitchenBottles + marketDishBottles + marketFloorBottles) * 10) / 10;
  const savedMoney = marketCost - sucleanMonthlyCost;

  const marketLiquidKg = marketKitchenBottles * 0.5 + marketDishBottles * 0.75 + marketFloorBottles * 1.0;
  const savedWeight = Math.max(0, marketLiquidKg - (n * 0.0123)).toFixed(1).replace(".", ",");

  $("#e1").innerHTML = `${n} viên<small>${n > 0 ? `mỗi tháng (~${vnd(sucleanMonthlyCost)} • khoảng ${boxes} hộp 6 viên)` : "mỗi tháng (nhập tần suất sử dụng bên trái)"}</small>`;
  $("#e2").textContent = n > 0
    ? `Thay thế lượng dùng tương đương ~${totalBottles.toLocaleString("vi-VN")} chai (xịt bếp 500 ml, rửa chén 750 ml, lau sàn 1 L) có tổng giá thị trường khoảng ${vnd(marketCost)}/tháng.`
    : "Nhập số lần lau bếp, rửa chén hoặc lau nhà để ước tính chi phí và lượng nhựa giảm thải.";

  $("#eco").innerHTML = `
    <div><b>${savedMoney > 0 ? "~" + vnd(savedMoney) : "0 đ"}</b><span class="note">${savedMoney > 0 ? "Tiết kiệm chi phí/tháng" : "Chênh lệch chi phí"}</span></div>
    <div><b>${n > 0 ? "-" + savedWeight + " kg" : "0 kg"}</b><span class="note">Chất lỏng vận chuyển</span></div>
    <div><b>~${totalBottles.toLocaleString("vi-VN")} chai</b><span class="note">Vỏ nhựa (500ml–1L) giảm thải</span></div>
  `;
}
["#a1", "#a2", "#a3"].forEach(s => {
  $(s).oninput = est;
  $(s).onchange = est;
});
est();

/* 5. Giỏ hàng & Đặt mua */
$("#prods").innerHTML = PRODUCTS.map(p => `<div class="prod"><div><h3 style="font-size:21px">${p.name}</h3><div class="note">${p.desc}</div><strong style="display:inline-block;margin-top:4px">${vnd(p.price)}</strong></div><div class="qty"><button type="button" data-k="${p.id}" data-d="-1" aria-label="Bớt ${p.name}">−</button><span id="q${p.id}" aria-live="polite">0</span><button type="button" data-k="${p.id}" data-d="1" aria-label="Thêm ${p.name}">+</button></div></div>`).join("");
$("#prods").onclick = e => { const b = e.target.closest("button"); if (!b) return; cart[b.dataset.k] = Math.max(0, Math.min(20, (cart[b.dataset.k] || 0) + +b.dataset.d)); draw(); };
function sum() { return PRODUCTS.reduce((a, p) => a + p.price * (cart[p.id] || 0), 0); }
function draw() {
  PRODUCTS.forEach(p => $("#q" + p.id).textContent = cart[p.id] || 0);
  const L = PRODUCTS.filter(p => cart[p.id]);
  $("#cnt").textContent = PRODUCTS.reduce((a, p) => a + (cart[p.id] || 0), 0);
  $("#lines").innerHTML = L.length ? L.map(p => `<div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:8px"><span>${p.name} × ${cart[p.id]}</span><span>${vnd(p.price * cart[p.id])}</span></div>`).join("") : '<p class="note">Chưa có sản phẩm. Bấm + để chọn hộp.</p>';
  $("#tot").textContent = L.length ? "Tổng: " + vnd(sum()) : "";
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}
draw();

$("#f").onsubmit = e => {
  e.preventDefault(); const v = id => $(id).value.trim(), n = v("#n"), s = v("#s").replace(/[\s.]/g, ""), d = v("#d"); let bad = false;
  const set = (id, t) => { $(id).textContent = t; if (t) bad = true; };
  set("#en", n.length < 2 ? "Nhập họ và tên." : "");
  set("#es", /^(0|\+84)\d{9}$/.test(s) ? "" : "Nhập số điện thoại 10 số, ví dụ 0912345678.");
  set("#ed", d.length < 8 ? "Nhập địa chỉ đầy đủ (số nhà, đường, quận/huyện)." : "");
  set("#ec", sum() ? "" : "Thêm ít nhất một sản phẩm vào giỏ.");
  if (bad) return;
  const code = "SC" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.floor(1000 + Math.random() * 9000);
  const lines = PRODUCTS.filter(p => cart[p.id]).map(p => "- " + p.name + " × " + cart[p.id] + " = " + vnd(p.price * cart[p.id]));
  const text = ["Đơn hàng SuClean: " + code, "Khách: " + n, "SĐT: " + s, "Địa chỉ: " + d, ...lines, "Tổng thanh toán: " + vnd(sum()), v("#g") ? "Ghi chú: " + v("#g") : ""].filter(Boolean).join("\n");
  try { const o = JSON.parse(localStorage.getItem("orders") || "[]"); o.push({ code, text }); localStorage.setItem("orders", JSON.stringify(o)); } catch (e) {}
  const box = $("#done"); box.hidden = false; box.innerHTML = "";
  const h = document.createElement("h3"); h.style.fontSize = "22px"; h.textContent = "Đã ghi nhận đơn " + code;
  const ta = document.createElement("textarea"); ta.readOnly = true; ta.rows = 7; ta.value = text; ta.setAttribute("aria-label", "Nội dung đơn");
  const cp = document.createElement("button"); cp.className = "btn"; cp.type = "button"; cp.style.marginTop = "10px"; cp.textContent = "Sao chép nội dung đơn";
  cp.onclick = () => { ta.select(); (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => cp.textContent = "Đã sao chép").catch(() => { document.execCommand && document.execCommand("copy"); }); };
  box.append(h, ta, cp); box.scrollIntoView({ block: "nearest" });
  cart = { a: 0, b: 0, c: 0 }; draw(); $("#f").reset();
};

/* 6. Tra cứu mã lô QR */
function checkLot() {
  const code = $("#lotIn").value.trim().toUpperCase();
  const info = LOTS[code];
  $("#lotOut").innerHTML = info
    ? `<strong>Lô ${code}</strong> • NSX: ${info.date} • HSD: ${info.exp}<br>Khối lượng: ${info.weight} • Độ tan màng: ${info.pva}<br>pH dung dịch: ${info.ph} • Trạng thái: <span style="color:var(--fz);font-weight:600">${info.status}</span>`
    : `Không tìm thấy mã lô <strong>${code}</strong>. Hãy kiểm tra lại mã in trên đáy hộp giấy.`;
}
$("#lotBtn").onclick = checkLot;

// Tự động tra cứu và cuộn tới mục kiểm nghiệm nếu mở trang từ mã QR có gắn ?lo=...
const urlLot = new URLSearchParams(location.search).get("lo");
if (urlLot) {
  $("#lotIn").value = urlLot;
  checkLot();
  setTimeout(() => $("#hoi-dap").scrollIntoView({ behavior: "smooth" }), 300);
} else {
  checkLot();
}

const ct = $("#contact");
if (CFG.email) { const a = document.createElement("a"); a.href = "mailto:" + CFG.email; a.textContent = CFG.email; ct.append("Liên hệ: ", a); }

/* Chuyển đổi giao diện Sáng / Tối & lưu lựa chọn */
const themeBtn = $("#themeBtn"), rootEl = document.documentElement;
const isSysDark = () => matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(t) {
  rootEl.setAttribute("data-theme", t);
  localStorage.setItem("suclean_theme", t);
  if (themeBtn) themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("suclean_theme") || (isSysDark() ? "dark" : "light");
applyTheme(savedTheme);

if (themeBtn) {
  themeBtn.onclick = () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  };
}