---
slug: teaching-kids-day-278-compute-the-dot-product-using-zip-function-in-python
title: "Compute the Dot Product using Zip Function in Python"
description: "A dot product multiplies corresponding entries before adding the products."
date: 2021-09-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Dot product, Vectors, zip]
lesson:
  day: 278
  titleZh: "在Python中使用Zip函数计算点积"
  seconds: 545
  youtube: "XGRWcQkHKKM"
  bilibili: https://www.bilibili.com/video/BV1QM4y137eX/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-dot-product-using-zip-function-in-python/
  practice: https://leetcode.com/problems/dot-product-of-two-sparse-vectors/
  related: [59, 279]
---

A dot product multiplies corresponding entries before adding the products.

For vectors `[2, 3, 4]` and `[5, 0, -1]`, the products are 10, 0 and -4. Their sum is 6. Python's `zip` provides the pairs directly.

Ordinary `zip` stops at the shorter input. Try `zip(a, b, strict=True)` if unequal dimensions should be reported instead of silently ignored.

The products can be [generated one at a time](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator). In Python 3.10 and later the strict check runs as `sum` consumes the pairs.

```python
a, b = [2, 3, 4], [5, 0, -1]
print(sum(x * y for x, y in zip(a, b, strict=True)))  # 6
```

In a sparse vector, every missing entry stands for zero. If the first vector has nonzero entries at positions 2 and 8 and the second at 3 and 8, only position 8 can affect the dot product.
