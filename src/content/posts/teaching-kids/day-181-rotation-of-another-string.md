---
slug: teaching-kids-day-181-rotation-of-another-string
title: "Rotation of Another String"
description: "Where does the cut go when we rotate a string?"
date: 2021-05-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, String rotation, Concatenation, Substring search]
lesson:
  day: 181
  titleZh: "判断两字符串是否是旋转相等"
  seconds: 602
  youtube: "UHYCeOXpu2w"
  bilibili: https://www.bilibili.com/video/BV1xy4y1g7pa/
  helloacm: https://helloacm.com/teaching-kids-programming-rotation-of-another-string/
  practice: https://leetcode.com/problems/rotate-string/
  related: [424, 250]
---

Where does the cut go when we rotate a string?

Cut `abcde` after `ab` and the result is `cdeab`. Put [two copies of the original](/posts/teaching-kids-day-244-concatenation-of-arrays) together and that rotation appears as a window starting at index 2.

Every possible cut gives one such window. Check the lengths first, since a shorter substring of the doubled word need not be a rotation.

For a nonempty word of length `n`, the first `n` starting positions in the doubled word cover every rotation. A match at position zero means we didn't need to rotate at all.

```python
def rotation(a, b):
    return len(a) == len(b) and b in a + a


print(rotation("abcde", "cdeab"), rotation("abcde", "bcd"))  # True False
```

Check equal lengths before searching the doubled word. The string `bc` occurs in `abcabc`, but rotating `abc` can never remove a letter.
