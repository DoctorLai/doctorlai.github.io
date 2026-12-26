---
slug: teaching-kids-day-248-count-of-sublists-with-same-first-and-last-values
title: "Count of Sublists with Same First and Last Values"
description: "Each new occurrence can close several sublists with matching ends."
date: 2021-07-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Subarrays, Pair counting, Frequency counting]
lesson:
  day: 248
  titleZh: "首尾相同字列表数"
  seconds: 533
  youtube: "iSyUsykWmhU"
  bilibili: https://www.bilibili.com/video/BV1pU4y1H73F/
  helloacm: https://helloacm.com/teaching-kids-programming-count-of-sublists-with-same-first-and-last-values/
  practice: https://leetcode.com/problems/number-of-good-pairs/
  related: [289, 342]
---

Each new occurrence can close several sublists with matching ends.

In `[2, 1, 2]`, the last 2 can end a sublist starting at either 2, including itself. The first two positions each contributed one singleton, so the total is four.

For a value occurring `k` times the contributions are [`1 + 2 + … + k`](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares). A [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) accumulates them in one pass.

Increment the frequency before adding it to the answer. That order accounts for a sublist containing only the latest item.

```python
from collections import Counter
seen = Counter()
answer = 0
for value in [2, 1, 2]:
    seen[value] += 1
    answer += seen[value]
print(answer)  # 4
```

With three equal entries there are six matching sublists: three singletons, two pairs of neighbours and the whole list. In the good-pairs exercise the two indices must differ, so only three answers remain.
