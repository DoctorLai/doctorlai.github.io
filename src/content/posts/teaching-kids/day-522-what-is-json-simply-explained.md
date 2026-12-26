---
slug: teaching-kids-day-522-what-is-json-simply-explained
title: "What is JSON? Simply Explained"
description: "JSON gives programs a common way to describe structured data."
date: 2022-09-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Data formats, JSON, Objects, Arrays]
lesson:
  day: 522
  titleZh: "JSON简介"
  seconds: 695
  youtube: "-JU96_A1-v4"
  bilibili: https://www.bilibili.com/video/BV1SB4y1J7x5/
  xigua: https://www.ixigua.com/7147255376436527649
  helloacm: https://helloacm.com/teaching-kids-programming-what-is-json-simply-explained/
  practice: https://leetcode.com/problems/convert-object-to-json-string/
  related: [525, 579]
---

JSON gives programs a common way to describe structured data.

In `{"day": 522, "topics": ["JSON", "data"], "watched": false}`, the outside braces enclose an object. Its fields contain a number, an ordered list of strings and a boolean.

Compare the number 522 with the text `"522"`. They may look similar on screen but a parser returns different types.

Python's JSON reader turns `false` into `False` and the array into a list. The example deliberately stores the day without quotes so that adding one is arithmetic.

```python
import json
text = '{"day": 522, "topics": ["JSON", "data"], "watched": false}'
lesson = json.loads(text)
print(lesson["day"] + 1, lesson["topics"][0], lesson["watched"])  # 523 JSON False
```

A useful round trip is to read a JSON value, write it back out and read it again. Compare the two parsed values. Extra spaces or a different order of object keys can change the text without changing the data.
