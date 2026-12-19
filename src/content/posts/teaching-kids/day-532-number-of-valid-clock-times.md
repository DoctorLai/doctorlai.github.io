---
slug: teaching-kids-day-532-number-of-valid-clock-times
title: "Number of Valid Clock Times"
description: "Sometimes checking every possible answer is simpler than listing all the cases."
date: 2022-10-26
tags: [Teaching Kids Programming, Simulation]
lesson:
  day: 532
  titleZh: "数有效时间字符串"
  seconds: 914
  youtube: "XJHRiq_GDaQ"
  bilibili: https://www.bilibili.com/video/BV1qP411P7BJ/
  xigua: https://www.ixigua.com/7159702562818654723
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-valid-clock-times/
  leetcode: https://leetcode.com/problems/number-of-valid-clock-times/
---

Sometimes checking every possible answer is simpler than listing all the cases.

There are only `24 × 60 = 1,440` times on a 24-hour clock. Format each with two digits for hours and minutes. Compare fixed characters with the pattern and let question marks match anything.

For `2?:?5`, four hours and six minute values work, giving 24 times. This is a useful check on the enumeration.

The wildcard test needs to compare all five characters, including the colon. Generating only legal hours and minutes makes times such as 29:65 impossible from the start.

```python
times = (f"{h:02}:{m:02}" for h in range(24) for m in range(60))
pattern = "2?:?5"
valid = [t for t in times if all(p == "?" or p == c for p, c in zip(pattern, t))]
print(len(valid), valid[0], valid[-1])  # 24 20:05 23:55
```
