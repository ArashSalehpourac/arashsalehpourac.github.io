---
layout: record
title: "Research"
permalink: /research/
lead: "My research investigates the reliability, privacy and efficiency of learning systems operating with heterogeneous data and constrained resources."
author_profile: true
excerpt: "Research themes and doctoral research in federated learning, trustworthy AI and networked systems."
---

{% for area in site.data.research %}
<section class="theme-block" id="{{ area.key }}">
<h2>{{ area.name }}</h2>
<p>{{ area.summary }}</p>
<h3>Related work</h3>
<ul>
{% for p in site.data.publications %}{% if p.topics contains area.key %}<li><a href="{{ '/publications/' | relative_url }}#{{ p.id }}">{{ p.title }}</a>{% if p.kind == "preprint" %} (preprint, {{ p.year }}){% elsif p.kind == "accepted" %} (in press){% elsif p.id == "journal-1" %} (online 2026){% else %} ({{ p.year }}){% endif %}</li>
{% endif %}{% endfor %}{% if area.key == "federated" %}<li><a href="{{ '/open-source/' | relative_url }}">Flower SecAgg+ contribution</a> (open source)</li>{% endif %}
</ul>
</section>
{% endfor %}

## Doctoral research

*An Intelligent Hierarchical Federated Learning Architecture for Mitigating Class Imbalance: Efficient Distributed Synthetic Data Generation and Model Training through Edge SDN Collaboration.*

PhD in Artificial Intelligence and Robotics, University of Tabriz (2026). Supervisor: Prof. Mohammad Ali Balafar.
