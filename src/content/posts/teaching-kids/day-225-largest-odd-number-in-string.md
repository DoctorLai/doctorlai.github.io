---
slug: teaching-kids-day-225-largest-odd-number-in-string
title: "Largest Odd Number in String"
description: "For a decimal integer to be odd, only its last digit has to be odd."
date: 2021-07-02
tags: [Teaching Kids Programming, Strings]
lesson:
  day: 225
  titleZh: "字符串中的最大奇数"
  seconds: 441
  youtube: "Pj27YtuFltw"
  bilibili: https://www.bilibili.com/video/BV1yo4y1Q77H/
  helloacm: https://helloacm.com/teaching-kids-programming-largest-odd-number-in-string/
  leetcode: https://leetcode.com/problems/largest-odd-number-in-string/
---

For a decimal integer to be odd, only its last digit has to be odd.

Scan `4205360` from the right. Skip the last 0 and 6, then stop at 3. Keeping everything through that position gives `42053`.

Cutting more from the left cannot improve this positive number. If the scan never encounters an odd digit, there is no nonempty odd substring.

We can slice directly after the final odd digit. Searching from the end means we only inspect the unwanted suffix and one useful digit.

```python
def odd_prefix(s):
    for i in range(len(s) - 1, -1, -1):
        if int(s[i]) % 2:
            return s[:i + 1]
    return ""


print(odd_prefix("4205360"))  # 42053
```
