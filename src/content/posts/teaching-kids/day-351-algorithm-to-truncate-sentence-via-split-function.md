---
slug: teaching-kids-day-351-algorithm-to-truncate-sentence-via-split-function
title: "Algorithm to Truncate Sentence via Split Function"
description: "Counting words is not the same as counting spaces."
date: 2021-12-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Tokenization, Slicing, Word counting]
lesson:
  day: 351
  titleZh: "截断句子的拆分算法 (Split)"
  seconds: 650
  youtube: "XtrKsrLL7mI"
  bilibili: https://www.bilibili.com/video/BV1uY411x7Pr/
  xigua: https://www.ixigua.com/7038318037740552711
  helloacm: https://helloacm.com/teaching-kids-programming-algorithm-to-truncate-sentence-via-split-function/
  leetcode: https://leetcode.com/problems/truncate-sentence/
  related: [85, 545, 383]
---

Counting words is not the same as counting spaces.

To keep the first three words of `read the next chapter`, split into words, [slice the first three](/posts/teaching-kids-day-22-list-in-python) and join them with one space. The answer is `read the next`.

If input spacing must be preserved exactly, scan for the boundary after the third word instead. A split followed by a join normalises whitespace.

Asking for more words than the sentence contains needs no special case with slicing. Asking for zero words returns an empty string.

```python
def first_words(s, k):
    return " ".join(s.split()[:k])


print(first_words("read the next chapter", 3))  # read the next
```

If the goal is to preserve the exact spaces, stop at the separator after the last requested word and take a slice of the original sentence. Splitting and rejoining would change the spacing.
