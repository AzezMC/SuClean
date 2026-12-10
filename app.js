const $ = s => document.querySelector(s), vnd = n => n.toLocaleString("vi-VN") + " đ";
let cart = { a: 0, b: 0, c: 0 };
try { cart = Object.assign(cart, JSON.parse(localStorage.getItem("cart")) || {}); } catch (e) {}

/* 1. Demo quy trình 5 bước pha chai xịt 500 ml */
const glass = $("#glass"), bub = $("#bub"), msg = $("#msg"), drop = $("#drop"), NS = "http://www.w3.org/2000/svg";
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let iv, currentScent = "Sả chanh", scentColor = "#CBEAD7";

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
    drop.disabled = false;
    drop.textContent = "Thả viên vào nước";
    document.documentElement.style.setProperty("--wt2", scentColor);
    msg.textContent = `Đã chọn hương ${currentScent}. Bấm “Thả viên vào nước” để xem quy trình pha.`;
  };
});

drop.onclick = () => {
  glass.classList.remove("go"); bub.textContent = ""; clearInterval(iv);
  document.documentElement.style.setProperty("--wt2", scentColor);

  // Tự động cuộn mượt để khung chai xịt và dòng chữ nằm gọn giữa màn hình điện thoại
  const demoBox = glass.closest(".box") || glass;
  demoBox.scrollIntoView({ behavior: "smooth", block: "center" });

  if (calm) { glass.classList.add("go"); msg.textContent = `Chai xịt ${currentScent} 500 ml đã sẵn sàng.`; return; }
  void glass.getBoundingClientRect();
  glass.classList.add("go"); drop.textContent = "Thử lại"; drop.disabled = true;

  // Mỗi bước hiển thị đúng 3.5 giây (3500 ms)
  msg.textContent = "1. Vặn mở nắp vòi xịt chai 500 ml nước ấm…";
  const t0 = Date.now();
  iv = setInterval(() => {
    const elapsed = Date.now() - t0;
    if (elapsed >= 3500 && elapsed < 3700) msg.textContent = "2. Bẻ viên nén (nếu không vừa cổ chai)…";
    if (elapsed >= 7000 && elapsed < 7200) msg.textContent = "3. Thả vào nước…";
    if (elapsed >= 10500 && elapsed < 10700) msg.textContent = `4. Đậy hờ nắp thoát khí CO₂ khi viên ${currentScent} đang hòa tan…`;
    if (elapsed >= 14000 && elapsed < 14200) msg.textContent = "5. Viên đã tan hết — vặn chặt nắp vòi xịt!";

    // Sủi bọt khí CO2 trong suốt Bước 4 (từ 10.3s đến 14s)
    if (elapsed > 10300 && elapsed < 14000) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", 88 + Math.random() * 64); c.setAttribute("cy", 332); c.setAttribute("r", 2 + Math.random() * 4);
      c.setAttribute("fill", "none"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", "1.5");
      c.setAttribute("class", "bb"); c.style.setProperty("--d", (0.8 + Math.random() * 1.1) + "s");
      bub.appendChild(c); setTimeout(() => c.remove(), 2200);
    }
    if (elapsed >= 17500) {
      clearInterval(iv); drop.disabled = false;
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

/* 4. Ước lượng tiết kiệm chi phí & nhựa */
function est() {
  const g = id => Math.max(0, +$(id).value || 0);
  const sprays = g("#a1") * 4.3 + g("#a2") * 30 * 0.1;
  const floors = g("#a3") * 4.3;
  const n = Math.max(1, Math.ceil(sprays + floors));
  const boxes = Math.ceil(n / 6);
  const savedMoney = Math.round(n * (33000 - 14833));
  const savedWeight = ((n * 500 - n * 12.3) / 1000).toFixed(1).replace(".", ",");
  $("#e1").innerHTML = `${n} viên<small>mỗi tháng (khoảng ${boxes} hộp 6 viên)</small>`;
  $("#e2").textContent = `Chi phí khoảng ${vnd(boxes * PRODUCTS[0].price)}. So với mua ${n} chai dung dịch pha sẵn (500 ml), bạn tiết kiệm được khoảng ${vnd(savedMoney)}/tháng.`;
  $("#eco").innerHTML = `<div><b>~${savedMoney > 0 ? vnd(savedMoney) : "0 đ"}</b><span class="note">Tiết kiệm chi phí/tháng</span></div><div><b>-${savedWeight} kg</b><span class="note">Khối lượng vận chuyển</span></div><div><b>${n} chai</b><span class="note">Vỏ nhựa tránh thải bỏ</span></div>`;
}
["#a1", "#a2", "#a3"].forEach(s => $(s).oninput = est); est();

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
  const text = ["Đơn hàng SuCleans: " + code, "Khách: " + n, "SĐT: " + s, "Địa chỉ: " + d, ...lines, "Tổng thanh toán: " + vnd(sum()), v("#g") ? "Ghi chú: " + v("#g") : ""].filter(Boolean).join("\n");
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
$("#lotBtn").onclick = checkLot; checkLot();

const ct = $("#contact");
if (CFG.email) { const a = document.createElement("a"); a.href = "mailto:" + CFG.email; a.textContent = CFG.email; ct.append("Liên hệ: ", a); }