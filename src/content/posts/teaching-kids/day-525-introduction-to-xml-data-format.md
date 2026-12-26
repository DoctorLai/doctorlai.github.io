---
slug: teaching-kids-day-525-introduction-to-xml-data-format
title: "Introduction to XML Data Format"
description: "An XML document describes a hierarchy using opening and closing tags."
date: 2022-10-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Data formats, XML, Elements, Hierarchical data]
lesson:
  day: 525
  titleZh: "XML数据格式简介"
  seconds: 779
  youtube: "sZNGQeO6TOc"
  bilibili: https://www.bilibili.com/video/BV1hT411K7xT/
  xigua: https://www.ixigua.com/7150671318306783755
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-xml-data-format/
  practice: https://leetcode.com/problems/tag-validator/
  related: [522]
---

An XML document describes a hierarchy using opening and closing tags.

In `<lesson><day>525</day></lesson>`, the day belongs inside the lesson. The closing tag must match the [most recently opened element](/posts/teaching-kids-day-23-check-a-valid-parenthese-string) that is still waiting.

Draw the element tree and compare it with a [stack of open names](/posts/teaching-kids-day-4-reversing-a-list-using-stack). Crossing the two closing tags keeps the counts equal but makes the document malformed.

The digits between two tags are text until we decide how to interpret them. A parser can find the child by name, and we can then convert its text to an integer.

```python
from xml.etree import ElementTree as ET
lesson = ET.fromstring("<lesson><day>525</day></lesson>")
print(lesson.tag, int(lesson.findtext("day")) + 1)  # lesson 526
```

If the text inside an element contains an ordinary less-than sign, write it as `&lt;` in the XML source. The reader then gets a character instead of trying to begin another tag.
