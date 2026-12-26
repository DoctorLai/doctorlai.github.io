---
slug: teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome
title: "Different Approaches to Check if a String is Palindrome"
description: "How can we recognise a palindrome without copying the word?"
date: 2020-11-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Strings, Palindromes, String reversal]
lesson:
  day: 8
  titleZh: "回文数算法"
  seconds: 818
  youtube: "e1BFmrJjwCo"
  bilibili: https://www.bilibili.com/video/BV1oa4y1p79g/
  helloacm: https://helloacm.com/teaching-kids-programming-different-algorithms-to-check-if-a-string-is-palindrome/
  practice: https://leetcode.com/problems/valid-palindrome/
  related: [161, 220, 45]
---

How can we recognise a palindrome without copying the word?

Reversing `level` gives an easy comparison. [Two pointers](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) can do less work: compare the two l's, then the two e's, and stop at the centre. On `lever` the very first pair disagrees.

Try a phrase containing spaces and [mixed case](/posts/teaching-kids-day-72-introduction-to-ascii). Decide which characters count before moving either pointer.

Here I choose to ignore punctuation, spaces and case. Keeping only letters and digits makes the comparison rule explicit.

```python
phrase = "Never odd or even!"
clean = "".join(c for c in phrase.casefold() if c.isalnum())
print(clean == clean[::-1])  # True
```

For a version without a cleaned copy, skip punctuation at either end before comparing. A string made entirely of commas is a useful test: the pointers can meet while skipping, before we read a single letter.
