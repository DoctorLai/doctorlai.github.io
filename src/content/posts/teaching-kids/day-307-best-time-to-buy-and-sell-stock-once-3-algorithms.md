---
slug: teaching-kids-day-307-best-time-to-buy-and-sell-stock-once-3-algorithms
title: "Best Time to Buy and Sell Stock Once (3 Algorithms)"
description: "The best buying price must come before the selling price."
date: 2021-10-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Stock prices, Maximum profit, Running minimum]
lesson:
  day: 307
  titleZh: "买卖股票的最佳时机(只能买卖各一次)-三种算法"
  seconds: 1498
  youtube: "sS1f2p1fJ8k"
  bilibili: https://www.bilibili.com/video/BV1KR4y1J7yZ/
  xigua: https://www.ixigua.com/7019831535108882975
  helloacm: https://helloacm.com/teaching-kids-programming-best-time-to-buy-and-sell-stock-buy-and-sell-once-three-algorithms/
  leetcode: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
  related: [305, 597]
---

The best buying price must come before the selling price.

In `[7, 1, 5, 3, 6, 4]`, remember the [lowest price seen so far](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python). At 6 the earlier 1 offers a gain of 5. The initial 7 cannot be used as a selling price for that purchase.

Compare testing every pair with keeping just a minimum and a best gain. A falling sequence should allow no trade.

Calculate the possible gain before updating the minimum, so every candidate sale uses a price from an earlier day. Starting at zero lets us decline a losing trade.

```python
prices = [7, 1, 5, 3, 6, 4]
low, gain = prices[0], 0
for price in prices[1:]:
    gain = max(gain, price - low)
    low = min(low, price)
print(gain)  # 5
```

Reverse the order of two prices, 3 and 8. The difference in magnitude is still 5, but a purchase at 8 followed by a sale at 3 loses money. Sorting the input would hide that distinction.
