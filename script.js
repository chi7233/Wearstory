// 30件物品数据库（已补全category字段）
const items = [
  {
    id: 1,
    name: { zh: "白衬衫", en: "White Shirt", ja: "白シャツ", fr: "Chemise blanche" },
    type: "basic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" }
  },
  {
    id: 2,
    name: { zh: "白T恤", en: "White T-shirt", ja: "白Tシャツ", fr: "T-shirt blanc" },
    type: "basic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" }
  },
  {
    id: 3,
    name: { zh: "无袖T恤", en: "Sleeveless T-shirt", ja: "ノースリーブTシャツ", fr: "T-shirt sans manches" },
    type: "basic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" }
  },
  {
    id: 4,
    name: { zh: "小白鞋", en: "White Sneakers", ja: "白スニーカー", fr: "Baskets blanches" },
    type: "basic",
    category: { zh: "鞋子", en: "Shoes", ja: "シューズ", fr: "Chaussures" }
  },
  {
    id: 5,
    name: { zh: "呢子大衣/羽绒服", en: "Wool Coat / Down Jacket", ja: "ウールコート/ダウンジャケット", fr: "Manteau en laine / Doudoune" },
    type: "basic",
    category: { zh: "外套", en: "Outerwear", ja: "アウター", fr: "Vêtements d'extérieur" }
  },
  {
    id: 6,
    name: { zh: "西装", en: "Suit", ja: "スーツ", fr: "Costume" },
    type: "basic",
    category: { zh: "外套", en: "Outerwear", ja: "アウター", fr: "Vêtements d'extérieur" }
  },
  {
    id: 7,
    name: { zh: "牛仔裤", en: "Jeans", ja: "ジーンズ", fr: "Jeans" },
    type: "basic",
    category: { zh: "裤子", en: "Bottom", ja: "ボトムス", fr: "Bas" }
  },
  {
    id: 8,
    name: { zh: "西裤", en: "Trousers", ja: "スラックス", fr: "Pantalon" },
    type: "basic",
    category: { zh: "裤子", en: "Bottom", ja: "ボトムス", fr: "Bas" }
  },
  {
    id: 9,
    name: { zh: "旅行背包/电脑背包", en: "Travel Backpack / Laptop Bag", ja: "旅行用バックパック/ノートパソコンバッグ", fr: "Sac à dos de voyage / Sac pour ordinateur portable" },
    type: "basic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" }
  },
  {
    id: 10,
    name: { zh: "小皮包", en: "Small Leather Bag", ja: "小さなレザーバッグ", fr: "Petit sac en cuir" },
    type: "basic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" }
  },
  {
    id: 11,
    name: { zh: "吊带", en: "Cami", ja: "キャミソール", fr: "Débardeur" },
    type: "chic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" },
    style: "简单自由"
  },
  {
    id: 12,
    name: { zh: "马甲", en: "Vest", ja: "ベスト", fr: "Gilet" },
    type: "chic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" },
    style: "学院知性",
    function: "修饰身形"
  },
  {
    id: 13,
    name: { zh: "长袖打底针织", en: "Long Sleeve Knit", ja: "長袖ニット", fr: "Tricot à manches longues" },
    type: "chic",
    category: { zh: "上衣", en: "Top", ja: "トップス", fr: "Haut" },
    style: "优雅性感",
    function: "保暖"
  },
  {
    id: 14,
    name: { zh: "包头健康拖鞋", en: "Health Sandals", ja: "健康サンダル", fr: "Sandales de santé" },
    type: "chic",
    category: { zh: "鞋子", en: "Shoes", ja: "シューズ", fr: "Chaussures" },
    style: "简单自由",
    function: "改善腿形"
  },
  {
    id: 15,
    name: { zh: "厚底中筒靴", en: "Platform Boots", ja: "厚底ミドルブーツ", fr: "Bottes à plateforme" },
    type: "chic",
    category: { zh: "鞋子", en: "Shoes", ja: "シューズ", fr: "Chaussures" },
    style: "酷帅潇洒",
    function: "增强气场"
  },
  {
    id: 16,
    name: { zh: "风衣/夹克", en: "Trench Coat / Jacket", ja: "トレンチコート/ジャケット", fr: "Trench / Veste" },
    type: "chic",
    category: { zh: "外套", en: "Outerwear", ja: "アウター", fr: "Vêtements d'extérieur" },
    style: "酷帅潇洒",
    function: "防风防雨耐造"
  },
  {
    id: 17,
    name: { zh: "羊毛开衫", en: "Wool Cardigan", ja: "ウールカーディガン", fr: "Gilet en laine" },
    type: "chic",
    category: { zh: "外套", en: "Outerwear", ja: "アウター", fr: "Vêtements d'extérieur" },
    style: "温柔甜美"
  },
  {
    id: 18,
    name: { zh: "半身裙/连衣裙", en: "Skirt / Dress", ja: "スカート/ドレス", fr: "Jupe / Robe" },
    type: "chic",
    category: { zh: "裙子", en: "Bottom", ja: "ボトムス", fr: "Bas" },
    style: "优雅性感"
  },
  {
    id: 19,
    name: { zh: "工装裤", en: "Cargo Pants", ja: "カーゴパンツ", fr: "Pantalons cargo" },
    type: "chic",
    category: { zh: "裤子", en: "Bottom", ja: "ボトムス", fr: "Bas" },
    style: "酷帅潇洒"
  },
  {
    id: 20,
    name: { zh: "中短裤", en: "Shorts", ja: "ショートパンツ", fr: "Shorts" },
    type: "chic",
    category: { zh: "裤子", en: "Bottom", ja: "ボトムス", fr: "Bas" },
    style: "简单自由"
  },
  {
    id: 21,
    name: { zh: "帆布包", en: "Canvas Bag", ja: "キャンバスバッグ", fr: "Sac en toile" },
    type: "chic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" },
    style: "简单自由"
  },
  {
    id: 22,
    name: { zh: "皮带/丝巾", en: "Belt / Scarf", ja: "ベルト/スカーフ", fr: "Ceinture / Écharpe" },
    type: "chic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" },
    style: "时尚精致",
    function: "提高精致度"
  },
  {
    id: 23,
    name: { zh: "手表", en: "Watch", ja: "腕時計", fr: "Montre" },
    type: "chic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" },
    style: "时尚精致",
    function: "提高精致度"
  },
  {
    id: 24,
    name: { zh: "项链戒指", en: "Necklace & Ring", ja: "ネックレス＆リング", fr: "Collier & Bague" },
    type: "chic",
    category: { zh: "配饰", en: "Accessories", ja: "アクセサリー", fr: "Accessoires" },
    style: "时尚精致",
    function: "提高精致度"
  },
  {
    id: 25,
    name: { zh: "户外防水", en: "Outdoor Waterproof", ja: "アウトドア防水", fr: "Imperméable outdoor" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "户外爱好"
  },
  {
    id: 26,
    name: { zh: "花裙子", en: "Floral Skirt", ja: "花柄スカート", fr: "Jupe fleurie" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "亚文化"
  },
  {
    id: 27,
    name: { zh: "花上衣", en: "Floral Top", ja: "花柄トップス", fr: "Haut fleuri" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "闷骚"
  },
  {
    id: 28,
    name: { zh: "花下装", en: "Floral Bottoms", ja: "花柄ボトムス", fr: "Bas fleuri" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "明骚"
  },
  {
    id: 29,
    name: { zh: "睡衣", en: "Pajamas", ja: "パジャマ", fr: "Pyjama" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "I人"
  },
  {
    id: 30,
    name: { zh: "运动速干", en: "Quick-dry Sportswear", ja: "速乾スポーツウェア", fr: "Vêtements de sport à séchage rapide" },
    type: "iconic",
    category: { zh: "特殊服装", en: "Specialwear", ja: "スペシャルウェア", fr: "Vêtements spéciaux" },
    identity: "健身达人"
  },
];

// 根据问卷生成衣橱模板
function generateWardrobe(answers){
  let result = items.filter(i => i.type==="basic"); // 基础10件

  // 多选功能
  if (answers.function && answers.function.length > 0) {
    answers.function.forEach(fn => {
      result.push(...items.filter(i => i.function === fn));
    });
  }
  if (answers.style && answers.style.length > 0) {
    answers.style.forEach(st => {
      result.push(...items.filter(i => i.style === st));
    });
  }
  if (answers.identity && answers.identity.length > 0) {
    answers.identity.forEach(id => {
      result.push(...items.filter(i => i.identity === id));
    });
  }

  // 去重
  const uniqueResult = Array.from(new Set(result.map(i=>i.id))).map(id=>result.find(i=>i.id===id));
  return uniqueResult;
}

// 渲染结果为表格
function renderResult(wardrobe) {
  const dict = LANGS[currentLang];
  const div = document.getElementById("result");
  div.innerHTML = `
    <h2>${dict.tableTitle}</h2>
    <div class="table-scroll-x">
      <table class="result-table" id="wardrobe-table">
        <thead>
          <tr>
            ${dict.tableHeaders.map(h=>`<th>${h}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${wardrobe.map((item, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${item.name?.[currentLang] || item.name || ""}</td>
              <td>${item.category?.[currentLang] || item.category || ""}</td>
              <td>${item.function?.[currentLang] || item.function || ""}</td>
              <td contenteditable="true"></td>
              <td contenteditable="true"></td>
              <td contenteditable="true"></td>
              <td contenteditable="true"></td>
              <td contenteditable="true"></td>
              <td contenteditable="true"></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <button id="saveExcelBtn">${dict.saveBtn}</button>
  `;

  document.getElementById("saveExcelBtn").addEventListener("click", () => {
    exportTableToExcel('wardrobe-table', dict.tableTitle);
  });
}

// Excel 导出函数
function exportTableToExcel(tableID, filename = ''){
  // 需要引入 SheetJS (xlsx) 库
  // CDN: https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js
  if (typeof XLSX === "undefined") {
    alert("请在HTML中引入 SheetJS (xlsx) 库：<script src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'></script>");
    return;
  }
  const table = document.getElementById(tableID);
  // 读取表格内容，包括用户编辑的内容
  const ws = XLSX.utils.table_to_sheet(table, {raw:true});
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, filename ? filename + ".xlsx" : "wearstory.xlsx");
}

// 表单提交事件
document.getElementById("survey-form").addEventListener("submit",function(e){
  e.preventDefault();
  const f = new FormData(e.target);

  // 获取所有多选项
  const getChecked = name => {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(i=>i.value);
  };

  const answers = {
    function: getChecked("function"),
    style: getChecked("style"),
    identity: getChecked("identity")
  };
  const email = f.get("email");
  const wardrobe = generateWardrobe(answers);
  renderResult(wardrobe,email);
});

document.getElementById("previewBtn").addEventListener("click", function(e){
  // 获取所有多选项
  const getChecked = name => {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(i=>i.value);
  };
  const answers = {
    function: getChecked("function"),
    style: getChecked("style"),
    identity: getChecked("identity")
  };
  const wardrobe = generateWardrobe(answers);
  renderResult(wardrobe);
});

const LANGS = {
  zh: {
    title: "你的 Wearstory 问卷",
    functionQ: "1. 你希望具备什么功能的衣服？（可多选）",
    styleQ: "2. 你喜欢的风格是？（可多选）",
    identityQ: "3. 你的自我认同是？（可多选）",
    btn: "生成模版",
    tableTitle: "长期主义衣柜Wearstory",
    tableHeaders: ["序号","款式","品类","功能","品牌","买入年月","心情记录","使用时长","购物价格","日均价格"],
    saveBtn: "将模版保存到本地",
    functionOptions: ["修饰身形","保暖","改善腿形","增强气场","防风防雨耐造","提高精致度"],
    styleOptions: ["简单自由","学院知性","温柔甜美","优雅性感","酷帅潇洒","时尚精致"],
    identityOptions: ["户外爱好","健身达人","亚文化","闷骚","明骚","I人"]
  },
  en: {
    title: "Your Wearstory Survey",
    functionQ: "1. What functions do you want your clothes to have? (Multiple choice)",
    styleQ: "2. What styles do you like? (Multiple choice)",
    identityQ: "3. How do you identify yourself? (Multiple choice)",
    btn: "Generate Template",
    tableTitle: "Long-term Wardrobe Wearstory",
    tableHeaders: ["No.","Style","Category","Function","Brand","Purchase Date","Mood Notes","Usage Duration","Price","Daily Price"],
    saveBtn: "Save Template Locally",
    functionOptions: ["Body shaping","Warmth","Leg improvement","Aura boost","Wind/rain proof","Refined look"],
    styleOptions: ["Simple & Free","Intellectual","Gentle & Sweet","Elegant & Sexy","Cool & Dashing","Fashionable & Refined"],
    identityOptions: ["Outdoor lover","Fitness enthusiast","Subculture","Introvert show-off","Extrovert show-off","Introvert"]
  },
  ja: {
    title: "あなたのWearstoryアンケート",
    functionQ: "1. 服にどんな機能を求めますか？（複数選択可）",
    styleQ: "2. 好きなスタイルは？（複数選択可）",
    identityQ: "3. 自分をどう認識していますか？（複数選択可）",
    btn: "テンプレートを生成",
    tableTitle: "長期ワードローブWearstory",
    tableHeaders: ["番号","スタイル","カテゴリ","機能","ブランド","購入年月","気分記録","使用期間","購入価格","日割価格"],
    saveBtn: "テンプレートをローカル保存",
    functionOptions: ["体型補正","保温","脚ライン改善","オーラ強化","防風・防雨・耐久","上品さアップ"],
    styleOptions: ["シンプル自由","知的学院風","優しく甘い","エレガント＆セクシー","クール＆カッコイイ","ファッショナブル＆上品"],
    identityOptions: ["アウトドア好き","フィットネス愛好家","サブカル","隠れ目立ちたがり","目立ちたがり","内向型"]
  },
  fr: {
    title: "Votre questionnaire Wearstory",
    functionQ: "1. Quelles fonctions souhaitez-vous pour vos vêtements ? (choix multiples)",
    styleQ: "2. Quels styles aimez-vous ? (choix multiples)",
    identityQ: "3. Quelle est votre identité ? (choix multiples)",
    btn: "Générer le modèle",
    tableTitle: "Garde-robe à long terme Wearstory",
    tableHeaders: ["N°","Style","Catégorie","Fonction","Marque","Date d'achat","Notes d'humeur","Durée d'utilisation","Prix d'achat","Prix/jour"],
    saveBtn: "Enregistrer le modèle localement",
    functionOptions: ["Affiner la silhouette","Chaud","Améliorer les jambes","Renforcer l'aura","Coupe-vent/pluie","Plus raffiné"],
    styleOptions: ["Simple & libre","Intellectuel","Doux & sucré","Élégant & sexy","Cool & décontracté","Mode & raffiné"],
    identityOptions: ["Amateur de plein air","Fan de fitness","Sous-culture","Introverti extraverti","Extraverti extraverti","Introverti"]
  }
};

let currentLang = "zh";

function renderOptions() {
  const dict = LANGS[currentLang];
  // 功能
  const funcDiv = document.getElementById("function-options");
  funcDiv.innerHTML = dict.functionOptions.map(opt =>
    `<label><input type="checkbox" name="function" value="${opt}"> ${opt}</label>`
  ).join("");
  // 风格
  const styleDiv = document.getElementById("style-options");
  styleDiv.innerHTML = dict.styleOptions.map(opt =>
    `<label><input type="checkbox" name="style" value="${opt}"> ${opt}</label>`
  ).join("");
  // 自我认同
  const idDiv = document.getElementById("identity-options");
  idDiv.innerHTML = dict.identityOptions.map(opt =>
    `<label><input type="checkbox" name="identity" value="${opt}"> ${opt}</label>`
  ).join("");
}

// 语言切换事件
document.getElementById("lang-select").addEventListener("change", e => {
  setLang(e.target.value);
});

// 页面加载时初始化
document.addEventListener("DOMContentLoaded", () => {
  setLang(currentLang);
});

// 在 setLang 里调用
function setLang(lang) {
  currentLang = lang;
  const dict = LANGS[lang];

  // 问卷标题
  document.querySelector("#survey-form h2").textContent = dict.title;
  // 问题
  document.querySelectorAll("fieldset")[0].querySelector("legend").textContent = dict.functionQ;
  document.querySelectorAll("fieldset")[1].querySelector("legend").textContent = dict.styleQ;
  document.querySelectorAll("fieldset")[2].querySelector("legend").textContent = dict.identityQ;
  // 按钮
  document.getElementById("previewBtn").textContent = dict.btn;

  // 如果已生成表格，更新表格标题和表头
  const tableTitle = document.querySelector("#result h2");
  const table = document.querySelector("#result table");
  if (tableTitle) tableTitle.textContent = dict.tableTitle;
  if (table) {
    const ths = table.querySelectorAll("thead th");
    dict.tableHeaders.forEach((txt, i) => { if(ths[i]) ths[i].textContent = txt; });
    document.getElementById("saveExcelBtn").textContent = dict.saveBtn;
  }

  renderOptions();
}
