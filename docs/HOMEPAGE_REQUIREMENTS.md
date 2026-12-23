# 主页与 CV 维护约定

按任务查阅。当前文案、顺序、链接和日期以源文件为准，历史变更用 Git 查询。

## Homepage

- 严肃、专业、现代的学术主页，视觉元素取自《Rewrite》。画面、动画、配色和排版作者已经认可，没有要求就不改。作者主要看电脑版。栏目旁不标作品名或人物名，只在页脚写一句灵感来自 Rewrite。
- 首屏要有遥远、空旷的感觉：星球悬在远处，夜里的人影很小，背对我们望着地球。白天和夜里是两棵不同的树，星球、人和树互相不挡。切换昼夜或点小人时动画从头重放，点小人时页面不动。原作的 CG 不放上网站。
- 名字和照片保持常规大小，照片不加边框和花边。首屏链接都写出名字，Email 和 CV 放在身份信息下面，不放 OpenReview。发音提示用英语近似拼读，不加拼音或录音。
- 栏目用 H2，标题旁不加图标或装饰线，内容用满宽度，不留大片空白。论文、项目、奖项都只排一列，论文和项目左图右文，奖牌不画图标。喜欢的作品用官方名，居中排成四行。不设 News。
- 首屏介绍三句：研究方向、发表与主导、算法竞赛背景（ICPC 金牌和 NOI 银牌）。
- 同一件事全页只说一次。Research 每个方向一段，照 CV 的 Research Summary，只留方向的问题和最重的一条事实，不复述旁边作品栏。每项标出录用处，没有录用的写 Preprint，缩写配全称，如 Graph Theory Agent (GTA)。
- USC CS Ph.D. student，导师写 Prof. Yue Zhao，保留 FORTIS Lab。Previously at 写 WeChat AI、MINE Lab at Notre Dame，保留 Sichuan University。Experience 含 USC 和四川大学。实习写清主导的项目并用行内链接，不写参数量和显卡数。奖项附简短说明，说明不复述标题，审稿写明 Reviewer。保留第一人称 Miscellaneous。
- 主页正文和身份元数据不加 Meta AI。ORCID 和 OpenAlex 只写入机器可读身份。保留唯一无障碍 H1、旧锚点、移动布局和减少动态效果。
- 软件和平台独立于论文。主页写 core contributor，主导网站和论文并参与解题，不写 project lead、创始人、负责组织，也不用 help、maintain 这类低调说法，CV 保留原角色。Open Source 里数学平台排第一，条目只说项目是什么，成果放在 Research。团队的 Lean 引理数要标时间范围，不宣称已证明猜想。GitHub 里程碑可计入核心参与、团队托管和独立发展的 fork，不计上游或重复仓库。PaperDraw 首日成绩和当前星数分开。超过 100 星的项目都标星数，其余不标。

## Publications

- `_data/home.json` 的 `latestPreprints` 和 `selectedWorks` 控制首页展示。Latest Preprints 和 Selected Works 是两个并列的栏目，不设 Publications 大栏目，保留 All publications 链接。Latest Preprints 只放作者指定的几篇，其余入选工作放 Selected Works。仅 workshop 录用仍为预印本，保留报告形式。完整论文页展示全部，顺序与 CV 的完整列表一致，预印本标签同一格式 `Preprint YYYY`。
- 首页每篇配一张图，直接从论文里截取，不手绘。文字只列正式标题、作者、贡献标记和按钮，不加逐篇简介。顺序为 Project Page → Paper → Code & Data，附加入口在后。Paper 优先已核实的正式发表或录用页面，其次 arXiv 摘要，再无则 `url: null`，不链接 PDF。保留已有公开文件直链。
- 新版题名与旧投稿记录指向同一工作时只保留一条。棋盘论文 Readable Boards 等公开 arXiv 后再考虑。Single-GPU Recipe 暂不列。
- 更新链接后运行 README 里的检查。独立仓库如 AlgoWorlds 保留外链。

## Project pages

- 与主页共用同一套外观，版式、资源按钮和真实论文图表在各页一致。论文优先，不放右下角的小人。作者顺序、贡献、数字、条件和引用依据正式版本。Paper 规则同上，项目页省略指向自身的按钮。
- 搜索标题和简介可精简，统一 title、description、OG、Twitter。H1、citation_title、JSON-LD 和 BibTeX 保留正式题名，Abstract 保留原文。自引用 canonical 唯一，作者关联主页 #person 和 ORCID。可见 FAQ 与结构化数据一致。保留站点验证和两份 sitemap，不重复提交。
- SocialMaze 的论文覆盖六任务，公开数据仅 HRD，维护版为 `xzx34/SocialMaze`。旧镜像只用于弃用警告。保留 Findings 和 SocialSim Spotlight。Inside the Unfair Judge 不加代码、数据或开源承诺，结论限于论文测试的评分偏差。
- JevOut 保留正式题名，workshop 简写 Agenthon 2026。Cross-Lingual Pitfalls 区分主动搜索与固定数据，不把失败样本当总体。State Tracking 用终稿标题，不称 benchmark。GTA 等开源项目的 README、CFF、包和 release 应反向关联论文，优先引用论文。

## CV

- 源文件在 `~/Amadeus/career/resume/`，以 `TEMPLATE_SOURCE.md` 和 Makefile 为准。用 `make all public` 构建 `~/Amadeus/output/pdf/Zixiang_Xu_{Full,TwoPage,OnePage,Public}_CV.pdf`。申请快照、旧模板和备份不随日常版本改动。
- 保留 Yue Zhao 模板、原页首、四行联系信息、研究方向与关键词、USC 和四川大学教育经历。Meta AI 只在 CV 写 Research Collaboration。项目用真实贡献与链接，保留既定作者和排序。同步页脚日期，检查短尾行、分页、字体、链接、元数据和所有页面。短版分别保持两页和一页。
- **只有 Public 版可上传。** 日常版保留电话，公开版移除电话及拨号链接，其他内容与完整版一致。检查 PDF 正文、对象、元数据和链接后，将 `Zixiang_Xu_Public_CV.pdf` 原样复制到网站 `files/Zixiang_Xu_Full_CV.pdf`。更新 `_config.yml` 的 `author.cv` 查询参数为 SHA-256 前 12 位。发布后核对带参数和原始地址的文件哈希。
