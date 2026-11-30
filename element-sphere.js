const elements = [
  [1,"H","Hydrogen","nonmetal","1.008","1s¹","IA",1,1],[2,"He","Helium","noble","4.0026","1s²","VIIIA",18,1],
  [3,"Li","Lithium","metal","6.94","[He] 2s¹","IA",1,2],[4,"Be","Beryllium","metal","9.0122","[He] 2s²","IIA",2,2],
  [5,"B","Boron","metalloid","10.81","[He] 2s² 2p¹","IIIA",13,2],[6,"C","Carbon","nonmetal","12.011","[He] 2s² 2p²","IVA",14,2],
  [7,"N","Nitrogen","nonmetal","14.007","[He] 2s² 2p³","VA",15,2],[8,"O","Oxygen","nonmetal","15.999","[He] 2s² 2p⁴","VIA",16,2],
  [9,"F","Fluorine","nonmetal","18.998","[He] 2s² 2p⁵","VIIA",17,2],[10,"Ne","Neon","noble","20.180","[He] 2s² 2p⁶","VIIIA",18,2],
  [11,"Na","Sodium","metal","22.990","[Ne] 3s¹","IA",1,3],[12,"Mg","Magnesium","metal","24.305","[Ne] 3s²","IIA",2,3],
  [13,"Al","Aluminium","metal","26.982","[Ne] 3s² 3p¹","IIIA",13,3],[14,"Si","Silicon","metalloid","28.085","[Ne] 3s² 3p²","IVA",14,3],
  [15,"P","Phosphorus","nonmetal","30.974","[Ne] 3s² 3p³","VA",15,3],[16,"S","Sulfur","nonmetal","32.06","[Ne] 3s² 3p⁴","VIA",16,3],
  [17,"Cl","Chlorine","nonmetal","35.45","[Ne] 3s² 3p⁵","VIIA",17,3],[18,"Ar","Argon","noble","39.948","[Ne] 3s² 3p⁶","VIIIA",18,3],
  [19,"K","Potassium","metal","39.098","[Ar] 4s¹","IA",1,4],[20,"Ca","Calcium","metal","40.078","[Ar] 4s²","IIA",2,4],
  [21,"Sc","Scandium","metal","44.956","[Ar] 3d¹ 4s²","IIIB",3,4],[22,"Ti","Titanium","metal","47.867","[Ar] 3d² 4s²","IVB",4,4],
  [23,"V","Vanadium","metal","50.942","[Ar] 3d³ 4s²","VB",5,4],[24,"Cr","Chromium","metal","51.996","[Ar] 3d⁵ 4s¹","VIB",6,4],
  [25,"Mn","Manganese","metal","54.938","[Ar] 3d⁵ 4s²","VIIB",7,4],[26,"Fe","Iron","metal","55.845","[Ar] 3d⁶ 4s²","VIIIB",8,4],
  [27,"Co","Cobalt","metal","58.933","[Ar] 3d⁷ 4s²","VIIIB",9,4],[28,"Ni","Nickel","metal","58.693","[Ar] 3d⁸ 4s²","VIIIB",10,4],
  [29,"Cu","Copper","metal","63.546","[Ar] 3d¹⁰ 4s¹","IB",11,4],[30,"Zn","Zinc","metal","65.38","[Ar] 3d¹⁰ 4s²","IIB",12,4],
  [31,"Ga","Gallium","metal","69.723","[Ar] 3d¹⁰ 4s² 4p¹","IIIA",13,4],[32,"Ge","Germanium","metalloid","72.630","[Ar] 3d¹⁰ 4s² 4p²","IVA",14,4],
  [33,"As","Arsenic","metalloid","74.922","[Ar] 3d¹⁰ 4s² 4p³","VA",15,4],[34,"Se","Selenium","nonmetal","78.971","[Ar] 3d¹⁰ 4s² 4p⁴","VIA",16,4],
  [35,"Br","Bromine","nonmetal","79.904","[Ar] 3d¹⁰ 4s² 4p⁵","VIIA",17,4],[36,"Kr","Krypton","noble","83.798","[Ar] 3d¹⁰ 4s² 4p⁶","VIIIA",18,4]
];

const accentByCategory = {
  metal: "#63aaff",
  metalloid: "#55dfbd",
  nonmetal: "#9be64b",
  noble: "#b68cff"
};
const highlights = new Set([1,6,8,10,26,29,35]);
const categoryNames = {
  metal: "Kim loại",
  metalloid: "Á kim",
  nonmetal: "Phi kim",
  noble: "Khí hiếm"
};
const electronegativity = [
  null, 2.20, null, 0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98,
  null, 0.93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, null, 0.82,
  1.00, 1.36, 1.54, 1.63, 1.66, 1.55, 1.83, 1.88, 1.91, 1.90,
  1.65, 1.81, 2.01, 2.18, 2.55, 2.96, 3.00
];
const oxideBaseData = {
  1: { oxide: "H₂O", counterpart: "—", counterpartType: "OH", oxidationState: "+1", character: "neutral", label: "Trung tính", note: "Nước là oxide của hydrogen; không có hydroxide cao nhất riêng." },
  2: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Helium không tạo oxide hoặc hydroxide phổ biến trong điều kiện thường." },
  3: { oxide: "Li₂O", counterpart: "LiOH", counterpartType: "OH", oxidationState: "+1", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  4: { oxide: "BeO", counterpart: "Be(OH)₂", counterpartType: "OH", oxidationState: "+2", character: "amphoteric", label: "Lưỡng tính", note: "Oxide và hydroxide có tính lưỡng tính." },
  5: { oxide: "B₂O₃", counterpart: "H₃BO₃", counterpartType: "Axit", oxidationState: "+3", character: "acidic", label: "Axit", note: "B₂O₃ là oxide axit; H₃BO₃ là axit boric tương ứng." },
  6: { oxide: "CO₂", counterpart: "H₂CO₃", counterpartType: "Axit", oxidationState: "+4", character: "acidic", label: "Axit", note: "H₂CO₃ chỉ tồn tại cân bằng trong dung dịch nước." },
  7: { oxide: "N₂O₅", counterpart: "HNO₃", counterpartType: "Axit", oxidationState: "+5", character: "acidic", label: "Axit", note: "N₂O₅ là oxide axit; HNO₃ là axit tương ứng." },
  8: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Oxygen không có oxide cao nhất của chính nó theo quy ước này." },
  9: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Fluorine không tạo oxide cao nhất phổ biến." },
  10: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Neon không tạo oxide hoặc hydroxide phổ biến trong điều kiện thường." },
  11: { oxide: "Na₂O", counterpart: "NaOH", counterpartType: "OH", oxidationState: "+1", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  12: { oxide: "MgO", counterpart: "Mg(OH)₂", counterpartType: "OH", oxidationState: "+2", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  13: { oxide: "Al₂O₃", counterpart: "Al(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "amphoteric", label: "Lưỡng tính", note: "Oxide và hydroxide có tính lưỡng tính." },
  14: { oxide: "SiO₂", counterpart: "H₂SiO₃", counterpartType: "Axit", oxidationState: "+4", character: "acidic", label: "Axit", note: "H₂SiO₃ là cách biểu diễn axit silixic thường dùng trong chương trình phổ thông." },
  15: { oxide: "P₂O₅", counterpart: "H₃PO₄", counterpartType: "Axit", oxidationState: "+5", character: "acidic", label: "Axit", note: "P₂O₅ là công thức quy ước; phân tử oxide thường gặp là P₄O₁₀." },
  16: { oxide: "SO₃", counterpart: "H₂SO₄", counterpartType: "Axit", oxidationState: "+6", character: "acidic", label: "Axit", note: "SO₃ là oxide axit; H₂SO₄ là axit tương ứng." },
  17: { oxide: "Cl₂O₇", counterpart: "HClO₄", counterpartType: "Axit", oxidationState: "+7", character: "acidic", label: "Axit", note: "Cl₂O₇ là oxide axit; HClO₄ là axit tương ứng." },
  18: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Argon không tạo oxide hoặc hydroxide phổ biến trong điều kiện thường." },
  19: { oxide: "K₂O", counterpart: "KOH", counterpartType: "OH", oxidationState: "+1", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  20: { oxide: "CaO", counterpart: "Ca(OH)₂", counterpartType: "OH", oxidationState: "+2", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  21: { oxide: "Sc₂O₃", counterpart: "Sc(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ yếu." },
  22: { oxide: "TiO₂", counterpart: "Ti(OH)₄", counterpartType: "OH", oxidationState: "+4", character: "amphoteric", label: "Lưỡng tính", note: "Tính lưỡng tính yếu; hợp chất hydroxide được biểu diễn theo quy ước phổ thông." },
  23: { oxide: "V₂O₅", counterpart: "H₃VO₄", counterpartType: "Axit", oxidationState: "+5", character: "acidic", label: "Axit", note: "V₂O₅ có tính oxide axit; H₃VO₄ là axit vanadic tương ứng." },
  24: { oxide: "CrO₃", counterpart: "H₂CrO₄", counterpartType: "Axit", oxidationState: "+6", character: "acidic", label: "Axit", note: "CrO₃ là oxide axit; H₂CrO₄ là axit cromic tương ứng." },
  25: { oxide: "Mn₂O₇", counterpart: "HMnO₄", counterpartType: "Axit", oxidationState: "+7", character: "acidic", label: "Axit", note: "Mn₂O₇ là oxide axit; HMnO₄ là axit permanganic tương ứng." },
  26: { oxide: "Fe₂O₃", counterpart: "Fe(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "basic", label: "Bazơ", note: "Biểu diễn theo số oxi hóa cao thường gặp của sắt trong oxide và hydroxide." },
  27: { oxide: "Co₂O₃", counterpart: "Co(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "basic", label: "Bazơ", note: "Biểu diễn theo hợp chất cobalt(III) thường dùng để minh họa." },
  28: { oxide: "Ni₂O₃", counterpart: "Ni(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "basic", label: "Bazơ", note: "Biểu diễn theo hợp chất nickel(III) thường dùng để minh họa." },
  29: { oxide: "CuO", counterpart: "Cu(OH)₂", counterpartType: "OH", oxidationState: "+2", character: "basic", label: "Bazơ", note: "Oxide và hydroxide có tính bazơ." },
  30: { oxide: "ZnO", counterpart: "Zn(OH)₂", counterpartType: "OH", oxidationState: "+2", character: "amphoteric", label: "Lưỡng tính", note: "Oxide và hydroxide có tính lưỡng tính." },
  31: { oxide: "Ga₂O₃", counterpart: "Ga(OH)₃", counterpartType: "OH", oxidationState: "+3", character: "amphoteric", label: "Lưỡng tính", note: "Oxide và hydroxide có tính lưỡng tính." },
  32: { oxide: "GeO₂", counterpart: "Ge(OH)₄", counterpartType: "OH", oxidationState: "+4", character: "amphoteric", label: "Lưỡng tính", note: "GeO₂ có tính lưỡng tính yếu." },
  33: { oxide: "As₂O₅", counterpart: "H₃AsO₄", counterpartType: "Axit", oxidationState: "+5", character: "acidic", label: "Axit", note: "As₂O₅ là oxide axit; H₃AsO₄ là axit arsenic tương ứng." },
  34: { oxide: "SeO₃", counterpart: "H₂SeO₄", counterpartType: "Axit", oxidationState: "+6", character: "acidic", label: "Axit", note: "SeO₃ là oxide axit; H₂SeO₄ là axit selenic tương ứng." },
  35: { oxide: "Br₂O₇", counterpart: "HBrO₄", counterpartType: "Axit", oxidationState: "+7", character: "acidic", label: "Axit", note: "Br₂O₇ là oxide axit; HBrO₄ là axit perbromic tương ứng." },
  36: { oxide: "—", counterpart: "—", counterpartType: "OH/axit", oxidationState: "—", character: "unavailable", label: "Không áp dụng", note: "Krypton không tạo oxide hoặc hydroxide phổ biến trong điều kiện thường." }
};
const oxideBaseColors = {
  basic: "#ff6b2f",
  amphoteric: "#00f5d4",
  acidic: "#d448ff",
  neutral: "#76a9ff",
  unavailable: "#6f86a8"
};
const atomicRadii = [
  null, 32, 46, 133, 102, 85, 75, 71, 63, 64,
  67, 155, 139, 126, 116, 111, 103, 99, 96, 196,
  171, 148, 136, 134, 122, 119, 116, 111, 110, 112,
  118, 124, 121, 121, 116, 114, 117
];
const largestAtomicRadius = Math.max(...atomicRadii.slice(1));

function getAtomicRadiusDiameter(radius) {
  return `${(radius / largestAtomicRadius * 48).toFixed(2)}px`;
}

function getNonmetallicCharacterLevel(group, period) {
  const upperRightTrend = 0.62 * ((4 - period) / 3) + 0.38 * ((Math.min(group, 17) - 1) / 16);
  return 0.12 + 0.88 * upperRightTrend;
}

const electronShells = [
  [1], [2], [2,1], [2,2], [2,3], [2,4], [2,5], [2,6], [2,7], [2,8],
  [2,8,1], [2,8,2], [2,8,3], [2,8,4], [2,8,5], [2,8,6], [2,8,7], [2,8,8],
  [2,8,8,1], [2,8,8,2], [2,8,9,2], [2,8,10,2], [2,8,11,2], [2,8,13,1],
  [2,8,13,2], [2,8,14,2], [2,8,15,2], [2,8,16,2], [2,8,18,1], [2,8,18,2],
  [2,8,18,3], [2,8,18,4], [2,8,18,5], [2,8,18,6], [2,8,18,7], [2,8,18,8]
];

const sphere = document.querySelector("#element-sphere");
const periodicGrid = document.querySelector("#periodic-grid");
const shell = document.querySelector(".sphere-shell");
const scene = document.querySelector(".scene");
const dialog = document.querySelector("#element-dialog");
const dialogContent = document.querySelector("#dialog-content");
const searchInput = document.querySelector("#element-search");
const searchCount = document.querySelector("#search-count");
const noResults = document.querySelector("#no-results");
const tableHint = document.querySelector(".table-hint");
const categoryFilters = document.querySelectorAll(".category-filter[data-category]");
const compareToggle = document.querySelector("#compare-toggle");
const oxideBaseToggle = document.querySelector("#oxide-base-toggle");
const oxideBaseLegend = document.querySelector("#oxide-base-legend");
const nonmetalCharacterLegend = document.querySelector("#nonmetal-character-legend");
function updateNonmetalCharacterLegend() {
  if (nonmetalCharacterLegend) {
    nonmetalCharacterLegend.hidden = !(
      !document.body.classList.contains("oxide-base-view")
      && document.body.classList.contains("nonmetal-view")
    );
  }
}
let mode = document.body.classList.contains("mode-table") ? "table" : "sphere";
let selectedCategory = "all";
let comparisonSelection = [];
let rotationX = -12;
let rotationY = 18;
let dragging = false;
let previousX = 0;
let previousY = 0;
let playing = true;
let speed = 1;
let lights = true;
let electronModelAnimation = null;

const legacyGroupLabels = [
  "IA", "IIA", "IIIB", "IVB", "VB", "VIB", "VIIB", "VIIIB", "VIIIB",
  "VIIIB", "IB", "IIB", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"
];

for (let group = 1; group <= 18; group += 1) {
  const label = document.createElement("span");
  label.className = "group-label";
  label.setAttribute("aria-label", `Nhóm ${group} (${legacyGroupLabels[group - 1]})`);
  const groupNumber = document.createElement("span");
  groupNumber.textContent = group;
  const legacyLabel = document.createElement("small");
  legacyLabel.className = "legacy-group-label";
  legacyLabel.textContent = legacyGroupLabels[group - 1];
  label.append(groupNumber, legacyLabel);
  label.style.gridColumn = String(group + 1);
  label.style.gridRow = "1";
  document.querySelector("#group-labels").appendChild(label);
}
for (let period = 1; period <= 4; period += 1) {
  const label = document.createElement("span");
  label.textContent = period;
  label.style.gridColumn = "1";
  label.style.gridRow = String(period + 1);
  document.querySelector("#period-labels").appendChild(label);
}

elements.forEach(element => {
  const [number, symbol, name, category, mass, configuration, , group, period] = element;
  const enValue = electronegativity[number] === null
    ? "—"
    : electronegativity[number].toFixed(2);
  const atomicRadius = atomicRadii[number];
  const atomicRadiusValue = `${atomicRadius} pm`;
  const oxideBase = oxideBaseData[number];
  const card = document.createElement("button");
  card.type = "button";
  card.className = "element-card";
  card.dataset.number = number;
  card.dataset.symbol = normalizeSearchText(symbol);
  card.dataset.category = category;
  card.dataset.group = group;
  card.dataset.period = period;
  card.dataset.oxideBaseCharacter = oxideBase.character;
  card.dataset.search = normalizeSearchText([
    number, symbol, name, category, categoryNames[category], `group ${group}`,
    `period ${period}`, `EN ${enValue}`, `radius ${atomicRadiusValue}`
  ].join(" "));
  card.style.setProperty("--accent", accentByCategory[category]);
  card.style.setProperty("--nonmetal-character-level", `${(getNonmetallicCharacterLevel(group, period) * 100).toFixed(1)}%`);
  card.style.setProperty("--oxide-base-color", oxideBaseColors[oxideBase.character]);
  card.setAttribute("aria-label", `${number}. ${name} (${symbol}), ${categoryNames[category]}, chu kỳ ${period}, nhóm ${group}, độ âm điện ${enValue}, bán kính cộng hoá trị đơn ${atomicRadiusValue}. Oxide cao nhất ${oxideBase.oxide}, số oxi hóa ${oxideBase.oxidationState}; ${oxideBase.counterpartType} ${oxideBase.counterpart}; ${oxideBase.label}.`);
  card.title = `Oxit cao nhất: ${oxideBase.oxide} (${oxideBase.oxidationState}); ${oxideBase.counterpartType}: ${oxideBase.counterpart}. ${oxideBase.note}`;
  const sphereRadiusMarkup = mode === "sphere"
    ? `<span class="atomic-radius-value">r ${atomicRadiusValue}</span>`
    : "";
  card.innerHTML = `<span class="number">${number}</span><strong class="symbol">${symbol}</strong><span class="name">${name}</span>${sphereRadiusMarkup}<span class="oxide-base-info" aria-hidden="true"><span>Ox: ${oxideBase.oxide}</span><span>${oxideBase.counterpartType}: ${oxideBase.counterpart}</span><strong>${oxideBase.label}</strong></span><span class="character-band nonmetal-character-band" aria-hidden="true"><i></i></span>`;
  card.style.gridColumn = String(group + 1);
  card.style.gridRow = String(period + 1);
  if (highlights.has(number)) card.classList.add("highlight");
  card.addEventListener("click", () => {
    if (document.body.classList.contains("comparison-mode")) {
      selectComparisonElement(element, card);
      return;
    }
    openDetails(element);
  });
  (mode === "table" ? periodicGrid : sphere).appendChild(card);
});

function normalizeSearchText(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}

function applySearch() {
  const query = normalizeSearchText(searchInput.value);
  const cards = [...document.querySelectorAll(".element-card")];
  const numericQuery = /^\d+$/.test(query);
  const exactSymbolQuery = !numericQuery && cards.some(card => card.dataset.symbol === query);
  let visibleCount = 0;
  cards.forEach(card => {
    const categoryMatches = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const searchMatches = !query
      || (numericQuery
        ? card.dataset.number === String(Number(query))
        : exactSymbolQuery
          ? card.dataset.symbol === query
          : card.dataset.search.includes(query));
    const matches = categoryMatches && searchMatches;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  searchCount.textContent = `${visibleCount} / ${elements.length}`;
  noResults.hidden = visibleCount > 0;
}

function updateTableHint() {
  if (document.body.classList.contains("comparison-mode")) {
    if (comparisonSelection.length === 0) {
      tableHint.textContent = "Chọn nguyên tố thứ nhất để bắt đầu so sánh.";
    } else if (comparisonSelection.length === 1) {
      const [, symbol, name] = comparisonSelection[0];
      tableHint.textContent = `Đã chọn ${name} (${symbol}) · chọn nguyên tố thứ hai.`;
    } else {
      tableHint.textContent = "Đã chọn hai nguyên tố · nhấn một nguyên tố khác để tạo cặp so sánh mới.";
    }
    return;
  }
  tableHint.textContent = selectedCategory === "all"
    ? "Cột là nhóm IUPAC (kèm ký hiệu A/B) · hàng là chu kỳ · chọn nguyên tố để xem chi tiết."
    : `Đang lọc: ${categoryNames[selectedCategory]} · chọn nguyên tố để xem chi tiết.`;
}

function openComparison(first, second) {
  const getValues = element => {
    const [number, symbol, name, category, mass, configuration, , group, period] = element;
    const oxideBase = oxideBaseData[number];
    return {
      number,
      symbol,
      name,
      category: categoryNames[category],
      mass,
      configuration,
      shells: electronShells[number - 1].join(" · "),
      group,
      period,
      electronegativity: electronegativity[number],
      atomicRadius: `${atomicRadii[number]} pm`,
      oxide: oxideBase.oxide,
      counterpart: `${oxideBase.counterpartType}: ${oxideBase.counterpart}`,
      character: oxideBase.label
    };
  };
  const firstValues = getValues(first);
  const secondValues = getValues(second);
  const rows = [
    ["Số hiệu nguyên tử", firstValues.number, secondValues.number],
    ["Nguyên tử khối", firstValues.mass, secondValues.mass],
    ["Phân loại", firstValues.category, secondValues.category],
    ["Chu kỳ", firstValues.period, secondValues.period],
    ["Nhóm IUPAC", firstValues.group, secondValues.group],
    ["Cấu hình electron", firstValues.configuration, secondValues.configuration],
    ["Electron theo lớp", firstValues.shells, secondValues.shells],
    ["Độ âm điện", firstValues, secondValues],
    ["Bán kính cộng hoá trị đơn", firstValues.atomicRadius, secondValues.atomicRadius],
    ["Oxit cao nhất", firstValues.oxide, secondValues.oxide],
    ["OH / axit tương ứng", firstValues.counterpart, secondValues.counterpart],
    ["Tính axit–bazơ", firstValues.character, secondValues.character]
  ];
  const rowMarkup = rows.map(([label, firstValue, secondValue]) => {
    const renderValue = value => {
      if (label !== "Độ âm điện") return value;
      if (value.electronegativity === null) {
        return `<span class="comparison-en-unknown">Chưa xác định</span>`;
      }
      const position = `${(value.electronegativity / 4 * 100).toFixed(1)}%`;
      return `<div class="comparison-en-value">
        <strong>${value.electronegativity.toFixed(2)} (Pauling)</strong>
        <span class="comparison-en-track" role="img" aria-label="Độ âm điện ${value.electronegativity.toFixed(2)} trên thang Pauling từ 0 đến 4">
          <i style="--comparison-en-position:${position}"></i>
        </span>
      </div>`;
    };
    return `<tr><th scope="row">${label}</th><td>${renderValue(firstValue)}</td><td>${renderValue(secondValue)}</td></tr>`;
  }).join("");
  dialogContent.innerHTML = `
    <section class="comparison-content">
      <header class="comparison-heading">
        <p>Đối chiếu nguyên tố</p>
        <h2>So sánh hai nguyên tố</h2>
      </header>
      <table class="comparison-table">
        <thead><tr>
          <th scope="col">Thuộc tính</th>
          <th scope="col" style="--comparison-accent:${accentByCategory[first[3]]}"><strong>${firstValues.symbol}</strong><span>${firstValues.name}</span></th>
          <th scope="col" style="--comparison-accent:${accentByCategory[second[3]]}"><strong>${secondValues.symbol}</strong><span>${secondValues.name}</span></th>
        </tr></thead>
        <tbody>${rowMarkup}</tbody>
      </table>
      <div class="comparison-en-legend" aria-label="Thang màu độ âm điện Pauling">
        <small>Thấp · 0</small>
        <span class="comparison-en-gradient" aria-hidden="true"></span>
        <small>Cao · 4</small>
      </div>
      <p class="comparison-note">Màu chuyển từ xanh (thấp) sang đỏ (cao); vị trí chấm biểu thị giá trị trên thang Pauling. Một số nguyên tố chưa có độ âm điện xác định.</p>
    </section>`;
  dialog.showModal();
}

function selectComparisonElement(element, card) {
  if (comparisonSelection.length === 2) {
    document.querySelectorAll(".element-card.compare-selected").forEach(selectedCard => {
      selectedCard.classList.remove("compare-selected");
      selectedCard.setAttribute("aria-pressed", "false");
    });
    comparisonSelection = [];
  }
  if (comparisonSelection.length === 1 && comparisonSelection[0][0] === element[0]) {
    comparisonSelection = [];
    card.classList.remove("compare-selected");
    card.setAttribute("aria-pressed", "false");
    updateTableHint();
    return;
  }
  comparisonSelection.push(element);
  card.classList.add("compare-selected");
  card.setAttribute("aria-pressed", "true");
  updateTableHint();
  if (comparisonSelection.length === 2) {
    openComparison(comparisonSelection[0], comparisonSelection[1]);
  }
}

searchInput.addEventListener("input", applySearch);
categoryFilters.forEach(button => {
  const category = button.dataset.category;
  const count = category === "all"
    ? elements.length
    : elements.filter(element => element[3] === category).length;
  button.querySelector(".filter-count").textContent = count;
  button.addEventListener("click", () => {
    selectedCategory = category;
    document.body.classList.toggle("category-view", category !== "all");
    document.body.classList.toggle("nonmetal-view", category === "nonmetal");
    updateNonmetalCharacterLegend();
    updateTableHint();
    categoryFilters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    applySearch();
  });
});

if (compareToggle) {
  compareToggle.addEventListener("click", () => {
    const enabled = !document.body.classList.contains("comparison-mode");
    document.body.classList.toggle("comparison-mode", enabled);
    comparisonSelection = [];
    document.querySelectorAll(".element-card").forEach(card => {
      card.classList.remove("compare-selected");
      if (enabled) {
        card.setAttribute("aria-pressed", "false");
      } else {
        card.removeAttribute("aria-pressed");
      }
    });
    compareToggle.setAttribute("aria-pressed", String(enabled));
    if (enabled) {
      selectedCategory = "all";
      searchInput.value = "";
      document.body.classList.remove("category-view", "nonmetal-view");
      categoryFilters.forEach(filter => {
        const active = filter.dataset.category === "all";
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      applySearch();
    }
    updateNonmetalCharacterLegend();
    updateTableHint();
  });
}

if (oxideBaseToggle && oxideBaseLegend) {
  oxideBaseToggle.addEventListener("click", () => {
    const enabled = !document.body.classList.contains("oxide-base-view");
    document.body.classList.toggle("oxide-base-view", enabled);
    oxideBaseToggle.setAttribute("aria-pressed", String(enabled));
    oxideBaseLegend.hidden = !enabled;
    updateNonmetalCharacterLegend();
  });
}

function spherePosition(index) {
  const y = 1 - ((index + 0.5) / elements.length) * 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (3 - Math.sqrt(5)) * (index + 0.5);
  return { x: Math.cos(theta) * radius * 0.74, y: y * 0.74, z: Math.sin(theta) * radius * 0.74 };
}

function getSphereRadius() {
  return shell.clientWidth * 0.39;
}

function updateLayout() {
  const radius = getSphereRadius();
  const cosX = Math.cos(rotationX * Math.PI / 180);
  const sinX = Math.sin(rotationX * Math.PI / 180);
  const cosY = Math.cos(rotationY * Math.PI / 180);
  const sinY = Math.sin(rotationY * Math.PI / 180);

  document.querySelectorAll(".element-card").forEach((card, index) => {
    if (mode === "table") {
      card.style.gridColumn = String(Number(card.dataset.group) + 1);
      card.style.gridRow = String(Number(card.dataset.period) + 1);
      card.style.transform = "none";
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
      card.style.filter = "none";
      card.style.zIndex = "10";
      return;
    }
    card.style.gridColumn = "";
    card.style.gridRow = "";
    const position = spherePosition(index);

    let x = position.x;
    let y = position.y;
    let z = position.z;
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;
    x = x1;
    z = z1;
    const y1 = y * cosX - z * sinX;
    const z2 = y * sinX + z * cosX;
    y = y1;
    z = z2;

    const depthScale = 0.82 + (z + 1) * 0.13;
    const visible = z > -0.56;
    const px = x * radius;
    const py = y * radius;
    card.style.transform = `translate3d(${px}px, ${py}px, ${z * radius * 0.78}px) scale(${depthScale})`;
    card.style.opacity = visible ? String(0.78 + (z + 1) * 0.11) : "0";
    card.style.pointerEvents = visible ? "auto" : "none";
    card.style.zIndex = String(Math.round((z + 1) * 100));
  });
}

function createElectronModel(number, symbol, accent, shells) {
  const shellNames = ["K", "L", "M", "N"];
  const spheres = shells.map((count, index) => {
    const size = 84 + index * 24;
    const radius = size / 2;
    const electrons = Array.from({ length: count }, (_, electron) => {
      const y = count === 1 ? 0 : 1 - (2 * (electron + 0.5)) / count;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = electron * Math.PI * (3 - Math.sqrt(5));
      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const fixedAngle = count === 1 ? 0 : (360 / count) * electron;
      return `<i class="periodic-electron-point" style="--electron-angle:${fixedAngle}deg;--orbit-radius:${(radius - 4).toFixed(1)}px" data-x="${x.toFixed(2)}" data-y="${(y * radius).toFixed(2)}" data-z="${z.toFixed(2)}" data-radius="${radius.toFixed(2)}" data-phase="${(theta + index).toFixed(2)}" aria-hidden="true"></i>`;
    }).join("");
    return `
      <div class="periodic-electron-sphere"
        style="width:${size}px;height:${size}px"
        aria-label="Lớp ${shellNames[index]} có ${count} electron">
        ${electrons}
      </div>
    `;
  }).join("");
  return `
    <div class="periodic-atom-model" tabindex="0" aria-label="Mô hình cầu electron của ${symbol}. Kéo để xoay hoặc dùng các phím mũi tên." style="--accent:${accent}">
      <div class="periodic-atom-stage">${spheres}</div>
      <div class="periodic-nucleus-marker">${symbol}</div>
    </div>
  `;
}

function startElectronModelAnimation() {
  if (electronModelAnimation !== null) cancelAnimationFrame(electronModelAnimation);
  const model = dialogContent.querySelector(".periodic-atom-model");
  if (!model) return;

  const stage = model.querySelector(".periodic-atom-stage");
  const points = [...model.querySelectorAll(".periodic-electron-point")];
  let rotationX = -12;
  let rotationY = 18;
  let dragging = false;
  let previousX = 0;
  let previousY = 0;
  const updateRotation = () => {
    stage.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  };
  model.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    model.classList.add("is-rotating");
    model.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  model.addEventListener("pointermove", event => {
    if (!dragging) return;
    rotationY += (event.clientX - previousX) * 0.6;
    rotationX -= (event.clientY - previousY) * 0.6;
    previousX = event.clientX;
    previousY = event.clientY;
    updateRotation();
  });
  const stopDragging = event => {
    dragging = false;
    model.classList.remove("is-rotating");
    if (model.hasPointerCapture(event.pointerId)) model.releasePointerCapture(event.pointerId);
  };
  model.addEventListener("pointerup", stopDragging);
  model.addEventListener("pointercancel", stopDragging);
  model.addEventListener("keydown", event => {
    const rotationStep = 8;
    if (event.key === "ArrowLeft") rotationY -= rotationStep;
    else if (event.key === "ArrowRight") rotationY += rotationStep;
    else if (event.key === "ArrowUp") rotationX -= rotationStep;
    else if (event.key === "ArrowDown") rotationX += rotationStep;
    else return;
    event.preventDefault();
    updateRotation();
  });
  const animateElectrons = time => {
    const xw = time * 0.00055;
    const yw = time * 0.00038;
    points.forEach(point => {
      let x = Number(point.dataset.x);
      let y = Number(point.dataset.y);
      let z = Number(point.dataset.z);
      const phase = Number(point.dataset.phase);
      let w = Math.sin(phase + time * 0.0011) * 11;
      const cosXW = Math.cos(xw);
      const sinXW = Math.sin(xw);
      const rotatedX = x * cosXW - w * sinXW;
      w = x * sinXW + w * cosXW;
      x = rotatedX;
      const cosYW = Math.cos(yw);
      const sinYW = Math.sin(yw);
      const rotatedZ = z * cosYW - w * sinYW;
      w = z * sinYW + w * cosYW;
      z = rotatedZ;
      const perspective = 260 / (260 - w);
      const projectedX = x * perspective;
      const projectedY = y * perspective;
      const projectedZ = z * perspective;
      const scale = Math.max(0.55, perspective * 0.92);
      const wDepth = Math.max(-1, Math.min(1, w / (Number(point.dataset.radius) + 11)));
      const brightness = 0.85 + (wDepth + 1) * 0.2;
      point.style.setProperty("--w-hue", `${Math.round(wDepth * 95)}deg`);
      point.style.setProperty("--w-brightness", brightness.toFixed(2));
      point.style.setProperty("--w-brightness-peak", (brightness + 0.45).toFixed(2));
      point.style.transform = `translate3d(${projectedX.toFixed(2)}px,${projectedY.toFixed(2)}px,${projectedZ.toFixed(2)}px) rotateY(${-rotationY}deg) rotateX(${-rotationX}deg) scale(${scale.toFixed(3)})`;
      point.style.opacity = String(Math.max(0.48, Math.min(1, perspective)));
    });
    electronModelAnimation = requestAnimationFrame(animateElectrons);
  };
  electronModelAnimation = requestAnimationFrame(animateElectrons);
}

function openDetails(element) {
  const [number, symbol, name, category, mass, configuration, , group, period] = element;
  const accent = accentByCategory[category];
  const shells = electronShells[number - 1];
  const modelMarkup = createElectronModel(number, symbol, accent, shells);
  const electronegativityNumber = electronegativity[number];
  const electronegativityValue = electronegativityNumber === null
    ? "Không xác định"
    : `${electronegativityNumber.toFixed(2)} (Pauling)`;
  const atomicRadius = atomicRadii[number];
  const oxideBase = oxideBaseData[number];
  const electronegativityPosition = electronegativityNumber === null
    ? null
    : `${Math.min(100, (electronegativityNumber / 4) * 100).toFixed(1)}%`;
  dialogContent.innerHTML = `
    <div class="detail-content" style="--detail-accent:${accent}">
      <div class="detail-heading">
        <div class="detail-symbol">${symbol}</div>
        <div><small>NGUYÊN TỐ SỐ ${number}</small><h2>${name}</h2><p>${categoryNames[category]}</p></div>
      </div>
      <div class="detail-body">
        <section class="atom-visual" aria-label="Mô hình cầu electron">
          ${modelMarkup}
          <p>Kéo quả cầu để xoay mô hình nguyên tử</p>
          <small>Lớp vỏ electron: ${shells.join(" · ")} · Mô hình minh họa.</small>
        </section>
        <section class="detail-info" aria-label="Thông tin nguyên tố">
          <div class="detail-grid">
            <div><span>Số hiệu nguyên tử</span><strong>${number}</strong></div>
            <div><span>Nguyên tử khối</span><strong>${mass}</strong></div>
            <div><span>Chu kỳ</span><strong>${period}</strong></div>
            <div><span>Nhóm (IUPAC)</span><strong>${group}</strong></div>
            <div class="atomic-radius-info">
              <span>Bán kính cộng hoá trị đơn</span>
              <strong>${atomicRadius} pm</strong>
              <i class="atomic-radius-detail-disc" style="--atomic-radius-diameter:${getAtomicRadiusDiameter(atomicRadius)}" aria-hidden="true"></i>
            </div>
            <div class="electronegativity-info${electronegativityPosition === null ? " unavailable" : ""}">
              <span>Độ âm điện</span>
              <strong>${electronegativityValue}</strong>
              <div class="electronegativity-heat" role="img" aria-label="Thang màu độ âm điện từ thấp đến cao">
                ${electronegativityPosition === null ? "" : `<i class="electronegativity-marker" style="--electronegativity-position:${electronegativityPosition}"></i>`}
              </div>
              <div class="electronegativity-legend" aria-hidden="true"><small>Thấp · 0</small><small>Cao · 4</small></div>
            </div>
            <div><span>Phân loại</span><strong>${categoryNames[category]}</strong></div>
            <div class="configuration"><span>Cấu hình electron</span><strong>${configuration}</strong></div>
            <div class="oxide-base-info-detail">
              <span>Oxit cao nhất · số oxi hóa ${oxideBase.oxidationState}</span><strong>${oxideBase.oxide}</strong>
              <span>${oxideBase.counterpartType} tương ứng</span><strong>${oxideBase.counterpart}</strong>
              <span>Tính axit–bazơ</span><strong>${oxideBase.label}</strong>
              <small>${oxideBase.note}</small>
            </div>
          </div>
        </section>
      </div>
    </div>`;
  dialog.showModal();
  startElectronModelAnimation();
}

document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  if (electronModelAnimation !== null) cancelAnimationFrame(electronModelAnimation);
  electronModelAnimation = null;
});

scene.addEventListener("pointerdown", event => {
  if (event.target.closest(".element-card")) return;
  dragging = true;
  previousX = event.clientX;
  previousY = event.clientY;
  scene.classList.add("dragging");
  scene.setPointerCapture(event.pointerId);
});
scene.addEventListener("pointermove", event => {
  if (!dragging) return;
  const deltaX = event.clientX - previousX;
  const deltaY = event.clientY - previousY;
  previousX = event.clientX;
  previousY = event.clientY;
  rotationY += deltaX * 0.32;
  rotationX = Math.max(-75, Math.min(75, rotationX - deltaY * 0.32));
  updateLayout();
});
scene.addEventListener("pointerup", event => {
  dragging = false;
  scene.classList.remove("dragging");
  if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
});
scene.addEventListener("pointercancel", () => { dragging = false; scene.classList.remove("dragging"); });
scene.addEventListener("wheel", event => {
  event.preventDefault();
  const scale = shell.style.zoom ? parseFloat(shell.style.zoom) : 1;
  shell.style.zoom = String(Math.max(.72, Math.min(1.28, scale - event.deltaY * 0.0005)));
}, { passive: false });

document.querySelectorAll(".mode-switcher button").forEach(button => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.querySelectorAll(".element-card").forEach(card => {
      (mode === "table" ? periodicGrid : sphere).appendChild(card);
    });
    document.querySelectorAll(".mode-switcher button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.body.classList.toggle("mode-table", mode === "table");
    updateLayout();
  });
});

document.querySelector("#play-toggle").addEventListener("click", event => {
  playing = !playing;
  event.currentTarget.textContent = playing ? "Ⅱ" : "▶";
  event.currentTarget.title = playing ? "Tạm dừng" : "Tiếp tục";
});
document.querySelector("#reset-view").addEventListener("click", () => {
  rotationX = -12;
  rotationY = 18;
  shell.style.zoom = "1";
  updateLayout();
});
document.querySelector("#speed-toggle").addEventListener("click", event => {
  speed = speed === 1 ? 2 : speed === 2 ? 0.5 : 1;
  event.currentTarget.textContent = `${speed}×`;
});
document.querySelector("#light-toggle").addEventListener("click", event => {
  lights = !lights;
  document.body.classList.toggle("lights-off", !lights);
  event.currentTarget.classList.toggle("active", !lights);
});

let lastTime = performance.now();
function animate(time) {
  const delta = Math.min(32, time - lastTime);
  lastTime = time;
  if (playing && mode !== "table" && !dragging) rotationY += delta * 0.004 * speed;
  updateLayout();
  requestAnimationFrame(animate);
}

window.addEventListener("resize", updateLayout);
updateLayout();
requestAnimationFrame(animate);

const canvas = document.querySelector("#starfield");
const context = canvas.getContext("2d");
const stars = [];
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars.length = 0;
  const starCount = Math.max(260, Math.round(innerWidth * innerHeight / 4000));
  for (let i = 0; i < starCount; i += 1) {
    stars.push({ x: Math.random()*innerWidth, y: Math.random()*innerHeight, radius: Math.random()*1.35+.25, alpha: Math.random()*.62+.2, phase: Math.random()*Math.PI*2 });
  }
}
function drawStars(time) {
  context.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach(star => {
    const twinkle = .72 + Math.sin(time*.0012+star.phase)*.28;
    context.beginPath();
    context.fillStyle = `rgba(208,236,255,${star.alpha*twinkle})`;
    context.arc(star.x,star.y,star.radius,0,Math.PI*2);
    context.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(drawStars);
