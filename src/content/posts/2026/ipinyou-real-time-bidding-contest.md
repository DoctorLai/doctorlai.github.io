---
title: 'Just Here for the Soy Sauce: Coming 22nd in a Real-Time Bidding Contest'
description: How do you decide what an ad is worth while the web page is still loading? In 2013 I entered iPinYou's contest to write an algorithm for it, and came 22nd in season two.
date: 2026-12-24
updated: 2026-12-26
tags: [Real-Time Bidding, Google AdSense, Algorithms, Machine Learning, Python]
---

In 2013 I entered an algorithm contest with a grand prize of 1,000,000 yuan, about $160,000 at the time. I named my team **dr赖过来打酱油**, roughly “Dr Lai's just here for the soy sauce”. Popping out for soy sauce (打酱油) is Chinese internet slang for just passing by.

The contest was run by iPinYou (品友互动), an ad-tech company in Beijing. The task was **real-time bidding** (RTB): write an algorithm that decides how much to pay for an ad while the web page is still loading.

There were three seasons and I entered them all. I made the final rankings twice: [30th in season one](/images/ipinyou-contest/season-one), then 22nd in season two.

[![iPinYou's season-two rankings, with a red arrow beside dr 赖过来打酱油 in 22nd place with 980 points.](../../images/ipinyou-contest/season-two.jpg)](/images/ipinyou-contest/season-two)

That's 22nd out of [30 teams](https://web.archive.org/web/20160801075027/http://contest.ipinyou.com/session-two-offline-leaderboard.html), with 980 points to the leaders' 2,208.

## An auction while the page loads

Take a 336 × 280 ad slot on one of my blogs. In 2014, AdSense let me open it up to other ad networks, and iPinYou was on the list.

[![The Ad networks page in AdSense, with iPinYou and iPinYou Mobile both allowed.](../../images/ipinyou-contest/adsense-ad-networks.jpg)](/images/ipinyou-contest/adsense-ad-networks)

When you open the page, an ad exchange auctions off that one view. The bidders are demand-side platforms (DSPs), which buy ads on behalf of advertisers. They're told the page's address, which browser you're using and a few other details. In 2013, Google's exchange gave them 100 milliseconds to reply. Any slower and you'd be left waiting for the ad. I explained [who's who in these auctions](/posts/2026/why-keep-blogging-in-the-ai-era#teaching-my-kids-about-internet-advertising-and-rtb) in an earlier post.

At the time, the highest bidder won but paid [the second-highest price](https://en.wikipedia.org/wiki/Vickrey_auction), a bit like eBay. AdSense [moved to first-price auctions](https://blog.google/products/adsense/our-move-to-a-first-price-auction/) in 2021, so winners now pay what they bid.

Why go to all that trouble for one ad? Because showing a sports car to someone's granny is probably a waste of money. A good algorithm spots who's likely to click and saves its budget for them.

## One function to write

iPinYou gave us [logs of real auctions](https://contest.ipinyou.com/) to learn from and kept some back to test us on. Every team had the same budget. If your algorithm bid more than the price in the log, it won that ad and paid the logged price. You scored a point for each click, plus a bonus if the person went on to do what the advertiser wanted, such as buying something. That was the offline stage. The top few teams then went on to bid for live ads.

It all came down to one function, `getBidPrice`. This is from [iPinYou's sample code](https://web.archive.org/web/20131010110659/http://contest.ipinyou.com/submission_python.shtml):

```python
def getCTR(self, bidRequest):
    ctr = random.random()
    return ctr

def getBidPrice(self, bidRequest):
    bidPrice = -1
    ctr = self.getCTR(bidRequest)
    if ctr > self.baseCTR:
        bidPrice = 300 * ctr
    return bidPrice
```

`getCTR` is meant to predict the click-through rate, the chance that this person will click on this ad. In the season-two logs, that was less than 1 in 1,000. The sample just picks a random number between 0 and 1. With `baseCTR` set to 0.002, it bids on about 99.8% of the ads, at random prices up to 300.

Random bids have one thing going for them: they can't overfit, because they ignore the data completely. When I first wrote about the contest in 2014, I said they don't do too badly, either. That depends on the budget. Researchers from UCL and iPinYou [tested random bidding on the contest data](https://arxiv.org/abs/1407.7073) the same year. On the season-two ads, with half of the original budget, random bids scored 60% as much as bids based on predicted clicks. With 1/32 of it, they managed only 9%.

To predict a click, you might look at the day of the week, the browser and whether the ad is at the top of the page. [Naive Bayes](/posts/teaching-kids-day-304-introduction-to-probability-and-naive-bayes-theorem-math) is a simple way to turn all that into a probability. Sadly, I didn't know much about machine learning back then. I got round to naive Bayes in 2017, for [a rock-paper-scissors bot that was also playing at random](https://helloacm.com/applying-naive-bayes-algorithm-in-rock-scissor-paper-game/).

I've since written a longer article on HelloACM, [Real-Time Bidding (RTB) Algorithms Explained](https://helloacm.com/real-time-bidding-rtb-algorithms-explained-my-experience-in-the-ipinyou-algorithm-competition/). It shows a simple way to turn a predicted click-through rate into a bid, and compares spending the budget with the [knapsack problem](/posts/teaching-kids-day-372-0-1-knapsack-problem-via-top-down-dynamic-programming-algorithm).

## It's official

iPinYou later confirmed my result in [a letter](/images/ipinyou-contest/letter), complete with a red company seal.

[![Letter from iPinYou certifying that I came 22nd in season two offline of its Global RTB Bidding Algorithm Competition, with a round red company seal at the bottom.](../../images/ipinyou-contest/letter.jpg)](/images/ipinyou-contest/letter)

I'm on the other side of these auctions too, because my blogs sell the ad space. In November 2026 they [earned me $10](/posts/2026/why-keep-blogging-in-the-ai-era). That should cover the soy sauce.

_Adapted from my Chinese post [广告实时竞价算法 (Real Time Bidding) 比赛 – 简介](https://justyy.com/archives/697), first published on 31 October 2014. Text and screenshots: [JustYY.com](https://justyy.com/about), [CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/). Sample code: iPinYou._
