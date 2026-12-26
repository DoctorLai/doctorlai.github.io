---
slug: teaching-kids-day-611-algorithms-to-count-houses-in-a-circular-street-with-restrictions-at-least-one-door-open
title: "Algorithms to Count Houses in a Circular Street (with Restrictions - At Least One Door Open)"
description: "How can we mark a circular street if we can close doors but cannot open them?"
date: 2023-07-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Circular traversal, State marking, Restricted operations]
lesson:
  day: 611
  titleZh: "算法设计: 环形街道上房屋数(有限制/至少一扇门打开)"
  seconds: 878
  youtube: "eIv1lpqSxFg"
  bilibili: https://www.bilibili.com/video/BV1qu41157tg/
  xigua: https://www.ixigua.com/7255777344596476451
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-count-houses-in-a-circular-street-with-restrictions-at-least-one-door-open/
  leetcode: https://leetcode.com/problems/count-houses-in-a-circular-street-ii/
  related: [606]
---

How can we mark a circular street if we can close doors but cannot open them?

Find an open door and leave it open. Starting there, move forward `k` times, closing any open door reached and remembering the step number of the last closure.

The starting door is the last open door reached on the first lap. After that every door is closed, so the last recorded step equals the street length.

For a street of four houses, let the starting door and the door two steps ahead be open. We close doors at steps two and four. Even if the upper bound is seven, the last closure still gives the true length, four.

Why record the last closure instead of counting closures? A long street can start with only one door open. Closing that door tells us the lap length through the step counter, even though the closure count is just one.
