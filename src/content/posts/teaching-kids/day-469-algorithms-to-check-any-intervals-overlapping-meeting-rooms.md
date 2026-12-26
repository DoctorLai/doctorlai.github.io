---
slug: teaching-kids-day-469-algorithms-to-check-any-intervals-overlapping-meeting-rooms
title: "Algorithms to Check Any Intervals Overlapping (Meeting Rooms)"
description: "Can one person attend every meeting in a schedule?"
date: 2022-05-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Intervals, Meeting rooms, Overlap detection]
lesson:
  day: 469
  titleZh: "间隔重叠判断算法"
  seconds: 720
  youtube: "zuLS21-TWuk"
  bilibili: https://www.bilibili.com/video/BV1X34y1h7BF/
  xigua: https://www.ixigua.com/7097905072918495781
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-if-any-intervals-overlapping-meeting-rooms/
  leetcode: https://leetcode.com/problems/meeting-rooms/
  related: [533, 36, 178]
---

Can one person attend every meeting in a schedule?

Sort by start time. For meetings `[1, 4)` and `[4, 6)`, the first ends exactly when the second starts, so there is no overlap. Adding `[3, 5)` makes the schedule impossible.

Check whether the next start is strictly earlier than the preceding finish. A [closed-interval interpretation](/posts/teaching-kids-day-553-minimum-number-of-arrows-to-burst-balloons-greedy-algorithm) would change the equality case.

Test the same schedule before and after moving one meeting a minute earlier. Sorting is the only part here that needs more than [linear time](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity).

```python
from itertools import pairwise


def free(meetings):
    return all(a[1] <= b[0] for a, b in pairwise(sorted(meetings)))


print(free([(1, 4), (4, 6)]), free([(1, 4), (3, 6)]))  # True False
```

A meeting starting after the previous one ends is safe only if we have checked all earlier pairs on the way. Once an overlap is found, no later meeting can fix it, so the scan can stop.
