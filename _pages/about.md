---
permalink: /
title: "About Me"
---

I am a PhD candidate in computer science at the [Australian National University](https://comp.anu.edu.au/people/mengqi-he/), supervised by [Jing Zhang](https://comp.anu.edu.au/people/jing-zhang/). I also completed my Bachelor of Advanced Computing (Honours) at ANU. I am currently a machine learning engineer intern with TikTok’s Trust & Safety Engineering team in Sydney.

My earlier work examined adversarial attacks on semantic segmentation models in digital and physical settings. I now study the safety of vision–language models, particularly when their safeguards fail during generation and whether the same attacks transfer across models.

[Mengqi.He@anu.edu.au](mailto:Mengqi.He@anu.edu.au)

## News

<ul class="publication-timeline">
{% assign timeline = site.data.publications | sort: "timeline_date" | reverse -%}
{% for paper in timeline -%}
  {% assign date_parts = paper.timeline_date | split: "-" -%}
  {% assign status = paper.timeline_status | default: paper.status -%}
  <li>[{{ date_parts[1] }}/{{ date_parts[0] }}] One paper {% if status == "Accepted" %}is accepted to{% else %}is published in{% endif %} {{ paper.venue | escape }} {{ paper.year }}{% if paper.note %} ({{ paper.note | escape }}){% endif %}.</li>
{% endfor -%}
</ul>

[All publications]({{ '/publications/' | relative_url }})

## Teaching

- [Computer Vision](https://programsandcourses.anu.edu.au/2026/course/comp4528) (COMP4528/COMP6528), Australian National University · Tutor, Semester 1, 2026
