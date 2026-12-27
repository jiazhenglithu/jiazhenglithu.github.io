---
layout: default
permalink: /
title: About
section: about
description: Jiazheng Li (李嘉政), Ph.D. student at Tsinghua University. Research on data efficiency, optimization and architectures for large language models.
email: Foreverlasting1202@outlook.com
college: https://collegeai.tsinghua.edu.cn/
redirect_from:
  - /about/
  - /about.html
---
{% assign email = site.author.email | default: page.email %}
<div id="about">
  <header class="profile">
    <img class="portrait" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="{{ site.author.name | escape }}" width="174" height="174">
    <div class="identity">
      <h1>{{ site.name }} {% if site.author.name contains '(' %}<span lang="zh-Hans">{{ site.author.name | split: '(' | last | remove: ')' }}</span>{% endif %}</h1>
      <p>Ph.D. Student<span class="discipline"> in Computer Science</span></p>
      <p><a href="{{ page.college }}">College of AI, Tsinghua University</a></p>
    </div>
    <div class="contacts">
      <a href="mailto:{{ email }}"><svg class="icon" aria-hidden="true"><use href="#mail"/></svg>Email</a>
      <a href="{{ site.author.googlescholar | escape }}"><svg class="icon" aria-hidden="true"><use href="#scholar"/></svg>Google Scholar</a>
      <a href="https://github.com/{{ site.author.github }}"><svg class="icon" aria-hidden="true"><use href="#github"/></svg>GitHub</a>
      <a href="{{ '/files/main.pdf' | relative_url }}"><svg class="icon" aria-hidden="true"><use href="#paper"/></svg>CV</a>
    </div>
  </header>
  <section class="bio" aria-labelledby="biography">
    <h2 id="biography">Biography</h2>
    <p>I’m a second-year Ph.D. student advised by <a href="https://scholar.google.com/citations?user=8NudxYsAAAAJ&amp;hl=en&amp;oi=ao">Prof. Jingzhao Zhang</a>. As a research intern at <a href="#experiences">Qwen, Alibaba</a>, I study architectures and training methods for large language models (LLMs).</p>
    <p>I’d love to hear your ideas or feedback. You can reach me at <span class="email"><a href="mailto:{{ email }}">{{ email }}</a>.<button class="copy js-only" aria-label="Copy email address" title="Copy email address" type="button"><svg class="icon" aria-hidden="true"><use href="#copy"/></svg></button><span class="feedback" role="status"></span></span></p>
  </section>
</div>

<section id="research-interest" markdown="1">
## Research Interests

I use theory and experiments to study how to make LLM pre-training more efficient.

- **Data efficiency** — mixing training data and making better use of each example.
- **Optimization and training dynamics** — how optimizer choices shape what models learn.
- **Architecture** — attention mechanisms and mixture-of-experts models.
- **Unified training** — jointly designing data and learning-rate schedules across pre-training and post-training.

</section>

{% include papers.html %}

<section id="experiences">
  <h2>Experience</h2>
  <article class="entry">
    <div class="row"><h3>Qwen, Alibaba</h3><span class="period">Nov 2026 – Present</span></div>
    <p class="position">Research Intern, LLM Pre-training <span>Advised by Bo Zheng</span></p>
    <ul>
      <li>Research on LLM architectures and training methods.</li>
    </ul>
  </article>
  <article class="entry">
    <div class="row"><h3>ByteDance, Seed</h3><span class="period">Nov 2025 – Oct 2026</span></div>
    <p class="position">Research Intern, LLM Pre-training <span>Advised by Tianle Cai</span></p>
    <ul>
      <li>Proposed <a href="{{ '/publications/lare/' | relative_url }}">LARE</a>, a loss-reweighting method for multi-domain LLM pre-training. Improved a 1.5B model’s average score across five benchmarks by 7.84 percentage points with negligible time and memory overhead.</li>
      <li>Developed ActGD, an activation-aware optimizer that outperformed Muon and AdamW while using one set of hyperparameters for all model parameters.</li>
    </ul>
  </article>
  <article class="entry">
    <div class="row"><h3>Ant Group, RL Lab</h3><span class="period">Apr 2025 – Sep 2025</span></div>
    <p class="position">Research Intern, LLM Post-training <span>Advised by Yi Wu</span></p>
    <ul>
      <li>Used <a href="{{ '/publications/questa/' | relative_url }}">reinforcement learning</a> to raise a 1.5B model’s scores by over 10 points on both AIME 2024 and AIME 2025, reaching 72.5 and 62.3, respectively.</li>
      <li>Explored multi-turn agents for LLM reasoning.</li>
    </ul>
  </article>
</section>

<section id="projects">
  <h2>Projects</h2>
  <article class="entry">
    <h3><a href="https://github.com/{{ site.author.github }}/LucidGPT">LucidGPT <svg class="icon" aria-hidden="true"><use href="#external"/></svg></a></h3>
    <ul>
      <li>Simple launch commands for GPT pre-training.</li>
      <li>Support for multiple optimizers.</li>
      <li>Built-in benchmark evaluation during and after training.</li>
      <li>Optimizer and activation monitors for diagnosing training instability.</li>
    </ul>
  </article>
</section>

<section id="musings">
  <div class="section-head">
    <h2>Musings</h2>
    <a href="{{ '/musings/' | relative_url }}">All musings →</a>
  </div>
  {% include musings.html %}
</section>
