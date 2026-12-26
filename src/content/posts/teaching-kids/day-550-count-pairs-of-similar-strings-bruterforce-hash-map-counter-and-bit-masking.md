---
slug: teaching-kids-day-550-count-pairs-of-similar-strings-bruterforce-hash-map-counter-and-bit-masking
title: "Count Pairs Of Similar Strings (Bruterforce, Hash Map / Counter and Bit masking)"
description: "Two words are similar here when they use the same set of letters."
date: 2022-12-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Bitmasks, Hash tables, Pair counting]
lesson:
  day: 550
  titleZh: "计算相似字符串对(暴力搜索,哈希表/计数器和位掩码)"
  seconds: 1255
  youtube: "y47Zsgg0OyA"
  bilibili: https://www.bilibili.com/video/BV1kg411471e/
  xigua: https://www.ixigua.com/7182590797768819203
  helloacm: https://helloacm.com/teaching-kids-programming-count-pairs-of-similar-strings-bruterforce-hash-map-counter-and-bit-masking/
  leetcode: https://leetcode.com/problems/count-pairs-of-similar-strings/
  related: [607, 12]
---

Two words are similar here when they use the same set of letters.

For `ab`, `baa`, `b` and `aab`, three words use exactly a and b. Those three make three [unordered pairs](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math). Repetitions inside one word do not matter.

Represent each lowercase letter with one bit. When another word has the same mask as `k` previous words, it [adds exactly `k` pairs](/posts/teaching-kids-day-705-number-of-equivalent-domino-pairs-hash-table-combination).

A `frozenset` provides another key that ignores order and repetition. Unlike a mutable set, it can be used directly in a counter.

```python
from collections import Counter
words = ["ab", "baa", "b", "aab"]
groups = Counter(map(frozenset, words))
print(sum(n * (n - 1) // 2 for n in groups.values()))  # 3
```

Setting the same bit twice does nothing. That is exactly what we want for `ab` and `aab`. Toggling the bit instead would lose the a in the second word and accidentally test parity.
