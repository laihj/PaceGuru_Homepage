# PaceGuru 网络营销与增长计划（90 天）

> 覆盖范围：`paceguru.app`（多语言官网 + 博客 + Hanson 计划工具）、`vdot.paceguru.app`（VDOT 计算器）、App Store 产品页（iOS + watchOS）  
> 核心定位：**让 Apple Watch 跑者无需买佳明，也能看清训练结构、用上科学课表与 AI 复盘**

---

## 一、现有资产盘点

1. **官网（`paceguru.app`）**：Next.js 多语言站点（`en` / `zh` / `ja`），已配齐 `sitemap.xml`、`robots.js`、JSON-LD 结构化数据（`SoftwareApplication`、`FAQPage`）。
2. **内容底座**：21 篇中/英/日三语跑步与产品深度文章（`content/blog/`），配套 `paceguru-publish` 多语发布工作流。
3. **在线免费工具**：
   - `vdot.paceguru.app`（中/英/日三语 VDOT 计算与等价赛事预测）
   - `/plans/hanson`（在线汉森马拉松 18 周课表与配速生成器，支持 PDF 导出）
4. **App Store 素材与目录物料**：
   - 6 种语言（简中 / 英文 / 繁中 / 日语 / 韩语 / 法语）8 张流式故事化新版商店截图规划
   - 完整的英文媒体与目录提交套件：`docs/app-directory-submission.md`

---

## 二、Phase 1：先堵住 3 个漏水点（第 1–2 周）

在对外大规模引流前，先修复归因、SEO 收录与转化断点：

1. **打通 App Store Connect Campaign 归因（`pt` + `ct`）**
   - `src/lib/app-store.js` 支持通过环境变量 `NEXT_PUBLIC_APP_STORE_PT` 注入 Apple App Analytics Provider Token（`pt`），配合 `ct`（如 `landing-hero`、`landing-footer`、`vdot-calculator`、`hanson-plan`、`sticky`）与 `mt=8`，在 App Store Connect 后台准确统计每个官网入口的下载与付费转化。
2. **打通免费工具页 → App 下载转化闭环**
   - `/vdot` 与 `/plans/hanson` 在结果与课表区域旁提供直接且克制的 Apple Watch 同步 CTA，把工具用户转化为 App Store 访客。
   - 官网页脚的 VDOT 链接按当前语言跳转到对应 `/en`、`/ja` 或 `/`，并补充 Hanson 计划直达入口。
3. **补全 Sitemap 与商店承接**
   - 主 `sitemap.xml` 中将 `/plans/hanson` 权重提升并补齐 `en` / `zh-CN` / `x-default` `hreflang`（`vdot.paceguru.app` 维持独立的 `/vdot/sitemap.xml`）。
   - App 端优先修复 `Onboarding` P0 问题（见 `watchRunner/design/onboarding-review.md`），同步上传 6 语言新版商店截图。

---

## 三、四大核心增长引擎

### 引擎 1：免费工具流 SEO（长期低成本自然流量）
跑者在备赛期搜索意图最强的词是具体工具词，而非泛泛的“跑步 App”：
- **持续优化现有 2 个工具**：`/vdot`、`/plans/hanson`（补充针对“汉森马拉松配速”“VDOT 跑力换算”的专题内链）。
- **第 3–6 周可低成本新增的高搜索工具**（算法均已在 iOS 端验证）：
  1. **储备心率区间计算器（Karvonen 5 区）**（中/英/日三语）
  2. **马拉松配速分段表生成器（5K / 10K / 半马 / 全马，支持负劈与公英制切换）**
  3. **80/20 训练配比计算器**（与现有 80/20 博客文章双向互链）

### 引擎 2：App Store ASO 与多区转化优化
- **首图 A/B 测试（PPO）**：新 8 张图上线后，测试「发现训练失衡」与「跑得多，也可能练得不均衡」两种首图叙事的转化率差异。
- **自定义产品页（CPP）**：
  - 为 `/plans/hanson` 与马拉松内容流量配置“汉森计划 + 手表执行”首屏的 CPP；
  - 为 Apple Watch 社区讨论流量配置“雷达图 + 高阶跑姿分析”首屏的 CPP。
- **重点打高价值市场**：优先深耕 **美国、日本、中国区**，同步跟进 **韩国、法国、港澳台**。

### 引擎 3：社区内容分发（一鱼多吃）
将 Obsidian → `paceguru-publish` 产出的每篇深度内容拆分为 **1 篇官网博客 + 2–3 条社区图文**：
- **中文区（小红书主力 + 公众号 + 知乎）**：围绕「不买佳明，Apple Watch 怎么科学练马拉松？」，聚焦六维训练雷达图、间歇/汉森课表同步手表、30 天 HRV 恢复趋势、跑鞋 500km 寿命、180 步频节拍器等强视觉场景。
- **欧美区（Reddit + X）**：在 `r/AppleWatchFitness`、`r/running`、`r/Marathon_Training` 以分享免费 Web 工具（VDOT / Hanson PDF 生成器）与 80/20 训练实测为主，不做硬广。
- **日韩区（note.com + X）**：直接复用现有 21 篇日语博客分发至 note.com，导流至 `/ja` 与 `vdot.paceguru.app/ja`。

### 引擎 4：外链冷启动 + 微 KOL + 跑后晒图裂变
1. **外链与目录提交**：利用 `docs/app-directory-submission.md` 批量提交至 AlternativeTo（关联 WorkOutDoors / Athlytic / Runna / Garmin Connect 替代）、SaaSHub、BetaList，并在大版本节点策划 Product Hunt 发布。
2. **微 KOL 零预算置换**：向 15–20 位使用 Apple Watch 备赛的腰部跑者博主（1,000–30,000 粉）赠送 RevenueCat Pro 兑换码，鼓励备赛期间真实记录分享。
3. **App 内分享卡片裂变**：跑后分享卡片突出路线、高阶跑姿或训练前后雷达变化，附带轻量品牌标识。

---

## 四、90 天执行节奏（每周 4–6 小时独立开发节奏）

| 阶段 | 时间 | 核心动作 | 验收指标 |
|---|---|---|---|
| **Phase 1：修基建与对齐门面** | 第 1–2 周 | 官网补 `pt` 归因、工具 CTA、sitemap 与 footer 语言链接；App 修 Onboarding P0；上线 6 语言新商店图 | App Store Connect Campaign 按 `ct` 有数据；6 语言新图上线 |
| **Phase 2：外链 + 工具扩容 + 内容起号** | 第 3–6 周 | 提交目录站外链；上线心率区间 & 马拉松分段工具；保持每周 2 篇小红书 + 1 篇 Reddit/X/note.com + 双周 1 篇三语博客 | GSC 工具页曝光提升；首批自然外链收录 |
| **Phase 3：脉冲放大与复盘** | 第 7–12 周 | 配合春秋马拉松赛前 12–16 周窗口集中推 Hanson 与提速专题；对接 15 位微 KOL 置换 Pro 码；淘汰低效渠道 | 分 `ct` 渠道安装与订阅转化率跑通正循环 |

---

## 五、核心指标看板

- **官网与 SEO（Google Search Console / Vercel Analytics）**：`/vdot`、`/plans/hanson`、`/blog` 的自然搜索曝光、点击率与工具页 App Store CTA 点击率。
- **商店转化（App Store Connect）**：分 `ct` 渠道安装量、产品页转化率（对比新旧 8 张截图）、首次订阅转化率。
- **产品留存与口碑**：Onboarding 完成率（修复 P0 前后对比）、跑后分享触发率、App Store 评分与评论数。
