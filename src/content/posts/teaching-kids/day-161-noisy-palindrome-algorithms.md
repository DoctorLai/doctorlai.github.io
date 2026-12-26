---
slug: teaching-kids-day-161-noisy-palindrome-algorithms
title: "Noisy Palindrome Algorithms"
description: "Noise can change the apparent shape of a palindrome."
date: 2021-04-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Palindromes, Character filtering, Strings]
lesson:
  day: 161
  titleZh: "判别嘈杂回文字符串算法"
  seconds: 1568
  youtube: "Tdl3rmLAHtM"
  bilibili: https://www.bilibili.com/video/BV1oV411J7T2/
  helloacm: https://helloacm.com/teaching-kids-programming-noisy-palindrome-algorithms/
  practice: https://leetcode.com/problems/valid-palindrome/
  related: [8, 285]
---

Noise can change the apparent shape of a palindrome.

Suppose only lowercase letters count. The string `a3Bba` reduces to `aba`: the digit and the uppercase B are ignored. [Converting everything to lowercase](/posts/teaching-kids-day-72-introduction-to-ascii) instead would follow a different rule.

[Move pointers inward](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted), skipping irrelevant characters on each side before comparing. Include a test where the entire input is noise.

Compare the pointer solution with this short reference version. The explicit range keeps only lowercase English letters rather than accepting every Unicode letter.

```python
text = "a3Bba"
kept = "".join(c for c in text if "a" <= c <= "z")
print(kept, kept == kept[::-1])  # aba True
```

The linked exercise keeps digits and ignores case. For `a2A`, the two outside letters now match and 2 sits in the middle. Compare the two rules on `a2a3` to see a case where keeping digits changes the answer.
