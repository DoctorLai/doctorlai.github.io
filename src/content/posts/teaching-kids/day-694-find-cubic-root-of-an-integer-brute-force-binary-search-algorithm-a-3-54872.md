---
slug: teaching-kids-day-694-find-cubic-root-of-an-integer-brute-force-binary-search-algorithm-a-3-54872
title: "Find Cubic Root of an Integer (Brute Force, Binary Search Algorithm) - a^3=54872"
description: "Which integer has a cube of 54,872?"
date: 2024-07-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Integer cube root, Perfect cubes, Brute force]
lesson:
  day: 694
  titleZh: "查找整数的立方根(穷举搜索/二分查找算法, a^3=54872)"
  seconds: 1450
  youtube: "j7cKUxhb0wk"
  bilibili: https://www.bilibili.com/video/BV12et9e4Eh4/
  xigua: https://www.ixigua.com/7416394592708198962
  weibo: https://weibo.com/1858482220/OxzCrssGK
  helloacm: https://helloacm.com/teaching-kids-programming-find-cubic-root-of-an-integer-brute-force-binary-search-algorithm-a354872/
  practice: https://leetcode.com/problems/sqrtx/
  related: [701, 49, 89]
---

Which integer has a cube of 54,872?

The answer lies between 30 and 40 because their cubes are 27,000 and 64,000. Compare the cube of each midpoint with the target to [discard one side of the range](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm). At 38, `38 × 38 × 38 = 54,872`.

Try 54,873. An integer search needs a way to report that no exact cube was found.

For a positive target, each larger integer has a larger cube. On a miss, discarding the midpoint as well as the wrong half prevents the search from getting [stuck between two candidates](/posts/teaching-kids-day-56-binary-search-algorithm-to-find-first-bad-version).

```python
def cube_root(n):
    low, high = 0, n
    while low <= high:
        mid = (low + high) // 2
        cube = mid ** 3
        if cube == n:
            return mid
        if cube < n:
            low = mid + 1
        else:
            high = mid - 1
    return None


print(cube_root(54872), cube_root(54873))  # 38 None
```

For a rounded-down cube root, a failed equality is still useful. Since `38³ = 54872` and `39³ = 59319`, every integer from 54872 through 59318 has the same floor cube root, 38.
