---
slug: teaching-kids-day-579-url-simply-explained
title: "URL Simply Explained"
description: "Which piece of a web address tells the browser where to jump on the page?"
date: 2023-03-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Data formats, URLs, Query parameters, Fragments]
lesson:
  day: 579
  titleZh: "URL简介"
  seconds: 1144
  youtube: "X2EodlUpFVM"
  bilibili: https://www.bilibili.com/video/BV1qX4y1R7oU/
  xigua: https://www.ixigua.com/7216036997981274676
  helloacm: https://helloacm.com/teaching-kids-programming-url-simply-explained/
  practice: https://leetcode.com/problems/encode-and-decode-tinyurl/
  related: [522, 80]
---

Which piece of a web address tells the browser where to jump on the page?

In `https://example.org/lessons?day=5#notes`, the scheme is HTTPS, the host is `example.org`, the path is `/lessons` and the query supplies the day. The fragment `notes` identifies a position in the resulting document.

Change just the fragment. The browser can often move to another heading without requesting another page.

Python can separate the fields without making a network request. Notice that neither the question mark nor the hash sign is included in the returned field values.

```python
from urllib.parse import urlsplit
parts = urlsplit("https://example.org/lessons?day=5#notes")
print(parts.query, parts.fragment)  # day=5 notes
```

In a short-link service, the short path is a [lookup key](/posts/teaching-kids-day-298-introduction-to-hash-function). The stored destination still needs its original query and fragment. Dropping the fragment could land a reader at the top of a long page instead of the requested heading.
