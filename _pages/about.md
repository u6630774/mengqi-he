---
permalink: /
title: "About Me"
---

I am a PhD candidate at the [Australian National University](https://comp.anu.edu.au/people/mengqi-he/), where I study the safety and robustness of vision–language models with [Jing Zhang](https://comp.anu.edu.au/people/jing-zhang/). I am also a machine learning intern with TikTok’s Trust & Safety Engineering team in Sydney.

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

- [Computer Vision](https://programsandcourses.anu.edu.au/2026/course/comp4528) (COMP4528/COMP6528), Australian National University, Semester 1, 2026. Taught classes and marked assessments.
