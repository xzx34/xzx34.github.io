---
permalink: /
title: ""
seo_title: "Zixiang Xu | CS Ph.D. Student at USC"
description: "Zixiang Xu is a Computer Science Ph.D. student at USC working on frontier model evaluation, post-training, and the role of AI in science and society."
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

<h1 class="visually-hidden">Zixiang Xu — Computer Science Ph.D. Student at USC</h1>

<div class="bio-section" markdown="1">

I am a Ph.D. student in [Computer Science](https://www.cs.usc.edu/) at the [University of Southern California](https://www.usc.edu/), advised by [Prof. Yue Zhao](https://viterbi-web.usc.edu/~yzhao010/) in the [FORTIS Lab](https://viterbi-web.usc.edu/~yzhao010/lab.html).

**Frontier Model Evaluation and Post-Training.** My research focuses on discovering the capability boundaries of frontier AI systems and turning those boundaries into learning opportunities. I build challenging evaluations and interactive environments that systematically elicit model failures, and develop automated methods to identify what increasingly capable models still cannot reliably do. My broader goal is to convert these failures into scalable supervision, training data, and feedback that enable models to acquire new, generalizable capabilities.

**AI, Science, and Society.** I study how increasingly capable AI systems can participate in scientific discovery and other forms of complex intellectual work, and how humans can reliably verify and build upon the knowledge they produce. As AI-generated ideas and results grow in complexity, producing useful outputs is no longer enough: we need methods for evaluating their validity, exposing their assumptions and uncertainties, and making them auditable and interpretable even when their full reasoning exceeds human understanding. More broadly, I am interested in how humans can retain meaningful agency in a world where AI increasingly operates beyond our cognitive reach—deciding what to trust, what to pursue, and how to translate increasingly superhuman capabilities into knowledge and action that serve human goals.

<p class="about-affiliations">Previously at <a class="about-affiliation" href="https://www.tencent.com/products/weixin-wechat/"><img class="about-logo" src="/images/organizations/wechat.svg" alt="" aria-hidden="true">WeChat AI</a>, <a class="about-affiliation" href="https://www.alibabagroup.com/"><span class="about-logo-crop about-logo-crop--alibaba" aria-hidden="true"><img src="/images/organizations/alibaba.png" alt=""></span>Alibaba</a>, <a class="about-affiliation" href="https://mbzuai.ac.ae/"><span class="about-logo-crop about-logo-crop--mbzuai" aria-hidden="true"><img src="/images/organizations/mbzuai.png" alt=""></span>MBZUAI</a>, the <a class="about-affiliation" href="https://sites.nd.edu/xiangliang-zhang/people/"><img class="about-logo" src="/images/organizations/notre-dame.png" alt="" aria-hidden="true">MINE Lab at Notre Dame</a>, <a class="about-affiliation" href="https://ctl.mit.edu/"><img class="about-logo about-logo--mit" src="/images/organizations/mit.svg" alt="" aria-hidden="true">MIT CTL</a>, <a class="about-affiliation" href="https://www.microsoft.com/"><img class="about-logo" src="/images/organizations/microsoft.png" alt="" aria-hidden="true">Microsoft</a>, and <a class="about-affiliation" href="https://en.scu.edu.cn/"><img class="about-logo" src="/images/scu.png" alt="" aria-hidden="true">Sichuan University</a>.</p>

</div>

<span class="anchor legacy-anchor" id="-news"></span>

## News
{: .section-heading}
<!-- Keep News focused on major career and academic-stage milestones; do not add routine paper acceptances. -->
<div class="news-list">
  <div class="news-item animate-on-scroll">
    <time datetime="2026-08">Aug 2026</time>
    <p>I’m joining USC in Fall 2026 to start my CS Ph.D. study! Fight On!</p>
  </div>
  <div class="news-item animate-on-scroll">
    <time datetime="2026-06">Jun 2026</time>
    <p>I’m joining WeChat AI as a Research Intern!</p>
  </div>
</div>

<div class="quote-card">
  <p class="quote-en">Every grand ambition starts with a humble beginning.</p>
  <p class="quote-zh">每一个远大的理想都有个微不足道的开始。</p>
</div>

## Latest Preprints
{: .section-heading}

{% include publication-list.html selected_only=true group="preprints" %}

<span class="anchor legacy-anchor" id="-publications"></span>
<span class="anchor legacy-anchor" id="publications"></span>

## Selected Work
{: .section-heading}

{% include publication-list.html selected_only=true group="published" %}

<div class="all-publications-link">
  <a class="pub-btn pub-btn--all" href="/publications/">All publications <span aria-hidden="true">→</span></a>
</div>

## Tools & Platforms
{: #tools-platforms .section-heading}

{% include project-list.html %}

<span class="anchor legacy-anchor" id="-honors-and-awards"></span>

## Honors and Awards
{: .section-heading}

<div class="compact-list honors-list">
  <div class="honor-item animate-on-scroll"><time>2026</time><div><strong>USC Annenberg Fellowship</strong><p>A competitive fellowship top-off awarded to selected Ph.D. students in the USC Viterbi School of Engineering.</p></div></div>
  <div class="honor-item animate-on-scroll"><time>2024</time><div><strong>CCF Elite Collegiate Award</strong><p>One of 100 junior and senior undergraduates selected nationwide for academics, research, and service. Invited speaker and session host at CNCC; team placed <strong>3rd nationwide</strong> in the CCSP Team Contest.</p></div></div>
  <div class="honor-item animate-on-scroll"><time>2022</time><div><strong>Gold Medal, The 2022 ICPC Asia Jinan Regional Contest</strong><p>Gold medal in the ICPC, the world's premier collegiate algorithmic programming competition.</p></div></div>
  <div class="honor-item animate-on-scroll"><time>2020</time><div><strong>Silver Medal, National Olympiad in Informatics (NOI)</strong><p>Silver medal in China's national informatics olympiad for secondary-school students, organized by the China Computer Federation (CCF).</p></div></div>
</div>

<span class="anchor legacy-anchor" id="-internships"></span>

## Internships
{: .section-heading}

<div class="experience-list">
  <div class="experience-item animate-on-scroll"><time>Jun. 2026 – Aug. 2026</time><div><strong>WeChat AI</strong><span>Research Intern · Foundation Model Group</span><p>Contributed to WeLM post-training. Led <a href="/AlgoWorlds/">AlgoWorlds</a>, building verifiable tool-use environments for global optimization and generating agent trajectories for post-training.</p></div></div>
  <div class="experience-item animate-on-scroll"><time>Mar. 2026 – May 2026</time><div><strong>Alibaba Group</strong><span>Research Intern</span><p>Led <a href="/unfair-judge/">Inside the Unfair Judge</a>, investigating internal mechanisms of LLM-as-a-judge scoring bias, causal bias control, and failure prediction.</p></div></div>
  <div class="experience-item animate-on-scroll"><time>Mar. 2025 – Aug. 2025</time><div><strong>MBZUAI</strong><span>Research Intern</span><p>Led <a href="/socialmaze/">SocialMaze</a>, <a href="/gta/">GTA</a>, and <a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/fe9910d2b03324faeb5371a9658277bb-Abstract-Conference.html">DyFlow</a>: social-reasoning post-training with curated traces, algorithmic graph reasoning, and dynamic agent workflows.</p></div></div>
  <div class="experience-item animate-on-scroll"><time>Oct. 2024 – Aug. 2025</time><div><strong>MINE Lab, University of Notre Dame</strong><span>Research Intern</span><p>Led <a href="/cross-lingual-pitfalls/">Cross-Lingual Pitfalls</a> and <a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/f13d74c6666087aa6eea3d17820e6a23-Abstract-Conference.html">Adaptive Distraction</a>, automating failure discovery and using cross-lingual failures for targeted post-training and transfer evaluation.</p></div></div>
  <div class="experience-item animate-on-scroll"><time>Aug. 2024</time><div><strong>MIT Center for Transportation &amp; Logistics</strong><span>Summer Research Student</span><p>Led <a href="https://arxiv.org/abs/2506.19843">Temporal-IRL</a> for port congestion and berth scheduling with inverse reinforcement learning (TRB 2025 oral presentation).</p></div></div>
  <div class="experience-item animate-on-scroll"><time>Jan. 2024 – Mar. 2024</time><div><strong>Microsoft (Asia) Internet Engineering Institute</strong><span>Research Intern</span><p>Led LLM and VLM evaluation, including GPT-4V capability assessment and reproduction.</p></div></div>
</div>

<span class="anchor legacy-anchor" id="-service"></span>
<span class="anchor legacy-anchor" id="service"></span>

## Reviewing Service
{: .section-heading}

<div class="service-list">
  <div class="service-item animate-on-scroll"><strong>Conference Reviewer</strong><p>AAAI 2027; ICLR 2026–2027; COLM 2026; NeurIPS 2026; NLPCC 2025.</p></div>
  <div class="service-item animate-on-scroll"><strong>ACL Rolling Review Reviewer</strong><p>February and May 2025; August and October 2026 cycles.</p></div>
  <div class="service-item animate-on-scroll"><strong>Workshop Reviewer</strong><p>Deployable AI (DAI) at AAAI 2027; VLM4RWD at NeurIPS 2026; GroundLM and REALM at EMNLP 2026; Social Simulation with LLMs at COLM 2025.</p></div>
</div>

<span class="anchor legacy-anchor" id="-miscellaneous"></span>

## Miscellaneous
{: .section-heading}

Beyond research and competitive programming, I am a passionate enthusiast of films, games, and visual novels. I am especially fond of the works of **Tanaka Romeo** (田中ロミオ), particularly **CROSS†CHANNEL** and **Rewrite**. As time passes, this list has grown shorter: what remains below are the works that have left the deepest and most vivid traces in my memory.

<div class="favorites-section">
<div class="favorites-toggle" id="favorites-toggle">
  <span class="favorites-toggle-icon">▶</span> My Favorite Works
</div>
<div class="favorites-content" id="favorites-content">

<ul class="favorites-list">
<li>蓝宝石般的被害妄想少女</li>
<li>辯護人</li>
<li>大明王朝1566</li>
<li>逆境無頼カイジ</li>
<li>銀と金</li>
<li>家族計画</li>
<li>終のステラ</li>
<li>加奈 〜いもうと〜</li>
<li>サクラノ詩</li>
<li>AIR</li>
<li>Angel Beats!</li>
<li>Summer Pockets</li>
<li>Planetarian</li>
<li>WHITE ALBUM2</li>
<li>STEINS;GATE</li>
<li>Danganronpa 2</li>
<!--
<li>Yes, Minister</li>
<li>Yes, Prime Minister</li>
<li>Fire Punch</li>
<li>さよなら絵梨</li>
<li>Look Back</li>
<li>素晴らしき日々～不連続存在～</li>
<li>CLANNAD</li>
<li>Kanon</li>
<li>Ever17</li>
<li>キラ☆キラ</li>
<li>潜伏之赤途</li>
<li>魔法使いの夜</li>
<li>narcissu</li>
<li>うみねこのなく頃に</li>
<li>ひぐらしのなく頃に</li>
<li>Slay the Spire</li>
<li>Balatro</li>
<li>乙女理論とその周辺</li>
<li>ISLAND</li>
<li>鋼の錬金術師</li>
<li>進撃の巨人</li>
<li>葬送のフリーレン</li>
-->
</ul>

</div>
</div>
