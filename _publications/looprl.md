---
title: "Learning to Scale at Test Time: RL from LLM Feedback Loops"
collection: publications
date: 2026-12-19
venue: 'arXiv preprint'
arxiv: https://arxiv.org/abs/2612.32382
authors:
  - name: "Hong Lu"
  - name: "Tinghong Chen"
  - name: "Jiazheng Li"
    url: "https://jiazhenglithu.github.io"
    highlight: true
  - name: "Shusheng Xu"
  - name: "Tongkai Yang"
  - name: "Hongzhou Lin"
  - name: "Jingzhao Zhang"
    url: "https://sites.google.com/view/jingzhao/home"
abstract: >
  Which attempts and critiques help a language model learn to revise its solutions? We study this
  question using 200,000 trajectories collected over multiple rounds of feedback on 6,000 math
  problems. Later rounds yield more useful training examples. Even when every sampled answer is
  wrong, examples with several distinct answers are more useful than those with a single repeated
  answer. We also find that models trained to revise one solution using feedback can combine
  multiple solutions at test time. For each problem, LoopRL selects a solution and its critique
  from the latest round that meets our criteria for accuracy and answer diversity.
  We use these pairs as context for reinforcement learning. With test-time scaling, the resulting
  Qwen3.5-4B model reaches 82.5% accuracy on IMO-AnswerBench. On the same benchmark, our Qwen3-4B
  model matches QED-Nano’s accuracy with roughly half the inference compute.
---
