"use strict";
const firstViet = 0xe100,
  escapeViet = "\ue1ff";
const byLetter = new Map(vietMap.map(([c], i) => [c, char(firstViet + i)]));
const bySymbol = new Map(vietMap.map((row, i) => [char(firstViet + i), row]));
function encodeViet(input) {
  let result = "";
  for (const c of input.normalize("NFC")) {
    if (c === escapeViet || bySymbol.has(c)) result += escapeViet;
    result += byLetter.get(c) ?? c;
  }
  return result;
}
function decodeViet(input) {
  let result = "",
    escaped = false;
  for (const c of input) {
    if (!escaped && c === escapeViet) {
      escaped = true;
      continue;
    }
    result += escaped ? c : (bySymbol.get(c)?.[0] ?? c);
    escaped = false;
  }
  if (escaped) throw new Error("Thiếu ký tự sau dấu thoát.");
  return result;
}
const plain = $("#plain"),
  encoded = $("#encoded"),
  check = $("#check");
const sample = "Tôi yêu tiếng Việt";
function part(tag, value, cls = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = cls;
  return node;
}
function showWord(token) {
  const box = $("#parts");
  box.replaceChildren();
  for (const c of [...token].slice(0, 64)) {
    const sym = byLetter.get(c),
      row = bySymbol.get(sym);
    const tile = part("div", "");
    tile.append(
      part("span", sym ?? c, "modern"),
      part("b", c),
      part("code", code((sym ?? c).codePointAt(0))),
      part(
        "span",
        row
          ? (row[1] || "Mới") + (row[4] === "—" ? "" : " · " + row[4])
          : "Giữ nguyên",
      ),
    );
    if (row?.[1]) {
      const origin = tile.lastChild;
      origin.replaceChildren(
        reference(row[1]),
        row[4] === "—" ? "" : " · " + row[4],
      );
    }
    box.append(tile);
  }
  if ([...token].length > 64) box.append(part("p", "Hiển thị 64 ký tự đầu."));
}
function refresh(reverse = false) {
  try {
    if (reverse) plain.value = decodeViet(encoded.value);
    else encoded.value = encodeViet(plain.value);
  } catch (e) {
    plain.value = "";
    $("#parts").replaceChildren();
    $("#words").replaceChildren();
    $("#copyDemo").disabled = $("#exportDemo").disabled = true;
    check.textContent = e.message;
    return;
  }
  const src = plain.value.normalize("NFC");
  const ok =
    encodeViet(src) === encoded.value && decodeViet(encoded.value) === src;
  $("#copyDemo").disabled = $("#exportDemo").disabled = !ok || !src;
  let n = 0;
  for (const c of src) if (byLetter.has(c)) n++;
  check.textContent = ok
    ? "✓ Đọc ngược khớp · " + n + " chữ trong bảng"
    : "Có ký tự chưa mã hóa. Sửa ô Quốc ngữ để chuẩn hóa.";
  const list = $("#words");
  list.replaceChildren();
  $("#parts").replaceChildren();
  const words = src.match(/\S+/gu) ?? [];
  for (const w of words.slice(0, 40)) {
    const b = part("button", "");
    b.append(part("span", w), part("span", encodeViet(w), "modern"));
    b.onclick = () => {
      for (const other of list.children)
        other.setAttribute("aria-pressed", String(other === b));
      showWord(w);
    };
    list.append(b);
  }
  list.firstChild?.click();
  if (words.length > 40) list.append(part("span", "Phân tích 40 cụm đầu."));
}
plain.oninput = () => refresh();
encoded.oninput = () => refresh(true);
$("#resetDemo").onclick = () => {
  plain.value = sample;
  refresh();
};
$("#copyDemo").onclick = (e) => copy(encoded.value, e.currentTarget);
$("#exportDemo").onclick = () => {
  let x = 0,
    y = 0,
    w = 0,
    body = "";
  for (const c of encoded.value) {
    if (c === "\n") {
      x = 0;
      y += 118;
      if (c === "\n") continue;
    }
    const row = bySymbol.get(c);
    if (row) {
      const [, ref, extra, signs] = row;
      const stem =
        (letters.find((l) => l.id === ref)?.paths[0] ?? "") + " " + extra;
      body +=
        '<g stroke-width="5.8">' +
        pathTag(stem, x + 8, y + 29, 0.68).replace(
          "<path ",
          '<path stroke-width="8.4" ',
        ) +
        (signs ? pathTag(signs, x - 8, y) : "") +
        "</g>";
    } else if (!/\s/u.test(c) && c.codePointAt(0) >= 32) {
      body +=
        '<text x="' +
        (x + 10) +
        '" y="' +
        (y + 75) +
        '" fill="#153e39" stroke="none" font-size="46">&#' +
        c.codePointAt(0) +
        ";</text>";
    }
    x += /\s/u.test(c) ? 44 : 84;
    w = Math.max(x, w);
  }
  download("DongSon-Viet.svg", svg(body, w || 84, y + 112));
};
for (const tuple of [
  ["Tôi", "t", "ôi", "ngang", "Toiy"],
  ["yêu", "∅", "yêu", "ngang", "iwy"],
  ["tiếng", "t", "iêng", "sắc", "tizb"],
  ["Việt", "v", "iêt", "nặng", "Vidf"],
]) {
  const tr = part("tr", "");
  tuple.forEach((t) => tr.append(part("td", t)));
  tr.append(part("td", encodeViet(tuple[0]), "modern"));
  $("#exampleRows").append(tr);
}
refresh();

function reference(ref) {
  const a = part("a", ref);
  a.href = "#bang/" + ref + "/1";
  a.title = "Hình tham khảo " + ref + " trong bảng nghiên cứu";
  return a;
}
function renderCodes() {
  const q = $("#findCode").value.normalize("NFC").trim().toLowerCase();
  const box = $("#modernGrid");
  box.replaceChildren();
  for (const [letter, ref, , , tone] of vietMap) {
    const sym = byLetter.get(letter);
    const hex = code(sym.codePointAt(0));
    if (
      q &&
      !(q.length === 1
        ? letter.toLowerCase() === q
        : [hex, ref, tone].some((t) => t.toLowerCase().includes(q)))
    )
      continue;
    const card = part("div", "");
    const insert = part("button", "");
    insert.append(
      part("span", sym, "modern"),
      part("b", letter),
      part("code", hex),
    );
    insert.setAttribute("aria-label", "Chèn chữ " + letter + " " + hex);
    insert.onclick = () => {
      plain.setRangeText(
        letter,
        plain.selectionStart,
        plain.selectionEnd,
        "end",
      );
      refresh();
      location.hash = "song";
      requestAnimationFrame(() => plain.focus());
    };
    card.append(
      insert,
      ref ? reference(ref) : part("span", "Vẽ mới"),
      part("span", tone === "—" ? "Phụ âm" : tone),
    );
    box.append(card);
  }
  $("#matches").textContent = box.childElementCount + " / " + vietMap.length;
  if (!box.childElementCount) box.append(part("p", "Không tìm thấy mã."));
}
if (location.hash.startsWith("#ma/")) {
  const ref = location.hash.split("/")[1];
  if (letters.some((l) => l.id === ref)) $("#findCode").value = ref;
}
$("#findCode").oninput = renderCodes;
renderCodes();
