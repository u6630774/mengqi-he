---
permalink: /
title: "About Me"
seo_title: "Mengqi He (何孟祁) · ANU PhD Candidate · TikTok"
excerpt: >-
  Mengqi He (何孟祁) is a PhD candidate at the Australian National University and a Machine Learning Engineer Intern at TikTok Trust & Safety in Sydney.
  His research focuses on multimodal AI safety, adversarial robustness and physical consistency in world models.
---

I am a PhD candidate in computer science at the [Australian National University](https://comp.anu.edu.au/people/mengqi-he/), supervised by [Jing Zhang](https://comp.anu.edu.au/people/jing-zhang/). I also completed my Bachelor of Advanced Computing (Honours) at ANU. I am currently a machine learning engineer intern with TikTok’s Trust & Safety Engineering team in Sydney.

My research focuses on adversarial machine learning, the safety and robustness of multimodal foundation models, and physical consistency in world models.

[Mengqi.He@anu.edu.au](mailto:Mengqi.He@anu.edu.au)

## News

<ul class="publication-timeline">
{% assign timeline = site.data.publications | sort: "timeline_date" | reverse -%}
{% for paper in timeline -%}
  {% assign date_parts = paper.timeline_date | split: "-" -%}
  {% assign status = paper.timeline_status | default: paper.status -%}
  <li>[{{ date_parts[1] }}/{{ date_parts[0] }}] One paper {% if status == "Accepted" %}is accepted to{% else %}is published in{% endif %} {{ paper.venue | escape }} {{ paper.year }}{% if paper.note %} ({{ paper.note | escape }}){% endif %}.{% if paper.project_url %} <a href="{{ paper.project_url | relative_url }}">Project</a>{% endif %}</li>
{% endfor -%}
</ul>

[All publications]({{ '/publications/' | relative_url }})

## Working Papers

- *StageBreak: Diagnosing Stage-Selective Safety Failures in Multimodal Language Models*<br>
  **Mengqi He**, Xinyu Tian, Xin Shen, Shu Zou, Linwei Zhang, Jinhong Ni, Zhaoyuan Yang, Xuesong Li, Jing Zhang
- *Beyond Correct Equations: Towards Physically Aligned World Models*<br>
  **Mengqi He**, Xin Shen, Xinyu Tian, Shu Zou, Jinhong Ni, Linwei Zhang, Rui Shen, Zhaoyuan Yang, Xuesong Li, Jing Zhang

## Teaching

- [Computer Vision](https://programsandcourses.anu.edu.au/2026/course/comp4528) (COMP4528/COMP6528), Australian National University · Tutor, Semester 1, 2026

## Academic Service

**Conference reviewer**

- 2027 · CVPR, ICLR, WACV
- 2026 · CVPR, NeurIPS, ECCV
- 2025 · WACV
- 2024 · ACM MM
