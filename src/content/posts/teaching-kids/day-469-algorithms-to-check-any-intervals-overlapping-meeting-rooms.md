---
slug: teaching-kids-day-469-algorithms-to-check-any-intervals-overlapping-meeting-rooms
title: "Algorithms to Check Any Intervals Overlapping (Meeting Rooms)"
description: "Can one person attend every meeting in a schedule?"
date: 2022-05-14
tags: [Teaching Kids Programming, Sorting]
lesson:
  day: 469
  titleZh: "间隔重叠判断算法"
  seconds: 720
  youtube: "zuLS21-TWuk"
  bilibili: https://www.bilibili.com/video/BV1X34y1h7BF/
  xigua: https://www.ixigua.com/7097905072918495781
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-if-any-intervals-overlapping-meeting-rooms/
  leetcode: https://leetcode.com/problems/meeting-rooms/
---

Can one person attend every meeting in a schedule?

Sort by start time. For meetings `[1, 4)` and `[4, 6)`, the first ends exactly when the second starts, so there is no overlap. Adding `[3, 5)` makes the schedule impossible.

Check whether the next start is strictly earlier than the preceding finish. A closed-interval interpretation would change the equality case.
