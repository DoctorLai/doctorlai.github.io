---
slug: teaching-kids-day-545-algorithms-to-check-a-circular-sentence
title: "Algorithms to Check a Circular Sentence"
description: "A circular sentence has one more boundary than a straight scan might check."
date: 2022-12-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Circular sentences, Words, Character matching]
lesson:
  day: 545
  titleZh: "检查循环语句的算法"
  seconds: 501
  youtube: "ZKIvjCnmQ2c"
  bilibili: https://www.bilibili.com/video/BV1ng411E7V9/
  xigua: https://www.ixigua.com/7176789023447482917
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-a-circular-sentence/
  leetcode: https://leetcode.com/problems/circular-sentence/
  related: [351, 85]
---

A circular sentence has one more boundary than a straight scan might check.

In `apple egg gala`, the e connects the first two words and g connects the next two. The last a also matches the first a, closing the circle.

Compare the letters on either side of each space, then check the wraparound. For a single word, only the final comparison remains.

Pair every word with the next word by [rotating the list once](/posts/teaching-kids-day-424-algorithms-to-rotate-an-array). The very last pair then checks the return to the first word without a separate test.

```python
words = "apple egg gala".split()
pairs = zip(words, words[1:] + words[:1])
print(all(a[-1] == b[0] for a, b in pairs))  # True
```

A one-word sentence still has a join to test. The word `level` passes because its last letter meets its first. The word `lesson` fails even though there is no space in it.
