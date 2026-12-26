---
slug: teaching-kids-day-26-introduction-to-object-oriented-programming-oop
title: "Introduction to Object Oriented Programming (OOP)"
description: "What belongs inside an object, and what should a caller be allowed to change?"
date: 2020-12-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Object-oriented programming, Classes, Encapsulation]
lesson:
  day: 26
  titleZh: "面向对象编程简介 OOP"
  seconds: 554
  youtube: "9K1HLlau8zI"
  bilibili: https://www.bilibili.com/video/BV1jV411h7Ed/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-object-oriented-programming/
  practice: https://leetcode.com/problems/design-parking-system/
  related: [429, 299]
---

What belongs inside an object, and what should a caller be allowed to change?

Give a parking space counter a capacity of two. The first two calls to `park()` can reduce the remaining capacity, but a third must return failure without making the count negative.

Construct a second counter and park a car there. If both counters change, check whether the state belongs to the class or to each instance.

Each call to the constructor creates a fresh counter. Notice how the second car park still has a space after the first one fills up.

```python
class CarPark:
    def __init__(self, spaces):
        self.free = spaces

    def park(self):
        if not self.free:
            return False
        self.free -= 1
        return True


a, b = CarPark(1), CarPark(1)
print(a.park(), a.park(), b.free)  # True False 1
```

For three sizes of parking space, keep three counts inside one car park. A failed attempt to park a large car should leave every count unchanged. Check that a small car can still park afterwards.
