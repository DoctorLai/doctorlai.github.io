---
slug: teaching-kids-day-481-rearrange-characters-to-make-target-string-hash-map
title: "Rearrange Characters to Make Target String (Hash Map)"
description: "Which letter limits the number of copies we can make of a word?"
date: 2022-06-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Frequency counting, Character rearrangement]
lesson:
  day: 481
  titleZh: "重新排列字符转换成目标字符串(哈希表)"
  seconds: 517
  youtube: "jhrHl7-gegU"
  bilibili: https://www.bilibili.com/video/BV1Pt4y1W7NM/
  xigua: https://www.ixigua.com/7105774633621651981
  helloacm: https://helloacm.com/teaching-kids-programming-rearrange-characters-to-make-target-string-hash-map/
  leetcode: https://leetcode.com/problems/rearrange-characters-to-make-target-string/
  related: [239, 12]
---

Which letter limits the number of copies we can make of a word?

To make `book`, each copy needs two o's, a b and a k. With three b's, five o's and four k's, the supplies allow three, two and four copies respectively.

Take the minimum of those whole-number quotients. Counting only the distinct letters in the target would overestimate the supply of o's.

A missing letter limits the answer to zero. [`Counter`](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) already returns zero for an absent key, so this case needs no special branch.

```python
from collections import Counter
have = Counter("bbboooookkkk")
need = Counter("book")
print(min(have[c] // n for c, n in need.items()))  # 2
```

After making one copy of `book`, subtract two o's from the stock. Repeating this by hand checks the division rule: five o's allow two full copies with one o left over.
