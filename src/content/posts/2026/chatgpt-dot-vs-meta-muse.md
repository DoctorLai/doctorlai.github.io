---
title: "ChatGPT's Dot vs Meta's Muse: When AI Starts the Conversation"
description: ChatGPT's Dot remembered my micro:bit lesson and suggested a Christmas workshop in Cambridge for me and the boys before I thought to ask.
date: 2026-12-17
updated: 2026-12-26
tags: [AI, ChatGPT, OpenAI, Meta, AI Agents]
---

At 9:14 am on Sunday, 13 December, [Dot](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/), my personal AI assistant in ChatGPT, sent me a message about a Christmas tree I could program with the boys.

I hadn't asked Dot what to do over the Christmas holidays.

Cambridge's Centre for Computing History is running a workshop called [Pico-Powered Pines](https://www.computinghistory.org.uk/det/77618/Pico-Powered-Pines-Monday-21st-December-2026/) on 21 December. You wire seven LEDs to a Raspberry Pi Pico 2 W and write a web page to control the lights on your Christmas tree from your mobile phone.

What caught my eye was Dot's reason for sending it to me. It said the workshop “made me think of your [micro:bit flashing-lights lesson](/posts/teaching-kids-day-418-how-to-make-flashing-lights-on-microbit)”. Years ago, I [taught children how to make the lights flash on a BBC micro:bit](/posts/2026/teaching-microbit-at-chesterton#tutorials-in-english).

[![Dot flags falling disk space and repeated Cloudflare alerts, then suggests a Christmas tree workshop because it remembers my micro:bit lesson.](../../images/chatgpt-dot/messages.png)](/images/chatgpt-dot/messages)

For years, I started every conversation with a chatbot. [I asked a question and it replied](/posts/2026/why-keep-blogging-in-the-ai-era#ai-is-changing-how-people-acquire-knowledge). Now **Dot starts the conversation**. That's what I mean by a proactive assistant.

I think these AI assistants are beginning to feel quite alive. “I saw this and thought of you” is the sort of message I'd expect from a friend.

## Plugins give AI hands

With [ChatGPT memory](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) turned on, Dot can draw on what I've told ChatGPT in previous conversations. That helps it get to know me. But how did it know I was running out of disk space?

The clue is the little Gmail icon beside “Latest disk alert” in the first screenshot.

[![ChatGPT's plugin directory lists Gmail, Outlook Email, iCloud Mail, Google Calendar and iCloud Calendar.](../../images/chatgpt-dot/plugin-directory.png)](/images/chatgpt-dot/plugin-directory)

The [plugin directory](https://chatgpt.com/plugins) shows the tools available to Dot. To let it read my emails, I had to connect my Gmail account and grant it access. Now it can flag an important email I might have missed. With Google Calendar connected, it can also draw my attention to an appointment I've overlooked.

My server already emails me when disk space runs low. Dot put the figures from several alerts together: 5.0 GB free, then 3.4 GB, then 2.8 GB. It also spotted that I'd hit the [daily request limit for Cloudflare Workers](https://developers.cloudflare.com/workers/platform/limits/) three days in a row. It asked, “Want me to check which Worker is using the most requests? I won’t change anything.”

[![My ChatGPT plugin settings show “Allow low-risk tools” as the default permission.](../../images/chatgpt-dot/permissions.png)](/images/chatgpt-dot/permissions)

My default setting, [“Allow low-risk tools”](https://help.openai.com/en/articles/20001495-managing-app-permissions-in-chatgpt), saves me from approving each low-risk action. It doesn't give Dot access to any new accounts. During [proactive research](https://openai.com/security-and-privacy/dots-privacy/), Dot can read my emails to look for updates, but it can't send a reply or change anything in my apps.

## How does Dot compare with Meta's Muse?

[Meta's Muse](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/) can also remember your preferences and suggest things unprompted. You can chat with the same Muse in its own app or in WhatsApp, and tell it to interrupt you less often.

For me, Dot has a head start because it can draw on my past ChatGPT conversations. Meta gives an example of how Muse can use a different source of ideas: connect Instagram and it can turn a recipe you've saved as a Reel into a shopping list.

Meta lets you choose a personality for Muse. What gives Dot a personality, for me, is what *it* chooses to tell me. Of all the Christmas events in Cambridge, it picked the one where the boys and I could write some code.

## Do I need ChatGPT Plus or Pro?

**For a personal account, yes.** As of 17 December 2026, [ChatGPT's individual plans](https://chatgpt.com/pricing/) include Dot on Plus and Pro, but not Free or Go. It's for people aged 18 and over in supported regions, including the UK.

[OpenAI's guide](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) says Plus access is rolling out gradually. Dot is also available in eligible Business, Enterprise, Edu and Healthcare workspaces, subject to workspace settings.

In the UK, Muse is free for adults to use, with optional subscriptions for higher usage.

I can ask my calendar to remind me about a workshop I've booked. How do I ask it to remind me about one I didn't know existed?

_This post was also published on [helloacm.com](https://helloacm.com/chatgpts-dot-vs-metas-muse-when-ai-starts-the-conversation/) and [ChatGPT 的 Dot 对比 Meta 的 Muse：当 AI 开始主动找你聊天](https://justyy.com/archives/73199)._
