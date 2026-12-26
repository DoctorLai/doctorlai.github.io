---
title: 'Code Is Becoming Cheaper: Is This the Best Era to Be a Software Engineer? Vibe Coded a Picture Cutter Web App'
description: Building a browser-only image splitter with AI made the first version quick. Deciding how it should handle a photo, and which features to leave out, still took engineering judgment.
date: 2026-12-12
updated: 2026-12-26
tags: [AI, Vibe Coding, Software Engineering, GitHub Pages, Open Source]
---

I wanted to take one photo and publish it as nine pictures on WeChat Moments. In the right order, the nine squares look like the original photo. I'd already written about [doing this with an iPhone shortcut](https://helloacm.com/split-a-photo-into-a-3x3-grid-with-iphone-shortcuts-build-install-share-and-recreate-it-in-python/). This time I wanted a tool I could open in a browser, without installing a shortcut or sending my photo to a website.

A few rounds of describing the job to an AI coding agent gave me a working [Cut Picture](https://doctorlai.github.io/cut-picture/). Getting from an idea to something I could try was quick. The more interesting part came once I had it in front of me: what would make this useful enough to keep, and where should I stop?

## What happens to the photo?

Drop a picture onto the page, or choose one from disk. Set the number of rows and columns independently: three of each for WeChat, or any grid up to 20 by 20. The preview labels each piece with its row and column. You can save one tile as a PNG or download the whole set in a ZIP.

<figure>

[![Cut Picture with two rows and three columns selected, six tile previews with individual download buttons, and a Download all as ZIP button.](../../images/cut-picture-open-source-tools.png)](/images/cut-picture-open-source-tools)

<figcaption>A 1,024 × 1,536 picture split into six tiles. The three columns are 341, 342 and 341 pixels wide.</figcaption>
</figure>

Those widths are a useful check on the result. If you divide 1,024 by three and round down to 341 for *every* column, the tiles will look fine in a thumbnail. Put them back together and you'll have only 1,023 pixels. The extra pixel in the middle tile belongs there. That's the sort of detail I want to be able to check for myself, whoever wrote the code. [One duplicated line](/posts/2026/apple-goto-fail) was enough to break Apple's TLS check.

GitHub Pages serves the app; the browser reads the file and produces the downloads. There's no image-processing server to pay for, no database, and no copy of somebody's photo for me to look after. The interface comes in 25 languages, has light and dark themes, and remembers preferences in the same browser. The [source code is on GitHub](https://github.com/doctorlai/cut-picture) under the MIT license.

## The feature I left out

Once I had the tiles, I was tempted to shuffle them and turn the page into a picture puzzle. The pieces were already there. It would have been easy to ask the agent for one more feature.

But imagine opening the app to prepare a WeChat post. You need your nine files in the right order. A control that deliberately scrambles them belongs to a different activity. A puzzle might make a nice project of its own; it didn't earn a place in this one. Saying no also means one less interaction to explain, translate and test.

## What gets cheaper, and what doesn't?

On earlier [side projects](/projects), the time it took to write the first version was often enough to put me off starting. Even if I finished it, would I have gone back and added 25 interface languages? Now I can ask an agent to work on translations, tests, documentation or a deployment workflow. One person can take on work that used to make more sense spread across a small team.

That changes [which skills I need](https://helloacm.com/when-ai-writes-the-code-what-skills-do-developers-still-need/). If the requirement just says “split a picture”, both a browser app and a service that uploads the original file could pass a demo. Choosing between them takes a conversation about privacy and running costs. [Checking the output](/posts/2026/2840-days-of-leetcode#ai-can-write-code-but-thinking-still-matters) still takes arithmetic. Neither question goes away when generating another implementation takes minutes.

Is this the best time to be a software engineer? For the part of me that keeps a list of tools I'd like to build, it's a good one. I can try an idea before deciding how much of my time it deserves. Other engineers have the same advantage, though, so faster coding needn't mean a shorter working day. For this project my measure of success is simpler: someone can open a page, get the pieces they need, and leave with their photo still on their own device.

---

_Adapted from the original article. Text and screenshot: [HelloACM](https://helloacm.com/about/), [CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/)._

_This post was first published on [helloacm.com](https://helloacm.com/code-is-becoming-cheaper-is-this-the-best-era-to-be-a-software-engineer-vibe-coded-a-picture-cutter-web-app/) and [代码不值钱：又又开源了一个小工具/图片分割](https://justyy.com/archives/73121)._
