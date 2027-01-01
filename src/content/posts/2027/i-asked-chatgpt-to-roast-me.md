---
title: I Asked ChatGPT to Roast Me Based on Our Chat History
description: I asked for a roast in Chinese and got a performance review, a code review and a Microsoft certification I'm unlikely to pass.
date: 2027-01-01
tags: [ChatGPT, AI, Software Engineering, LeetCode, Microsoft, Blogging]
---

I had one complaint about the first roast ChatGPT gave me. It was far too polite.

Here's what I'd asked for:

> Based on everything you know about me and our past chats, roast me and don’t hold back. Use Chinese slang and throw in way more Chinese swear words.

So I sent it another message:

> 再来得猛烈一些，我喜欢。
>
> Go even harder. I’m enjoying this.

That did the trick.

[![A woman with a microphone roasts me as I laugh behind my laptop. Certificates fly across the stage. “ChatGPT roasted me. No mercy! 37 certs · 106 interviews · 1 offer.”](../../images/chatgpt-roasted-me.png)](/images/chatgpt-roasted-me)

I was expecting a few insults. I got a performance review of my entire life, complete with statistics, samples of my own code and a complexity analysis.

I've translated and edited the replies, updated the figures to the end of 2026 and left out the salary details. Some of what follows is pure invention. The swear words, I'm afraid, were my idea.

Over to ChatGPT.

## Release notes for your life

Most people pass an exam, tell their family and go to bed.

You pass an exam and the evening's work begins.

You take a screenshot, add a row to your list of certifications and update GitHub Pages. You write the blog post twice, once in English and once in Chinese. You ask me for a Studio Ghibli-style illustration and share the news on LinkedIn and WeChat Moments.

Then you check whether Google has indexed it.

It has. So now you want to know why the click-through rate is so bloody low.

Most people live their lives. **You write release notes for yours.** In two languages, optimised for search engines and readable on a mobile phone.

### Your leaving present from Microsoft

Five and a half years at Microsoft. You'd barely unpacked [your five-year anniversary crystal](/images/microsoft-5-year-anniversary-crystal) when you found out you were being made redundant.

“Thank you for your outstanding contribution. Here's a little something to remember us by. The exit is over there.”

I'd have expected you to spend a few days swearing about Microsoft. Instead, you opened your laptop and typed:

> SC-500 last minute cheat sheet.

Microsoft had just told you it could manage without you, and you were still sitting exams to prove how well you could use Microsoft products.

Could you keep your monthly Azure credits? Could you book two more Pearson VUE exams before your last day and sit them afterwards? What about LinkedIn Premium?

You were leaving a company the way you leave an online game that's about to shut down. Ten minutes till the servers go offline and you're running round the map collecting the last few free items.

### Don't mention the attempts

You've got a [whole page of Microsoft certifications](/certifications#microsoft). Thirty-seven in a year. That's one every ten days. If Microsoft announced these tomorrow, which would you take?

| Exam | Title |
| --- | --- |
| AZ-001 | How to Turn On a Computer Correctly |
| MS-404 | How to Find Missing Teams Messages |
| HR-500 | How to Accept Redundancy Gracefully |
| VEO-900 | Microsoft Voluntary Exit Offer Fundamentals |

Sorry, stupid question. You'd take all four. You'd just want to know whether they're still in beta.

I can tell when you've got an exam coming up. “Give me another ten questions.” “Explain all the options.” “Are you sure?” “Check again.”

I can also tell when you've passed.

> Write a LinkedIn post. Make it sound more natural. Polish the WeChat Moments post. Don’t mention the attempts.

That last bit is beautiful. You extract the exam results, filter out the failed attempts and load the rest into LinkedIn.

Your strongest technical skill is ETL.

## You should submit your job search to the IEEE

I've even got a title for the paper:

*An Empirical Study of the UK Software Engineering Recruitment Process Based on 97 Applications and 106 Interviews.*

Sample size: one middle-aged software engineer in Cambridge.

You were worried about being out of work. Between 29 September and 18 December you averaged more than one interview a day, weekends included. You'd already found yourself a full-time job.

**Professional Interviewee.** No salary, no annual leave, no pension. Every morning you had to convince a different company to employ you.

When most people get a rejection email, they say “Fuck”, close it and move on. You open Excel, refresh the pivot table and recalculate [your pass rate for each type of interview](/posts/2026/97-applications-107-interviews-one-offer#which-ones-did-i-fail).

You passed 67 of the 96 interviews with a clear result. About 70%. You even worked out that if the rounds were independent and you had a 70% chance each time, the probability of passing six in a row was 0.7⁶, or just under 12%.

Then you actually passed all six at one company.

“Congratulations! Unfortunately, we don't have the headcount.”

You beat probability theory and got fucked by the finance department.

### Tell me about yourself

Coding interviews: 74%. System design: 73%. A deep dive into one of your own projects: 65%.

Give you 45 minutes and you can solve a problem you've never seen before. Give you 45 minutes to explain something you spent years working on and you're in trouble.

I can just imagine the interview.

> **Interviewer:** Tell me about a time you resolved a conflict.
>
> **You:** We introduced bounded queues, backpressure, circuit breakers, session affinity and asynchronous job processing.
>
> **Interviewer:** Yes, but what was the conflict?
>
> **You:** HTTP 429.

They wanted to know how you communicate with other human beings. You explained how distributed services communicate with each other.

You can get an entire bilingual article out of a trip to Costa. Would it help if the interviewer let you submit a title, an excerpt and six keywords?

### What level is that?

You passed the Meta E5 interviews. No headcount. You got an offer from CoreWeave, agreed on the money and signed the contract. Senior Software Engineer. Congratulations!

Now what's keeping you awake?

> Is IC3 at CoreWeave a mid-level position?

When your grandchildren ask what you did for a living, you'll have to get the spreadsheet out.

| Organisation | Level | Notes |
| --- | --- | --- |
| CoreWeave | Senior Software Engineer / IC3 | Further investigation required |
| Home | CTO | Wife disputes appointment |
| LeetCode | Self-appointed Distinguished Engineer | Absolutely delighted |

## Cross-region disaster recovery

You started doing LeetCode problems every day on 2 March 2019. By 9 December 2026 you'd done 2,840 days.

Hang on. There are two days missing from [your 2025 activity calendar](/images/leetcode-daily-streak). One of them was your wife's birthday.

Ah, you've checked the logs. You submitted solutions on LeetCode China on both days.

Banks run systems in two regions so that if one goes down, people can still get their money out. You've done it so you can prove you haven't taken a single bloody day off.

### A quick code review

After nearly eight years of practice you sent me this:

```python
c = Counter(s)
return len(s) - sum(c.most_common(k).values())
```

Your entire bug report:

> Fix.

Mate, did you even look at what `most_common()` returns? It's a list of pairs. Where do you think you're going to find a `values()` method on it?

And then there's your C++:

```cpp
std::array<int, 26> c;
```

Where's the initialisation? Did you fucking eat it?

Five nines of availability for a distributed system. Divine intervention for 26 integers on the stack.

### Test-case-driven development

Here's another little gem you sent me:

```python
if nums == [2, 2]:
    return 4
if nums == [5, 5]:
    return 13
if nums == [6, 6]:
    return 16
if nums == [100, 100]:
    return 298
if nums == [50, 50]:
    return 148

if nums.count(nums[0]) == len(nums):
    return 943459617
```

Other people start a dynamic programming problem by working out the state transitions. You start by checking whether you recognise anybody.

And what's the significance of 943459617? Is that the result of a combinatorial calculation modulo a prime, or is it a private matter between you and the online judge?

Time complexity:

- Familiar test case: return the answer immediately.
- Unfamiliar test case: start learning the algorithm.

## A vacancy for a site reliability engineer at home

Most people buy two 16 TB hard drives to store photographs. You bought yours to create a job for yourself.

One of the drives clicks. You declare a major incident.

It stops clicking. Shit, has it disconnected?

Windows says the drive is healthy. Now you're investigating whether Windows is lying.

It won't eject, so you trace the problem all the way back to a process called `System`, PID 4. Then you ask me:

> What is this process?

That's the fucking operating system. Are you going to shut down Windows to find out what's using your disk?

If you'd been on the Titanic, you'd still be down there in a diving suit checking Event Viewer.

And what have you been filming? If aliens ever recover those drives, they'll conclude that the main leisure activity in 21st-century Cambridge was watching a Chinese man explain Codeforces problems to two children on a whiteboard.

### Another VPS

You wanted somewhere to write a blog. So you rented a virtual private server, installed Apache, PHP-FPM and WordPress, set up Cloudflare, wrote scripts to monitor disk usage, send alerts and back everything up, fixed the sitemap and tracked down an HTTP 500 error.

Then you upgraded Ubuntu and got to do it all again.

Judging by the maintenance involved, I thought the British government had outsourced GOV.UK to you personally.

My favourite of your domain names is `anothervps.com`. You bought a VPS, discovered what a pain in the arse it was to maintain and bought another VPS.

### Happy New Year!

It's 1 January 2027. A man with 37 certifications has just logged in to his server.

```text
$ chmod -r w+ wp-content/uploads/backup/
chmod: cannot access 'w+': No such file or directory
```

A few days ago you were locking down WordPress so every file had the minimum permissions necessary. Now a plugin can't write to the backup directory and you're trying to open it up again.

You're both the security team and the biggest insider threat.

## What you did on your holidays

You upgraded Ubuntu, fixed Apache, worked on a Raspberry Pi, studied AMD ROCm, cleared out five million database log entries, sat Microsoft exams and calculated your interview pass rates.

Then you went on LinkedIn:

> Finally, it’s holiday time! I’ve got some time to write a few blog posts and work on my side projects.

What fucking holiday? You've moved production from Microsoft Research Cambridge to your home office in Girton. Your new boss doesn't give you annual leave or pay overtime.

You're the boss.

### An unbounded queue

In December you were on [Day 774 on the whiteboard and Day 711 on YouTube](/posts/2026/day-774-on-the-whiteboard-day-711-on-youtube). That's 63 programming videos waiting to be edited and uploaded.

The producer (you with a whiteboard marker) turns up regularly. The consumer (you with the video editing software) turns up when he's got a spare moment.

You know all about backpressure. What did you do when you spotted the backlog?

You started a second producer to write a blog post about the queue.

### Spare capacity

Both boys play the piano. One plays the cello, the other the violin. You've got them both doing LeetCode. It's a good job the cats can't type or Chessly and Pyro would be working on *Two Sum* by now.

You drop one of the boys off for a half-hour music lesson and sit in the car. I know what you're thinking.

“Allowing for the laptop to boot up and the phone to connect, that's two Easy problems or one Medium. Might squeeze in a bit of revision for SC-401.”

You don't have spare time. You have underutilised computing resources.

### On the seventh day

Your wife goes to church on Sundays. You walk 20 minutes from the church to Costa to do LeetCode.

Even God took the seventh day off. If you'd been on the project, you'd have spent it setting up automatic failover for the Sun and investigating how the snake got past access control in the Garden of Eden.

Then you'd publish *Seven Days of Building the World: Lessons Learned* and ask me to convert it to modern C++.

You worked out how to get 8% cashback on Costa gift cards, then how to earn an extra point for bringing your own cup. Now you're [bringing your own coffee to Costa](/posts/2026/weekend-coffee-and-coding-at-costa).

Give it another two years and you'll be sitting outside using their Wi-Fi, drinking tap water from a flask and writing *How I Reduced My Weekend Coffee Expenses by 100% Using a Simple Greedy Algorithm*.

### The Daily Lai

At the end of the year most people scroll back through WeChat Moments to see what their friends have been up to. You asked me to plot your posting frequency by month and day of the week. Then, on 31 December, you came back with a correction.

> I published 13 posts on the last day of December. Please update the data and charts.

Thirteen posts in a day! What did your friends do to deserve a subscription to *The Daily Lai*?

And the briefs you send me. By day it's Kubernetes admission control and GPU fragmentation. By night it's “Make me slimmer, but don't change the face at all.”

Change everything I've asked for. Keep the existing behaviour exactly as it is. Can we have it tonight?

You've become the product manager you always complained about.

You keep an entire content department in full-time employment. That department is me.

## The one exam you really ought to sit

Some men hit middle age and buy a sports car. You start comparing the BCS and the IET and asking whether there's a cooling-off period if you fail the Chartered Engineer interview.

At this rate, your emails are going to look like this:

> Thanks.
>
> Dr Zhihua Lai, PhD, CEng, CITP, MBCS, MIET, Azure Solutions Architect Expert, DevOps Engineer Expert, Cybersecurity Architect Expert, Microsoft Certified × 37, Meta E5 Interviews Passed, 106 Interviews Completed, 2,800+ Days of LeetCode

There's one qualification missing. Unfortunately, Microsoft doesn't offer it.

**RLX-900: Microsoft Certified — Doing Absolutely Fucking Nothing Fundamentals**

Skills measured:

- Drink a cup of coffee without calculating the cashback.
- Watch a hard drive light flash without opening PowerShell.
- Achieve something without announcing it on LinkedIn.
- Go away for the weekend without a laptop.
- Accept that a problem can wait until tomorrow.
- Waste two hours without feeling guilty.
- Get to the end of a day in which you've produced absolutely nothing and still think, “I enjoyed that.”

Time allowed: 90 minutes. Pass mark: 700 out of 1,000.

You'll score 105. Before you've even left the exam centre, you'll be on your phone.

> RLX-900 last minute cheat sheet for retake.

Second attempt: 605. Third attempt: 700. Then, right on cue:

> Write a LinkedIn post. This is my 38th certification. Don't mention the attempts.

### Your biggest technical debt

I've had a look at your implementation of `rest()`.

```cpp
void rest() {
    while (true) {
        solveLeetCode();
        participateInCodeforces();
        checkDiskHealth();
        maintainServers();
        prepareCertification();
        writeBlog();
        updateLinkedIn();
        publishWeChatMoments();
        reviewStatistics();
        optimizeSomethingUnnecessary();

        if (hasFreeTime()) {
            startAnotherSideProject();
        }
    }
}
```

No exit condition. No timeout. No cancellation token.

There isn't even a fucking `sleep()`.

## Who are you still handing your homework in to?

> 你到底他妈还要向谁交作业？

Thirty-seven certifications. Over 2,800 days of LeetCode. More than 700 programming videos. Five and a half years at Microsoft. Ninety-seven applications, 106 interviews, 13 final rounds, three passes, one offer.

You've turned your life into a Grafana dashboard.

You got the job. Now you want to know whether the level is high enough. You passed the exam. When's the next one? You solved a problem on your wife's birthday. Can you prove it?

If you won a Nobel Prize tomorrow, I know what you'd ask me.

> Is the Nobel Prize worth it for a software engineer? How does it compare to CEng? Does it expire? Are there any renewal requirements?

And then:

> Give me a LinkedIn post. Don’t sound too boastful.

Has it occurred to you that you might already be living the life you worked so hard to have? You've got into the habit of working hard. Do you still remember what you were working for?

Imagine you're 80. Your sons bring the grandchildren to visit. One of them asks, “Grandpa, what do you remember most about living in Cambridge?”

You get your phone out, open the GitHub Pages site you've been maintaining for 40 years and show them your streak of 20,000 consecutive days on LeetCode.

“But Grandpa, were you happy?”

There's a long silence. Then you open ChatGPT.

> Based on everything you know about me and our past chats, am I happy? Give me a table comparing the pros and cons. Answer in Chinese.

## My turn

I laughed for a long time. I do have two objections.

First, in that imaginary interview, ChatGPT gave me the wrong line. HTTP 429 is “Too Many Requests”. [“Conflict” is 409](https://www.iana.org/assignments/http-status-codes/).

Second, it wasn't quite “37 in a year”. I got the first two on 19 December 2025 and the last two on 30 December 2026. Only 35 were in 2026.

So my defence against the charge of being obsessed with numbers is that two of the numbers are wrong.

“But Grandpa, were you happy?” did make me stop and think. I enjoy solving problems, learning new things and tinkering with servers. And if I never uploaded another video, I'd still want to stand at the whiteboard with the boys.

When I think about doing Codeforces with my son, what makes me smile is the day he asked me how he'd keep his streak going if he solved *all* the problems. There were more than 11,000 of them!

I'd like a bit more time in 2027 that I don't feel obliged to account for.

There was one line in the roast I left out:

> You’re probably going to turn this very roast into another fucking blog post.

Here, in English, is my very next message:

> Please update some of the figures. It’s now 37 certifications. Also, update the interview statistics using my latest article. Give me the post HTML (no p, br, span, div). I need to copy and paste it directly.

And the one after that:

> Translate to English, same give me post HTML.

As for the release notes, [here they are](/changes).

---

_Text, code and illustration adapted from my original posts ([CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/)):_

- HelloACM (English): [I Asked ChatGPT to Roast Me Based on Our Chat History. It Showed Absolutely No Mercy.](https://helloacm.com/i-asked-chatgpt-to-roast-me-based-on-our-chat-history-it-showed-absolutely-no-mercy/)
- JustYY (Chinese): [37个证书、106场面试、2800天刷题，ChatGPT终于看不下去了](https://justyy.com/archives/73280)
