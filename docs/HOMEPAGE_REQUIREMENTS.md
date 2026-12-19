# 主页与 CV 维护要求

最后整理：2026-12-18

## 1. 本文档的用途与更新方式

这是 Zixiang Xu 个人主页、相关研究项目 landing page 及 CV 的长期维护规范。记录用户已经确认的要求，不把助手的建议、试验方案或一次性实现细节当作永久要求。

- 每次修改主页或 CV 前先读本文档及本次涉及的实际页面、数据、源文件和模板；CV 的权威路径及维护方式见 10.1。
- 用户新增或修改要求时，在同一轮更新对应章节；较新的明确要求覆盖旧要求。
- 将“长期原则”“已批准文案”“当前内容快照”“待同步事项”分开维护。记录要求不等于已经实现或发布。
- 用户只要求讨论或记录时，不顺带修改线上页面、发布内容、删除资源或操作其他账号。
- 本文档约束主页、研究项目页与 CV。小红书、LinkedIn、Twitter、GitHub 个人简介和 Hugging Face 简介不自动反向覆盖主页或 CV 文案。
- 本文件位于 Jekyll 已排除的 `docs/` 中，用于仓库维护，不新增公开网站栏目或页面。

## 2. 整体风格与内容边界

- 保留现有美术风格、配色、暗色模式、悬停效果和入场动画，不因内容调整而整体换皮。
- 整体简洁、克制，避免装饰堆砌。栏目标题不加 📝、🎖 等 emoji 或小图标；这一点不禁止资源按钮、联系方式中已有的功能性图标。
- 参考 [Yue Huang 的主页](https://howiehwong.github.io/) 的信息组织、研究介绍、经历表达和论文展示方式，不照搬其整站视觉。
- News 的取舍可参考 [Richard Lee 的主页](https://jetrichardlee.github.io/)，但使用用户自己的真实经历和文案。
- 修改某一模块时保持其他模块不变，不擅自润色已经定稿的研究介绍、News、照片或 Miscellaneous。
- 日期、单位、奖项和经历以用户最新明确说明及其提供的最新 CV 为依据；不能把参考文案中的示例年份当作用户经历。

## 3. 身份、研究介绍与 Previous Affiliations

**研究叙事以用户确认的 2026-12-12 版 CV 为准，见 10.1。** 用户已确认四段研究介绍、可公开的训练规模及独立生成的无电话公开版 CV。

### 3.1 身份与组织方式

- 已正式入学：使用 USC Computer Science Ph.D. student，不使用 Incoming，也不擅自改为 Ph.D. candidate。
- 开头保留 Computer Science、University of Southern California、Prof. Yue Zhao、FORTIS Lab 及其链接。
- 主页使用 **Prof. Yue Zhao**。其他平台短简介中的 **Dr. Yue Zhao** 不自动替换主页用词。
- 用户确认暂不向网站正文、经历、News 或身份元数据加入 Meta AI 合作经历，也不因此将 Internships 改名。标准 CV 中的 Meta AI `Research Collaboration` 保留；更新公开 CV 副本不表示将该经历加入主页正文。
- 身份介绍后直接进入研究方向，不加独立引入句。当前页面有四段，每段采用“加粗概念 + 一段说明”，不拆成子方向 bullet list，也不逐篇串讲论文成果。
- 每段用具体研究问题、方法或例子说明已做的工作，避免冗长铺垫。训练规模放在实习经历里。

### 3.2 四个方向的顺序

1. **Post-Training**。大规模监督微调与强化学习、工具使用环境、奖励验证器审计。
2. **Frontier Model Evaluation**。可执行环境与自动搜索，发现平均分掩盖的失败。
3. **Trustworthy AI**。上下文对决策的影响、评分偏差、智能体工具与工作流变化带来的风险。
4. **AI for Mathematics and Science**。协作证明与验证、数学问题评测和化学研究任务。

### 3.3 已批准的完整文案

> I am a Ph.D. student in [Computer Science](https://www.cs.usc.edu/) at the [University of Southern California](https://www.usc.edu/), advised by [Prof. Yue Zhao](https://viterbi-web.usc.edu/~yzhao010/) in the [FORTIS Lab](https://viterbi-web.usc.edu/~yzhao010/lab.html).
>
> **Post-Training.** I train large language models at scale with supervised fine-tuning and reinforcement learning. I build environments for tool use and audit [reward verifiers](https://github.com/xzx34/RewardAudit) to find cases where they accept flawed solutions or reject correct ones.
>
> **Frontier Model Evaluation.** I design executable environments to test spatial, algorithmic, and social reasoning. I use automated search to uncover failures that average scores hide, such as questions a model gets right in English but wrong in another language.
>
> **Trustworthy AI.** A single sentence of context can flip a model’s decision. I study when this happens, why LLM judges give biased scores, and how changes to an agent’s tools or workflow affect its reliability.
>
> **AI for Mathematics and Science.** I contribute to the [Open Conjecture Platform](https://www.goldbach.tech/?lang=en), where AI agents collaborate on the strong Goldbach conjecture. Lean checks the proof of each lemma so others can build on it. I also evaluate how models pose mathematical problems and how agents tackle research tasks in chemistry.

### 3.4 Previously at

- 用自然的一句话表达，机构或团队 logo 小尺寸地嵌入对应文字，不做独立 logo 墙、卡片或大块标志。
- 使用真实、清晰的机构标志，不臆造 logo；保持自然的行内尺寸和对齐。
- 当前顺序：**WeChat AI、Alibaba、MBZUAI、MINE Lab at Notre Dame、MIT CTL、Microsoft、Sichuan University**。
- WeChat AI 前面不加 Tencent；Notre Dame 必须具体说明是 MINE Lab。
- Sichuan University 保留在经历句中。早期“不提 SCU”的要求已被之后“Previously at 加上 Sichuan University”覆盖；不因此在开头身份句额外展开本科经历。

## 4. News

- 只记录最重要的职业和学业阶段节点，不常规发布论文录用、预印本上线或每项研究进展。
- 语言自然、直接、有喜悦感，可以使用感叹号；不要彩色字体、花哨强调或复杂装饰。
- 风格参考 “I’m joining … as a Research Intern!”，而非冷淡的简历条目或夸张宣传文案。
- USC 入学消息保留 **Fight On!**。
- Alibaba 实习消息已明确移除，不因补充论文或整理经历重新加回 News；Alibaba 经历本身仍可出现在其他相关栏目。
- 现存历史消息中的 “I’m joining” 是当时的公告口吻，不代表现在仍未入学。

当前保留的两条消息：

| 时间 | 文案 |
| --- | --- |
| Aug 2026 | I’m joining USC in Fall 2026 to start my CS Ph.D. study! Fight On! |
| Jun 2026 | I’m joining WeChat AI as a Research Intern! |

## 5. 论文展示

### 5.1 长期规则

- 首页依次使用 **Latest Preprints** 和 **Selected Work**，不要把后者改回 Publications。
- 首页论文不放缩略图、不加逐篇介绍文案；保留标题、作者、贡献标记和现有小按钮。
- Latest Preprints 采用紧凑、可读的单列文字布局；标题、作者和按钮使用该行内容宽度，不保留空白会议列，不加额外分隔装饰。
- Selected Work 保留左侧醒目的大字号会议说明，以及已有特色字体和排版层级。
- 两组各自保持已确认的相对顺序；“All publications” 按钮位于两组之后。
- 分类使用显式 `preprint` 字段，首页是否展示由 `selected` 控制，不从会议文案推断分类。
- 只有正式主会、Findings 或期刊录用才移入 Selected Work；仅 workshop 录用（包括 poster、spotlight）仍保留在 Latest Preprints。项目页及完整论文页可以保留 workshop 录用标识，不把它当作正式主会录用。
- 复用共享论文模板；不传分组参数时完整论文页展示全部论文。
- 完整论文页预印本会议栏统一为 `Preprint 年份`，例如 `Preprint 2026`，不混用 `arXiv 2026`、无年份 `Preprint` 或重复状态说明。
- 保留导航及 Selected Work 的 `#publications`、`#-publications` 旧锚点；新栏目使用 `#latest-preprints`。
- 调整标签、顺序或样式时，不顺带改变标题、作者、贡献标记或链接目的地；用户明确要求更新链接政策时，按下一节单独核对和迁移。

### 5.2 当前内容快照

数量是本次整理时的基线，不是永久限制；以后新增或录用论文时同步更新数据和此快照。

| 展示位置 | 当前相对顺序 |
| --- | --- |
| Latest Preprints：5 篇 | Grid-Bench → agent-risk → JevOut → Inside the Unfair Judge → GTA |
| Selected Work：6 篇 | AlgoWorlds → Understanding State Tracking in Multimodal LLMs → SocialMaze → Cross-Lingual Pitfalls → Adaptive Distraction → DyFlow |
| 完整论文页：26 篇 | 保持 `_data/publications.yml` 的完整序列 |
| 2026 年 12 月新增、仅完整论文页 | VisualDecision → Foundation Modeling for Payment Intelligence |
| 仅完整论文页中的 2025 预印本 | Evaluate Bias without Manual Test Sets |
| Beyond Survival | EMNLP 2026 主会；仅完整论文页，保留原有位置 |

SocialMaze 同时保留 **Findings of EMNLP 2026** 和 **SocialSim @ COLM 2025 · Spotlight**，不能因正式录用删除 workshop Spotlight；其 landing page 中这两项左对齐。

## 6. 资源按钮与 Paper 链接规则

### 6.1 名称和顺序

主资源按钮统一为：**Project Page → Paper → Code & Data**。

- 缺少某类资源时不凭空创建真实链接；没有 Paper 目标时按下述占位规则处理。
- 其他确实需要保留的资源入口，例如独立 Data、补充 arXiv、ACL Anthology，放在主按钮之后；避免对同一个目的地机械重复添加按钮。
- 主页和完整论文页使用相同规则；landing page 上的同类按钮也遵循该命名和相对顺序。
- 项目页本身不需要一个指向自身的 Project Page 按钮。
- 保留现有按钮的外观、暗色及悬停效果，源码顺序与视觉顺序一致。

### 6.2 Paper 的优先级：最新确认规则

**录用论文的正式页面 → arXiv 摘要页 → 无实际跳转的占位按钮。**

| 优先级 | 条件 | Paper 的目标 |
| --- | --- | --- |
| 1 | 存在已核实、可访问的录用/正式发表页面 | 对应会议论文集、出版社或正式 OpenReview 论文记录页等；不是会议首页 |
| 2 | 尚无可用正式页面，但已有 arXiv 记录 | `https://arxiv.org/abs/<id>`，不是 `/pdf/` 地址 |
| 3 | 两者都没有 | 保留名为 Paper 的“假链接”/占位入口，不虚构外部网址、不跳转到下载文件 |

- “中稿”与“已有可访问的正式论文页面”是两件事。即使已知录用，若正式链接尚未生成，仍回退到 arXiv；不猜测 URL。
- 切换链接前核对标题和作者，避免误链同名论文、旧投稿或其他版本。
- “假链接”表示没有实际导航功能的占位按钮，可以显示待上线状态；不生成看似真实的假 arXiv ID、假 DOI 或会返回 404 的地址。
- 占位入口应保持 Paper 的位置，并明确不可用；不要用会让页面跳回顶部的裸 `href="#"` 模拟可用资源。具体 HTML 实现尚未由用户指定。
- 当前实现：论文数据的 Paper `url: null` 会由共享模板渲染为带 `aria-disabled="true"` 的非跳转占位按钮；landing page 使用相同语义。不要把 `null` 换成虚构链接或 PDF。
- **不提供论文 PDF 下载功能**：Paper 不指向仓库内 `paper.pdf`、arXiv PDF 或其他直链 PDF，也不为此增加 Download PDF / PDF 按钮。
- 新增 landing page 时，不再将“复制、托管本地论文 PDF”作为默认步骤。
- 该规则覆盖此前 GTA“arXiv 未出时链接本地 PDF”、SocialMaze“Paper 指向 accepted PDF”等旧做法。
- 该规则只涉及论文资源，不影响用户已有的 **CV PDF** 入口。
- 改入口不等于删除文件。已有 PDF 的删除、旧 URL 处理和检索元数据迁移需要另行按任务范围处理；不要因记录这条要求就擅自删文件。

## 7. 照片、侧栏与联系信息

- 使用用户选定的照片；当前显示资产为 `images/zp.jpg`，来源为用户下载目录中的 `微信图片_20260823141827_12791_1.jpg`。
- 已确认构图偏好：人物稍大，在画面中稍靠上。
- 用户所说的取景调整是调整实际裁切：把裁剪框向下挪，使人物在裁剪结果中更靠上。不要用 CSS 将网页中的整张照片向上平移来替代。
- 侧栏随页面自然滚动，避免恢复之前造成头像、姓名及联系方式滚动不同步的 sticky 行为。
- 桌面和窄屏联系人顺序保持一致；不无故重复添加已有入口。
- 在侧栏姓名下提供克制的 `How to pronounce?` 入口，参考 Danqi Chen 主页；默认收起，点击后显示英语使用者容易跟读的文字提示。保留现有侧栏滚动、明暗风格和移动布局，不增加新的主页栏目。
- 用户确认只做文字读音提示，不使用汉语拼音，不录制、生成或播放音频。使用英语近似读法 `Zixiang ≈ “zuh-shyahng”`、`Xu ≈ “shoe”`；以英语母语者容易直接读出为优先，不使用 `shü` 或嘴形说明。明确是 English approximation，而非严格普通话音标，并说明 Xu 是姓。

当前桌面顺序：

1. University of Southern California
2. Los Angeles
3. Email
4. CV
5. Google Scholar
6. OpenReview
7. GitHub
8. Hugging Face
9. 小红书
10. LinkedIn
11. Twitter

侧栏不重复展示站点搜索摘要。610px 及以下宽度将中英文姓名分行，九个联系入口按三行三列显示，导航菜单与主题切换按钮各自留出空间。窄屏联系方式从 Email 开始，维持上述联系链接的相对顺序。小红书应在 LinkedIn、Twitter 之前。新增社交工具须先明确其用途，不为凑数量添加入口。

## 8. 其他栏目

- **Research Software & Platforms**（保留锚点 `#tools-platforms`）：在 All publications 按钮之后、Honors and Awards 之前独立展示非论文工具与平台；数据维护于 `_data/projects.yml`，由 `_includes/project-list.html` 渲染，复用现有单列条目、按钮和动画。展示项目名、本人职责、可验证成果和可用入口，不虚构论文、会议或 Paper 按钮，不计入论文数量。
- 未公开工具通常使用禁用的 Coming soon 按钮；用户明确要求提前提供已知仓库链接时可按其要求启用，但不因主页更新自动公开私有仓库，也不虚构已经开源的状态。RewardAudit 已公开，Code 指向官方仓库。其审计覆盖 185 个开源 checker，其中 81 个至少有一项已确认的高严重性缺陷。Arena 的展示名称及开放范围以正式网站与用户确认的标题为准。
- 主页和 CV 在此栏目开头使用 “My open-source projects have received **1,000+ stars on GitHub**.”。统计本人主导或作为核心成员参与的开源项目，包括由团队托管或基于 fork 独立发展的项目。只计各项目仓库实际收到的 stars，不累加上游的 stars，不重复计入同一仓库。总数采用已核实的里程碑。
- 项目展示顺序为 `PaperDraw: Multi-Agent Generation of Scientific Figures and Tables`、`Open Conjecture Platform: Lean-Verified Collaborative Mathematics with AI Agents`、`RewardAudit: Automated Testing of Rule-Based Verifiers for LLM Evaluation and RLVR` 和 `MathInsight Arena: Expert Evaluation of LLMs on Posing, Judging, and Developing Mathematical Research Problems`。主页与 CV 均保留四项。
- PaperDraw 的首日成绩与当前总数分别展示。首日成绩是发布后 24 小时内获得 600 GitHub stars。主页在标有 `show_stars: true` 的 Code 按钮上通过 `assets/js/project-stars.js` 从 GitHub 公开接口获取当前数值，接口不可用时仍显示普通按钮。Open Conjecture Platform 同时链接研究台和 Goldbach Proofs 仓库。主页研究介绍用 “I contribute to” 表达参与，项目栏具体写参与撰写论文和维护网站，均不称项目负责人。
- **Honors and Awards**：每项奖项提供简短、易理解的解释，以最新 CV 为依据；不能只列奖名，也不能编造获奖比例或含金量。
- 当前主要奖项：USC Annenberg Fellowship（2026）、CCF Elite Collegiate Award（2024）、ICPC Asia Jinan Regional Gold Medal（2022）、NOI Silver Medal（2020）。
- **Internships**：保留清晰的时间、团队和身份；WeChat AI 不加 Tencent 前缀，Notre Dame 经历明确为 MINE Lab。
- 用户确认可在 WeChat AI 经历中公开 671B WeLM 和 512 张 NVIDIA H200 的训练规模。AlgoWorlds 的 240 个可验证环境覆盖十类优化问题。区分训练职责与项目主导职责。
- Internships 每段经历用简短的 Led 描述说明主导工作，项目名称直接带链接：WeChat AI—AlgoWorlds；Alibaba—Inside the Unfair Judge；MBZUAI—SocialMaze、GTA、DyFlow；MINE Lab / Notre Dame—Cross-Lingual Pitfalls、Adaptive Distraction；MIT CTL—Temporal-IRL。Microsoft 写明主导 LLM/VLM 评测，不虚构项目名或链接。有项目页时链接项目页，否则使用已核实的正式论文页或 arXiv 摘要页；不新增独立按钮或 PDF 入口。
- Meta AI 合作经历继续不出现在主页 Internships、Previously at、News 或身份元数据中。该边界不影响 CV 中已有的 Research Collaboration，也不删除 Grid-Bench 论文条目。
- **Reviewing Service**：明确显示 Conference Reviewer、ACL Rolling Review Reviewer、Workshop Reviewer 等角色，不能只写 Conferences 再列会议名。AAAI 2027 的 workshop 审稿包括 DAI 和 MATH4AI。
- **Miscellaneous**：必须保留；使用第一人称，不用 he / his。保留电影、游戏、视觉小说，以及田中ロミオ、CROSS†CHANNEL、Rewrite 等已确认内容，不顺带重写收藏列表。

## 9. 项目页、仓库和维护流程

- 个人主页及其仓库内项目页继续在 `homepages/xzx34.github.io` 中维护，沿用已有 GitHub Pages，不未经要求迁移托管平台。
- 独立项目允许保留独立仓库。AlgoWorlds 不需要为了接入主页而搬仓库，但必须能从主页论文条目找到它的项目页。
- 新项目页参考现有大多数 landing page：沿用窄版正文、蓝色资源按钮、暗色模式和动画；用研究内容组织摘要、方法、关键结果、论文原图和引用信息，不套无关营销页。
- 论文标题、作者顺序、单位、共同贡献/通讯标记、数字和实验条件以用户给的最新论文为准。不要因旧主页数据不同而反向修改论文事实。
- 使用真实论文图表；不凭空生成“实验结果”。避免把编码样本数写成独立问题数，或省略结果所依赖的模型、设置与单位。
- 不编造 arXiv 编号、正式出版链接、录用状态或代码公开状态；不会因发布 landing page 自动把私有代码仓库改为公开。
- 新增项目页时同步维护主页入口和完整论文页入口；链接、资源按钮与元数据按最新政策保持一致。
- 发布前做与改动相称的检查：页面/模板能正常生成，论文无遗漏重复，链接目标正确，窄屏布局、暗色和动画规则不被破坏。
- 发布后确认 GitHub Pages 构建/部署成功，并核对真实线上页面和入口；未发布的改动不能宣称已上线。

### 9.1 SEO、GEO 与学术实体元数据

- 首页、论文页、站点摘要和 Person 的 `knowsAbout` 与第 3 节四个研究方向同步。Person 的描述优先复用页面 description。
- 共享 SEO 模板使用页面级 `seo_title` 和 `description`，每页只生成一个 `<title>`、meta description、canonical、Open Graph 和 Twitter 元数据；不要在自定义 head 中重复生成同类标签。
- 首页保持恰好一个仅供辅助技术读取的 H1；可见栏目标题使用 H2 和 `.section-heading`，但须保留原有字号、下划线动画、滚动偏移、旧锚点、暗色模式和窄屏表现。
- 项目 landing page 的浏览器标题和搜索摘要可以为可检索性做精简；页面可见论文标题、`citation_title` 和 JSON-LD `name` 必须保留正式论文全名。
- SocialMaze 的正式论文标题、可见 H1、`citation_title`、JSON-LD `name`、BibTeX 与 CFF 必须保持一致；搜索标题使用 `SocialMaze: LLM Social Reasoning Benchmark | EMNLP 2026`。正式摘要逐字保持论文版本，不为了搜索召回改写。
- SocialMaze 对外页面统一使用核心定位：`SocialMaze is a six-task benchmark for evaluating LLM social reasoning across dynamic multi-turn interaction, deep inference, deception, and information uncertainty.` 它可以通过 Theory of Mind、social intelligence 和 social-agent benchmark 建立分类联系，但必须明确：SocialMaze 比狭义 ToM 更宽，且以可验证的社会推理正确性为重点，不得将其宣传为完整的 autonomous multi-agent benchmark。
- SocialMaze 的 GitHub 与 Hugging Face 搜索文案必须同时满足可检索性和公开范围准确性：论文研究六项任务与 70,000 个实例；持续维护并完整发布的是 corrected expanded HRD-only 数据 200,000 条。不得为了扩大召回混淆这两个范围。
- Inside the Unfair Judge 的正式标题、可见 H1、`citation_title`、JSON-LD `name/headline` 与 BibTeX 必须保持一致；搜索标题单独使用 `Inside the Unfair Judge: Understanding LLM-as-a-Judge Bias`。正式摘要逐字保持 arXiv 版本，不为了搜索召回改写。
- Inside the Unfair Judge 的搜索定位以宽泛的 `LLM-as-a-Judge bias` 父级问题为入口，并明确连接 behavioral bias、representation-level analysis、causal control、instance-level failure prediction 与 AI-feedback reliability。必须同时说明论文只实验七类受控 pointwise-scoring bias；position bias、pairwise ordering、self-preference、跨模型方向迁移、多 bias 组合和端到端 reward hacking 不是论文已经验证的结论。
- Inside the Unfair Judge 不公开代码或数据。主页和 landing page 只保留 Project Page/Paper 范围内的现有入口，不新增 GitHub、Code、Code & Data、Hugging Face、PDF 下载或“即将开源”说明，也不修改现有 GitHub 仓库。
- Cross-Lingual Pitfalls 的正式论文标题、可见 H1、`citation_title`、JSON-LD `name/headline`、BibTeX 和 ACL Anthology 记录保持一致；搜索标题单独使用 `Cross-Lingual Pitfalls: Discovering Multilingual LLM Failures`，正式 Abstract 不为 SEO 改写。Paper 的权威入口是 ACL Anthology，arXiv 为补充入口。
- Cross-Lingual Pitfalls 的搜索定位是 search-based multilingual LLM evaluation / active cross-lingual failure discovery：主动寻找英文正确、目标语言错误的双语问题，连接 fixed multilingual benchmarks 与 cross-lingual consistency 文献。必须区分可重新运行的生成方法与固定发布的 6,713 对、16 目标语言数据集；在所选失败样本上的准确率降幅不得写成语言总体或用户总体的平均表现。
- Cross-Lingual Pitfalls 的 GitHub README、About/topics 与 Hugging Face 数据卡须保持上述定位一致。Post-training 仅陈述论文实际测试的中文/法文数据、四个模型与所测迁移；不得将论文说成文化知识、code-switching、翻译质量、安全或 agent/tool-use benchmark。不得改动论文、arXiv、正式引用或数据文件来扩大搜索召回。
- Understanding State Tracking in Multimodal LLMs 的正式标题、可见 H1、`citation_title`、JSON-LD `name` 与 BibTeX 使用 ICLR 2027 终稿全名；搜索标题单独使用 `State Tracking in Multimodal LLMs: Final-State Sufficiency | ICLR 2027`。正式摘要逐字保持终稿，页面数字均取自终稿；不把它称为 benchmark，代码仓库也不按 benchmark 或论文复现包宣传。
- 机器可读的学术身份在 `_config.yml` 的 `academic_identity` 中维护。当前稳定标识为 ORCID `0009-0008-6672-004X` 和 OpenAlex `A5148855372`；它们不自动加入可见侧栏。
- 首页 `ProfilePage → Person` 使用稳定 `https://xzx34.github.io/#person`，项目页中 Zixiang Xu 的作者实体引用相同 `@id` 并关联 ORCID。DBLP 与 Semantic Scholar 在独立作者页面稳定前不加入 `sameAs`。
- Previous affiliations 的七个行内 logo 是装饰性图片，继续保留 `alt=""` 和 `aria-hidden="true"`。这是正确的无障碍实现；不要为了消除 Bing 的低级告警而重复朗读相邻机构名称。
- 站点更新频率较低，当前不配置 IndexNow；使用 sitemap 和必要时的单页重新索引请求，不为低频更新增加持久密钥或部署工作流。
- CV PDF 需保留 Title、Author、Subject 和 Keywords 文档元数据；修改后从源文件重建并渲染核对全部页面，单页版须保持一页。同步网站 CV 时，确保网站副本与无电话的 `Zixiang_Xu_Public_CV.pdf` 字节一致；权威源文件与发布文件见 10.1。

## 10. 主要维护位置

| 内容 | 仓库位置 |
| --- | --- |
| 本规范 | `docs/HOMEPAGE_REQUIREMENTS.md` |
| 后续维护的必读提示 | 根目录 `AGENTS.md` |
| 主页正文、News、经历及其他栏目 | `_pages/about.md` |
| 论文数据及按钮目标 | `_data/publications.yml` |
| 共用论文渲染模板 | `_includes/publication-list.html` |
| 论文链接、占位及模板一致性检查 | `docs/check-paper-links.rb`（`bundle exec ruby docs/check-paper-links.rb`） |
| 完整论文页 | `_pages/publications.md` |
| 姓名、头像、简介和社交账号配置 | `_config.yml` |
| 桌面/窄屏侧栏联系人 | `_includes/author-profile.html` |
| 导航及旧锚点入口 | `_data/navigation.yml`、`_pages/about.md` |
| 公共样式 | `assets/css/main.scss`、相关 `_sass/` 文件 |
| 当前仓库内的研究项目页 | `state-tracking-mllm/`、`jevout/`、`gta/`、`socialmaze/`、`cross-lingual-pitfalls/`、`unfair-judge/` |

### 10.1 CV 的权威文件与维护规则

CV 维护属于本任务的长期职责，工作目录为 `/Users/zixiang/Amadeus`。以下三份是日常使用及对外发送的标准 CV；申请目录中的同名文件不能替代它们。

| 版本 | 可编辑源文件 | 对外使用的 PDF |
| --- | --- | --- |
| 完整版 | `/Users/zixiang/Amadeus/career/resume/Zixiang_Xu_Full_CV.tex` | `/Users/zixiang/Amadeus/output/pdf/Zixiang_Xu_Full_CV.pdf` |
| 两页版 | `/Users/zixiang/Amadeus/career/resume/Zixiang_Xu_TwoPage_CV.tex` | `/Users/zixiang/Amadeus/output/pdf/Zixiang_Xu_TwoPage_CV.pdf` |
| 单页版 | `/Users/zixiang/Amadeus/career/resume/Zixiang_Xu_OnePage_CV.tex` | `/Users/zixiang/Amadeus/output/pdf/Zixiang_Xu_OnePage_CV.pdf` |

#### 研究叙事与贡献归属（用户于 2026-12-13 确认）

以 2026-12-12 版标准 CV 为当前依据。完整版第一页及 `research-summary.tex` 记录详细叙事，两页版给出四段短述，单页版给出一句概括。旧版的两个研究方向，以及把后训练只写成评测之后的长期目标的写法，均已过时。四个方向按下列顺序介绍：

1. **Post-Training**。实际开展大模型监督微调与强化学习，构建训练环境并审计奖励。区分在 WeChat AI 运行 WeLM 训练、主导 AlgoWorlds 建设可验证的工具使用环境并生成训练轨迹、主导 RewardAudit 检查奖励及评测验证器。模型与集群规模见标准 CV，不把训练经历写成主导整个基础模型项目。
2. **Frontier Model Evaluation**。用可执行环境测试能力，主动搜索平均分掩盖的失败。Grid-Bench 测空间状态变化，AlgoWorlds 测工具使用，Graph Theory Bench 和 SocialMaze 分别测图推理与社会推理。Cross-Lingual Pitfalls 和 Adaptive Distraction 通过搜索发现跨语言、上下文干扰导致的失败。论文列表仍使用正式标题。
3. **Trustworthy AI**。JevOut 研究自然上下文对模型决策的影响，Inside the Unfair Judge 研究评分偏差的内部表示、因果干预和失败预测，agent-risk 评估改变智能体、工具或工作流程带来的风险。
4. **AI for Mathematics and Science**。重点是智能体如何协作解决开放研究问题，以及如何验证和评价成果。用户于 2026-12-18 确认 [Open Conjecture Platform](https://www.goldbach.tech/?lang=en) 的角色表述按载体区分。主页研究介绍及项目栏按第 3、8 节写参与贡献，日常各版 CV 及其公开副本保留原有项目负责人表述。同步时不得互相覆盖。项目最初三周，1,200 多位贡献者的智能体产出 4,600 多条经 Lean 验证的引理，推进强哥德巴赫猜想研究。保留统计时段和团队归属，不能写成已证明猜想。用户主导 MathInsight Arena，以数学专家评估模型提出、判断和发展研究问题的能力，参与 Crucible 化学研究环境工作。

#### 长期维护规则与当前版本

- 主要修改 `career/resume/` 中的源文件，再编译生成 `output/pdf/` 中的上述三份 PDF；不直接编辑生成的 PDF，也不以网站副本反向覆盖源文件。
- 三个版本统一使用 [Yue Zhao 的 CV 模板](https://github.com/yzhao062/yzhao062.github.io/tree/main/cv)。`res.cls` 保持上游原文件及版权说明，个人适配集中在 `cv-yue-layout.tex`；来源和版本记录在 `TEMPLATE_SOURCE.md`。原 `resume.cls`、`cv-layout.tex`、`fonts/` 保留供历史材料使用。Makefile 继续通过 Tectonic 构建三份标准 CV，输出至 `../../output/pdf`。
- 完整版 Research Summary 按上述四个方向说明研究问题、本人工作和成果，每段后用 `keywordrow` 横排三个关键词。两页版在主文件中按相同顺序写四段，单页版使用 `research-summary-short.tex` 精简总述。
- 三份 CV 共用 `career/resume/meta-experience.tex`。Meta AI 的身份使用 **Research Collaboration**，不能改写为实习或雇佣身份；更新该经历时维护共享文件，避免版本之间产生事实分歧。
- 三份 CV 的 Education 包含 USC CS Ph.D.、Prof. Yue Zhao、FORTIS Lab 和预计 2029 年 6 月毕业，以及四川大学本科。当前本科条目为 `Sichuan University`、`B.Eng. in Computer Science and Technology`、`Sep. 2022 -- Jun. 2026`，不沿用社交简介中的 B.S. 简称，也不添加未经要求的 GPA。
- 研究经历明确说明主导项目，并在项目名称上提供对应链接：Meta AI—Grid-Bench、JevOut；WeChat AI—AlgoWorlds；Alibaba—Inside the Unfair Judge；MBZUAI—SocialMaze、GTA、DyFlow；MINE Lab / Notre Dame—Cross-Lingual Pitfalls、Adaptive Distraction；MIT CTL—Temporal-IRL。有项目页时优先链接项目页，否则使用已核实的正式论文页或 arXiv 摘要页。Microsoft 保留主导 LLM/VLM 评测的描述，不虚构项目名或链接；论文作者与共同贡献标记不因经历中的 Led 表述而改变。
- 2026-12-17 版论文顺序见 `TEMPLATE_SOURCE.md` 和各版本源文件。完整版依次为 Grid-Bench、AlgoWorlds、Understanding State Tracking in Multimodal LLMs、SocialMaze、Cross-Lingual Pitfalls、Adaptive Distraction、JevOut、DyFlow、agent-risk、VisualDecision、Inside the Unfair Judge、GTA、Temporal-IRL，再列 Foundation Modeling for Payment Intelligence 等合作论文。两页版和单页版分别选取其中 12 和 8 篇，保持相对顺序。该顺序不自动改变主页的分组与排序。
- Research Experience 更明确呈现后训练关联：AlgoWorlds 的可验证环境与轨迹生成、SocialMaze 的推理轨迹后训练、Cross-Lingual Pitfalls 的失败样例驱动后训练与迁移评测，以及 Inside the Unfair Judge 对训练反馈可靠性的启示。区分实际训练实验、训练数据/环境和评测方法；不得写成 Unfair Judge 已开展端到端 RLHF/RLAIF，也不得将 GTA/DyFlow 泛称为后训练成果。
- 经历文案以主导贡献为中心，不用“evaluated seven LLMs”这类单纯实验规模信息填充内容，也不为控制断行添加这类句子。
- CV 中的 Paper 链接沿用第 6 节的权威入口优先级；SocialMaze Data 必须指向维护版 `xzx34/SocialMaze`，不恢复 `MBZUAI/SocialMaze`。保留 CV 的紧凑 `Project` 标签与资源顺序。
- 教育、经历、论文作者与状态、奖项等事实在三份版本之间保持一致；允许单页版合理压缩和选择内容，不要求逐字相同。用户最新确认的事实优先，不从旧申请快照恢复过时信息。
- 更新后检查编译、链接、PDF 文档元数据及全部页面的视觉效果，单页版保持一页、两页版保持两页。使用当前 res.cls 模板的侧栏栏目名、Computer Modern / Latin Modern 字体、深红强调、蓝色链接和日期/页码页脚。完整版按内容自然分页，不为保持旧三页版而压缩研究介绍；当前为四页。
- 各栏依次为 Contact Information、Research Summary、Education、Research Experience、Honors and Awards、Research Software & Platforms、Publications、Academic Service。软件与平台的顺序和里程碑见第 8 节。完整版和两页版保留 PaperDraw、Open Conjecture Platform 和 RewardAudit 的量化成果。单页版保留四项标题、链接和 PaperDraw 的首日成绩。两份短版将各奖项说明与奖名同排。
- 页首保留 Yue 模板的左对齐姓名和横线。当前 `cv-contact.tex` 将联系入口和右侧 USC 身份信息排成对齐的四行，依次为 Email 与可拨号的国际格式电话、Homepage 与 Google Scholar、GitHub 与 LinkedIn、X。不恢复旧的六行或三列两行布局。
- 排版以阅读与空间分配为先，不以“保持页数、无溢出”代替视觉验收。新模板使用 res.cls 的侧栏结构；完整版论文采用作者在前、标题在后、随后列发表状态与链接的参考格式，完整记录位于 `publications-full.tex`，不改变作者、标题、状态或既定排序。两页版和单页版从 `publications-selected.tex` 选取标题优先的紧凑条目。论文条目、贡献说明和链接组不得跨页散落。
- 尽量消除正文段落只有 1–2 个单词的尾行：优先准确地精简或补足内容，不为凑行添加空话。正式论文标题、作者与贡献标记不能为排版而改写，可通过合理断行和短语不拆分来控制尾行；避免强制两端对齐产生异常字间距。独立栏目标签、年份、机构名等不是需要凑字的正文尾行。
- 修改个人 CV 的共享样式时，保持旧 `resume.cls`、匿名模板和历史申请快照不受影响；新增样式、联系信息、研究介绍及论文数据依赖均须加入 Makefile。验收应对比正文、实际 PDF 链接和元数据，并检查全部页面、页脚、页边距及字体嵌入。
- CV 页脚的 Last updated 与实际维护日期同步，三份标准版共用日期；不能只更新 PDF 内容而遗留旧页脚。主页 CV 入口在稳定 PDF 路径后使用内容 SHA-256 前十二位作为 `?v=` 参数，每次更新 PDF 时同步该参数，避免旧浏览器缓存；原无参数地址继续可用。
- 网站另用 `career/resume/Zixiang_Xu_Public_CV.tex` 引入完整版，启用 `cvpublic` 条件。运行 `make public` 生成 `/Users/zixiang/Amadeus/output/pdf/Zixiang_Xu_Public_CV.pdf`。公开版只隐藏电话及拨号链接，保留原有版式、训练规模与 Meta AI Research Collaboration。三份日常版继续保留电话。
- 主页 `files/Zixiang_Xu_Full_CV.pdf` 的文件名为历史稳定路径，只能用验证过的 `Zixiang_Xu_Public_CV.pdf` 同步。检查文本、元数据、解压后的对象和链接中均无电话，逐页检查版式。同步版本参数后核对线上带参数与无参数 PDF 的 SHA-256。

- 对外发送时从上述标准 PDF 中按用途选择；创建定制申请材料时另存快照。下表中的材料、匿名模板、备份和临时文件不自动随日常 CV 更新，也不自动删除或覆盖；Fellowship 专用源文件位于 `career/fellowships/`。

历史材料与辅助目录（以下路径相对于 `/Users/zixiang/Amadeus`）：

| 用途 | 位置与性质 |
| --- | --- |
| MongoDB 2027 | `output/pdf/mongodb_2027/`；CV、Research Summary、成绩单及合并申请 PDF 的申请快照 |
| Bloomberg 2027 | `output/pdf/bloomberg_2027/`；CV 与 Research Proposal 的申请快照 |
| Jane Street 2027 | `output/pdf/Zixiang_Xu_Jane_Street_2027_Application.pdf`；合并申请快照 |
| NVIDIA 英语作业 | `output/pdf/nvidia_jr2023837/`；定制简历、求职信等材料 |
| 早期签证 CV | `mail/USC/records/visa_application_2026/`；历史签证材料 |
| Fellowship 源文件 | `career/fellowships/`；对应申请材料的源文件 |
| 匿名模板 | `output/Academic_CV_Template.zip` 与 `career/resume/template/academic-cv-template/`；供他人使用，不是个人最新 CV |
| 合并前备份 | `tmp/cv-unified-backup-HDVnlG/`；包括旧 With Meta / Without Meta 版本 |
| 排版检查与临时产物 | `tmp/pdfs/`；历史截图及临时文件 |

## 11. 待同步事项与变更记录

### 2026-12-18 图推理论文项目页与代码公开

- 用户确认与代码一起发布 [Understanding State Tracking in Multimodal LLMs](https://openreview.net/forum?id=Dz5eZ0Kjjg) 的项目页 `/state-tracking-mllm/`。页面沿用 JevOut 的窄版正文、蓝色按钮、暗色模式和动画，内容为终稿摘要、方法、五张终稿原图和 Table 1；按钮为 Paper → Code & Data，不提供 PDF。
- 首页与完整论文页的条目增加 Project Page 和 Code & Data，按钮顺序为 Project Page → Paper → Code & Data；Paper 继续指向 OpenReview 记录。代码仓库 [`xzx34/State-Tracking-MLLM`](https://github.com/xzx34/State-Tracking-MLLM) 由用户确认公开，About 的网站填项目页。sitemap 由模板自动收录静态页面，未手动修改。
- 论文终稿作者栏下已列出项目页和代码地址。12-17 核对时 OpenReview 仍显示投稿题名 `Testing Final-State Sufficiency in Multimodal Graph Reasoning`，主会报告形式仍待官方公布。CV 的论文条目暂未增加 Project 与 Code 链接，待下次 CV 同步时处理。
- 本地缺完整 Jekyll bundle，使用 `outputs/cv-homepage-update-2026-11-11/gems` 中的 Liquid 4.0.4 以 UTF-8 运行原链接检查：26 篇、5+6 分组和六个仓库内项目页通过。
- 发布提交 `0fe2699` 的 [GitHub Pages 构建与部署](https://github.com/xzx34/xzx34.github.io/actions/runs/50323039126) 已成功。线上项目页的标题、两个按钮、canonical 与五张图（均 200/image/png）已核对；首页与完整论文页的条目按 Project Page → Paper → Code & Data 显示，`/sitemap.xml` 已收录该页。公开后的 GitHub 仓库只有一次提交，README 徽章正常显示。

### 2026-12-17 PaperDraw 和开源项目 star 里程碑

- [PaperDraw](https://github.com/xzx34/PaperDraw) 和 [Goldbach Proofs](https://github.com/CGandGameEngineLearner/goldbach-proofs) 的仓库独立累计已超过 1,000 stars。根据 GitHub 公开记录，PaperDraw 于 UTC 2026-12-16 21:50:17 创建，核对时第 600 条 star 时间为次日 21:47:39。
- 更新主页项目栏和 CV 共享源 `research-software.tex`。四份 PDF 保持 4 / 2 / 1 / 4 页，保留原有 26 / 12 / 8 / 26 篇论文，网站 CV 版本为 `df5d92e160a0`。公开版与日常完整版的差异仅为电话和拨号链接。

### 2026-12-17 两篇 ICLR 2027 一作与十二月论文

- [AlgoWorlds](https://openreview.net/forum?id=3zoF8U8kJ8) 和 [Understanding State Tracking in Multimodal LLMs: A Study of Final-State Sufficiency in Graph Reasoning](https://openreview.net/forum?id=Dz5eZ0Kjjg) 的主会决定均为 Accept。首页 Selected Work 前两项及各版 CV 同步标注 ICLR 2027。Paper 指向各自的 OpenReview 记录，AlgoWorlds 的 arXiv 保留为补充按钮。主会报告形式待官方公布。
- 用户确认图推理论文现在即可展示，题名使用 Overleaf 终稿。OpenReview 暂用投稿题名 `Testing Final-State Sufficiency in Multimodal Graph Reasoning`，系同一项工作，后续禁止重复收录。保留 GSR-VLM Workshop at AAAI 2027 标识。另一篇此前暂缓的棋盘论文继续等待公开版本。
- [VisualDecision](https://arxiv.org/abs/2612.14465) 和 [Foundation Modeling for Payment Intelligence](https://arxiv.org/abs/2612.06555) 只加入完整论文页、长版 CV 及其公开副本。VisualDecision 前三位作者共同贡献。审稿服务补充 COLING 2027 System Demo。
- 长版 4 页、两页版 2 页、单页版 1 页。公开版只移除电话和拨号链接，网站 CV 版本为 `5baea7e61cec`。仅论文标题和作者行启用自动换行优化，避免末行只剩一个词。News、研究介绍、Meta AI 的展示边界和独立项目仓库保持不变。

### 2026-12-13 依据 12 月 12 日新版 CV 更新主页及公开简历

- 将研究介绍和搜索摘要同步为第 3 节四个方向。侧栏去掉重复摘要，窄屏姓名分行，联系入口按三列展示，保留原有链接顺序。
- 更新三个科研平台、WeChat AI 和 Alibaba 实习描述及 MATH4AI 审稿。Grid-Bench 保持在 Latest Preprints，Oral 仅标注在 GSR-VLM Workshop at AAAI 2027 一行。首页 6 篇预印本、4 篇 Selected Work，完整论文页 23 篇。News、奖项和 Miscellaneous 不变。
- 独立构建无电话公开版，网站 CV 版本为 `4666c6d2e867`。与日常完整版逐页比较，只有第一页电话区域有变化，保留其余 69 个链接。Meta AI 仅在 CV 中保留，主页正文与身份元数据不加入该经历。

### 2026-12-01：Grid-Bench 的 AAAI 2027 GSR-VLM workshop 版本

- Grid-Bench 在 Latest Preprints、完整论文页及三版 CV 中继续以公开 arXiv 标题作为唯一论文条目，Paper 指向 `https://arxiv.org/abs/2610.22312`。首页使用单列条目末尾的 workshop 链接，完整论文页在会议栏展示录用说明。
- 独立项目页注明录用稿标题 `Grid-Bench: Evaluating Spatial State Prediction in LLMs`，venue 使用 [GSR-VLM Workshop at AAAI 2027](https://gsr-vlm.org/)。展示形式以主办方正式通知或具名日程为准。
- 本轮只纳入 Grid-Bench 的录用信息。用户指定暂缓的两项工作，等待其各自的 arXiv 记录正式公开后再考虑加入主页、项目页和三版 CV。

### 2026-11-28：补合作预印本、DAI 审稿并新增两页 CV

- 完整论文页和长版 CV 增加 Crucible（arXiv:2611.34254）、ProbeAgent（arXiv:2611.26897）和 What a Calibrated Probability Hides（arXiv:2611.25168），合计 23 篇。三篇均使用 arXiv 摘要页作为 Paper 入口，ProbeAgent 另链作者公开的项目文档。按论文首页记录作者顺序与共同贡献。
- 主页及三个 CV 的 Workshop Reviewer 增加 Deployable AI (DAI) at AAAI 2027。主页、长版及两页版写明 RewardAudit 在 185 个受审计开源 checker 中发现 81 个有已确认的高严重性缺陷。
- 新两页 CV 第一页为研究方向、教育和研究经历，第二页为奖项、工具、11 篇精选论文和审稿服务。单页版沿用原 7 篇精选，长版按原有结构排为 4 页。

### 2026-11-17：修复 CV 下载副本滞后

- 核实网站仓库及线上 PDF 均仍为 11 月 11 日版本（SHA-256 `a31011e4bb458854980403dbc0d7bbef6e0cf20925f385fedef22754a1db073d`），而 Amadeus 两份标准 CV 已于 11 月 16 日改为预计 `Jun. 2029` 毕业；这次差异来自未同步的发布副本，不能只归因于浏览器缓存。
- 保留标准 CV 的既有内容，仅将共享页脚更新日期改为 11 月 17 日，重新构建两份 PDF；完整版四页、单页版一页，63/43 个链接和元数据保留。与 11 月 16 日标准 PDF 比较，文字与逐页像素差异均只在页脚日期。
- 网站同步标准完整版，SHA-256 `1966159d2fe14aacd5a3539a2cbbb9cf8a27d1e1f72f4697ba62a903d08e8d55`；桌面与窄屏共用的 CV 配置增加 `?v=1966159d2fe1`。主页正文、论文数据、风格及 Meta 展示边界不变。
- 发布前的线上文件、旧版备份、编译日志和验证结果保存在 `/Users/zixiang/project/outputs/cv-sync-2026-11-17/`；部署后须核对带参数和原始 PDF 地址均与标准完整版字节一致，以及主页两个 CV 入口使用新参数。

### 2026-11-11：新版 CV 同步至网站

- 用户确认发布新模板、四点 Research Summary 与恢复四川大学后的完整版 CV；本轮仅替换 `files/Zixiang_Xu_Full_CV.pdf` 并同步维护记录，不修改主页正文、论文/项目数据、链接顺序、样式或配置。
- 网站候选副本与 Amadeus 标准完整版逐字节一致，SHA-256 为 `a31011e4bb458854980403dbc0d7bbef6e0cf20925f385fedef22754a1db073d`；四页、二十篇论文、六十三个实际 PDF 链接及既有文档元数据已核对。单页版继续保留在本地标准输出，不新增网站入口。
- 发布提交 `8d9acd7` 的 [GitHub Pages 构建与部署](https://github.com/xzx34/xzx34.github.io/actions/runs/43122242509) 已成功。线上原 CV 地址直接返回 200/application/pdf，与本地标准完整版逐字节一致；主页返回 200，CV 下载入口保留，HTML body 在统一 HTTP 换行符后与发布前完全一致。
- 线上核验记录位于 `/Users/zixiang/project/outputs/cv-publish-2026-11-11/live-verification.json`。此前两条“尚未同步”记录描述各自任务结束时的历史状态；本次已完成公开下载副本同步，未修改主页正文。

### 2026-11-11：恢复本科教育并细分 CV Research Summary

- 用户要求两份 CV 补回四川大学，并参考 Yue Zhao 的详细问题阐述与 insight，将 Research Summary 拆成三或四点。本轮采用四点：Frontier Model Evaluation；Evaluation-Driven Post-Training；Automated Failure Discovery；Evaluator Reliability and Agent Risk。仍围绕 evaluation/post-training 与 trustworthy AI 两条主线，不新增 AI for Science and Society 大方向。
- 完整版每点一段具体说明与六个关键词，共二十四个。内容分别强调评测的能力边界、失败能否转化为可迁移学习、固定测试平均分可能遗漏的条件性失败，以及评分/奖励/智能体决策的可信证据。单页版同步为涵盖四点的精简总述。
- 本科正式学位与年月依据现有申请资料中的最终成绩单/CSSD 核对记录：B.Eng. in Computer Science and Technology，September 2022--June 2026；不恢复早期不准确的 B.S. 写法。
- 完整版仍为四页：第一页联系方式与四点研究介绍；第二页教育、研究经历、奖项和两个项目；第三、四页论文与审稿。单页版仍为一页、七篇论文。现有字号、页首、模板、经历事实、项目标题与全部论文记录不变；仅移除旧的 Education 后强制分页，避免本科条目被单独留在一页。
- 已完成 Tectonic 构建与逐页视觉检查；原有 63/43 个 PDF 链接、文档元数据、字体嵌入和页边界检查通过，完整版两页论文内容及渲染与修改前一致。备份位于 `/Users/zixiang/Amadeus/tmp/cv-research-four-directions-backup-20261111-151633/`，验收文件位于 `/Users/zixiang/project/outputs/cv-research-four-directions-2026-11-11/`。
- 本轮只更新本地标准 CV 和维护文档；网站正文与 CV 下载副本未发布，仍待网站同步任务处理。Meta AI 继续仅在 CV 中使用 Research Collaboration。

### 2026-11-11：迁移到 Yue Zhao 的 CV 模板

- 用户确认两方向 Research Summary 样稿后，要求直接采用 Yue Zhao 仓库 `cv/` 的模板。两份标准 CV 已迁移到原版 `res.cls`，上游 blob 为 `44ce24ce88392d9a40ff3293c22deaa26f0ba343`；版权原文保留，适配样式、来源说明和 Makefile 依赖一并维护。
- 完整版四页：第一页为联系方式、双方向研究介绍和 Education；第二页为 Research Experience、Honors and Awards、Research Software & Platforms；第三、四页为二十篇论文和 Academic Service。每个研究方向保留经用户确认的说明与十个关键词，采用两列方框列表。
- 单页版仍为一页，七篇精选论文及两个项目完整标题均保留；研究介绍压缩为两方向总述。仅精简 WeChat AI 的重复 training 修饰词与 CCF 奖项描述以消除短尾行，不删除经历事实；所有论文标题、作者、贡献标记、状态和链接保持不变。
- 新模板沿用六行联系入口与 USC 身份信息，姓名/字体/侧栏/页脚按参考模板调整。完整版使用参考的 Letter / 10 pt；单页版保留 A4 并使用 9.3 pt 正文与适当的文本宽度。Meta AI 仍为 Research Collaboration；Education 仍仅 USC。
- 已在 Amadeus 正式源目录通过 Makefile/Tectonic 重建，最终两份 PDF 与审核样稿逐页渲染一致；二十篇/七篇论文记录、原有 63/43 个链接、字体嵌入、页边界及元数据检查通过。旧版备份位于 `/Users/zixiang/Amadeus/tmp/cv-yue-template-backup-20261111-150608/`，样稿与验收文件位于 `/Users/zixiang/project/outputs/cv-yue-template-2026-11-11/`。
- 本轮为标准 CV 模板迁移；主页正文、项目页及网站公开 CV 下载副本未修改或发布。网站仍提供上一版三页 CV，待后续网站同步任务替换；不要把本地迁移写成线上已更新。

### 2026-11-11：项目完整标题、CV 分页与发布恢复

- 按用户最新要求，两个项目在主页和两份 CV 中使用完整标题；RewardAudit 直接链接 `https://github.com/xzx34/RewardAudit`，移除 forthcoming / Coming soon，不修改仓库可见性。
- 完整版 Tools and Platforms 移到第二页开头，两个项目后接 Publications；保留原页首、字号、20 篇论文及 3 页结构，仅将论文条目间距由 2.00em 微调至 1.70em。单页版仍为 1 页 / 7 篇，其他内容不改。
- GitHub 官方已公告今日 Actions / Pages 故障并于 21:21 UTC 标记恢复。本轮内容提交 `2c486dc` 的 [Pages 构建与部署](https://github.com/xzx34/xzx34.github.io/actions/runs/43104776616) 已成功；线上主页、完整论文页和 CV 均返回 200，两个完整标题、RewardAudit 直接链接、WeLM 与新增审稿信息已生效。主页仍为 6+4 篇，完整论文页 20 篇，既有论文文字/链接不变，Meta 未加入主页。
- 两份 CV 逐页视觉、原页首坐标/字号、全部字体嵌入、元数据与边界检查通过，实际链接为 63 / 43。线上完整版 PDF 与标准源输出逐字节相同，SHA-256 为 `5e0c885fb564bc8aed0bd922af9a7e2593921ce70e0158d9185055ea5d0e40e4`；第二页开头的项目栏与两份 CV 完整标题已核对。未修改发布配置或依赖；桌面、390px 窄屏及明暗模式正常。

### 2026-11-11：工具平台、审稿经历与 CV 同步

- 新增 Tools & Platforms：RewardAudit 用于无模型、无 GPU 的 RLVR reward/verifier 审计；初版因仓库尚未公开而使用 forthcoming 与占位；已被本日用户要求提前给出直接链接的决定覆盖。MathInsight Arena 使用官网名称，链接 `https://insight-arena.org/`，说明专家盲评 AI 提出、评估和发展数学研究问题的能力；当前邀请数学研究者参与，不声称 leaderboard 已发布。
- 主页与两份 CV 同步 ICLR 2027、ARR August/October 2026 和 VLM4RWD @ NeurIPS 2026 审稿；单页 CV 与主页补 WeLM post-training，主页 MBZUAI/Notre Dame 文案同步既有 CV 的后训练描述。保留 Led 与项目链接；不将 GTA/DyFlow 泛称为后训练实验。
- 用户批准单页版减少 1–2 篇精选论文以给项目留空间：当前保留 7 篇，移除单页列表中的 Adaptive Distraction、DyFlow；两篇仍保留在完整版 CV 和网站。其余精选顺序不变；JevOut 紧跟 DyFlow 的规则继续适用于包含 DyFlow 的完整版。两份 CV 均加入独立 Tools and Platforms 栏目，不将工具计入论文数量。
- 完整版仍为 3 页 / 20 篇；单页版仍为 1 页 / 7 篇。保留原联系页首、字体和字号；单页精简 WeChat AI / Earlier Research 描述以消除短尾行，小幅收紧栏目及奖项间距，论文条目保留原 0.40em 间距。主页仍为 6 篇 Latest Preprints、4 篇 Selected Work；研究介绍、News、照片、联系人顺序、论文数据及 Meta 不上主页的边界不变。
- 两份正式源文件已用原 Makefile/Tectonic 重建；逐页视觉检查、原页首文字/坐标/字号、字体嵌入、文档元数据、页面边界与资源链接检查通过。完整版 / 单页版分别有 62 / 42 个实际链接，网站 CV 副本与标准完整版字节一致。
- 原本地 Jekyll bundle 仍缺既有依赖；使用独立 Liquid 4.0.4 运行原 Paper 检查，20 篇、6+4 分组与五个项目页通过，不改依赖锁定或部署流程。使用现有线上样式及模板内容预览，桌面和 390px 窄屏的明暗两种模式检查通过；复用原入场动画及 reduced-motion 规则。新栏目使用 `#tools-platforms`，沿用 Latest Preprints 的滚动留白，防止标题被导航遮挡。
- 首次发布曾受阻（已由本日后续发布恢复，见上条）：网站修改及完整版 PDF 当时提交并推送为 `bbef52d`。首次 [Pages 任务](https://github.com/xzx34/xzx34.github.io/actions/runs/43095741289) 长时间排队、没有 jobs；CLI 和网页取消均失败。通过 Pages 原生 build API 重试一次后，[重试任务](https://github.com/xzx34/xzx34.github.io/actions/runs/43096712726) 返回 `startup_failure`，仍无构建步骤。GitHub 网页注明内部 unexpected error 并已自动通知平台，request ID 为 `97c3412f-de0f-11f1-8e7d-32e2e8f15e83`。同期 Webhooks 故障与本次异常有时间重合，但不能确认因果。当时线上仍为旧版；后续平台恢复并完成 Pages 后已执行 `outputs/cv-homepage-update-2026-11-11/verify-live.py`（在上层 project 工作目录中）。未修改发布配置，未批量反复重建，也未对外发送支持请求。

### 2026-11-04：姓名发音入口

- 侧栏姓名下新增 `How to pronounce?` 小入口；按用户最终反馈采用纯文字英语近似读法，去掉此前准备的拼音、合成音频与播放器。
- 随后按用户反馈将 `shü` 简化为英语单词 `shoe`，删掉嘴形教学；最终经用户确认将名的近似拼写进一步简化为 `zuh-shyahng`，保留音节划分及 English approximation 标注。
- 使用原生 details，支持键盘，无 JavaScript 时仍可展开；点击外部或按 Escape 收起。浮层不推挤原有身份与联系人布局，文字在 `_config.yml` 的 `author.pronunciation` 中维护。
- 本轮仅涉及侧栏发音入口及维护规范；不修改研究介绍、论文条目、联系人、CV 或项目页。沿用原有 reduced-motion 规则。

### 2026-11-02：正式出版信息同步

- 用户批准更新 Beyond Survival、SocialMaze、两份标准 CV 与网站 CV 副本。Beyond Survival 只更新完整论文页的正式状态、作者核对与 Paper，不自动加入 Selected Work；首页分组、排序、News、研究正文和样式不变。Single-GPU Recipe 暂不纳入网站或 CV。
- 已核实 Beyond Survival 正式记录为 `https://aclanthology.org/2026.emnlp-main.2208/`，EMNLP 2026，October，pages 50207–50243，DOI `10.18653/2026.emnlp-main.2208`；现有精简作者显示与正式作者顺序相符，保留原格式。
- 已核实 SocialMaze 正式记录为 `https://aclanthology.org/2026.findings-emnlp.1213/`，Findings of EMNLP 2026，October，pages 25621–25716，DOI `10.18653/2026.findings-emnlp.1213`。正式记录成为 Paper 首选，arXiv 保留为补充版本入口；SocialSim @ COLM 2025 Spotlight 保留。
- SocialMaze landing page、GitHub README/CFF/包资源链接、HF 数据卡及发布说明同步正式引用，移除 `To appear`；不改论文正式标题、摘要、作者、数据文件、软件版本或历史发布附件。HF 仅更新 README。
- arXiv 的 journal reference／DOI 通过出版信息入口更新，不替换 PDF；未登录或平台尚未处理时明确记录待办，不声称已生效。
- 本地验收：两份标准 CV 已重建并逐页检查，保持完整版 3 页 / 20 篇与单页版 1 页 / 9 篇；原顶部、元数据、其余正文不变，链接数量仍为 61 / 45。网站副本与标准完整版字节一致，并包含标准完整版 10 月 29 日已有的 WeLM 经历补充。
- Paper 链接与模板检查通过（20 篇完整列表、6+4 首页分组、五个仓库内项目页）。原 bundle 缺依赖，使用临时 Liquid 4.0.4 执行原检查脚本；未改依赖或工作流。SocialMaze 268 项 pytest、CFF schema、三处 BibTeX 一致性及 wheel/sdist 构建通过。
- HF 数据卡已发布为 `81447cf13b48fbe94ec063c4f21002d0b3c26db0`；仅 README 变更，其他 13 个文件与 arXiv 标签不变。主页提交 `5d73055` 的 [Pages 构建与部署](https://github.com/xzx34/xzx34.github.io/actions/runs/41564173164) 和 SocialMaze 提交 `fe01491` 的 [CI](https://github.com/xzx34/SocialMaze/actions/runs/41564172576) 均成功。线上主页、完整论文页、SocialMaze 和 CV 已验证返回 200，正式链接已生效，线上 CV 与标准完整版字节一致。SocialMaze v1.0.0 发布说明已切换正式 Paper，发布附件不变；arXiv 出版信息已通过 journal reference / DOI 入口提交：SocialMaze `8320425`、Beyond Survival `8320433`，后台显示 Submitted；公开记录尚待平台处理，不替换 PDF。


### 2026-10-22：补齐 agent-risk 论文条目

- 逐项对照当前 Google Scholar 的 20 篇论文、主页数据和完整版 CV；原有两份完整列表均为 19 篇，仅缺 `agent-risk: Risk Assessment for Changes to AI Agents`，并非还遗漏多篇工作。
- 已按 arXiv 摘要页及 PDF 首页核实作者顺序：Yue Zhao、Zixiang Xu、Angela Huyue Zhang、S. Alex Yang、Xiyang Hu；标记为 2026 预印本，不添加未经确认的录用或共同贡献说明。
- 首页 Latest Preprints 与完整论文页新增该条目；Paper 指向 `https://arxiv.org/abs/2610.16280`，Code & Data 指向 `https://github.com/yzhao062/agent-risk`。无已核实的独立项目页，不虚构 Project Page。原有论文相对顺序、Selected Work、News 和其他栏目不变。
- 完整版 CV 在 Grid-Bench、AlgoWorlds 之后补入 agent-risk，顺延论文编号至 20；JevOut 继续紧跟 DyFlow。单页 CV 是精选版，保留原有 9 篇及一页排版，不强行加入全部论文；历史申请快照不变。
- 已通过原 Makefile/Tectonic 重建及三页视觉检查；保持原页首、字号、间距和页数。网站下载副本同步最新标准完整版，也因此包含 10 月 21 日已批准的 CV 排序和后训练经历文案，不将 Meta 合作经历加入网站正文。
- 原 `bundle exec` 仍缺既有依赖；在临时目录使用 Liquid 4.0.4 运行原 `docs/check-paper-links.rb`，20 篇完整列表、6+4 分组和五个项目页的链接/模板检查通过。未修改 Gemfile、锁文件或发布流程。
- 发布提交 `104760f` 的 [GitHub Pages 构建与部署](https://github.com/xzx34/xzx34.github.io/actions/runs/39872776215) 已成功；线上首页与完整论文页均已核对新增条目、作者和按钮链接，线上 CV 与标准完整版逐字节相同。CV 第一页与修改前逐像素一致，原有论文内容及链接保留，实际链接由 59 增至 61。

### 2026-10-21：CV 论文排序与后训练经历表述

- 随后按用户反馈删除完整版 AlgoWorlds 描述中的 `evaluated seven LLMs`，保留环境构建及后训练轨迹生成；单页版原本无此句，不变。
- 按用户要求将 Grid-Bench、AlgoWorlds 放在两份标准 CV 的最前面，JevOut 移到 DyFlow 后面；其他论文保留各自原有相对顺序。正式标题、作者、贡献标记、状态与资源链接不变。
- 调整 WeChat AI、Alibaba、MBZUAI、Notre Dame 的经历描述，突出已有工作的后训练关联；保留 Led 与项目链接，不新增未经验证的训练算法、提升幅度或实验成果。Meta、MIT、Microsoft、教育、奖项、审稿和原版联系页首不变。
- 已使用原 Makefile 重建并逐页渲染检查：完整版 3 页 / 19 篇论文，单页版 1 页 / 9 篇论文；59/45 个实际链接、论文内容与四项 PDF 元数据保持不变，页首文字/坐标/字号一致。正文未出现仅 1–2 个单词的尾行；未改共享样式、字号、Makefile 或 Meta 条目。修改前备份及检查结果保存在 `/private/tmp/cv-posttraining-20261021.SliGNl/`。
- 本轮范围为两份本地标准 CV 与维护规范；不修改主页正文或论文排序，不同步/发布网站 CV 副本，也不覆盖历史申请快照。

### 2026-10-17：主页 Internships 同步项目主导经历

- 仅为原有六段 Internships 添加简短主导工作说明及八个项目/论文链接；保留原有时间、机构、角色、排列顺序和栏目名称。Microsoft 不虚构项目链接，Meta AI 不加入主页。
- 项目描述沿用已确认的 CV 项目归属；新增描述复用现有字号和灰色文本层级、蓝色行内链接，补充相应暗色样式。网格、窄屏规则、悬停与滚动动画不变。
- 研究介绍、Previously at、News、论文列表、照片、联系人、CV 文件及其他栏目不变；不改 sitemap、不提交索引请求。

### 2026-10-16：CV 项目主导经历与短尾行调整

- 两份 Education 移除 Sichuan University 本科条目；USC、导师、FORTIS Lab 与预计 2030 年毕业保留。姓名和 Contact Information 顶部的文字、字号及坐标与修改前一致。
- 按用户确认的项目归属重写 Alibaba、MBZUAI、Notre Dame 和 MIT 描述，明确 Led，并各新增同一组 7 个项目/论文链接。Meta、WeChat 已有项目链接保留；Microsoft 明确主导 LLM/VLM 评测，未虚构独立项目或链接。
- 精简完整版 Meta、Microsoft 和 Annenberg 说明，补足单页版 Earlier Research 描述，消除短尾行；部分长论文标题和作者行仅调整短语换行，正式论文内容、作者顺序、贡献标记、状态及资源入口不变。单页论文标题使用自然左对齐，避免为了断行拉伸词间距。
- 已重建并渲染检查完整版 3 页、单页版 1 页；19/9 篇论文内容与顺序未改，原有 52/38 个 PDF 链接全部保留，现为 59/45 个。新增 7 个目标均直接返回 200 且标题匹配。PDF 元数据、页边界、原顶部及正文短尾行检查通过。
- 网站正文、Meta 展示边界和主页论文数据不变；仅同步标准完整版 CV 下载副本。本地论文模板检查已尝试，但既有 Ruby bundle 缺少依赖（concurrent-ruby / liquid）；本轮 CV 资源和内容已单独验证，正式网站构建由 GitHub Pages 核验。
- 修改前备份：`/Users/zixiang/Amadeus/tmp/cv-projects-backup-20261016-UV0bzX/`；最终渲染：`/Users/zixiang/Amadeus/tmp/pdfs/cv-projects-20261016-UV0bzX/`。历史申请快照、模板、`resume.cls`、`cv-layout.tex` 和 Makefile 未修改。

### 2026-10-16：按用户要求恢复 CV 原版顶部

- 用户否定上一轮紧凑页首设计。两份标准 CV 恢复修改前的姓名字号、横线、Contact Information 左栏、六行联系信息及右侧身份块；与原版 PDF 比较，顶部文字、坐标和字号一致。
- 保留现有正文、经历、作者、论文顺序、链接和通栏论文结构。完整版其他排版参数不变；单页版仅收紧经历、奖项及论文条目间距以适配恢复的联系栏，正文字号不变。
- 已重编译并逐页渲染检查：完整版 3 页、19 篇论文，单页版 1 页、9 篇论文；52/38 个实际 PDF 链接和四项文档元数据保持一致，字体嵌入、页面边界通过。除恢复 Contact Information 栏目名外，正文词项与本轮修改前完全一致。
- 移除不再使用的紧凑联系宏，`resume.cls`、Meta 共享条目、历史申请材料及主页正文不变。网站仅同步完整版 CV 下载副本和本维护记录。
- 本轮修改前备份：`/Users/zixiang/Amadeus/tmp/cv-header-restore-backup-20261016-0QWjOr/`；最终渲染：`/Users/zixiang/Amadeus/tmp/pdfs/cv-header-restore-20261016-0QWjOr/`。

### 2026-10-16：CV 排版修复

- 用户确认修复上一轮版式问题。本轮仅调整两份标准 CV 的排版及网站 CV 下载副本，不修改主页正文、研究介绍、News、经历或论文数据；Meta AI 继续仅保留在 CV 中。
- 当时将联系信息并入三列两行的紧凑页首，全部六个联系入口及身份信息保留；该顶部设计随后被用户否定，已按上方记录恢复原版，不作为长期要求。教育、研究经历与奖项栏目改为可靠的顶端对齐，恢复清晰的行高和条目间隔。
- 论文区改为通栏，完整版继续 3 页、19 篇论文，续页标题统一字号；单页版继续 1 页、9 篇论文，作者/会议信息字号由 9.05 pt 提至 9.4 pt，论文间距从 0.30 em 提至 0.65 em。完整保留作者、贡献标记、录用状态、正文与链接；贡献说明及单页链接组避免零散断行。
- 版式修复限定在新增 `career/resume/cv-layout.tex` 与两份标准源文件中；Makefile 增加共享样式依赖，原 `resume.cls`、Meta 共享条目、模板及历史申请材料不变。
- 已从原 Makefile/Tectonic 重建并渲染检查全部四页。与修改前对比，除去并入页首的 Contact Information 栏目名，正文词项完全一致；52/38 个实际 PDF 链接及四项文档元数据完全一致。论文编号、页数、字体嵌入和页面边界检查通过。发布后仍需核对网站下载文件与标准完整版字节一致。
- 本轮修改前文件备份：`/Users/zixiang/Amadeus/tmp/cv-layout-backup-20261016-DwoFQE/`；最终排版截图：`/Users/zixiang/Amadeus/tmp/pdfs/cv-layout-20261016-DwoFQE/`。

### 2026-10-16：CV 与网站交叉同步

- 用户批准审计中提出的同步与修正，但明确不更新网站的 Meta AI 经历；网站的研究介绍、Previously at、Internships、News 和身份元数据保持原样，标准 CV 中的 Meta 合作条目保留。
- Grid-Bench 已核实于 2026-10-15 上线 `arXiv:2610.22312`，接入 Latest Preprints 首位及完整论文页，沿用其独立项目页 `https://grid-bench.github.io/`。列表按既有长作者列表方式显示前六名及 et al.，不新建 landing page；完整版 CV 保留全部十九位作者。
- Do LLMs “Feel”? 已核实有正式 PMLR 记录 `https://proceedings.mlr.press/v306/wang26ky.html`，网站与完整版 CV 的 Paper 统一指向该记录。
- 两份 CV 修正 SocialMaze 数据地址，更新适用的已发表论文链接并补 Cross-Lingual Pitfalls 项目入口；完整版补 Temporal-IRL 和 Text-Based Face Retrieval 的 Paper。统一 GTA 的 Code & Data、审稿角色及预印本/Findings 表述，修正单页版双句号并补齐 PDF 元数据；补本科教育及 FORTIS Lab。
- Temporal-IRL 的 arXiv 摘要页作者排序与 PDF 首页不同；网站和 CV 保留与 PDF 一致的作者顺序，不在本轮修改 arXiv 或他人管理的元数据。
- 本轮修改前的两份 CV 源文件和 PDF 保存在 `/Users/zixiang/Amadeus/tmp/cv-site-sync-backup-20261016-QYH4uY/`。历史申请材料、模板、旧备份及其他未提交工作不变。
- 已使用原 Makefile/Tectonic 重建，逐页检查完整版 3 页及单页版 1 页；保持正文字号，微调条目间距以容纳教育信息。PDF 元数据、19/9 篇论文、实际链接注释和无双句号检查通过，网站 CV 副本与标准完整版字节一致。现有论文模板检查通过（19 篇、5+4 分组、五个 landing page）；本地完整 Jekyll bundle 仍缺依赖，正式构建与线上状态以本轮 GitHub Pages 发布核验为准。

### 2026-10-16：将 CV 纳入长期维护

- 用户确认以 10 月 15 日更新的完整版和单页版作为日常标准 CV；已核对两份 PDF 存在，源文件均引用 `meta-experience.tex`，其中 Meta AI 使用 `Research Collaboration`。
- 已记录权威源文件、标准 PDF、编译依赖与历史申请材料的边界，并更新根目录维护提示。本轮仅完善维护规范，未修改 CV 内容、重建 PDF、同步网站副本或部署网站。

### 2026-10-08：JevOut 新版作者与 Agenthon 录用

- 用户随后要求对外简称 `Agenthon 2026`，不展开 workshop 的 finance 副标题。录用说明使用 `Accepted for a poster presentation at Agenthon 2026, held at NeurIPS 2026.`；BibTeX note、Highwire 会议字段和 JSON-LD 同步简称，保留 workshop 链接及 poster 身份，不修改正式论文标题或暗示 NeurIPS 主会录用。
- 用户确认 JevOut 已获 Agenthon 2026: Verifiable AI for Quantitative Finance（NeurIPS 2026）poster 录用。项目页与完整论文页保留 `Agenthon @ NeurIPS 2026 · Poster`，不得写成 NeurIPS 主会论文。用户随后明确：仅 workshop 录用仍保留在 Latest Preprints，只有正式录用才移入 Selected Work；已将本轮误移的 JevOut 改回 `preprint: true`。完整论文页以 `Preprint 2026` 为主标签并保留 workshop poster 补充标识；News 继续只记录重要职业与学业经历。
- 正式标题仍为 `JevOut: Natural Context Can Flip Decision Models`，不采用录用邮件中的早期标题 `Natural-Context Redirection in Decision Models`。搜索标题及稳定页面路径保持不变。
- 最新材料是 `/Users/zixiang/research/jev/paper/arxiv_v2/main.pdf` 及同目录 LaTeX；旧 `paper/arxiv/` 仍为单作者旧稿。作者按新版顺序为 Zixiang Xu、Zirui Song、Chiyu Zhang、Xiuying Chen、Xi Liu、Xiyang Hu、Yue Zhao；单位映射与新版一致，通讯作者为 Yue Zhao（`yue.z@usc.edu`），`*` 仅表示通讯作者，不表示共同贡献。
- 可见作者、Highwire、JSON-LD、BibTeX 与首页/完整论文页作者同步；正式摘要与新版稿件逐字一致（展开结果宏）。保留 arXiv 引用类型与标识，BibTeX 用 note 注明 workshop poster，不虚构正式 proceedings 或新 DOI。
- 同步新版的人工验证、初始置信度/短上下文结果、独立生成对照与重复性检验；论文图从新版真实图表生成。人工验证为 250 个成功样本中 229 个（91.6%）满足三名独立标注者的多数判定，不把该比例泛化为全体上下文或真实部署可靠性。
- 本轮核对时 arXiv 公开记录仍为 v1；用户已提交更新但尚未公开。Paper 继续使用不带版本号的 `https://arxiv.org/abs/2609.30243`，待 arXiv 完成处理后自动显示最新版，不猜测 v2 的发布日期。无独立正式论文页面时继续回退到该摘要页；不复制或提供论文 PDF 下载。

### 2026-09-24：JevOut landing page

- 正式标题为 `JevOut: Natural Context Can Flip Decision Models`；页面路径为 `/jevout/`，搜索标题为 `JevOut: Testing Decision Model Reliability Under Natural Context`。
- Landing page 以论文主体、正式摘要和真实论文图表为事实源，围绕 decision-model reliability、natural context sensitivity、answer-preserving context、targeted redirection 与 probability-guided optimization 组织。不将其泛化为普通 prompt injection，不把各系统的 eligible-population TFR 写成全体输入的失败概率。
- 页面使用论文现有 teaser、task/system results、optimization/feedback 和 cross-model transfer 图。论文 PDF 只作为内容材料，不复制到站点，不新增 PDF 下载入口。
- 已核实论文于 2026-09-24 上线 [arXiv:2609.30243](https://arxiv.org/abs/2609.30243)，主分类为 `cs.CL`，arXiv DOI 为 `10.48550/arXiv.2609.30243`。Landing page、首页与完整论文页的 Paper 均指向 arXiv 摘要页，不指向 PDF。公开代码仓库为 [`xzx34/JevOut`](https://github.com/xzx34/JevOut)，三个入口均使用 `Code & Data` 按钮，JSON-LD 使用同一 `codeRepository`。

### 2026-09-21：Cross-Lingual Pitfalls 搜索召回定位

- 根据真实 AI 多语言评测检索轨迹，将此前缺失的 `Static Benchmark → Cross-Lingual Consistency → Active Failure Discovery` 分类桥梁放到页面、GitHub 与 Hugging Face 的前部。核心不是再发布一个静态翻译 benchmark，而是用搜索方法发现固定测试集平均分可能掩盖的条件性跨语言失败。
- Landing page 的搜索标题、摘要、Overview、方法、FAQ、引用场景及 JSON-LD 采用这个定位；正式论文标题、摘要、作者、ACL BibTeX、主页论文条目与原有视觉风格不变。GitHub 和 Hugging Face 的内容同步说明实验边界和固定数据集属性。
- 发布后仅对 `/cross-lingual-pitfalls/` 分别在 Google 和 Bing 请求一次重新索引；不重新提交 sitemap，不配置 IndexNow。搜索引擎重新处理和排名变化有延迟，不以发布当天 Top K 为验收标准。

### 2026-09-20：Inside the Unfair Judge 搜索召回定位

- 基于一次真实的 LLM-as-a-Judge bias 文献检索失败，确认主要问题是论文没有被稳定归入通用 behavioral judge-bias 文献图景，而不是缺少精确标题检索结果。搜索内容需要明确给出 `Behavioral Bias → Representational Signature → Causal Intervention → Failure Prediction` 的分类桥梁。
- Landing page 使用宽泛父级搜索标题 `Inside the Unfair Judge: Understanding LLM-as-a-Judge Bias`；具体方法和贡献由 description、正式 H1、Overview、文献定位、post-training 关联、scope、FAQ、When to Cite 与结构化数据承载。正式标题、摘要、作者、BibTeX、论文 PDF 和 arXiv 均保持不变。
- GitHub、Hugging Face、代码和数据发布不在本轮范围内；不得为了建立搜索表面新增相关按钮、链接或开源承诺。

### 2026-09-20：SocialMaze 搜索召回定位

- 基于一次真实的 AI 文献检索历史，确认 SocialMaze 的主要问题是未进入通用 “LLM social reasoning benchmark” 候选集合，而不是检索后被判断为不相关。搜索文案需要把 SocialMaze 连接到 Theory of Mind、social intelligence、dynamic interaction、social deduction、deception 和 information uncertainty 等同行常用分类。
- Landing page、GitHub README/About/topics、`pyproject.toml` 与 Hugging Face 数据卡采用统一核心定位和准确的分类桥梁。正式论文标题、正式摘要、作者、BibTeX、CFF、论文 PDF 与 arXiv 均保持不变。
- Hugging Face 的本轮发布只允许更新 Dataset Card，不重新生成、删除或上传 parquet 数据；线上 `easy` 与 `hard` 仍须各为 100,000 条。

### 2026-09-20：SocialMaze 权威版本与 GTA 论文—软件引用闭环

- SocialMaze 的唯一权威数据入口继续为 [`xzx34/SocialMaze`](https://huggingface.co/datasets/xzx34/SocialMaze)。主页 landing page、GitHub README 与 Hugging Face 数据卡使用同一份 Findings of EMNLP 2026 BibTeX，并补充 arXiv `2505.23713`、`cs.CL` 和摘要页；arXiv comments 也必须指向该数据集。`MBZUAI/SocialMaze` 只能出现在明确的 legacy 警告中。
- GTA 仓库必须通过 README、`CITATION.cff`、`pyproject.toml` 和 GitHub release 直接关联 [arXiv:2609.12265](https://arxiv.org/abs/2609.12265)；GitHub 的 preferred citation 指向论文。GTA landing page 同时声明 arXiv ID 与 `10.48550/arXiv.2609.12265`，Paper 按钮仍使用 arXiv 摘要页。
- GTA `v1.0.1` 是仅含引用、身份和发布元数据的补丁版本，不改变 CLI、benchmark 数据、算法或结果；不为此创建 Zenodo 软件 DOI。

### 2026-09-20：Bing SEO/GEO、学术身份与 GTA arXiv

- 首页和 Publications 页使用独立搜索标题与摘要；共享 SEO 模板已去除重复 OG/Twitter 标签并修复无效的嵌套 `<head>`。首页新增隐藏 H1，七个可见栏目标题改为语义化 H2，同时维持原视觉和动画选择器。
- GTA、Inside the Unfair Judge、SocialMaze、Cross-Lingual Pitfalls 的浏览器标题、meta description、Open Graph 和 Twitter 文案已统一精简；正式论文标题和学术引用字段未改。
- 首页 Person 实体已关联 FORTIS Lab、ORCID、OpenAlex 及已确认的公开学术/开发者档案，并将研究主题对齐当前方向；四个仓库内 landing page 的 Zixiang Xu 作者对象统一引用主页 `#person` 与 ORCID。
- GTA 已核实上线 [arXiv:2609.12265](https://arxiv.org/abs/2609.12265)，主页数据、项目页按钮、Resources、BibTeX、Highwire 和 JSON-LD 同步切换到摘要页；资源顺序保持 **Project Page → Paper → Code & Data**，不新增 PDF 下载入口。
- CV 源文件新增 PDF 文档元数据后重新构建；正文和两页版式保持不变，网站副本与源输出必须保持字节一致。
- Bing 对七个装饰性机构 logo 的空 alt 告警按已知低优先级误报保留。此次不重新提交 sitemap、不配置 IndexNow，也不改动 AlgoWorlds 独立仓库。

### 2026-09-20：SocialMaze 开源范围与权威数据入口

- SocialMaze 的权威、持续维护的数据入口为 [`xzx34/SocialMaze`](https://huggingface.co/datasets/xzx34/SocialMaze)。当前公开版本为 corrected expanded HRD v2.0.0：`easy` 与 `hard` 各 100,000 条，采用 CC BY 4.0。
- [`MBZUAI/SocialMaze`](https://huggingface.co/datasets/MBZUAI/SocialMaze) 是无法继续维护的 2025 旧镜像，含旧生成器数据。全站只允许在明确的 legacy/outdated 警告中提及，不能再作为默认 Dataset 按钮、示例代码、FAQ 答案或结构化数据入口。
- GitHub 的准确公开范围是：维护版 HRD 生成、求解、评测代码与 corrected expanded data 已开放；其余五项任务仅有归档脚本和合成/算法样例。不得宣称 GitHub 已公开完整六任务 70,000 条数据、完整 workflow 或 SFT/DPO 复现代码。
- 论文中“六项任务、70,000 instances”仍是研究事实，landing page 应保留；但必须与 200,000 条 HRD-only 扩展数据的公开范围明确区分。
- SocialMaze landing page 的 Dataset JSON-LD 使用 `xzx34/SocialMaze`、版本 `2.0.0` 和 CC BY 4.0；SocialSim 链接使用稳定的 OpenReview workshop 页面。
- `socialmaze/paper.pdf` 可同步为最新 arXiv v2 文件以修复历史直链的版本差异，但 Paper 按钮继续指向 arXiv 摘要页；不得新增 PDF 下载按钮或 `citation_pdf_url`。

### 2026-09-20：Google 索引复核与 AlgoWorlds Dataset 许可证

- Search Console 于 2026-09-20 再次抓取 `/unfair-judge/`，抓取成功但仍为“已抓取 - 尚未编入索引”；引荐站点地图显示“临时处理错误”。同日实际网址测试显示“网址可编入 Google 索引”。当前页面返回正常、允许索引、自引用 canonical、站内链接及 arXiv 回链均存在，尚无可从页面代码侧复现或消除的索引阻塞。不要通过反复提交、虚构更新时间或无意义改写页面来冒充修复；Google 是否最终收录仍是外部状态。
- AlgoWorlds 的公开 benchmark 数据采用 CC BY 4.0，代码与文档采用 Apache-2.0。其 landing page 的 `Dataset` JSON-LD 已声明并上线数据许可证 `https://creativecommons.org/licenses/by/4.0/`，不要把代码许可证误填给 Dataset。该字段用于消除 Search Console 的非严重 `license` 缺失警告，不等同于保证页面收录或富媒体展示；Google 的报告仍需在重新抓取和验证后更新。

### 2026-09-13：移除研究方向引入句

- 按用户要求移除两个研究方向前的独立引入句，身份介绍后直接展示两个研究方向；两段研究正文及其他内容保持不变。

### 2026-09-13：站点地图同域名单变量对照（尚未解决）

- 用户批准新增 `/sitemap-main.xml`，仅改变提交地址，不同时改变 XML 内容、托管或主页。原 `/sitemap.xml` 仍由 `jekyll-sitemap` 生成；原插件、依赖、发布流程和 robots.txt 保持不变。
- 对照模板基于 [jekyll-sitemap v1.4.0](https://github.com/jekyll/jekyll-sitemap/blob/v1.4.0/lib/sitemap.xml)，禁用 HTML 布局并排除自身。静态文件使用同一数据源、扩展名筛选及顺序，保留现有 URL 和日期规则；不要在本次测试中顺带清理 PDF、验证文件、favicon 或修改日期含义。
- 提交前必须通过模板回归和 GitHub Pages 构建，并用 `ruby docs/check-sitemap.rb ORIGINAL_XML ALTERNATE_XML 12` 核对同次部署的两份解压后 XML 逐字节一致、当前 12 个 URL 无重复或遗漏。两地址须直接返回 200 和正确 XML 类型，无重定向；检查不通过不得提交。
- 新地址只提交一次。只有 Google 显示 Success 且解析出预期 URL 数量，才将 robots.txt 的声明切换到新地址，并保留旧地址和提交记录。“提交成功”、日期更新、实时检测通过均不等于故障恢复。
- 若仍失败或尚未处理，保持“未解决”结论并整理平台反馈草稿；不重复批量换地址、不擅自发送反馈、迁移托管、购买域名或新增账号授权。
- 当前证据：XML 已通过官方格式、编码和压缩校验；IPv4/IPv6 及 HTTP/1.1/HTTP/2 测试正常。Google 抓取统计（9 月 11 日更新）显示过去 90 天 170 次请求、主机健康无异常；42 条可见 404 样本均是旧图标地址。Google 保存的 robots.txt 允许抓取并含正确声明；索引报告（9 月 3 日更新）显示主页及 Cross-Lingual Pitfalls 已收录。具体 sitemap 失败根因仍未证实，不把外部同类报告当作平台根因的确认。
- 实施状态：对照模板及一致性检查脚本已发布，独立模板回归、[GitHub Pages 构建及部署](https://github.com/xzx34/xzx34.github.io/actions/runs/34790638678)、线上逐字节验证均通过；两份 XML 同为 1,528 字节、12 个 URL，直接返回 200/application/xml。构建实际 checkout 为 `f2bd496`，不以运行元数据中的旧 SHA 代替实际源码验证。
- 2026-09-13 约 16:49 PDT：新地址已仅提交一次，Google 接受提交，但随后列表及详情仍显示“未知 / 无法抓取（无法读取此站点地图）/ 0 个已发现网页”。这只是本次即时复核结果，不保证或否定后续处理会变化；当前仍未恢复。robots.txt 不切换，原地址和两条提交记录均保留。已整理未发送的平台反馈草稿，见 `docs/SITEMAP_DIAGNOSTICS.md`（含完整证据及模板来源许可）。该条记录的是本次诊断实验，不是永久新增 sitemap 的通用要求。

### 2026-09-13：更新研究方向文案

- 按用户提供的完整原文替换首页两个研究方向，第一项更名为 **Frontier Model Evaluation and Post-Training.**，第二项仍为 **AI, Science, and Society.**；当前定稿见 3.3。
- 身份介绍、简短引入、Previously at、其他栏目、页面样式与动画保持不变；不自动改写侧栏或其他平台简介。

### 2026-09-10：GTA 代码公开

- 用户确认 GTA 已开源；已通过未登录的 GitHub 公共 API 核实 [xzx34/GTA](https://github.com/xzx34/GTA) 为公开仓库，项目标题与 landing page 一致。
- GTA 项目页的 **Code & Data** 从待上线占位改为正式仓库链接，并移除摘要下及 Resources 中“代码尚未公开”的旧说明。首页和完整论文页已使用同一链接，无需重复添加。
- 本次只更新代码发布状态，不改变研究内容、样式、按钮顺序或 Paper 占位；仍需在论文的 arXiv / 正式记录公开并核实后更新 Paper。

### 2026-09-09：建立维护规范并实施 Paper 政策

- 已记录此前定稿的整体风格、研究介绍、经历、News、论文分组、按钮、侧栏及项目页要求。
- 新确认：Paper 优先正式录用链接，其次 arXiv，否则占位；不提供论文 PDF 下载功能。
- 用户确认开始实施后，已将主页、完整论文页与仓库内四个 landing page 的 Paper 入口迁移到新规则。
- 当时 17 篇论文的 Paper 目标：10 个正式会议/出版社页面、6 个 arXiv 摘要页、1 个占位入口。GTA 后续上线 arXiv 后的当前状态见上方 2026-09-20 记录。此次改动不改变标题、作者、贡献标记、录用信息、论文排序或首页分组。
- 本次新增的正式目标：
  - Cross-Lingual Pitfalls：[ACL Anthology](https://aclanthology.org/2025.acl-long.404/)。
  - Adaptive Distraction：[NeurIPS 2025 proceedings](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f13d74c6666087aa6eea3d17820e6a23-Abstract-Conference.html)。
  - DyFlow：[NeurIPS 2025 proceedings](https://proceedings.neurips.cc/paper_files/paper/2025/hash/fe9910d2b03324faeb5371a9658277bb-Abstract-Conference.html)。
  - Do LLMs “Feel”?：[ICML 2026 官方论文页面](https://icml.cc/virtual/2026/poster/63098)；暂未核实到 PMLR 记录，不猜测链接。
  - Audio Jailbreak：[ACL Anthology](https://aclanthology.org/2026.acl-long.1259/)。
  - ManipLVM-R1：[AAAI proceedings](https://ojs.aaai.org/index.php/AAAI/article/view/38922)。
  - Under the Shadow of Babel：[ACL Anthology](https://aclanthology.org/2025.findings-emnlp.1321/)。
- GenUDC、MTFusion、Text-Based Face Retrieval 保留已有的 ACM / Springer 正式链接；GenUDC 的 DOI 由作者官方仓库交叉确认（本次网页抓取未能直接读取 ACM 页面）。
- 仍需在以后资源发布时更新的项目：
  - **SocialMaze（当时状态）**：当时回退至 arXiv 摘要页；2026-11-02 已核实正式 ACL Anthology 记录，迁移状态见本节最新记录。Findings 与 workshop Spotlight 均保留。
  - **Temporal-IRL**：本次未找到可核实的独立正式论文记录页，继续使用 [arXiv 摘要页](https://arxiv.org/abs/2506.19843)。不能将会议日程 PDF 当作 Paper 目标。
  - **GTA（当时状态）**：尚无已确认的公开 arXiv 编号或正式记录，主页、完整论文页与项目页均使用非跳转 Paper 占位入口；该待办已在 2026-09-20 随 arXiv:2609.12265 上线完成。
- 已移除四个项目页的论文 PDF 按钮、正文直链、`citation_pdf_url` 及 GTA 的 PDF encoding 元数据；保留有效的摘要页、作者、引用等元数据。相同目的地的重复按钮已合并。
- 已有 PDF 文件和 CV PDF 入口保持不动。独立 AlgoWorlds 仓库不迁移；其主页 Paper 已使用 arXiv 摘要页。
- 验证与发布状态：已通过源码/共享模板检查与内容回归检查；GitHub Pages 对实现提交 `53dd09c` 的 [构建及部署](https://github.com/xzx34/xzx34.github.io/actions/runs/34435276547) 已成功。已核对线上主页 3+4 篇、完整论文页 17 篇、四个项目页的实际入口与源码一致，确认占位按钮的明暗样式已编译，维护文档/检查脚本未进入公开网站。本地缺少完整 Jekyll bundle，因此完整构建结果以该 GitHub Pages 流程为准。
