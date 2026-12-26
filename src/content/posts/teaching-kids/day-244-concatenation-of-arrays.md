---
slug: teaching-kids-day-244-concatenation-of-arrays
title: "Concatenation of Arrays"
description: "Repeating an array twice gives every original position two destinations."
date: 2021-07-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Concatenation, Index mapping, Repetition]
lesson:
  day: 244
  titleZh: "数组的串联"
  seconds: 710
  youtube: "JnYjSVzyP7c"
  bilibili: https://www.bilibili.com/video/BV1tg411M7Z1/
  helloacm: https://helloacm.com/teaching-kids-programming-concatenation-of-arrays/
  leetcode: https://leetcode.com/problems/concatenation-of-array/
  related: [22, 233]
---

Repeating an array twice gives every original position two destinations.

For `[7, 3, 9]`, copy 7 into positions 0 and 3, 3 into 1 and 4, and 9 into 2 and 5. The second destination is always the first plus the original length.

Python can express the result as `nums + nums`. What is copied if the elements themselves are [mutable lists](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python)?

Concatenation creates a new outer list but reuses the objects in its slots. Watch both entries change after just one append.

```python
a = [[1]]
b = a + a
b[0].append(2)
print(b)  # [[1, 2], [1, 2]]
```

For an input of length `n`, output positions `i` and `i + n` hold the same value for every original index `i`. Checking this rule catches a reversed second half even when the output length is correct.
