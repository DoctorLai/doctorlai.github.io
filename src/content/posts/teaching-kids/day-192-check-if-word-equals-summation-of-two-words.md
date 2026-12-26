---
slug: teaching-kids-day-192-check-if-word-equals-summation-of-two-words
title: "Check if Word Equals Summation of Two Words"
description: "How can a word represent a decimal number?"
date: 2021-05-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Character encoding, Decimal digits, Addition]
lesson:
  day: 192
  titleZh: "两单词是否数值相等"
  seconds: 616
  youtube: "DYWqVNdB_oU"
  bilibili: https://www.bilibili.com/video/BV1364y1o7wJ/
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-word-equals-summation-of-two-words/
  leetcode: https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/
  related: [72, 145]
---

How can a word represent a decimal number?

Assign a through j the digits 0 through 9. Reading `acb` gives 021, or 21. The word `c` represents 2, and `cd` represents 23. The first two values therefore add to the third.

Build each number by [multiplying the accumulated prefix by ten](/posts/teaching-kids-day-120-bfs-algorithm-to-sum-root-to-leaf-numbers-in-binary-tree) before adding the next digit. Try a word made entirely of a's.

Converting each letter to a digit first lets us inspect mistakes in the mapping. A leading a contributes zero, but a later a still shifts the preceding digits one place.

```python
def value(word):
    number = 0
    for c in word:
        number = 10 * number + ord(c) - ord("a")
    return number


print(value("acb") + value("c") == value("cd"))  # True
```

With the given mapping, `ba` represents 10 and `ab` represents 1. [Adding the two digit values](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods) would give the same result for both words, losing the information carried by their positions.
