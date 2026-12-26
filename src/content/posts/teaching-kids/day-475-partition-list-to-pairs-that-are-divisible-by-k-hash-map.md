---
slug: teaching-kids-day-475-partition-list-to-pairs-that-are-divisible-by-k-hash-map
title: "Partition List to Pairs that Are Divisible by K (Hash Map)"
description: "Which remainders can be paired to make a sum divisible by k?"
date: 2022-05-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Divisibility, Modular arithmetic, Pair matching]
lesson:
  day: 475
  titleZh: "划分数组成可被K整除的数对(数学, 哈希表)"
  seconds: 583
  youtube: "HF8w2ZCTJLk"
  bilibili: https://www.bilibili.com/video/BV1LY411u78M/
  xigua: https://www.ixigua.com/7101621468449997319
  helloacm: https://helloacm.com/teaching-kids-programming-partition-list-to-pairs-that-are-divisible-by-k-hash-map/
  practice: https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/
  related: [119, 371, 567]
---

Which remainders can be paired to make a sum divisible by k?

For `k = 5`, a remainder of 1 needs a 4 and a 2 needs a 3. Their [counts](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) must match. Remainder zero pairs with itself, so its count must be even.

For even `k`, the halfway remainder also pairs with itself. Try two numbers with remainder 3 when `k = 6`.

In Python a positive divisor gives nonnegative remainders even for negative inputs. Computing the partner as `(-r) % k` also maps zero back to zero without a separate subtraction case.

```python
k = 6
partners = [(r, (-r) % k) for r in range(k)]
print(partners)  # [(0, 0), (1, 5), (2, 4), (3, 3), (4, 2), (5, 1)]
```

With divisor 6, remainders 1 and 5 must occur equally often. Two ones and one five leave a one stranded even if the rest of the array forms perfect pairs.
