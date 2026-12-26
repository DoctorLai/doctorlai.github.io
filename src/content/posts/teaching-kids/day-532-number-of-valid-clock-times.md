---
slug: teaching-kids-day-532-number-of-valid-clock-times
title: "Number of Valid Clock Times"
description: "Sometimes checking every possible answer is simpler than listing all the cases."
date: 2022-10-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Clock times, Wildcards, Brute force]
lesson:
  day: 532
  titleZh: "数有效时间字符串"
  seconds: 914
  youtube: "XJHRiq_GDaQ"
  bilibili: https://www.bilibili.com/video/BV1qP411P7BJ/
  xigua: https://www.ixigua.com/7159702562818654723
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-valid-clock-times/
  leetcode: https://leetcode.com/problems/number-of-valid-clock-times/
  related: [676, 156]
---

Sometimes checking every possible answer is simpler than listing all the cases.

There are only `24 × 60 = 1,440` times on a 24-hour clock. Format each with two digits for hours and minutes. Compare fixed characters with the pattern and let question marks match anything.

For `2?:?5`, [four hours and six minute values](/posts/teaching-kids-day-499-introduction-to-cartesian-product-math) work, giving 24 times. This is a useful check on the enumeration.

The [wildcard test](/posts/teaching-kids-day-384-search-engine-algorithm-word-matching-using-trie-prefix-tree-and-depth-first-search) needs to compare all five characters, including the colon. Generating only legal hours and minutes makes times such as 29:65 impossible from the start.

```python
times = (f"{h:02}:{m:02}" for h in range(24) for m in range(60))
pattern = "2?:?5"
valid = [t for t in times if all(p == "?" or p == c for p, c in zip(pattern, t))]
print(len(valid), valid[0], valid[-1])  # 24 20:05 23:55
```

With every digit unknown, there are 24 choices of hour and 60 choices of minute, giving 1,440 times. With no unknown digits there is at most one match. Both extremes fit the same loop.
