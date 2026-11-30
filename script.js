const elements = [
  [1,"H","Hydrogen","Hiđro",1,1,"nonmetal","1.008"],[2,"He","Helium","Heli",18,1,"noble","4.0026"],
  [3,"Li","Lithium","Liti",1,2,"metal","6.94"],[4,"Be","Beryllium","Berili",2,2,"metal","9.0122"],
  [5,"B","Boron","Bo",13,2,"metalloid","10.81"],[6,"C","Carbon","Cacbon",14,2,"nonmetal","12.011"],
  [7,"N","Nitrogen","Nitơ",15,2,"nonmetal","14.007"],[8,"O","Oxygen","Oxy",16,2,"nonmetal","15.999"],
  [9,"F","Fluorine","Flo",17,2,"nonmetal","18.998"],[10,"Ne","Neon","Neon",18,2,"noble","20.180"],
  [11,"Na","Sodium","Natri",1,3,"metal","22.990"],[12,"Mg","Magnesium","Magiê",2,3,"metal","24.305"],
  [13,"Al","Aluminium","Nhôm",13,3,"metal","26.982"],[14,"Si","Silicon","Silic",14,3,"metalloid","28.085"],
  [15,"P","Phosphorus","Photpho",15,3,"nonmetal","30.974"],[16,"S","Sulfur","Lưu huỳnh",16,3,"nonmetal","32.06"],
  [17,"Cl","Chlorine","Clo",17,3,"nonmetal","35.45"],[18,"Ar","Argon","Argon",18,3,"noble","39.948"],
  [19,"K","Potassium","Kali",1,4,"metal","39.098"],[20,"Ca","Calcium","Canxi",2,4,"metal","40.078"],
  [21,"Sc","Scandium","Scandi",3,4,"metal","44.956"],[22,"Ti","Titanium","Titan",4,4,"metal","47.867"],
  [23,"V","Vanadium","Vanadi",5,4,"metal","50.942"],[24,"Cr","Chromium","Crom",6,4,"metal","51.996"],
  [25,"Mn","Manganese","Mangan",7,4,"metal","54.938"],[26,"Fe","Iron","Sắt",8,4,"metal","55.845"],
  [27,"Co","Cobalt","Coban",9,4,"metal","58.933"],[28,"Ni","Nickel","Niken",10,4,"metal","58.693"],
  [29,"Cu","Copper","Đồng",11,4,"metal","63.546"],[30,"Zn","Zinc","Kẽm",12,4,"metal","65.38"],
  [31,"Ga","Gallium","Gali",13,4,"metal","69.723"],[32,"Ge","Germanium","Gecmani",14,4,"metalloid","72.630"],
  [33,"As","Arsenic","Asen",15,4,"metalloid","74.922"],[34,"Se","Selenium","Selen",16,4,"nonmetal","78.971"],
  [35,"Br","Bromine","Brôm",17,4,"nonmetal","79.904"],[36,"Kr","Krypton","Krypton",18,4,"noble","83.798"],
  [37,"Rb","Rubidium","Rubidi",1,5,"metal","85.468"],[38,"Sr","Strontium","Stronti",2,5,"metal","87.62"],
  [39,"Y","Yttrium","Ytri",3,5,"metal","88.906"],[40,"Zr","Zirconium","Zirconi",4,5,"metal","91.224"],
  [41,"Nb","Niobium","Niobi",5,5,"metal","92.906"],[42,"Mo","Molybdenum","Molypden",6,5,"metal","95.95"],
  [43,"Tc","Technetium","Tecneti",7,5,"metal","(98)"],[44,"Ru","Ruthenium","Rutheni",8,5,"metal","101.07"],
  [45,"Rh","Rhodium","Rhodi",9,5,"metal","102.91"],[46,"Pd","Palladium","Palađi",10,5,"metal","106.42"],
  [47,"Ag","Silver","Bạc",11,5,"metal","107.87"],[48,"Cd","Cadmium","Cadmi",12,5,"metal","112.41"],
  [49,"In","Indium","Indi",13,5,"metal","114.82"],[50,"Sn","Tin","Thiếc",14,5,"metal","118.71"],
  [51,"Sb","Antimony","Antimon",15,5,"metalloid","121.76"],[52,"Te","Tellurium","Teluri",16,5,"metalloid","127.60"],
  [53,"I","Iodine","Iốt",17,5,"nonmetal","126.90"],[54,"Xe","Xenon","Xenon",18,5,"noble","131.29"],
  [55,"Cs","Caesium","Xesi",1,6,"metal","132.91"],[56,"Ba","Barium","Bari",2,6,"metal","137.33"],
  [57,"La","Lanthanum","Lanthan",3,6,"lanthanide","138.91"],[72,"Hf","Hafnium","Hafni",4,6,"metal","178.49"],
  [73,"Ta","Tantalum","Tantan",5,6,"metal","180.95"],[74,"W","Tungsten","Vonfram",6,6,"metal","183.84"],
  [75,"Re","Rhenium","Rheni",7,6,"metal","186.21"],[76,"Os","Osmium","Osmi",8,6,"metal","190.23"],
  [77,"Ir","Iridium","Iridi",9,6,"metal","192.22"],[78,"Pt","Platinum","Platin",10,6,"metal","195.08"],
  [79,"Au","Gold","Vàng",11,6,"metal","196.97"],[80,"Hg","Mercury","Thủy ngân",12,6,"metal","200.59"],
  [81,"Tl","Thallium","Tali",13,6,"metal","204.38"],[82,"Pb","Lead","Chì",14,6,"metal","207.2"],
  [83,"Bi","Bismuth","Bitmut",15,6,"metal","208.98"],[84,"Po","Polonium","Poloni",16,6,"metalloid","(209)"],
  [85,"At","Astatine","Astatin",17,6,"metalloid","(210)"],[86,"Rn","Radon","Radon",18,6,"noble","(222)"],
  [87,"Fr","Francium","Franxi",1,7,"metal","(223)"],[88,"Ra","Radium","Radi",2,7,"metal","(226)"],
  [89,"Ac","Actinium","Actini",3,7,"actinide","(227)"],[104,"Rf","Rutherfordium","Rutherfordi",4,7,"metal","(267)"],
  [105,"Db","Dubnium","Dubni",5,7,"metal","(268)"],[106,"Sg","Seaborgium","Xeboogi",6,7,"metal","(269)"],
  [107,"Bh","Bohrium","Bohr",7,7,"metal","(270)"],[108,"Hs","Hassium","Hassi",8,7,"metal","(277)"],
  [109,"Mt","Meitnerium","Meitneri",9,7,"metal","(278)"],[110,"Ds","Darmstadtium","Darmstadti",10,7,"metal","(281)"],
  [111,"Rg","Roentgenium","Roentgen",11,7,"metal","(282)"],[112,"Cn","Copernicium","Copernixi",12,7,"metal","(285)"],
  [113,"Nh","Nihonium","Nihoni",13,7,"metal","(286)"],[114,"Fl","Flerovium","Flerovi",14,7,"metal","(289)"],
  [115,"Mc","Moscovium","Moscovi",15,7,"metal","(290)"],[116,"Lv","Livermorium","Livermori",16,7,"metal","(293)"],
  [117,"Ts","Tennessine","Tennessin",17,7,"metalloid","(294)"],[118,"Og","Oganesson","Oganesson",18,7,"noble","(294)"],
  [58,"Ce","Cerium","Xeri",4,9,"lanthanide","140.12"],[59,"Pr","Praseodymium","Praxeodimi",5,9,"lanthanide","140.91"],
  [60,"Nd","Neodymium","Neodimi",6,9,"lanthanide","144.24"],[61,"Pm","Promethium","Prometi",7,9,"lanthanide","(145)"],
  [62,"Sm","Samarium","Samari",8,9,"lanthanide","150.36"],[63,"Eu","Europium","Europi",9,9,"lanthanide","151.96"],
  [64,"Gd","Gadolinium","Gadolini",10,9,"lanthanide","157.25"],[65,"Tb","Terbium","Tebi",11,9,"lanthanide","158.93"],
  [66,"Dy","Dysprosium","Dysprosi",12,9,"lanthanide","162.50"],[67,"Ho","Holmium","Holmi",13,9,"lanthanide","164.93"],
  [68,"Er","Erbium","Erbi",14,9,"lanthanide","167.26"],[69,"Tm","Thulium","Tuli",15,9,"lanthanide","168.93"],
  [70,"Yb","Ytterbium","Yterbi",16,9,"lanthanide","173.05"],[71,"Lu","Lutetium","Luteti",17,9,"lanthanide","174.97"],
  [90,"Th","Thorium","Thori",4,10,"actinide","232.04"],[91,"Pa","Protactinium","Protactini",5,10,"actinide","231.04"],
  [92,"U","Uranium","Urani",6,10,"actinide","238.03"],[93,"Np","Neptunium","Neptuni",7,10,"actinide","(237)"],
  [94,"Pu","Plutonium","Plutoni",8,10,"actinide","(244)"],[95,"Am","Americium","Americi",9,10,"actinide","(243)"],
  [96,"Cm","Curium","Curium",10,10,"actinide","(247)"],[97,"Bk","Berkelium","Berkeli",11,10,"actinide","(247)"],
  [98,"Cf","Californium","Californi",12,10,"actinide","(251)"],[99,"Es","Einsteinium","Einsteini",13,10,"actinide","(252)"],
  [100,"Fm","Fermium","Fermi",14,10,"actinide","(257)"],[101,"Md","Mendelevium","Mendelevi",15,10,"actinide","(258)"],
  [102,"No","Nobelium","Nobeli",16,10,"actinide","(259)"],[103,"Lr","Lawrencium","Lawrenci",17,10,"actinide","(266)"]
].filter(([number]) => number <= 36);

const vietnamMapping = [
  "Cao Bằng", "Tuyên Quang", "Lai Châu", "Lào Cai", "Thái Nguyên", "Lạng Sơn",
  "Điện Biên", "Bắc Ninh", "Quảng Ninh", "Sơn La", "Phú Thọ", "Hà Nội",
  "Hải Phòng", "Hưng Yên", "Ninh Bình", "Thanh Hóa", "Nghệ An", "Hà Tĩnh",
  "Quảng Trị", "Huế", "Đà Nẵng", "Quảng Ngãi", "Gia Lai", "Đắk Lắk",
  "Khánh Hòa", "Lâm Đồng", "Đồng Nai", "Tây Ninh", "Thành phố Hồ Chí Minh",
  "Đồng Tháp", "An Giang", "Vĩnh Long", "Cần Thơ", "Cà Mau",
  "Quần đảo Hoàng Sa", "Quần đảo Trường Sa"
];

const categoryColors = {
  metal: "#58a6ff",
  metalloid: "#46d5b3",
  nonmetal: "#ffb85c",
  noble: "#bb86fc",
  lanthanide: "#ef63a4",
  actinide: "#ff6b72"
};

const table = document.querySelector("#periodic-table");
const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const dialog = document.querySelector("#element-dialog");
const dialogContent = document.querySelector("#dialog-content");
let activeCategory = "all";

const traditionalGroupLabels = [
  "IA", "IIA", "IIIB", "IVB", "VB", "VIB", "VIIB",
  "VIIIB", "VIIIB", "VIIIB", "IB", "IIB",
  "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"
];

table.innerHTML = window.vietnamMapMarkup;

const islandIllustrations = {
  35: {
    x: 900,
    y: 435,
    paths: [
      "M-21 7 L-18 3 L-14 4 L-12 8 L-15 11 L-19 10 Z",
      "M-13 0 L-10-4 L-6-3 L-5 0 L-8 3 L-11 3 Z",
      "M-6-7 L-3-11 L1-10 L2-7 L-1-5 Z",
      "M2-13 L5-15 L8-13 L8-10 L5-8 L2-10 Z",
      "M10-8 L13-9 L16-6 L15-3 L12-2 L10-5 Z",
      "M16 1 L19-1 L22 2 L21 5 L17 5 Z",
      "M7 5 L10 3 L14 5 L15 8 L12 10 L8 9 Z",
      "M-3 10 L0 7 L4 9 L5 12 L1 14 L-2 13 Z"
    ]
  },
  36: {
    x: 900,
    y: 800,
    paths: [
      "M-28 15 L-25 12 L-21 13 L-20 16 L-23 18 L-27 18 Z",
      "M-22 5 L-19 1 L-15 2 L-14 5 L-17 8 L-21 8 Z",
      "M-14 2 L-11-2 L-7-1 L-6 2 L-9 5 L-13 5 Z",
      "M-7-4 L-4-7 L0-6 L1-3 L-2 0 L-6 0 Z",
      "M1-7 L4-11 L8-10 L9-7 L6-4 L2-4 Z",
      "M9-12 L12-15 L16-14 L17-11 L14-8 L10-9 Z",
      "M18-16 L21-19 L25-18 L26-15 L23-12 L19-13 Z",
      "M-9 11 L-6 8 L-2 9 L-1 12 L-4 15 L-8 14 Z",
      "M9 4 L12 1 L16 2 L17 5 L14 8 L10 7 Z",
      "M22-3 L25-6 L29-5 L30-2 L27 1 L23 0 Z"
    ]
  }
};
const svgNamespace = "http://www.w3.org/2000/svg";

Object.entries(islandIllustrations).forEach(([number, illustration]) => {
  const islandArea = table.querySelector(`.island-area[data-number="${number}"]`);
  const oldMarker = islandArea.querySelector("circle");
  const color = oldMarker.getAttribute("fill");
  oldMarker.remove();

  const icon = document.createElementNS(svgNamespace, "g");
  icon.classList.add("island-illustration");
  icon.setAttribute("transform", `translate(${illustration.x} ${illustration.y})`);
  icon.setAttribute("aria-hidden", "true");
  illustration.paths.forEach(pathData => {
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute("d", pathData);
    path.setAttribute("fill", color);
    icon.appendChild(path);
  });

  const symbol = islandArea.querySelector(".province-symbol");
  islandArea.insertBefore(icon, symbol);

  const hitTarget = document.createElementNS(svgNamespace, "circle");
  hitTarget.setAttribute("cx", String(illustration.x));
  hitTarget.setAttribute("cy", String(illustration.y));
  hitTarget.setAttribute("r", "21");
  hitTarget.setAttribute("fill", "transparent");
  hitTarget.setAttribute("stroke", "none");
  hitTarget.setAttribute("pointer-events", "all");
  hitTarget.setAttribute("aria-hidden", "true");
  islandArea.insertBefore(hitTarget, symbol);

  symbol.setAttribute("x", String(illustration.x));
  symbol.setAttribute("y", String(illustration.y - 22));
});

const filterItems = [
  ["all", "Tất cả"],
  ["metal", "Kim loại"],
  ["metalloid", "Á kim"],
  ["nonmetal", "Phi kim"],
  ["noble", "Khí hiếm"]
];

filterItems.forEach(([value, label]) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter${value === "all" ? " active" : ""}`;
  button.textContent = label;
  button.dataset.category = value;
  button.addEventListener("click", () => {
    activeCategory = value;
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    applyFilters();
  });
  filters.appendChild(button);
});

const elementDetails = new Map(elements.map(([number, symbol, englishName, vietnameseName, group, period, category, mass]) => [
  number,
  { number, symbol, englishName, vietnameseName, provinceName: vietnamMapping[number - 1], group, period, category, mass }
]));

table.querySelectorAll(".element-name").forEach((label, index) => {
  const element = elementDetails.get(index + 1);
  if (element) {
    label.textContent = element.englishName;
    label.dataset.number = String(index + 1);
  }
});

table.querySelectorAll(".island-label").forEach(label => {
  const provinceNumber = vietnamMapping.indexOf(label.textContent) + 1;
  if (provinceNumber > 0) label.dataset.number = String(provinceNumber);
});

table.querySelectorAll(".island-element-name").forEach(label => {
  label.style.display = "none";
});

document.querySelectorAll(".province-area").forEach(area => {
  const element = elementDetails.get(Number(area.dataset.number));
  if (!element) {
    throw new Error(`Missing element data for map region ${area.dataset.number}`);
  }

  area.dataset.names = normalizeSearchText([
    element.symbol,
    element.englishName,
    element.vietnameseName,
    element.provinceName
  ].join(" "));
  area.setAttribute("aria-label", `${element.provinceName}: ${element.symbol}`);

  const openDetails = () => {
    document.querySelectorAll(".province-area.selected").forEach(item => item.classList.remove("selected"));
    area.classList.add("selected");
    showElement(element);
  };

  area.addEventListener("click", openDetails);
  area.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails();
    }
  });
});

function normalizeSearchText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function applyFilters() {
  const query = normalizeSearchText(search.value.trim());
  document.querySelectorAll(".province-area").forEach(area => {
    const categoryMatch = activeCategory === "all" || area.dataset.category === activeCategory;
    const searchMatch = !query || normalizeSearchText(area.dataset.names || "").includes(query);
    const hidden = !(categoryMatch && searchMatch);
    area.classList.toggle("hidden", hidden);

    table.querySelectorAll(
      `.element-name[data-number="${area.dataset.number}"], .island-label[data-number="${area.dataset.number}"]`
    ).forEach(label => label.classList.toggle("hidden", hidden));
  });
}

search.addEventListener("input", applyFilters);

function getElectronConfiguration(electronCount) {
  const sequence = [
    [1, "s", 2], [2, "s", 2], [2, "p", 6],
    [3, "s", 2], [3, "p", 6], [4, "s", 2],
    [3, "d", 10], [4, "p", 6], [5, "s", 2],
    [4, "d", 10], [5, "p", 6], [6, "s", 2],
    [4, "f", 14], [5, "d", 10], [6, "p", 6],
    [7, "s", 2], [5, "f", 14], [6, "d", 10], [7, "p", 6]
  ];
  let remaining = electronCount;
  const filled = [];

  sequence.forEach(([n, subshell, capacity]) => {
    if (remaining <= 0) return;
    const count = Math.min(remaining, capacity);
    filled.push({ n, subshell, count, name: `${n}${subshell}` });
    remaining -= count;
  });

  const transfer = {
    24: [["3d", 5], ["4s", 1]],
    29: [["3d", 10], ["4s", 1]],
    42: [["4d", 5], ["5s", 1]],
    47: [["4d", 10], ["5s", 1]],
    79: [["5d", 10], ["6s", 1]]
  };

  if (transfer[electronCount]) {
    transfer[electronCount].forEach(([name, count]) => {
      const orbital = filled.find(item => item.name === name);
      if (orbital) orbital.count = count;
    });
  }

  return filled.filter(item => item.count > 0);
}

function getElectronShells(electronCount) {
  const counts = [0, 0, 0, 0, 0, 0, 0];
  getElectronConfiguration(electronCount).forEach(orbital => {
    counts[orbital.n - 1] += orbital.count;
  });
  return counts.filter(count => count > 0);
}

function createElectronModel(element) {
  const shells = getElectronShells(element.number);
  const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];
  let sphereHtml = "";

  shells.forEach((count, index) => {
    const size = 44 + index * 22;
    let electronHtml = "";
    const radius = size / 2;

    for (let electron = 0; electron < count; electron += 1) {
      const y = count === 1 ? 0 : 1 - (2 * (electron + 0.5)) / count;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = electron * Math.PI * (3 - Math.sqrt(5));
      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const py = y * radius;
      const fixedAngle = count === 1 ? 0 : (360 / count) * electron;
      electronHtml += `<i class="electron-point" style="--electron-angle:${fixedAngle}deg;--orbit-radius:${(radius - 4).toFixed(1)}px" data-x="${x.toFixed(2)}" data-y="${py.toFixed(2)}" data-z="${z.toFixed(2)}" data-phase="${(theta + index).toFixed(2)}" aria-hidden="true"></i>`;
    }

    const speedByElectronCount =
      element.number === 1 ? 0.22 :
      element.number === 4 ? (index === 0 ? 0.55 : 0.75) :
      element.number <= 10 ? (count <= 2 ? 1.8 : 2.4) :
      count <= 2 ? 3.2 :
      count <= 8 ? 4.6 :
      count <= 18 ? 6.8 :
      9.5;
    const speed = speedByElectronCount + index * 0.15;
    sphereHtml += `
      <div class="electron-sphere${element.number === 1 ? " front-plane" : ""}${element.number === 4 ? " small-electron free-orbit" : ""}"
        style="width:${size}px;height:${size}px;--speed:${speed}s"
        aria-label="Lớp ${shellNames[index]} có ${count} electron">
        <i class="sphere-guide guide-one"></i>
        <i class="sphere-guide guide-two"></i>
        <i class="sphere-guide guide-three"></i>
        ${electronHtml}
      </div>
    `;
  });

  return `
    <div class="atom-model" aria-label="Mô hình electron 3D của ${element.vietnameseName}">
      <div class="atom-sphere-stage">
        ${sphereHtml}
      </div>
      <div class="nucleus-marker">${element.symbol}</div>
    </div>
  `;
}

function createElectronShellList(element) {
  const shells = getElectronShells(element.number);
  const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];
  return `
    <div class="electron-shells" aria-label="Phân bố electron theo lớp">
      ${shells.map((count, index) => `
        <div class="electron-shell">
          <span>Lớp ${shellNames[index]}</span>
          <strong>${count}e</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function createElectronConfigurationText(element) {
  return `
    <div class="electron-config-wrap">
      <small>Cấu hình electron</small>
      <div class="electron-config" aria-label="Cấu hình electron">
        ${getElectronConfiguration(element.number).map((orbital, index) =>
          `<span class="config-orbital"><span>${orbital.name}</span><sup>${orbital.count}</sup></span>`
        ).join('<span class="config-dot">·</span>')}
      </div>
    </div>
  `;
}

function showElement(element) {
  const categoryLabel = filterItems.find(item => item[0] === element.category)?.[1] || element.category;
  dialogContent.innerHTML = `
    <div class="detail-head" style="--accent:${categoryColors[element.category]}">
      <div class="detail-symbol">${element.symbol}</div>
      <div>
        <small>${element.number}</small>
        <h2>${element.vietnameseName}</h2>
        <p>${element.englishName} · ${element.provinceName}</p>
      </div>
    </div>
    <div class="detail-layout" style="--accent:${categoryColors[element.category]}">
      ${createElectronModel(element)}
      ${createElectronShellList(element)}
      ${createElectronConfigurationText(element)}
    </div>
    <div class="detail-grid">
      <div><small>Nguyên tử khối</small><strong>${element.mass}</strong></div>
      <div><small>Phân loại</small><strong>${categoryLabel}</strong></div>
      <div><small>Chu kỳ</small><strong>${element.period === 9 ? "6" : element.period === 10 ? "7" : element.period}</strong></div>
      <div><small>Nhóm</small><strong>${traditionalGroupLabels[element.group - 1]}</strong></div>
    </div>
  `;
  dialog.showModal();
  enableAtomRotation();
}

function enableAtomRotation() {
  const model = document.querySelector(".atom-model");
  if (!model) return;

  if (model._fourDAnimation) {
    cancelAnimationFrame(model._fourDAnimation);
  }

  let rotationX = -8;
  let rotationY = 0;
  let dragging = false;
  let previousX = 0;
  let previousY = 0;

  const updateRotation = () => {
    rotationX = Math.max(-75, Math.min(75, rotationX));
    model.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  };

  model.addEventListener("pointerdown", event => {
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    model.classList.add("dragging");
    model.setPointerCapture(event.pointerId);
  });

  model.addEventListener("pointermove", event => {
    if (!dragging) return;
    const deltaX = event.clientX - previousX;
    const deltaY = event.clientY - previousY;
    previousX = event.clientX;
    previousY = event.clientY;
    rotationY += deltaX * 0.55;
    rotationX -= deltaY * 0.55;
    updateRotation();
  });

  const stopDragging = event => {
    if (!dragging) return;
    dragging = false;
    model.classList.remove("dragging");
    if (model.hasPointerCapture(event.pointerId)) {
      model.releasePointerCapture(event.pointerId);
    }
  };

  model.addEventListener("pointerup", stopDragging);
  model.addEventListener("pointercancel", stopDragging);
  model.addEventListener("dblclick", () => {
    rotationX = -8;
    rotationY = 0;
    updateRotation();
  });

  const points = [...model.querySelectorAll(".electron-point")];
  const animateFourD = time => {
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
      const scale = Math.max(.55, perspective * .92);

      if (point.closest(".electron-sphere.front-plane")) {
        point.style.opacity = "1";
        point.style.visibility = "visible";
        return;
      }

      point.style.transform =
        `translate3d(${projectedX.toFixed(2)}px,${projectedY.toFixed(2)}px,${projectedZ.toFixed(2)}px) scale(${scale.toFixed(3)})`;
      point.style.opacity = String(Math.max(.48, Math.min(1, perspective)));
    });

    model._fourDAnimation = requestAnimationFrame(animateFourD);
  };

  model._fourDAnimation = requestAnimationFrame(animateFourD);
}

document.querySelector("#close-dialog").addEventListener("click", () => {
  dialog.close();
  resetPeriodicTable();
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
    resetPeriodicTable();
  }
});

function resetPeriodicTable() {
  document.querySelectorAll(".element.selected").forEach(card => {
    card.classList.remove("selected", "ripple");
  });

  activeCategory = "all";
  search.value = "";
  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.category === "all");
  });
  applyFilters();

  const tableWrap = document.querySelector(".table-wrap");
  tableWrap.scrollTo({ left: 0, top: 0, behavior: "smooth" });
}

dialog.addEventListener("close", resetPeriodicTable);
