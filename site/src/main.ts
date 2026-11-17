import "./style.css";

type Locale = "zh" | "en";

// 发布版本号:发新版时只需改这一处(下载链接自动跟随)。
// 对应 apps/desktop/package.json 的 version。
const APP_VERSION = "1.0.0";

// 下载包:安装包放在 public/downloads/(文件名不带空格),构建时原样进 dist/。
// 新增平台时只加一行,index.html 里用 data-dl="<kind>" 引用。
const DOWNLOAD_FILES = {
  "linux-appimage": `Chenbont-Studio-${APP_VERSION}-x86_64.AppImage`,
  "linux-deb": `Chenbont-Studio-${APP_VERSION}-amd64.deb`,
} as const;

// zh 为源,en 镜像同一组键
const zh = {
  "nav.features": "功能",
  "nav.download": "下载",
  "nav.cta": "立即体验",
  "hero.line1": "写代码的方式,",
  "hero.line2": "正在被重新定义",
  "hero.sub": "Chenbont Studio（晨邦智研）——为 AI 编程打造的桌面工作台，每个回合都透明可控，模型由你配置。",
  "hero.download": "免费下载",
  "hero.more": "了解功能",
  "hero.point1": "✓ 多引擎会话",
  "hero.point2": "✓ 自配模型",
  "hero.point3": "✓ 工具审批与撤销",
  "hero.point4": "✓ 手机远程控制",
  "hero.point5": "✓ 12 种界面语言",
  "mock.brand.sub": "晨邦智研智能开发工作台",
  "mock.qa.new": "新建会话",
  "mock.qa.search": "搜索",
  "mock.qa.phone": "远程控制",
  "mock.qa.sched": "定时任务",
  "mock.sb.section": "项目",
  "mock.sb.s1": "修复审批超时",
  "mock.sb.s1meta": "运行中 · 2m",
  "mock.sb.s2": "审批自动允许名单",
  "mock.sb.s2meta": "已完成 ✓",
  "mock.sb.s3": "移动端会话接力",
  "mock.sb.s3meta": "3 小时前",
  "mock.tool.read": "读取",
  "mock.user": "帮我重构审批桥,加上自动超时",
  "mock.assist": "已定位:ApprovalBridge 没有超时逻辑。方案是为每个待审批请求挂计时器,超时后自动拒绝并引导模型先做其余工作。",
  "mock.ap.title": "审批 · 写入文件",
  "mock.ap.path": "apps/desktop/src/main/claude/ApprovalBridge.ts",
  "mock.ap.scope": "仅本次 ▾",
  "mock.ap.deny": "拒绝",
  "mock.ap.allow": "允许",
  "mock.chip.c1": "继续",
  "mock.chip.c2": "按建议执行",
  "mock.chip.c3": "全部修复",
  "mock.chip.c4": "复查",
  "mock.composer.ph": "发送消息…(@ 引用文件 / 命令 · 粘贴图片)",
  "mock.composer.model": "Pi · 自配模型",
  "features.title": "为什么选择 Chenbont Studio",
  "f1.t": "安全可控",
  "f1.d": "工具审批、文件快照、一键撤销本轮改动,每个回合都看得见、审得了、撤得回。",
  "f2.t": "多引擎自由",
  "f2.d": "Claude Code、Pi、Codex、OpenCode 四种引擎随任务切换,同一套三栏界面全接管,会话历史共存一处。",
  "f3.t": "手机远程控制",
  "f3.d": "扫码配对即连,或经官方中继在任意网络远程控制本机——手机上看会话、发消息、处理审批,不占工位。",
  "download.title": "立即下载",
  "download.sub": "选择你的平台",
  "dl.winName": "Windows",
  "dl.comingSoon": "敬请期待",
  "dl.winArch": "Windows 10 / 11 · x64",
  "dl.macName": "macOS",
  "dl.macSub": "Apple Silicon（M 系列） · Intel",
  "dl.linuxName": "Linux",
  "dl.linuxSub": "AppImage · deb · x64",
  "dl.linux": "下载 AppImage 版",
  "dl.linuxDeb": "下载 .deb 安装包",
  "download.note": "当前版本 {version} · 自动更新已内置,安装后无需手动升级。",
  "relay.title": "中继服务",
  "relay.desc": "产品永久免费。手机远程控制经官方中继,在任意网络都能连上本机（邮箱验证码登录）。",
  "relay.freeName": "产品免费",
  "relay.freePrice": "¥0 / 永久",
  "relay.freeC1": "完整 IDE + 四种引擎",
  "relay.freeC2": "扫码配对即连",
  "relay.freeC3": "P2P 直连流量免费",
  "relay.proName": "官方中继 · 中转流量",
  "relay.proPrice": "每月免费额度",
  "relay.proC1": "每月赠送免费中转流量",
  "relay.proC2": "超出部分按 GB 低标准计费",
  "relay.proC3": "钱包余额充值,用量实时可见",
  "f4.t": "计划模式",
  "f4.d": "先看方案再动手:模型给出完整计划,你批准后才执行,随时回炉重谈。",
  "f5.t": "完整 IDE",
  "f5.d": "Monaco 编辑器、文件树、多仓库 Git、终端、内嵌浏览器、LSP、GitHub PR/Issue、项目反馈收件箱,右栏一体可拖拽。",
  "f6.t": "自动化与编排",
  "f6.d": "定时任务按天/周/月/间隔运行,可分解的任务自动拆成多 agent 并行编排,任务图画布实时看进展。",
  "f7.t": "插件与 MCP",
  "f7.d": "插件市场安装 skills / 命令 / 子代理,MCP server 即插即用,能力随时扩展。",
  "f8.t": "工作树会话",
  "f8.d": "在隔离的 git worktree 中并行开会话,互不干扰,一键合并回主分支。",
  "f9.t": "数据库与 AI SQL",
  "f9.d": "内置 SQLite / MySQL / PostgreSQL 客户端,用一句话让 AI 生成 SQL,随手查数据。",
  "f10.t": "12 种界面语言",
  "f10.d": "中文、英文、阿拉伯语、德语、西班牙语、法语、印尼语、日语、韩语、葡萄牙语、俄语、越南语。",
} as const;

const en: Record<keyof typeof zh, string> = {
  "nav.features": "Features",
  "nav.download": "Download",
  "nav.cta": "Get Started",
  "hero.line1": "The way we write code",
  "hero.line2": "is being redefined",
  "hero.sub": "Chenbont Studio — a desktop workbench built for AI coding. Every turn is transparent and under your control, with models you configure yourself.",
  "hero.download": "Download Free",
  "hero.more": "Explore Features",
  "hero.point1": "✓ Multi-engine sessions",
  "hero.point2": "✓ BYO models",
  "hero.point3": "✓ Tool approvals & undo",
  "hero.point4": "✓ Phone remote control",
  "hero.point5": "✓ 12 UI languages",
  "mock.brand.sub": "AI Development Workbench",
  "mock.qa.new": "New Session",
  "mock.qa.search": "Search",
  "mock.qa.phone": "Remote Control",
  "mock.qa.sched": "Scheduled Tasks",
  "mock.sb.section": "Projects",
  "mock.sb.s1": "Fix approval timeout",
  "mock.sb.s1meta": "Running · 2m",
  "mock.sb.s2": "Global tool allowlist",
  "mock.sb.s2meta": "Done ✓",
  "mock.sb.s3": "Mobile handoff",
  "mock.sb.s3meta": "3h ago",
  "mock.tool.read": "Read",
  "mock.user": "Refactor the approval bridge and add an auto timeout",
  "mock.assist": "Located: ApprovalBridge has no timeout logic. Plan: attach a timer per pending request, auto-deny on timeout, and nudge the model to continue other work.",
  "mock.ap.title": "Approval · File write",
  "mock.ap.path": "apps/desktop/src/main/claude/ApprovalBridge.ts",
  "mock.ap.scope": "Just once ▾",
  "mock.ap.deny": "Deny",
  "mock.ap.allow": "Allow",
  "mock.chip.c1": "Continue",
  "mock.chip.c2": "Apply suggestion",
  "mock.chip.c3": "Fix all",
  "mock.chip.c4": "Review",
  "mock.composer.ph": "Message… (@ files / commands · paste images)",
  "mock.composer.model": "Pi · BYO model",
  "features.title": "Why Chenbont Studio",
  "f1.t": "Safe & Controlled",
  "f1.d": "Tool approvals, file snapshots, one-click undo of a turn — every turn is visible, reviewable, and revertible.",
  "f2.t": "Four Engines, One UI",
  "f2.d": "Swap between Claude Code, Pi, Codex, and OpenCode per task — one three-pane workspace handles them all, with session history in one place.",
  "f3.t": "Phone Remote Control",
  "f3.d": "Scan to pair, or reach this machine from any network via the official relay — read sessions, send messages, clear approvals from your phone.",
  "download.title": "Download Now",
  "download.sub": "Pick your platform",
  "dl.winName": "Windows",
  "dl.comingSoon": "Coming soon",
  "dl.winArch": "Windows 10 / 11 · x64",
  "dl.macName": "macOS",
  "dl.macSub": "Apple Silicon (M-series) · Intel",
  "dl.linuxName": "Linux",
  "dl.linuxSub": "AppImage · deb · x64",
  "dl.linux": "Download AppImage",
  "dl.linuxDeb": "Download .deb package",
  "download.note": "Version {version} · Auto-update is built in — no manual upgrades needed.",
  "relay.title": "Relay Service",
  "relay.desc": "The app is free forever. Phone remote control goes through the official relay, so it works from any network (email-code sign-in).",
  "relay.freeName": "App free",
  "relay.freePrice": "¥0 / forever",
  "relay.freeC1": "Full IDE + four engines",
  "relay.freeC2": "Scan to pair instantly",
  "relay.freeC3": "P2P direct traffic is free",
  "relay.proName": "Official Relay · traffic",
  "relay.proPrice": "Monthly free quota",
  "relay.proC1": "Free relayed traffic each month",
  "relay.proC2": "Beyond that, billed per GB",
  "relay.proC3": "Wallet top-up, live usage",
  "f4.t": "Plan Mode",
  "f4.d": "Review before it acts: the model presents a full plan, executes only after your approval, and you can renegotiate anytime.",
  "f5.t": "Full IDE",
  "f5.d": "Monaco editor, file tree, multi-repo Git, terminal, embedded browser, LSP, GitHub PR/issue, project feedback inbox — one draggable right panel.",
  "f6.t": "Automation & Orchestration",
  "f6.d": "Scheduled tasks by day/week/month/interval; decomposable goals auto-split into parallel multi-agent runs with a live task-graph canvas.",
  "f7.t": "Plugins & MCP",
  "f7.d": "Install skills / commands / sub-agents from the plugin marketplace, plug in MCP servers — extend anytime.",
  "f8.t": "Worktree Sessions",
  "f8.d": "Open parallel sessions in isolated git worktrees, no interference, merge back to the main branch in one click.",
  "f9.t": "Database & AI SQL",
  "f9.d": "Built-in SQLite / MySQL / PostgreSQL client — describe the query in one sentence and let AI draft the SQL.",
  "f10.t": "12 UI Languages",
  "f10.d": "Chinese, English, Arabic, German, Spanish, French, Indonesian, Japanese, Korean, Portuguese, Russian, Vietnamese.",
};

const dict: Record<Locale, Record<string, string>> = { zh, en };

const LOCALE_KEY = "www.locale";

let locale: Locale = localStorage.getItem(LOCALE_KEY) === "en" ? "en" : "zh";

function apply() {
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title =
    locale === "zh"
      ? "晨邦智研（Chenbont Studio）— 智能开发工作台"
      : "Chenbont Studio — AI Development Workbench";
  const strings = dict[locale];
  for (const el of document.querySelectorAll<HTMLElement>("[data-i18n]")) {
    const key = el.dataset.i18n;
    let val = key ? strings[key] : undefined;
    if (val !== undefined) {
      if (val.includes("{version}")) {
        val = val.replace("{version}", APP_VERSION);
      }
      el.textContent = val;
    }
  }
  // 版本号占位(download.note 之外的独立展示点)
  for (const el of document.querySelectorAll<HTMLElement>("[data-version]")) {
    el.textContent = APP_VERSION;
  }
  // 下载链接注入:统一指向本地 /downloads/<file>,产物由构建流程复制进
  // public/downloads/。文件缺失时让浏览器走原生 404,不做外部跳转兜底。
  // 当前无安装包(DOWNLOAD_FILES 已移除),此处仅处理 href 已存在的情况,
  // 避免误清空页面上其它<a>的 href。
  for (const el of document.querySelectorAll<HTMLAnchorElement>("[data-dl]")) {
    const file = DOWNLOAD_FILES[el.dataset.dl as keyof typeof DOWNLOAD_FILES];
    if (file) {
      el.href = `/downloads/${encodeURIComponent(file)}`;
      el.setAttribute("download", file);
    } else {
      el.removeAttribute("href");
      el.classList.add("btn-disabled");
    }
  }
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = locale === "zh" ? "EN" : "中文";
  localStorage.setItem(LOCALE_KEY, locale);
}

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  locale = locale === "zh" ? "en" : "zh";
  apply();
});

apply();
