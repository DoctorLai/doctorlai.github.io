---
slug: teaching-kids-day-464-two-algorithms-to-group-anagrams
title: "Two Algorithms to Group Anagrams"
description: "Anagram grouping starts by choosing a key that is independent of character order."
date: 2022-05-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Anagrams, Sorting, Frequency counting]
lesson:
  day: 464
  titleZh: "两种 Anagram 字符串分组算法"
  seconds: 507
  youtube: "Cp33erZOPkg"
  bilibili: https://www.bilibili.com/video/BV1m3411P7XS/
  xigua: https://www.ixigua.com/7094391170578514445
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-group-anagrams/
  leetcode: https://leetcode.com/problems/group-anagrams/
  related: [186, 12]
---

Anagram grouping starts by choosing a key that is independent of character order.

Sorting maps `rat`, `tar` and `art` to `art`. A second method uses a fixed tuple of counts, with one slot per allowed character. Both keys preserve repetitions.

Try adding `tart`. A key made from [just the distinct letters](/posts/teaching-kids-day-550-count-pairs-of-similar-strings-bruterforce-hash-map-counter-and-bit-masking) would put it in the wrong group.

Keep the words themselves as the [dictionary](/posts/teaching-kids-day-298-introduction-to-hash-function) values, not just their counts. Then the grouping key can be thrown away once the groups have been assembled.

```python
from collections import defaultdict
groups = defaultdict(list)
for word in ["rat", "tar", "art", "tart"]:
    groups["".join(sorted(word))].append(word)
print(groups["art"])  # ['rat', 'tar', 'art']
```

The empty word has a key too. Two empty words belong in the same group, whether their key is the empty string or a tuple of zero counts.
