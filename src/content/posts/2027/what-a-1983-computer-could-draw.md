---
title: What a 1983 Computer Could Draw
description: How five short rules turn dots into fractals, ripples and a gingerbread man. Run my Sierpinski triangle program in a BBC Micro emulator.
date: 2027-01-02
tags: [BASIC, Retrocomputing, Computer Graphics, Fractals, Maths, Algorithms]
---

Which line of this program tells the computer to leave a big hole in the middle of the triangle?

[![Five lines of green BASIC above a blue triangle with a large triangular gap in the middle and smaller gaps in each corner.](../../images/basic-graphics/sierpinski-triangle.png)](/images/basic-graphics/sierpinski-triangle)

That's the question I'd put to the boys. In [NaNfinite's Facebook reel](https://www.facebook.com/reel/1485900413514368), each of the five patterns comes with five lines of BASIC. Think of them as sketches. The first one, for instance, assumes the computer already knows where the three corners are.

## The Sierpinski triangle

Start at any corner of a triangle. Choose one of the three corners at random, move halfway towards it and plot a dot. Repeat from the new position. You're allowed to pick the same corner twice. This is called the **chaos game**.

Suppose you pick the top corner. Wherever you were in the triangle, you're now in the little triangle at the top. Pick the bottom left corner and you'll land in the little triangle at the bottom left. The same goes for the bottom right.

**No line tells the computer to leave a hole.** None of the three moves can land inside the upside-down triangle in the middle. The last two choices narrow things down to one of nine even smaller triangles, leaving three more holes.

You can get the same pattern without a single random number. Take [Pascal's triangle](/posts/teaching-kids-day-52-pascal-triangle-algorithms-and-applications), colour in the odd numbers and leave the even ones blank.

### Try it on a BBC Micro

Here's my complete version in BBC BASIC. [Run it in the Owlet BBC Micro emulator](https://bbcmic.ro/#%7B%22v%22%3A3%2C%22program%22%3A%2210%20MODE%200%5Cn20%20DIM%20X%283%29%2CY%283%29%5Cn30%20X%281%29%3D80%3AY%281%29%3D32%5Cn40%20X%282%29%3D1200%3AY%282%29%3D32%5Cn50%20X%283%29%3D640%3AY%283%29%3D992%5Cn60%20U%3DX%281%29%3AV%3DY%281%29%5Cn70%20K%3DRND%283%29%5Cn80%20U%3D%28U%2BX%28K%29%29%2F2%5Cn90%20V%3D%28V%2BY%28K%29%29%2F2%5Cn100%20PLOT%2069%2CU%2CV%5Cn110%20GOTO%2070%22%7D) and give it a little time. The first few dots don't look very promising!

```text
10 MODE 0
20 DIM X(3),Y(3)
30 X(1)=80:Y(1)=32
40 X(2)=1200:Y(2)=32
50 X(3)=640:Y(3)=992
60 U=X(1):V=Y(1)
70 K=RND(3)
80 U=(U+X(K))/2
90 V=(V+Y(K))/2
100 PLOT 69,U,V
110 GOTO 70
```

Lines 30 to 50 give the computer the three corners. `RND(3)` picks 1, 2 or 3. Lines 80 and 90 average the two pairs of coordinates, and `PLOT 69` puts a single dot on the screen.

Try changing line 70 to `70 K=RND(2)`. Before you run it again, can you predict which edge will be left? The clue is in lines 30 and 40: both corners have the same `Y` coordinate.

## The Barnsley fern

[![Green BASIC text above a turquoise fern with a thin stem and rows of smaller fronds curving to the right.](../../images/basic-graphics/barnsley-fern.png)](/images/basic-graphics/barnsley-fern)

When I [drew a tree with the boys in Python](/posts/teaching-kids-day-420-draw-a-tree-in-python-using-turtle-graphics-recursion), we drew the trunk first, then used recursion to draw a smaller tree at the end of each branch.

The Barnsley fern grows in quite a different order. Like the triangle, it uses the last dot to work out where to put the next one. This time there are [four rules](https://mathworld.wolfram.com/BarnsleysFern.html) to choose from. One squashes the fern down to a thin stem. One makes a slightly smaller copy, turns it a little and shifts it upwards. The other two make smaller copies on either side.

The screenshot calls the rules `A`, `B`, `C` and `D` without showing the transformations themselves. In the usual version, the stem gets 1% of the moves and the two side branches get 7% each. That leaves **85%** for the upward move. That's why the first two cut-offs are 0.01 and 0.86.

## The Hopalong attractor

[![A BASIC loop above a green and blue ring of dots with seven dark openings around a smaller central hole.](../../images/basic-graphics/hopalong-attractor.png)](/images/basic-graphics/hopalong-attractor)

Where's the call to `RND`? There isn't one. Once you've chosen the constants `A`, `B` and `C` and the starting point, every jump is fixed.

My favourite detail here is the temporary variable `N`. Line 20 works out the next value of `X`, but line 30 still needs the **old** value of `X` to calculate `Y`:

```text
20 N=Y-SGN(X)*SQR(ABS(B*X-C))
30 Y=A-X:X=N
```

Swap the two assignments in line 30 and you've written a different program.

There's a small distinction in the title of the reel that I like. It's what a 1983 computer *could* draw. A. K. Dewdney wrote about Barry Martin's Hopalong in [the September 1986 issue of *Scientific American*](https://www.scientificamerican.com/article/computer-recreations-1986-09/).

## A rippling wave surface

[![BASIC code above rows of coloured dots that trace a rippling surface, from red at the back through purple to blue at the front.](../../images/basic-graphics/wave-surface.png)](/images/basic-graphics/wave-surface)

Here the computer goes back to doing something very orderly. It counts from −100 to 100, draws a row, adds 5 to `Z` and starts the next row.

Imagine dropping a pebble into a pond. Two points the same distance from the splash should be at the same height. That's why line 20 works out the distance from the centre, `R = SQR(X*X + Z*Z)`.

The cosine gives us the peaks and troughs. Multiplying by `EXP(-R/90)` makes them smaller as we get further from the centre. The little `+Z/2` in line 40 shifts each row on the screen so we can see one behind the other.

## The Gingerbreadman map

[![Five lines of BASIC above a blue and green field of dots with a dark, gingerbread-shaped figure in the centre.](../../images/basic-graphics/gingerbreadman-map.png)](/images/basic-graphics/gingerbreadman-map)

This one is short enough to try with a pencil. The next point is `(1 − y + |x|, x)`. As in Hopalong, both calculations use the old coordinates.

Look at the first line. Why start at `X = −0.1`? Why not make life easier and start at `(0, 0)`?

Let's try it.

```text
(0, 0) → (1, 0) → (2, 1) → (2, 2)
       → (1, 2) → (0, 1) → (0, 0)
```

We're back where we started. Leave that program running all night and in the morning you'll still have just **six dots**.

Then I tried the starting point in the reel. To keep the arithmetic exact, I measured everything in tenths. That changes the starting point to `(−1, 0)` and the rule to `(10 − y + |x|, x)`. This time it took **126 steps** to get back to the start.

I ran the original rule again in Python, using ordinary floating-point numbers. After 126 steps, `x` was `−0.09999999995119646` and `y` was just below zero. You wouldn't see the difference on the screen, but the next jump starts from a slightly different point. In 50,000 steps I didn't get an exact repeat.

I'd still give the boys the six dots first and see how long it takes them to suspect line 10.

---

_Source of all five screenshots: [What a 1983 computer could draw, by NaNfinite on Facebook](https://www.facebook.com/reel/1485900413514368)._
