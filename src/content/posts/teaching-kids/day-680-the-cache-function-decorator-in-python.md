---
slug: teaching-kids-day-680-the-cache-function-decorator-in-python
title: "The @cache Function Decorator in Python"
description: "What work does Python's @cache decorator save?"
date: 2024-05-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Decorators, Memoization, functools.cache]
lesson:
  day: 680
  titleZh: "Python 中的 @cache 缓存函数装饰器"
  seconds: 1214
  youtube: "2KrKhWUy8ZQ"
  bilibili: https://www.bilibili.com/video/BV1gS411K7Rx/
  xigua: https://www.ixigua.com/7375583859263406631
  weibo: https://weibo.com/1858482220/Oh4mZoYko
  helloacm: https://helloacm.com/teaching-kids-programming-the-cache-function-decorator-in-python/
  leetcode: https://leetcode.com/problems/fibonacci-number/
  related: [98, 3]
---

What work does Python's `@cache` decorator save?

A recursive Fibonacci calculation asks for the same arguments through many branches. Decorate the function and the first completed call for each argument supplies the result for later calls with that argument.

Count executions inside the function body before and after a second call. Cached arguments must be [hashable](/posts/teaching-kids-day-298-introduction-to-hash-function), and the answer should not depend on changing state outside the arguments.

A cache hit means the stored answer was used instead of calling the body again. Python can tell us how many hits and misses occurred without adding our own counter.

```python
from functools import cache


@cache
def square(n):
    return n * n


values = [square(n) for n in (3, 4, 3)]
stats = square.cache_info()
print(values, stats.hits, stats.misses)  # [9, 16, 9] 1 2
```

A cache key must describe everything the answer depends on. If a function also reads a changing global price, two calls with the same argument could require different results. Passing the price explicitly keeps those calls distinct.
