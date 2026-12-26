---
slug: teaching-kids-day-293-number-of-unique-email-addresses
title: "Number of Unique Email Addresses"
description: "Two differently written email addresses can belong to the same mailbox under the puzzle's rules."
date: 2021-09-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Email addresses, Normalization, Hash sets]
lesson:
  day: 293
  titleZh: "唯一电子邮件数"
  seconds: 886
  youtube: "97uFGTg-0QU"
  bilibili: https://www.bilibili.com/video/BV1rQ4y1Q7C7/
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-unique-email-addresses/
  leetcode: https://leetcode.com/problems/unique-email-addresses/
  related: [6, 609]
---

Two differently written email addresses can belong to the same mailbox under the puzzle's rules.

For `a.b+shop@example.com`, [split at the at-sign](/posts/teaching-kids-day-351-algorithm-to-truncate-sentence-via-split-function). Discard the local suffix beginning with plus and [remove dots](/posts/teaching-kids-day-157-remove-vowels-from-a-string) from what remains. The result is `ab@example.com`.

Do not strip dots from the domain. Put normalised addresses in a set, and remember these are exercise rules rather than universal email behaviour.

Splitting once on the plus sign keeps the local part unchanged when there is no suffix. The domain never goes through that replacement step.

```python
address = "a.b+shop@example.com"
local, domain = address.split("@")
name = local.split("+", 1)[0].replace(".", "")
print(name + "@" + domain)  # ab@example.com
```

These are rules for a particular puzzle. In `a@b.co` and `a@bco` the dot is to the right of the at-sign, so deleting it would merge two addresses that should remain separate.
