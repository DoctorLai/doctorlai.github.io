---
slug: teaching-kids-day-621-find-the-k-th-lucky-number-recursion-algorithm
title: "Find The K-th Lucky Number (Recursion Algorithm)"
description: "The last digit of a lucky number can be recovered directly from its rank."
date: 2023-08-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Lucky numbers, Parity, Integer division]
lesson:
  day: 621
  titleZh: "找到第 K 个幸运数字(递归算法)"
  seconds: 388
  youtube: "mVZE-gJ7FjY"
  bilibili: https://www.bilibili.com/video/BV1Y841197Kc/
  xigua: https://www.ixigua.com/7269063891043222074
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-k-th-lucky-number-recursive-algorithm/
  leetcode: https://leetcode.com/problems/find-the-k-th-lucky-number/
  related: [622, 620, 642]
---

The last digit of a lucky number can be recovered directly from its rank.

Odd positive ranks end in 7 and even ones in 8. The prefix has rank `(k - 1) // 2`, with rank zero representing the empty prefix.

For rank 6, recurse to rank 2, which gives 8, then append another 8. Try tracing rank 7 across the boundary into three-digit numbers.

The parent ranks for 7 are 3, 1 and finally 0. All three positive ranks are odd, so every [return from the recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes) appends a 7.

```python
def lucky(k):
    if k == 0:
        return ""
    return lucky((k - 1) // 2) + ("7" if k % 2 else "8")


print(lucky(6), lucky(7))  # 88 777
```

The two children of rank 4 have ranks 9 and 10. Both begin with 78. Returning through the odd rank appends 7 and through the even rank appends 8, giving 787 and 788.
