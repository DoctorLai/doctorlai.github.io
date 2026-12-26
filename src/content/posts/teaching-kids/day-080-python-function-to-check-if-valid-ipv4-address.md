---
slug: teaching-kids-day-80-python-function-to-check-if-valid-ipv4-address
title: "Python Function to Check If Valid IPv4 Address"
description: "An IPv4 address must pass both a shape test and a number test."
date: 2021-02-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, IPv4, Input validation, Python]
lesson:
  day: 80
  titleZh: "IPv4地址字符串验证算法"
  seconds: 829
  youtube: "fREvOGVmZ0I"
  bilibili: https://www.bilibili.com/video/BV1CK4y1D7do/
  helloacm: https://helloacm.com/teaching-kids-programming-python-function-to-check-if-valid-ipv4-address/
  practice: https://leetcode.com/problems/validate-ip-address/
  related: [431]
---

An IPv4 address must pass both a shape test and a number test.

Split `192.168.0.7` on the dots. Each of the four fields must contain one to three [ASCII digits](/posts/teaching-kids-day-72-introduction-to-ascii) and represent a value from 0 to 255. A single zero is fine; a leading zero in `07` is not.

Try a trailing dot, an empty field and 256. Converting to integers too early loses useful evidence.

The standard library can check the examples after we have made our own predictions. Catching just the address error distinguishes a rejected spelling from an unrelated programming error.

```python
from ipaddress import IPv4Address, AddressValueError


def valid(text):
    try:
        IPv4Address(text)
    except AddressValueError:
        return False
    return True


print(valid("192.168.0.7"), valid("192.168.0.07"))  # True False
```

A dot tells us where a field ends, even when the field is empty. In `1..2.3` the split gives four pieces, so counting the pieces alone would let an invalid address through.
