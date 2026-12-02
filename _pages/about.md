---
permalink: /
title: "About Me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am now a second-year Ph.D. student at the [College of AI](https://collegeai.tsinghua.edu.cn/), Tsinghua University, advised by Professor [Jingzhao Zhang](https://scholar.google.com/citations?user=8NudxYsAAAAJ&hl=en&oi=ao).

I am a deeply interest-driven individual, and I pursue research purely out of passion. I firmly believe that exceptional ideas and groundbreaking advancements in academia often emerge from open exchanges and the collision of diverse perspectives. If you have any insights, differing opinions on my work, or fresh ideas you wish to share, I would be truly grateful to hear from you.

My preferred email: <Foreverlasting1202@outlook.com>.

I welcome any opportunity to connect and exchange ideas with you!

<h2 id="research-interest" class="section-title">Research Interests</h2>
My research focuses on large language models (LLMs), from both theoretical and empirical perspectives. I am particularly interested in making pre-training more efficient through better use of data and improved model architectures. I aim to connect empirical findings with theoretical insights to better understand and improve LLM training.

My current interests include:
- Data Efficiency: data mixing and other approaches to making better use of training data.
- Optimization and Training Dynamics.
- Architecture: attention mechanisms and mixture-of-experts models.
- Unified Training: jointly designing data and learning-rate schedules across multiple stages of pre-training and post-training.


<h2 id="experiences" class="section-title">Experiences</h2>
**Qwen, Alibaba** (Nov. 2026 – Present)<br>
*Research Intern, LLM Pre-training*<br>
Advisor: Bo Zheng

- Research on LLM architectures and training methods.

**ByteDance Seed** (Nov. 2025 – Oct. 2026)<br>
*Research Intern, LLM Pre-training*<br>
Advisor: Tianle Cai

- Proposed LARE, a simple loss-reweighting method for multi-domain LLM pretraining, improving a 1.5B model by an average of 7.84 percentage points across five benchmarks with negligible time and memory overhead.
- Developed ActGD, an activation-aware optimizer that unifies hyperparameters across all model parameters while outperforming Muon and AdamW.

**Ant Group RL Lab** (Apr. 2025 – Sep. 2025)<br>
*Research Intern, LLM Post-training*<br>
Advisor: Yi Wu

- Improved Reasoning LLM with RL, boosting a 1.5B model's AIME24 and AIME25 scores to 72.5 and 62.3, up over 10 points.
- Attempted to enhance Reasoning LLM using the approach of multi-turn agent.


<h2 id="publications" class="section-title">Publications</h2>
{% assign publications = site.publications | sort: "date" | reverse %}
{% for post in publications %}
  {% include archive-single.html %}
{% endfor %}

<h2 id="projects" class="section-title">Projects</h2>

**LucidGPT** &nbsp; [<i class="fab fa-github"></i>](https://github.com/foreverlasting1202/LucidGPT)  
Clean GPT-style pretraining with:
- Simple launch commands.
- Multi optimizer modes.
- Built-in benchmark evaluation during/after training.
- Optimizer and activation monitors for debugging training stability.

**What-s-up Chat Software** &nbsp; [<i class="fab fa-github"></i>](https://github.com/foreverlasting1202/What-s-up)  
- Developed a full-featured chat software.
- Backend communication, functional testing, and debugging.

<h2 id="musings" class="section-title">Musings</h2>
{% for post in site.musings reversed %}
  {% include archive-single.html %}
{% endfor %}
