---
slug: teaching-kids-day-458-index-into-an-infinite-string-find-substring
title: "Index Into an Infinite String (Find Substring)"
description: "An infinite repeated word needs only a finite index calculation."
date: 2022-04-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Repeating patterns, Modular arithmetic, Index mapping]
lesson:
  day: 458
  titleZh: "无限长度字符串找子串算法"
  seconds: 566
  youtube: "26vXk8wuE_A"
  bilibili: https://www.bilibili.com/video/BV1xF411u78j/
  xigua: https://www.ixigua.com/7091395350694625805
  helloacm: https://helloacm.com/teaching-kids-programming-index-into-an-infinite-string-find-substring/
  practice: https://leetcode.com/problems/repeated-string-match/
  related: [563, 181]
---

An infinite repeated word needs only a finite index calculation.

Take `abcabc…` and request positions 4 through 8, excluding 9. The [remainders modulo 3](/posts/teaching-kids-day-249-rot13-string-cipher-algorithm-in-python) are 1, 2, 0, 1 and 2, giving `bcabc`.

Even if the starting position is a billion, the work depends on the requested length. There is no reason to construct all the earlier repetitions.

Remainders map each requested position back into the original word. The number of generated letters is the difference between the two boundaries, regardless of how far away the starting point is.

```python
s = "abc"
print("".join(s[i % len(s)] for i in range(4, 9)))  # bcabc
```

For a repeating block `abcd`, the pattern `dabc` starts at the last letter of one copy and ends in the next. Testing only complete blocks would miss a match that crosses the join.
