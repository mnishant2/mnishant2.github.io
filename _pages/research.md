---
layout: page
permalink: /research/
title: research
description: What I work on, grouped loosely by theme. Most of it comes back to one question. When can we trust what a language model tells us, and how would we know?
nav: true
nav_order: 1
---

<section class="research-theme" markdown="1">

## Interpretability and explainability

<div class="project" markdown="1">
### Do linear probes survive distribution shift?
<span class="where">EMNLP 2026, oral · <a href="https://aclanthology.org/2026.emnlp-main.587/">paper</a> · <a href="https://github.com/mnishant2/MedProbe_release">code</a></span>

Linear probes are a cheap way to read what a model represents, and they are increasingly proposed as safety monitors. We tested how probes trained on medical question answering hold up when the text shifts in linguistic register, medical specialty or source corpus. The aim was to find out when probing-based interpretability generalises beyond the data it was fit on, and when it quietly stops working.
</div>

<div class="project" markdown="1">
### Explainability of clinical LLMs
<span class="where"><i>Artificial Intelligence in Medicine</i>, 2026 · <a href="https://doi.org/10.1016/j.artmed.2026.103501">paper</a></span>

A scoping review of explainability methods for decoder-only clinical language models above 1B parameters. It maps which methods are actually used across the clinical domain and where the gaps are.
</div>

<div class="project" markdown="1">
### Feature attribution under scrutiny
<span class="where">preprint, 2023 · <a href="https://arxiv.org/abs/2307.00897">paper</a></span>

With Giovanni Cinà and colleagues, we looked at confirmation bias in how people read feature attribution maps and proposed a fix based on semantic matching.
</div>

<div class="project" markdown="1">
### Bridging the explainability gap in NLP
<span class="where">tutorial at RANLP 2023 · <a href="https://ranlp.org/ranlp2023/index.php/tutorials/">page</a></span>

A tutorial with Iacer Calixto on explainability methods for NLP models, what they can tell us and where they fall short.
</div>

</section>

<section class="research-theme" markdown="1">

## AI safety and alignment

<div class="project" markdown="1">
### Faithful and verifiable reasoning
<span class="where">ongoing</span>

Post-training clinical LLMs with alignment methods, including reinforcement learning, so that the reasoning a model states matches what it actually computed. Mechanistic probing is how I check whether it does.
</div>

<div class="project" markdown="1">
### Why safety
<span class="where">SPAR mentee, fall 2026 · BlueDot Impact Technical AI Safety</span>

The safety questions I care about most sit close to my research. Are a model's explanations of itself faithful? Do interpretability tools hold up outside the data they were built on? And how do we evaluate models properly before they're used where mistakes are costly?
</div>

</section>

<section class="research-theme" markdown="1">

## Evaluation and reward design

<div class="project" markdown="1">
### GRAPE-MT
<span class="where">JPMorgan AI Research · under review</span>

Ranking several candidate translations of the same source is a different problem from scoring them one at a time, and it is exactly what RL methods like GRPO need. GRAPE-MT takes a small frozen pairwise comparator, scores every pair of candidates and combines those judgements into one score per candidate with least squares. It needs no extra training, works for any number of candidates, and the leftover residual shows how self-consistent the comparisons were.

On five human-rated benchmarks it agrees with human rankings 65.9% of the time, ahead of standard quality metrics and a much larger generative judge, while running 41× faster. As a GRPO reward for Qwen3-4B it gave the largest gains of seven reward choices across 22 held-out test sets. It also showed why an LLM-judge reward struggled. Its coarse integer scores often gave every sample in a group the same value, so those updates carried no signal.
</div>

<div class="project" markdown="1">
### Evaluating deep research agents
<span class="where">JPMorgan AI Research · ongoing</span>

An evaluation framework for agents that search, read and synthesise sources, to measure how they behave and where they fail.
</div>

<div class="project" markdown="1">
### Medmarks
<span class="where">NeurIPS 2026, Evaluations & Datasets Track · <a href="https://arxiv.org/abs/2605.01417">paper</a> · <a href="https://github.com/MedARC-AI/medmarks">code</a></span>

An open-source benchmark suite for evaluating LLMs on medical tasks, built with Benjamin Warner and colleagues at MedARC.
</div>

</section>

<section class="research-theme" markdown="1">

## Clinical and biomedical NLP

<div class="project" markdown="1">
### Hermes
<span class="where">in preparation for TACL</span>

An end-to-end generative model that finds medical mentions in text and links each one by generating its full path in the ontology. Decoding is constrained to the knowledge base, so every prediction is a valid concept, and the path structure supports conformal uncertainty estimates. One model covers 11 vocabularies and 9 datasets.
</div>

<div class="project" markdown="1">
### MedPath
<span class="where">AACL-IJCNLP 2025 · <a href="https://aclanthology.org/2025.ijcnlp-long.158/">paper</a> · <a href="https://github.com/mnishant2/MedPath">code</a></span>

A large multi-domain resource for biomedical entity linking, with hierarchical paths across 11 vocabularies including UMLS, SNOMED CT and ICD-10, plus NER and entity-linking baselines.
</div>

<div class="project" markdown="1">
### Dutch clinical text
<span class="where"><i>Drug Safety</i> 2026 · ClinicalNLP at LREC 2026 · submitted to <i>NEJM AI</i></span>

The first transformer benchmark for [detecting adverse drug events in Dutch ICU notes](https://doi.org/10.1007/s40264-026-01655-9), a [differentially private de-identification pipeline](https://arxiv.org/abs/2604.21421) that weighs anonymisation against clinical utility, and a collaboration on a multilingual extraction and de-identification model that hospitals can adapt locally.
</div>

</section>
