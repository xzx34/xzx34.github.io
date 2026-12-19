# 主页与 CV 维护约定

按任务查阅。当前文案、顺序、链接和日期以源文件为准，历史变更用 Git 查询。

## Homepage

- 主页保留现有风格、深浅色、悬停、滚动和减少动态效果。栏目用 H2 和 `.section-heading`，不用装饰图标。保留唯一无障碍 H1、旧锚点与移动布局。
- USC CS Ph.D. student，导师写 Prof. Yue Zhao，保留 FORTIS Lab。四段研究介绍直接接在身份后，每段加粗方向名。训练规模可放在实习经历。主页正文和身份元数据不加 Meta AI。
- Previously at 使用小尺寸行内 logo，装饰图片保留 `alt=""`、`aria-hidden="true"`。写 WeChat AI、MINE Lab at Notre Dame，保留 Sichuan University。照片只按要求改裁切，不移动网页版位。
- 侧栏随页面自然滚动。联系入口顺序以作者模板为准，手机显示九个链接。发音提示用英语近似拼读，不加拼音或录音。ORCID 和 OpenAlex 只写入机器可读身份。
- News 仅记录重要经历，保留 Fight On，不逐篇报录用。实习写清主导项目并用行内链接，奖项附简短说明，审稿写明 Reviewer。保留第一人称 Miscellaneous。
- 软件和平台独立于论文。主页写参与 Open Conjecture Platform，具体为撰写论文和维护网站，CV 保留原角色。团队的 Lean 引理数要标时间范围，不宣称已证明猜想。GitHub 里程碑可计入核心参与、团队托管和独立发展的 fork，不计上游或重复仓库。PaperDraw 首日成绩和当前星数分开。

## Publications

- `selected` 控制首页展示，`preprint` 区分分组。Latest Preprints 单列，Selected Work 左侧保留会议栏。主会、Findings 或期刊录用才移入 Selected Work。仅 workshop 录用仍为预印本，保留报告形式。完整论文页展示全部，预印本标签同一格式 `Preprint YYYY`。
- 只列正式标题、作者、贡献标记和按钮，不加图或逐篇简介。顺序为 Project Page → Paper → Code & Data，附加入口在后。Paper 优先已核实的正式发表或录用页面，其次 arXiv 摘要，再无则 `url: null`，不链接 PDF。保留已有公开文件直链。
- 新版题名与旧投稿记录指向同一工作时只保留一条。棋盘论文 Readable Boards 等公开 arXiv 后再考虑。Single-GPU Recipe 暂不列。
- 更新项目或论文链接后运行 README 中的链接检查。独立仓库如 AlgoWorlds 保留外链。

## Project pages

- 沿用现有独立页面的版式、主题、动画、资源按钮和真实论文图表。作者顺序、贡献、数字、条件和引用依据正式版本。Paper 规则同上，项目页省略指向自身的按钮。
- 搜索标题和简介可精简，统一 title、description、OG、Twitter。H1、citation_title、JSON-LD 和 BibTeX 保留正式题名，Abstract 保留原文。自引用 canonical 唯一，作者关联主页 #person 和 ORCID。可见 FAQ 与结构化数据一致。保留站点验证和两份 sitemap，不重复提交。
- SocialMaze 的论文覆盖六任务，公开数据仅 HRD，维护版为 `xzx34/SocialMaze`。旧镜像只用于弃用警告。保留 Findings 和 SocialSim Spotlight。Inside the Unfair Judge 不加代码、数据或开源承诺，结论限于论文测试的评分偏差。
- JevOut 保留正式题名，workshop 简写 Agenthon 2026。Cross-Lingual Pitfalls 区分主动搜索与固定数据，不把失败样本当总体。State Tracking 用终稿标题，不称 benchmark。GTA 等开源项目的 README、CFF、包和 release 应反向关联论文，优先引用论文。

## CV

- 源文件在 `~/Amadeus/career/resume/`，以 `TEMPLATE_SOURCE.md` 和 Makefile 为准。用 `make all public` 构建 `~/Amadeus/output/pdf/Zixiang_Xu_{Full,TwoPage,OnePage,Public}_CV.pdf`。申请快照、旧模板和备份不随日常版本改动。
- 保留 Yue Zhao 模板、原页首、四行联系信息、研究方向与关键词、USC 和四川大学教育经历。Meta AI 只在 CV 写 Research Collaboration。项目用真实贡献与链接，保留既定作者和排序。同步页脚日期，检查短尾行、分页、字体、链接、元数据和所有页面。短版分别保持两页和一页。
- **只有 Public 版可上传。** 日常版保留电话，公开版移除电话及拨号链接，其他内容与完整版一致。检查 PDF 正文、对象、元数据和链接后，将 `Zixiang_Xu_Public_CV.pdf` 原样复制到网站 `files/Zixiang_Xu_Full_CV.pdf`。更新 `_config.yml` 的 `author.cv` 查询参数为 SHA-256 前 12 位。发布后核对带参数和原始地址的文件哈希。
