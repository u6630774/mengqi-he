---
permalink: /
title: "About Me"
---

I am a PhD candidate in the [School of Computing at the Australian National University](https://comp.anu.edu.au/people/mengqi-he/), supervised by [Jing Zhang](https://comp.anu.edu.au/people/jing-zhang/). I am also a Machine Learning Engineer Intern with TikTok’s Trust & Safety Engineering team in Sydney.

My research focuses on the safety and robustness of vision–language models. I study how visual inputs affect model behaviour, when safety failures arise during generation, and which failure patterns recur across models. My earlier work examined adversarial robustness in semantic segmentation, including physical-world evaluation.

[Email](mailto:Mengqi.He@anu.edu.au) / [Google Scholar](https://scholar.google.com/citations?user=Hf6PCLIAAAAJ) / [GitHub](https://github.com/u6630774) / [CV (PDF)]({{ '/files/Mengqi-He-CV.pdf' | relative_url }})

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
