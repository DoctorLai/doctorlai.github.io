---
slug: teaching-kids-day-154-using-groupby-algorithm-to-compress-string
title: "Using GroupBy Algorithm to Compress String"
description: "A run is a sequence of equal characters with no interruption."
date: 2021-04-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Run-length encoding, itertools.groupby, Strings]
lesson:
  day: 154
  titleZh: "压缩字符串的GroupBy算法"
  seconds: 908
  youtube: "WmxNb7El3cw"
  bilibili: https://www.bilibili.com/video/BV12i4y1A7qR/
  helloacm: https://helloacm.com/teaching-kids-programming-using-groupby-algorithm-to-compress-string/
  practice: https://leetcode.com/problems/string-compression/
  related: [318, 136, 530]
---

A run is a sequence of equal characters with no interruption.

Reading `aaabbba` gives three runs: `a3`, `b3` and `a1`. The last a cannot be combined with the first three without losing where it appeared.

Use `groupby` to consume one run at a time. Decide whether a singleton needs a count and how to store counts larger than nine.

The count of a run is the number of items consumed from its iterator. Try twelve identical characters to check that a [two-digit count](/posts/teaching-kids-day-317-run-length-decoding-decompression-algorithm) stays intact.

```python
from itertools import groupby
runs = ((ch, len(list(group))) for ch, group in groupby("aaabbba"))
print("".join(f"{ch}{count}" for ch, count in runs))  # a3b3a1
```

The linked compression problem leaves a single letter alone. For `abb`, the output is `ab2`, while an encoding that always writes a count would give `a1b2`. Agree on the spelling before testing the length.
