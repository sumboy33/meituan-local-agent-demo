const userProfiles = {
  望京: { lat: 39.99, lng: 116.47, area: "望京商圈", traffic: "打车 18-25 分钟" },
  五道口: { lat: 39.99, lng: 116.34, area: "学院路商圈", traffic: "地铁/打车 20-30 分钟" },
  国贸: { lat: 39.91, lng: 116.46, area: "CBD 商圈", traffic: "打车 15-25 分钟" },
};

const catalog = {
  family: {
    start: [
      { title: "从家出发", desc: "按家庭出行预留缓冲，孩子午休后出门，强度更稳。", meta: ["近距离优先", "不赶路"], price: 0, actionType: "navigate" },
      { title: "先到商圈集合", desc: "直接到商圈集合，减少路上折返，适合临时约朋友同行。", meta: ["商圈集合", "可拆分出发"], price: 0, actionType: "navigate" },
    ],
    play: [
      { title: "儿童职业体验乐园", desc: "亲子、室内、消耗体力适中，适合先让孩子释放精力。", meta: ["2.8km", "余票充足"], price: 99, actionType: "ticket" },
      { title: "亲子手作工坊", desc: "节奏更慢，适合孩子专注体验，也方便家长休息。", meta: ["3.4km", "需预约 14:30 场"], price: 88, actionType: "ticket" },
      { title: "室内儿童攀爬馆", desc: "运动量更高，适合孩子精力旺盛但不想去户外的情况。", meta: ["4.1km", "余位 12"], price: 118, actionType: "ticket" },
    ],
    star: [
      { title: "星空沉浸式亲子展", desc: "呼应“星空”目标，室内环境可控，也适合拍照。", meta: ["3.2km", "需预约 16:20 场"], price: 128, actionType: "ticket" },
      { title: "天文主题咖啡展", desc: "观展强度更低，适合孩子玩累后放慢节奏。", meta: ["3.9km", "可现场购票"], price: 78, actionType: "ticket" },
      { title: "商场屋顶星光装置", desc: "免费打卡点，预算更友好，但受天气影响更大。", meta: ["4.5km", "无需预约"], price: 0, actionType: "reserve" },
    ],
    dinner: [
      { title: "轻食亲子餐厅", desc: "儿童椅、低脂套餐、不油腻，兼顾孩子用餐和低脂需求。", meta: ["人均约 86 元", "18:00 三人位"], price: 258, actionType: "table" },
      { title: "儿童友好日料简餐", desc: "口味清淡，出餐快，适合不想吃太油的家庭。", meta: ["人均约 102 元", "18:10 三人位"], price: 306, actionType: "table" },
      { title: "社区有机轻食馆", desc: "预算更低、距离更近，但儿童娱乐设施较少。", meta: ["人均约 72 元", "18:00 可订"], price: 216, actionType: "table" },
    ],
    addon: [
      { title: "取低糖小蛋糕并回家", desc: "保留一个小惊喜动作，整体在 5 小时内结束，避免孩子太累。", meta: ["低糖选项", "返程约 20 分钟"], price: 128, actionType: "goods" },
      { title: "买一束小花再回家", desc: "减少甜品摄入，更贴合轻食和减肥偏好。", meta: ["花束 99 元", "餐厅附近自取"], price: 99, actionType: "goods" },
    ],
  },
  friends: {
    start: [
      { title: "商圈集合出发", desc: "先选交通方便的位置集合，减少多人等待成本。", meta: ["适合 4 人", "预算适中"], price: 0, actionType: "navigate" },
      { title: "地铁口集合", desc: "更适合预算友好型朋友局，方便迟到的人快速加入。", meta: ["地铁友好", "少绕路"], price: 0, actionType: "navigate" },
    ],
    play: [
      { title: "城市轻徒步与小吃街", desc: "轻松聊天和走逛兼顾，不会太赶。", meta: ["4.6km", "无需预约"], price: 272, actionType: "reserve" },
      { title: "剧本推理轻体验", desc: "更有互动感，适合 4 人朋友局，但时间更固定。", meta: ["3.1km", "需预约 15:00"], price: 396, actionType: "ticket" },
      { title: "桌游咖啡馆", desc: "预算更稳，天气不好时也能承接。", meta: ["2.9km", "可订 4 人桌"], price: 188, actionType: "table" },
    ],
    snack: [
      { title: "小吃补给与拍照休息", desc: "在同商圈安排小吃和饮品，作为正餐前的弹性时间。", meta: ["可拆分行动", "无需预约"], price: 96, actionType: "goods" },
      { title: "咖啡店中场休息", desc: "更安静，方便聊天和调整后续安排。", meta: ["人均 35 元", "无需预约"], price: 140, actionType: "goods" },
    ],
    dinner: [
      { title: "烟火巷创意湘菜", desc: "聚餐、特色菜、可拼桌，适合多人聚餐。", meta: ["人均约 112 元", "18:30 四人位"], price: 448, actionType: "table" },
      { title: "炭火烤肉小馆", desc: "氛围更热闹，适合朋友局，但预算略高。", meta: ["人均约 138 元", "18:40 四人位"], price: 552, actionType: "table" },
      { title: "市集融合小馆", desc: "菜品选择多，适合口味不统一的朋友。", meta: ["人均约 96 元", "18:20 四人位"], price: 384, actionType: "table" },
    ],
  },
  couple: {
    start: [
      { title: "出发并前往拍照点", desc: "优先控制路程，预留到店缓冲时间，避免纪念日安排过紧。", meta: ["约 25 分钟", "打车/地铁均可"], price: 0, actionType: "navigate" },
      { title: "先送花再出发", desc: "把仪式感前置，适合纪念日惊喜。", meta: ["花店取花", "路线略绕"], price: 0, actionType: "navigate" },
    ],
    play: [
      { title: "屋顶日落露台", desc: "日落、拍照、浪漫，适合作为下午第一站。", meta: ["5.1km", "需预约观景位"], price: 176, actionType: "ticket" },
      { title: "星空沉浸式双人展", desc: "室内稳定，拍照效果更可控。", meta: ["3.2km", "需预约 16:00 场"], price: 256, actionType: "ticket" },
      { title: "独立艺术空间", desc: "更安静，适合慢节奏聊天。", meta: ["4.0km", "可现场购票"], price: 136, actionType: "ticket" },
    ],
    dinner: [
      { title: "花房西餐厅", desc: "纪念日、鲜花布置、靠窗位，适合仪式感晚餐。", meta: ["人均约 188 元", "19:00 双人靠窗位"], price: 376, actionType: "table" },
      { title: "露台 Bistro", desc: "夜景更好，适合拍照，但价格更高。", meta: ["人均约 228 元", "19:10 可订"], price: 456, actionType: "table" },
      { title: "安静日式料理", desc: "氛围克制、出品稳定，适合不想太喧闹的约会。", meta: ["人均约 168 元", "18:50 双人位"], price: 336, actionType: "table" },
    ],
    addon: [
      { title: "纪念日花束送达", desc: "预约 18:40 送达餐厅前台，付款前需要确认金额。", meta: ["花束 199 元", "可写贺卡"], price: 199, actionType: "goods" },
      { title: "双人甜品套餐", desc: "比鲜花更适合饭后分享，预算更低。", meta: ["甜品 128 元", "餐后送达"], price: 128, actionType: "goods" },
    ],
  },
};

const timeTemplates = {
  family: ["14:00", "14:30", "16:20", "18:00", "19:10"],
  friends: ["14:30", "15:00", "17:00", "18:30"],
  couple: ["15:00", "15:40", "19:00", "18:40"],
};

const stepKeys = {
  family: ["start", "play", "star", "dinner", "addon"],
  friends: ["start", "play", "snack", "dinner"],
  couple: ["start", "play", "addon", "dinner"],
};

const appState = {
  result: null,
  activeTrace: [],
  replacementCursor: {},
  paymentConfirmed: false,
};

const $ = (selector) => document.querySelector(selector);

function parseIntent(goal, profile) {
  const text = goal.trim();
  const isFamily = /老婆|孩子|亲子|家庭|小朋友|儿子|女儿/.test(text);
  const isCouple = /对象|女朋友|男朋友|情侣|纪念日|浪漫/.test(text);
  const isFriend = /朋友|同学|同事|聚/.test(text);
  const scenario = isFamily ? "家庭亲子" : isCouple ? "情侣约会" : isFriend ? "朋友小聚" : "家庭亲子";
  const scene = isFamily ? "family" : isCouple ? "couple" : isFriend ? "friends" : "family";
  const peopleCount = text.match(/(\d+|一|二|两|三|四|五|六)个?人/);
  const childAge = text.match(/孩子(\d+)岁/);
  const wantsStar = /星空|展|拍照/.test(text);
  const wantsHealthy = /减肥|轻食|低脂|健康/.test(text) || profile.habit.includes("轻食");
  const wantsNearby = /别太远|不要太远|附近|近/.test(text);

  return {
    scene,
    scenario,
    party: isFamily
      ? `家庭出行，${childAge ? `孩子 ${childAge[1]} 岁` : "含儿童"}`
      : isCouple
        ? "双人约会"
        : peopleCount
          ? `${peopleCount[1]}人朋友局`
          : "朋友多人局",
    duration: /晚上|下午到晚上|4|5|6/.test(text) ? "4-6 小时" : "3-5 小时",
    preferences: [
      wantsStar ? "星空/展览/拍照" : null,
      wantsHealthy ? "轻食低脂" : null,
      profile.habit,
      isFamily ? "儿童友好" : null,
      isCouple ? "浪漫氛围" : null,
      isFriend ? "特色聚餐" : null,
    ].filter(Boolean),
    constraints: [
      `${profile.location} 出发，优先 ${profile.area}`,
      wantsNearby ? "距离优先，控制在 5km 内" : "通勤不超过 30 分钟",
      `预算上限 ${profile.budget} 元`,
      "付款前必须确认总金额",
    ],
    profile,
    raw: text,
  };
}

function getProfile() {
  const location = $("#locationInput").value;
  return {
    location,
    habit: $("#habitInput").value,
    budget: Number($("#budgetInput").value),
    ...userProfiles[location],
  };
}

function chooseInitialOption(scene, key, intent) {
  const options = catalog[scene][key];
  if (key === "dinner" && intent.preferences.join("").includes("轻食")) {
    return options.find((option) => /轻食|日料|有机/.test(option.title + option.desc)) || options[0];
  }
  if (key === "play" && intent.preferences.join("").includes("拍照")) {
    return options.find((option) => /星空|日落|轻徒步/.test(option.title + option.desc)) || options[0];
  }
  return options[0];
}

function buildItinerary(intent) {
  const keys = stepKeys[intent.scene];
  return keys.map((key, index) => ({
    id: `${key}-${index}`,
    key,
    time: timeTemplates[intent.scene][index],
    ...chooseInitialOption(intent.scene, key, intent),
  }));
}

function estimatePayment(items) {
  const paidItems = items.filter((item) => item.price > 0);
  const total = paidItems.reduce((sum, item) => sum + item.price, 0);
  return {
    total,
    items: paidItems.map((item) => ({ name: item.title, amount: item.price, type: item.actionType })),
  };
}

function buildActions(items, confirmed) {
  return items
    .filter((item) => item.actionType !== "navigate")
    .map((item) => {
      const needsPay = item.price > 0;
      return {
        title: actionTitle(item.actionType, confirmed || !needsPay),
        detail: `${item.title}：${needsPay ? `${item.price} 元` : "无需付款"}。${confirmed || !needsPay ? "Mock 动作已执行。" : "等待用户确认付款后执行。"}`,
        pending: needsPay && !confirmed,
      };
    });
}

function actionTitle(type, done) {
  const names = {
    ticket: "活动预约",
    table: "餐厅订座",
    goods: "商品下单",
    reserve: "名额锁定",
  };
  return `${names[type] || "动作"}${done ? "完成" : "待确认"}`;
}

function makeConfirmMessage(intent) {
  if (intent.scene === "friends") {
    return "搞定了，下午集合后先去轻松逛玩，再吃特色聚餐。我先把需要付款的项目列出来，确认后再锁定。";
  }
  if (intent.scene === "couple") {
    return "安排好了，下午先去适合拍照的地方，晚上吃纪念日晚餐。付款项我会先汇总，确认后再预约和下单。";
  }
  return "搞定了，下午 2 点出发，先玩亲子项目，再去星空展，晚上吃轻食亲子餐。付款前我会先给你确认总金额。";
}

function plan(goal, profile) {
  const intent = parseIntent(goal, profile);
  const itinerary = buildItinerary(intent);
  const payment = estimatePayment(itinerary);
  const overBudget = payment.total > profile.budget;
  return {
    intent,
    itinerary,
    payment,
    overBudget,
    actions: buildActions(itinerary, false),
    confirmMessage: makeConfirmMessage(intent),
    trace: [
      ["parse_intent", `识别场景=${intent.scenario}; 时长=${intent.duration}`],
      ["read_user_context", `所在地=${profile.location}; 商圈=${profile.area}; 习惯=${profile.habit}`],
      ["retrieve_candidates", `按 ${intent.preferences.join("、")} 检索活动、餐厅、附加商品`],
      ["rank_candidates", `距离、预算、少排队、用户习惯共同打分`],
      ["compose_itinerary", `生成 ${itinerary.length} 步可执行方案，每步保留局部替换候选`],
      ["payment_guard", `待确认金额 ${payment.total} 元；预算上限 ${profile.budget} 元`],
    ],
  };
}

function renderIntent(intent, overBudget) {
  $("#scenarioTag").textContent = intent.scenario;
  $("#durationTag").textContent = intent.duration;
  $("#intentView").className = "intent-grid";
  $("#intentView").innerHTML = [
    ["出行场景", intent.scenario],
    ["人群信息", intent.party],
    ["所在地/商圈", `${intent.profile.location} / ${intent.profile.area}`],
    ["习惯偏好", intent.profile.habit],
    ["偏好", intent.preferences.join("、") || "轻松本地探索"],
    ["约束", `${intent.constraints.join("、")}${overBudget ? "、当前方案超预算需调整" : ""}`],
  ]
    .map(([label, value]) => `<div class="intent-card"><strong>${label}</strong><span>${value}</span></div>`)
    .join("");
}

function renderTrace(trace) {
  $("#toolTrace").className = "trace-list";
  $("#toolTrace").innerHTML = trace
    .map(([name, detail]) => `<li class="trace-item"><strong>${name}</strong><code>${detail}</code></li>`)
    .join("");
}

function renderRuntime(trace, activeCount = trace.length) {
  $("#runStateTag").textContent = activeCount >= trace.length ? "Ready" : "Running";
  $("#runtimeView").className = "runtime-list";
  $("#runtimeView").innerHTML = trace
    .slice(0, activeCount)
    .map(([name, detail], index) => `<div class="runtime-item"><strong>${index + 1}. ${name}</strong><span>${detail}</span></div>`)
    .join("");
}

function renderItinerary(items) {
  $("#itineraryView").className = "timeline";
  $("#itineraryView").innerHTML = items
    .map(
      (item, index) => `
        <div class="timeline-item" data-index="${index}">
          <div class="time">${item.time}</div>
          <div>
            <div class="timeline-title-row">
              <h3>${item.title}</h3>
              <button class="replace-btn" data-index="${index}" title="只替换这一步">替换此步</button>
            </div>
            <p>${item.desc}</p>
            <div class="meta-row">
              ${item.meta.map((meta) => `<span class="meta-chip">${meta}</span>`).join("")}
              <span class="meta-chip cost-chip">${item.price > 0 ? `${item.price} 元` : "无需付款"}</span>
            </div>
          </div>
        </div>
      `,
    )
    .join("");

  document.querySelectorAll(".replace-btn").forEach((button) => {
    button.addEventListener("click", () => replaceStep(Number(button.dataset.index)));
  });
}

function renderActions(actions, message, payment, overBudget, confirmed) {
  $("#actionsView").className = "action-list";
  const rows = payment.items
    .map((item) => `<div class="payment-row"><span>${item.name}</span><strong>${item.amount} 元</strong></div>`)
    .join("");
  $("#actionsView").innerHTML = `
    <div class="payment-card ${overBudget ? "over-budget" : ""}">
      <strong>付款前确认</strong>
      <p>${overBudget ? "当前方案超过预算，建议先替换高价步骤。" : "以下金额需要你确认后才会执行付款类动作。"}</p>
      <div class="payment-lines">${rows}</div>
      <div class="payment-total"><span>预计总额</span><strong>${payment.total} 元</strong></div>
      <button id="confirmPayButton" ${confirmed || overBudget ? "disabled" : ""}>${confirmed ? "已确认并执行" : "确认付款并执行动作"}</button>
    </div>
    ${actions
      .map(
        (action) => `
          <div class="action-card ${action.pending ? "pending" : ""}">
            <strong>${action.title}</strong>
            <p>${action.detail}</p>
          </div>
        `,
      )
      .join("")}
    <div class="message-box">
      <strong>可发送确认消息</strong>
      <p>${message}</p>
    </div>
  `;

  $("#confirmPayButton").addEventListener("click", confirmPayment);
}

function renderAll(result) {
  renderIntent(result.intent, result.overBudget);
  renderTrace(result.trace);
  renderItinerary(result.itinerary);
  renderActions(result.actions, result.confirmMessage, result.payment, result.overBudget, appState.paymentConfirmed);
}

function replaceStep(index) {
  if (!appState.result) return;

  const item = appState.result.itinerary[index];
  const options = catalog[appState.result.intent.scene][item.key];
  const cursorKey = `${item.key}-${index}`;
  const currentCursor = appState.replacementCursor[cursorKey] ?? options.findIndex((option) => option.title === item.title);
  const nextCursor = (currentCursor + 1) % options.length;
  const replacement = options[nextCursor];
  appState.replacementCursor[cursorKey] = nextCursor;
  appState.paymentConfirmed = false;
  appState.result.itinerary[index] = { ...item, ...replacement };
  appState.result.payment = estimatePayment(appState.result.itinerary);
  appState.result.overBudget = appState.result.payment.total > appState.result.intent.profile.budget;
  appState.result.actions = buildActions(appState.result.itinerary, false);
  appState.result.trace = [
    ...appState.result.trace.slice(0, 6),
    ["replace_step", `仅替换 ${item.time}「${item.title}」为「${replacement.title}」`],
    ["recalculate_payment", `新预计总额 ${appState.result.payment.total} 元`],
  ];
  renderAll(appState.result);
  renderRuntime(appState.result.trace);
}

function confirmPayment() {
  if (!appState.result || appState.result.overBudget) return;
  appState.paymentConfirmed = true;
  appState.result.actions = buildActions(appState.result.itinerary, true);
  appState.result.trace = [
    ...appState.result.trace,
    ["user_confirm_payment", `用户确认 ${appState.result.payment.total} 元，开始执行预约/订座/下单`],
  ];
  renderAll(appState.result);
  renderRuntime(appState.result.trace);
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function animateRuntime(trace) {
  $("#runtimeView").className = "runtime-list";
  $("#runtimeView").innerHTML = "";
  for (let i = 1; i <= trace.length; i += 1) {
    renderRuntime(trace, i);
    await sleep(180);
  }
}

async function runPlanning() {
  const goal = $("#goalInput").value;
  if (!goal.trim()) {
    $("#goalInput").focus();
    return;
  }

  appState.paymentConfirmed = false;
  appState.replacementCursor = {};
  const result = plan(goal, getProfile());
  appState.result = result;
  renderAll(result);
  await animateRuntime(result.trace);
}

document.querySelectorAll(".example-btn").forEach((button) => {
  button.addEventListener("click", () => {
    $("#goalInput").value = button.dataset.example;
    runPlanning();
  });
});

$("#planButton").addEventListener("click", runPlanning);
$("#locationInput").addEventListener("change", runPlanning);
$("#habitInput").addEventListener("change", runPlanning);
$("#budgetInput").addEventListener("change", runPlanning);

$("#goalInput").value = "今天下午星空，想和老婆孩子出去玩几个小时，孩子5岁，老婆最近在减肥，别离家太远，帮我安排一下。";
runPlanning();
