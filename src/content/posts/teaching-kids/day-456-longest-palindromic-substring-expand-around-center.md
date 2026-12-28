---
slug: teaching-kids-day-456-longest-palindromic-substring-expand-around-center
title: "Longest Palindromic Substring (Expand Around Center)"
description: "A palindrome can be centred on a letter or in the gap between two letters."
date: 2022-04-25
updated: 2026-12-28
tags: [Teaching Kids Programming, Two pointers, Palindromes, Substrings, Centre expansion]
lesson:
  day: 456
  titleZh: "最长回文子串(围绕中心展开)"
  seconds: 947
  youtube: "dxpKR6tBPnM"
  bilibili: https://www.bilibili.com/video/BV1SL4y1F7wM/
  xigua: https://www.ixigua.com/7090647103177032223
  helloacm: https://helloacm.com/teaching-kids-programming-longest-palindromic-substring-expand-around-center/
  leetcode: https://leetcode.com/problems/longest-palindromic-substring/
  related: [455, 291, 110]
---

A palindrome can be centred on a letter or in the gap between two letters.

In `racecar`, expand around e. In `noon`, start between the two o's. Step outwards until the letters differ or the string ends, then record the successful interval.

For a word of length `n`, try its `n` letters and `n - 1` internal gaps. Ignoring gaps would miss every even-length winner.

After a successful expansion both pointers go one step past the answer. Move the left boundary forward once and use the right pointer directly as the exclusive slice end.

```python
def expand(s, left, right):
    while left >= 0 and right < len(s) and s[left] == s[right]:
        left -= 1
        right += 1
    return s[left + 1:right]


print(expand("noon", 1, 2), expand("racecar", 3, 3))  # noon racecar
```

On a word of identical letters, nearly every expansion succeeds until it reaches an edge. That is why trying only a linear number of centres can still require a [quadratic number of comparisons](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity).
