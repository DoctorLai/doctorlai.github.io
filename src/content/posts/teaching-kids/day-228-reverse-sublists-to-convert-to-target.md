---
slug: teaching-kids-day-228-reverse-sublists-to-convert-to-target
title: "Reverse Sublists to Convert to Target"
description: "What changes when we can reverse any contiguous part of a list as often as we like?"
date: 2021-07-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Subarray reversal, Adjacent swaps, Multisets]
lesson:
  day: 228
  titleZh: "反向子列表转换为目标"
  seconds: 919
  youtube: "Zy87t4lvs5s"
  bilibili: https://www.bilibili.com/video/BV1jU4y137mU/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-sublists-to-convert-to-target/
  practice: https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/
  related: [237, 12]
---

What changes when we can reverse any contiguous part of a list as often as we like?

Reversing a pair of adjacent items swaps them. Repeated [adjacent swaps](/posts/teaching-kids-day-346-bubble-sort-implementation-in-python-simple-sorting-algorithm) can move each desired value into place, one position at a time.

A reversal cannot change how many copies of a value exist. Equal [frequency tables](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) are therefore both necessary and sufficient, even for lists with duplicates.

A mismatch in the counts gives a quick negative answer. Both inputs below use the same two distinct numbers, yet no sequence of reversals can exchange their multiplicities.

```python
from collections import Counter
print(Counter([1, 1, 2]) == Counter([2, 2, 1]))  # False
```

The swap argument gives a construction as well. Find the next required value somewhere in the unused suffix and reverse the block from the current position to that value. The finished prefix stays untouched.
