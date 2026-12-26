---
slug: teaching-kids-day-477-break-a-string-into-words-word-break-via-recursion-with-memoziation-top-down-dynamic-programming-algorithm
title: "Break a String into Words (Word Break) via Recursion with Memoziation - Top Down Dynamic Programming Algorithm"
description: "A word that matches the beginning of a string can still lead to a dead end."
date: 2022-05-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Word Break, Recursion, Memoization]
lesson:
  day: 477
  titleZh: "记忆化搜索/递归深度优先将字符串分解为单词-由顶至下的动态规划算法"
  seconds: 753
  youtube: "jNH1e_Hf5f0"
  bilibili: https://www.bilibili.com/video/BV1AF411L737/
  xigua: https://www.ixigua.com/7103308937390195236
  helloacm: https://helloacm.com/teaching-kids-programming-break-a-string-into-words-word-break-via-recursion-with-memoziation-top-down-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/word-break/
  related: [479, 478]
---

A word that matches the beginning of a string can still lead to a dead end.

For `cars` with dictionary `car`, `ca` and `rs`, taking `car` leaves an unusable s. Taking `ca` leaves `rs`, which succeeds.

Try each [matching prefix](/posts/teaching-kids-day-415-check-if-a-string-is-prefix-suffix-in-python-two-pointer-algorithm) and cache the answer by the starting index of the remaining suffix. Reaching the end means the entire string was covered.

A [cached search](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) can keep just an integer position as its changing argument. The original word and dictionary stay the same from call to call.

```python
from functools import cache


text, words = "cars", ("car", "ca", "rs")


@cache
def split(i):
    if i == len(text):
        return True
    return any(split(i + len(w)) for w in words if text.startswith(w, i))


print(split(0))  # True
```

A dictionary word may be used more than once. With just `go` in the dictionary, `gogo` succeeds because the second call starts two positions later with the same word still available.
