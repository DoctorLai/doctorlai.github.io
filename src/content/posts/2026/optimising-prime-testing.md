---
title: 'Is 1,000,003 Prime? Trial Division with 6k ± 1'
description: How a Python primality test can get the same answer with 334 remainder checks instead of 1,000,001, and why 49 is a useful test case.
date: 2026-12-15
updated: 2026-12-26
tags: [Algorithms, Number Theory, Prime Numbers, Python, Competitive Programming, LeetCode, Teaching]
---

Yes, **1,000,003 is prime**. That makes it a useful example for counting how much work a primality test does. If I try dividing by every integer from 2 to 1,000,002, I never find a divisor that lets me stop early.

[![Python code for trial division beside O(N) → O(√N) and 6k ± 1, with the primes 2, 3, 5, 7, 11 and 13 along a spiral.](../../images/optimising-prime-testing.png)](/images/optimising-prime-testing)

## Why I test 49 first

If `n` is composite, we can write `n = a × b` with `1 < a ≤ b`. Then `a² ≤ n`, so the smaller factor is at most √n. We can stop there, but we have to **include** the square root. Stop at 6 when testing 49 and we miss its only non-trivial factor: 7.

Next, test 2 and 3 separately. That rules out all even divisors and all multiples of 3. In each block of six integers, only two candidates remain: **6k − 1** and **6k + 1**. They come in pairs: (5, 7), (11, 13), (17, 19), and so on.

Here's the second reason I like 49. It's `6 × 8 + 1`, but it's also `7 × 7`. The rule tells us which divisors to **try**, not which numbers are prime.

## The Python test

`isqrt(n)` gives [the exact integer part of √n](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root). Python's `range` excludes its upper bound, so I add one. The check on `d + 2` keeps the second member of the last pair within the limit.

```python
from math import isqrt


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    if n % 3 == 0:
        return n == 3

    limit = isqrt(n)
    for d in range(5, limit + 1, 6):
        if n % d == 0 or (d + 2 <= limit and n % (d + 2) == 0):
            return False
    return True
```

## Counting the divisions

For 1,000,003, the integer square root is 1,000. The last pair we try is (995, 997). That's 166 pairs, plus the initial checks for 2 and 3.

| Divisors tried | Remainder operations |
| --- | ---: |
| Every integer from 2 to 1,000,002 | 1,000,001 |
| Every integer from 2 to 1,000 | 999 |
| 2, then odd numbers up to 1,000 | 500 |
| 2 and 3, then 6k ± 1 up to 1,000 | 334 |

The square-root bound cuts the worst-case number of divisions from **[O(n) to O(√n)](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity)**. Skipping multiples of 2 and 3 reduces the constant factor. The table counts `%` operations, not elapsed time.

This is a small example of *[wheel factorisation](https://en.wikipedia.org/wiki/Wheel_factorization)*. If we also check 5 up front, only eight candidates out of every 30 remain. For lots of queries below a known limit, I'd build a [Sieve of Eratosthenes](/posts/teaching-kids-day-146-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms) instead. For a single very large integer, I'd consider [Miller–Rabin](https://en.wikipedia.org/wiki/Miller%E2%80%93Rabin_primality_test).

## Teaching Kids Programming: Day 774

On 13 December 2026, the kids and I worked through [LeetCode 3770: Largest Prime from Consecutive Prime Sum](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/). We added consecutive primes starting at 2 and tested each running sum for primality. For `n = 20`, the largest prime sum is `2 + 3 + 5 + 7 = 17`. Adding the next prime, 11, gives 28, which exceeds the limit.

[![Whiteboard labelled Day 774 and LC-3770, with 6k + 1 and 6k + 5 circled and the other four cases crossed out in red.](../../images/teaching-kids-programming-day-774.jpg)](/images/teaching-kids-programming-day-774)

On the left of the board, we crossed out the forms divisible by 2 or 3. That left `6k + 1` and `6k + 5`. The second is one less than the next multiple of six: `6k + 5 = 6(k + 1) − 1`. That's where the **6k ± 1** in trial division comes from.

As of 16 December 2026, the latest episode in my [Teaching Kids Programming playlist on YouTube](https://www.youtube.com/watch?v=uMD-9jdqxOA&list=PL0tRUxz8YTPSnMC2Rc17zE8DcQcyOlc4A) was [Day 711, on the halting problem](https://www.youtube.com/watch?v=le6cyVQzXfg). We recorded that lesson on 22 June 2025, so [my uploads were 63 episodes (about 18 months) behind schedule](/posts/2026/day-774-on-the-whiteboard-day-711-on-youtube).

_Adapted from the original articles. Text, code and illustration: [HelloACM](https://helloacm.com/about/), [CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/)._

_This post was first published on [helloacm.com](https://helloacm.com/optimising-prime-number-testing-from-on-to-o%e2%88%9an-and-beyond-with-6k%c2%b11-trial-division/) and [从 O(N) 到 O(√N)：质数判断算法（Trial Division）的三步优化](https://justyy.com/archives/73184)._
