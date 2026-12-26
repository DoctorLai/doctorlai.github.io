---
slug: teaching-kids-day-127-palindrome-count-algorithm
title: "Palindrome Count Algorithm"
description: "How many length-five palindromes can we build from just a and b if letters may repeat?"
date: 2021-03-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Palindromes, Strings, Product rule]
lesson:
  day: 127
  titleZh: "通过指定字符串构造回文字符串算法"
  seconds: 1038
  youtube: "r_2JQ3jh6jI"
  bilibili: https://www.bilibili.com/video/BV1ry4y1t7Pv/
  helloacm: https://helloacm.com/teaching-kids-programming-palindrome-count-algorithm/
  practice: https://leetcode.com/problems/palindrome-permutation/
  related: [45, 110]
---

How many length-five palindromes can we build from just a and b if letters may repeat?

Choose the first two letters and the middle letter freely. The last two positions are forced by the [mirror rule](/posts/teaching-kids-day-8-different-approaches-to-check-if-a-string-is-palindrome). There are `2³ = 8` choices, including `ababa`.

For an even length there is no independent centre. Count distinct letters in the alphabet, not their occurrences in the input.

With two letters, lengths three and four both give four palindromes. The centre of a length-three word becomes a mirrored pair when the length increases to four.

```python
letters = set("abba")
print([len(letters) ** ((k + 1) // 2) for k in range(1, 6)])  # [2, 2, 4, 4, 8]
```

With a [fixed bag of letters](/posts/teaching-kids-day-454-longest-palindrome-string-from-set-of-characters) the free choices change. For `aabb`, choosing `ab` as the left half forces `ba` on the right. The only other choice is `ba`, giving `baab`.
