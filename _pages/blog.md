---
layout: default
permalink: /blog/
title: blog
nav: true
nav_order: 3
---

{% assign sources = "" | split: "" %}
{% for post in site.posts %}
  {% assign src = post.external_source | default: "this site" %}
  {% unless sources contains src %}{% assign sources = sources | push: src %}{% endunless %}
{% endfor %}

<div class="post">
  <div class="header-bar">
    <h1>{{ site.blog_name }}</h1>
    <h2>{{ site.blog_description }}</h2>
  </div>

  {% if sources.size > 1 %}
  <div class="blog-filters" role="group" aria-label="Filter posts by where they were published">
    <button class="chip active" data-src="all">all</button>
    {% for s in sources %}
    <button class="chip" data-src="{{ s | slugify }}">{{ s | downcase }}</button>
    {% endfor %}
  </div>
  {% endif %}

  <ul class="post-list">
    {% for post in site.posts %}
      {% assign src = post.external_source | default: "this site" %}
      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
      <li data-src="{{ src | slugify }}">
        <h3>
          {% if post.redirect contains '://' %}
            <a class="post-title" href="{{ post.redirect }}" target="_blank" rel="noopener">{{ post.title }} <span class="ext" aria-hidden="true">↗</span></a>
          {% else %}
            <a class="post-title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
          {% endif %}
        </h3>
        {% if post.description %}<p>{{ post.description }}</p>{% endif %}
        <p class="post-meta">
          <span class="src-badge src-{{ src | slugify }}">{{ src | downcase }}</span>
          {{ post.date | date: '%b %-d, %Y' }}
          {% unless post.redirect contains '://' %} · {{ read_time }} min read{% endunless %}
        </p>
      </li>
    {% endfor %}
  </ul>
</div>

<script>
  document.querySelectorAll(".blog-filters .chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = btn.getAttribute("data-src");
      document.querySelectorAll(".blog-filters .chip").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      document.querySelectorAll(".post-list li[data-src]").forEach(function (li) {
        li.style.display = src === "all" || li.getAttribute("data-src") === src ? "" : "none";
      });
    });
  });
</script>
