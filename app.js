"use strict";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const repeat = (n, shape) =>
  Array.from(
    { length: n },
    (_, i) => '<g transform="rotate(' + (360 * i) / n + ')">' + shape + "</g>",
  ).join("");
const rings = (...rs) =>
  rs
    .map((r) => '<circle r="' + r + '" fill="none" stroke="currentColor"/>')
    .join("");
const star =
  repeat(14, '<path d="M-12 -44L0 -95L12 -44Z"/>') + '<circle r="46"/>';
$("#mark").innerHTML =
  '<g fill="currentColor" transform="scale(.49)">' +
  star +
  rings(94, 99) +
  repeat(28, '<circle cy="-77" r="3"/>') +
  "</g>";
$("#drum").innerHTML =
  '<g fill="currentColor">' +
  star +
  rings(
    99,
    103,
    117,
    121,
    138,
    142,
    207,
    211,
    226,
    230,
    248,
    252,
    267,
    272,
    279,
    284,
    293,
  ) +
  repeat(
    14,
    '<path d="M-5 -87L-14 -54L-27 -79L-16 -62Z" transform="rotate(13)"/>',
  ) +
  repeat(
    52,
    '<circle cy="-110" r="4" fill="none" stroke="currentColor"/><path d="M4 -110h6v1H4z"/>',
  ) +
  repeat(60, '<path d="M-7 -137L0 -123L7 -137H4L0 -129L-4 -137Z"/>') +
  repeat(
    12,
    '<path d="M-42 -174L-17 -180L-11 -177L-24 -168L-4 -166L27 -201L18 -177L42 -190L14 -163L28 -158L9 -158L-1 -150L-7 -150L-3 -157L-28 -164L-19 -176Z M-10 -170L14 -202L3 -179Z"/>',
  ) +
  repeat(
    96,
    '<path d="M-6 -225L0 -212L6 -225Z"/><path d="M-5 -265L0 -254L5 -265Z"/>',
  ) +
  repeat(
    72,
    '<circle cy="-239" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cy="-239" r="2"/>',
  ) +
  repeat(132, '<path d="M0 -291l6 6H3l-6 -6Z"/>') +
  "</g>";
const char = (c) => String.fromCodePoint(c);
const code = (c) => "U+" + c.toString(16).toUpperCase();
const glyph = (c) =>
  '<span class="g" aria-hidden="true">' + char(c) + "</span>";
const variants = letters.flatMap((l) =>
  l.codes.map((c, j) => ({ c, l, j, path: l.paths[j] })),
);
const lookup = new Map(variants.map((v) => [char(v.c), v]));
const svg = (body, w = 100, h = 100) =>
  '<svg xmlns="http://www.w3.org/2000/svg" width="' +
  w +
  '" height="' +
  h +
  '" viewBox="0 0 ' +
  w +
  " " +
  h +
  '"><g fill="none" stroke="#153e39" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round">' +
  body +
  "</g></svg>";
const pathTag = (path, x = 0, y = 0, s = 1) =>
  '<path transform="translate(' +
  x +
  " " +
  y +
  ") scale(" +
  s +
  ')" d="' +
  path +
  '"/>';
const download = (name, content) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], { type: "image/svg+xml;charset=utf-8" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
async function copy(text, button) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement("textarea");
    document.body.append(field);
    field.value = text;
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (!ok) {
      prompt("Sao chép thủ công", text);
      return;
    }
  }
  const old = button.textContent;
  button.textContent = "Đã chép ✓";
  setTimeout(() => (button.textContent = old), 1300);
}
let group = "",
  selected = letters[0],
  page = "bang";
function detail(l, j = 0) {
  selected = l;
  const c = l.codes[j];
  const info = {
    "Nhãn bản in": l.label,
    "Quốc ngữ": l.latin.join(", ") || "Chưa rõ",
    "IPA hiện đại": l.ipa ? "/" + l.ipa + "/" : "—",
    "Ví dụ hiện đại": l.example || "—",
    "Mã riêng": code(c),
    Dạng: j + 1 + " / " + l.codes.length,
  };
  $("#detail").innerHTML =
    "<small>" +
    l.id +
    " &nbsp; / &nbsp; " +
    (l.id[0] === "P" ? "PHỤ ÂM" : "NGUYÊN ÂM") +
    '</small><div class="specimen">' +
    glyph(c) +
    "</div>" +
    (l.codes.length > 1
      ? '<div class="row">' +
        l.codes
          .map(
            (_, i) =>
              '<button data-form="' +
              i +
              '" class="' +
              (i === j ? "btn" : "") +
              '">Dạng ' +
              (i + 1) +
              "</button>",
          )
          .join("") +
        "</div>"
      : "") +
    "<dl>" +
    Object.entries(info)
      .map(([k, v]) => "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>")
      .join("") +
    "</dl><p>" +
    l.note +
    '</p><div class="row"><button class="btn" id="one">Chép ký hiệu</button><button id="vector">Tải SVG ↓</button></div><div class="refs"><a id="perma" href="#bang/' +
    l.id +
    "/" +
    (j + 1) +
    '">Liên kết ' +
    l.id +
    " · dạng " +
    (j + 1) +
    '</a><a href="#nguon">Tư liệu ↗</a></div>';
  all("[data-form]").forEach(
    (b) => (b.onclick = () => detail(l, +b.dataset.form)),
  );
  const refs = vietMap.filter(([, ref]) => ref === l.id);
  if (refs.length && j === 0) {
    const link = document.createElement("a");
    link.href = "#ma/" + l.id;
    link.textContent = "Xem " + refs.length + " mã hiện đại dùng hình này →";
    $("#detail .refs").append(link);
  }
  $("#one").onclick = (e) => copy(char(c), e.currentTarget);
  $("#vector").onclick = () =>
    download(l.id + "-" + (j + 1) + ".svg", svg(pathTag(l.paths[j])));
  all(".tile").forEach((b) => {
    b.classList.toggle("active", b.dataset.id === l.id);
    b.setAttribute("aria-pressed", b.dataset.id === l.id);
  });
}
const search = $(".search input");
let initial = "";
function render() {
  const q = search.value.trim().normalize("NFC").toLowerCase();
  const list = letters.filter(
    (l) =>
      l.id.startsWith(group) &&
      (initial
        ? l.latin.some((x) => x.includes(initial))
        : [
            l.id,
            l.label,
            ...l.latin,
            l.ipa,
            l.example,
            ...l.codes.map(code),
          ].some((x) => x.toLowerCase().includes(q))),
  );
  all("[data-group]").forEach((b) =>
    b.classList.toggle("active", group === b.dataset.group),
  );
  $("#count").textContent = list.length + " / " + letters.length;
  $("#empty").hidden = !!list.length;
  for (const b of all("[data-group]"))
    b.setAttribute("aria-pressed", String(group === b.dataset.group));
  $("#grid").innerHTML =
    list
      .map(
        (l) =>
          '<button class="tile" data-id="' +
          l.id +
          '"><em>' +
          l.id +
          "</em>" +
          glyph(l.codes[0]) +
          (l.label === "—" ? "Chưa rõ" : l.label) +
          "</button>",
      )
      .join("") || "";
  all(".tile").forEach(
    (b, i) =>
      (b.onclick = () => {
        detail(list[i]);
        if (matchMedia("(max-width:800px)").matches)
          $("#detail").scrollIntoView({ block: "nearest" });
      }),
  );
  $("#detail").hidden = !list.length;
  if (list.length) {
    const item = list.includes(selected) ? selected : list[0];
    detail(
      item,
      Math.max(
        0,
        item.codes.findIndex((c) => code(c).toLowerCase() === q),
      ),
    );
  }
  $("#compare tbody").innerHTML =
    list
      .map(
        (l) =>
          "<tr>" +
          [
            '<a href="#bang/' + l.id + '/1">' + l.id + "</a>",
            l.codes.map(glyph).join(""),
            l.label,
            l.latin.join(", ") || "—",
            l.ipa || "—",
            l.example || "—",
            l.codes.map(code).join(" · "),
          ]
            .map((x) => "<td>" + x + "</td>")
            .join("") +
          "</tr>",
      )
      .join("") || '<tr><td colspan="7">Không có nhãn tương ứng.</td></tr>';
}
search.oninput = () => {
  initial = "";
  render();
};
all("[data-group]").forEach(
  (b) =>
    (b.onclick = () => {
      group = b.dataset.group;
      if (initial) search.value = "";
      initial = "";
      render();
    }),
);
for (const a of "aăâbcdđeêghiklmnoôơpqrstuưvxy") {
  const b = document.createElement("button");
  b.innerHTML =
    a.toUpperCase() +
    "<small>" +
    (letters
      .filter((l) => l.latin.some((x) => x.includes(a)))
      .map((l) => l.id)
      .join(" ") || "—") +
    "</small>";
  b.onclick = () => {
    group = "";
    initial = search.value = a;
    render();
    $("#title").scrollIntoView();
  };
  $("#az").append(b);
}
function clearFilters() {
  group = initial = search.value = "";
  render();
}
$("#resetSearch").onclick = () => {
  clearFilters();
  search.focus();
};
const pageNames = {
  bang: "Bảng ký hiệu",
  doi: "Đối chiếu Quốc ngữ và IPA",
  viet: "Ghép dấu",
  song: "Viết Quốc ngữ 1:1",
  ma: "Tra 178 mã mở rộng",
  nguon: "Tư liệu và phương pháp",
  tai: "Tải bộ chữ",
};
function route() {
  const [name, id, form] = location.hash.slice(1).split("/");
  page = Object.hasOwn(pageNames, name) ? name : "bang";
  document.title = pageNames[page] + " · Chữ Việt cổ";
  const section = ["bang", "doi"].includes(page) ? "catalog" : page;
  for (const s of all("main>section")) s.hidden = s.id !== section;
  $(".hero").hidden = page !== "bang" || !!id;
  $("#layout").hidden = page !== "bang";
  $("#compare").hidden = page !== "doi";
  $("#title").textContent = pageNames[page];
  for (const a of all("header a:not(.brand)")) {
    const current = a.hash === "#" + (page === "ma" ? "song" : page);
    a.classList.toggle("active", current);
    if (current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  if (page === "ma") {
    $("#findCode").value = letters.some((l) => l.id === id) ? id : "";
    $("#findCode").dispatchEvent(new Event("input"));
  }
  if (page === "bang") {
    const item = letters.find((l) => l.id === id);
    if (item) {
      clearFilters();
      detail(item, item.codes[Number(form) - 1] ? Number(form) - 1 : 0);
    } else if (initial) clearFilters();
  }
  window.scrollTo(0, 0);
}
window.onhashchange = route;
render();
route();
const tokens = new Map();
for (const l of letters)
  for (const s of l.latin) {
    if (!tokens.has(s)) tokens.set(s, []);
    tokens.get(s).push(l);
  }
const sorted = [...tokens.keys()].sort((a, b) => b.length - a.length);
const input = $("#input"),
  output = $("#output");
function convert() {
  const original = input.value.normalize("NFC");
  const src = original
    .normalize("NFD")
    .replace(/[\u0300\u0301\u0303\u0309\u0323]/gu, "")
    .normalize("NFC");
  const lower = src.toLowerCase();
  const unknown = new Set(),
    ambiguous = new Set();
  let result = "";
  for (let i = 0; i < src.length;) {
    const s = sorted.find((t) => lower.startsWith(t, i));
    if (s) {
      const choices = tokens.get(s);
      if (choices.length > 1) ambiguous.add(s + " → " + choices[0].id);
      result += char(choices[0].codes[0]);
      i += s.length;
    } else {
      const c = char(src.codePointAt(i));
      if (!lookup.has(c) && /\p{L}/u.test(c)) unknown.add(c);
      result += c;
      i += c.length;
    }
  }
  output.textContent = result;
  $("#status").textContent = [
    "Ưu tiên cụm dài nhất và dạng đầu tiên.",
    src !== original ? "Đã bỏ dấu thanh." : "",
    unknown.size
      ? "Chữ chưa có ký hiệu được giữ lại sau khi bỏ thanh (" +
        [...unknown].join(", ") +
        ")."
      : "",
    ambiguous.size
      ? "Có nhiều lựa chọn, đã dùng " + [...ambiguous].join(", ") + "."
      : "",
  ].join(" ");
  $("#save").disabled = $("#copy").disabled = !result;
}
input.oninput = $("#convert").onclick = convert;
$("#clear").onclick = () => {
  input.value = "";
  convert();
  input.focus();
};
$("#copy").onclick = (e) => copy(output.textContent, e.currentTarget);
$("#save").onclick = () => {
  let x = 0,
    y = 0,
    w = 0,
    body = "";
  for (const c of output.textContent) {
    if (c === "\n") {
      y += 116;
      x = 0;
      continue;
    }
    const v = lookup.get(c);
    if (v) body += pathTag(v.path, x, y);
    else if (!/\s/.test(c))
      body +=
        '<text x="' +
        (x + 12) +
        '" y="' +
        (y + 72) +
        '" font-size="52" fill="#a35b27" stroke="none">&#' +
        c.codePointAt(0) +
        ";</text>";
    x += v ? 100 : 64;
    w = Math.max(w, x);
  }
  download("DongSon.svg", svg(body, w || 100, y + 110));
};
for (const { c, l, j } of variants) {
  const b = document.createElement("button");
  b.innerHTML =
    glyph(c) +
    l.id +
    (l.codes.length > 1 ? " · " + (j + 1) : "") +
    "<small>" +
    l.label +
    "</small>";
  b.onclick = () => {
    input.setRangeText(
      char(c),
      input.selectionStart,
      input.selectionEnd,
      "end",
    );
    input.focus();
    convert();
  };
  $("#keys").append(b);
}
convert();
for (const [id, s] of [
  [3, "thư"],
  [16, "vư"],
  [10, "pha"],
]) {
  const pair =
    id === 10
      ? pathTag(letters[id].paths[0], 0, 16, 0.8) +
        pathTag(letters[19].paths[0], 56, 16, 0.8)
      : pathTag(letters[id].paths[0], 20, 33, 0.75) +
        pathTag(letters[20].paths[0], 36, 0, 0.42);
  $("#samples").insertAdjacentHTML(
    "beforeend",
    '<div style="text-align:center">' +
      svg(pair, 130, 100) +
      "<br>" +
      s +
      "</div>",
  );
}
$("#pairs").innerHTML =
  "<h3>Vị trí dấu theo giả thuyết</h3>" + $("#samples").innerHTML;
for (const box of [$("#pairs"), $("#samples")]) {
  const ids = [
    ["P04", "N03"],
    ["P17", "N03"],
    ["P11", "N02"],
  ];
  [...box.querySelectorAll("div")].forEach((el, i) => {
    const line = document.createElement("div");
    line.innerHTML = ids[i]
      .map((id) => '<a href="#bang/' + id + '/1">' + id + "</a>")
      .join(" + ");
    el.append(line);
  });
}
for (const [file, title] of Object.entries({
  "DongSonViet.ttf": "Phông 1:1 cho máy tính",
  "DongSonViet.woff2": "Phông 1:1 cho web",
  "Viet178.csv": "178 mã hiện đại",
  "DongSon.ttf": "Phông cài trên máy",
  "DongSon.woff2": "Phông cho website",
  "DongSon-SVG.zip": "31 hình vector riêng",
  "DongSon.csv": "Bảng đối chiếu",
  "glyphs.txt": "Nét vẽ và dữ liệu gốc",
})) {
  $(file.includes("Viet") ? "#modernFiles" : "#studyFiles").insertAdjacentHTML(
    "beforeend",
    '<div class="download">' +
      title +
      '<a download href="' +
      file +
      '">' +
      file +
      " ↓</a></div>",
  );
}
