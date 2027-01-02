---
title: Using Codex with ChatGPT Plus in VS Code over Remote SSH
description: How I forwarded port 1455 to my Intel NUC 8 to sign in to Codex from VS Code, and where I check my five-hour and weekly usage limits.
date: 2027-01-02
tags: [Codex, ChatGPT, VS Code, SSH, AI, GitHub Copilot]
---

I could edit this website on my Intel NUC 8 over SSH, but I couldn't finish signing in to Codex. The problem was that my browser and Codex had different ideas about where `localhost` was.

[ChatGPT Plus includes Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan). With the [Codex extension for VS Code](https://learn.chatgpt.com/docs/codex/ide), I can choose **Sign in with ChatGPT** and use my Plus subscription without an API key.

## Which machine is localhost?

My NUC is connected by Ethernet to my Plusnet router at home. I use **Remote - SSH** in VS Code to open the project on the NUC. My web browser runs on my local computer.

At the end of sign-in, the browser tries to send the result back to Codex at `localhost:1455`. To the browser, that's port 1455 on my local computer. In my setup, Codex was listening on port 1455 **on the NUC**.

I needed to forward the port between the two computers. I didn't need to change anything on the Plusnet router.

## Forwarding port 1455

I opened a separate terminal **on the computer running the browser**, not the remote terminal in VS Code, and ran:

```text
ssh -p <Port> -N -L 1455:127.0.0.1:1455 USER@192.168.68.123
```

Replace `<Port>` (including the brackets) with your SSH port, usually `22`, and `USER` with your username on the remote machine. `192.168.68.123` is my NUC's address on my home network. Use yours instead.

- `-p` tells SSH which port to connect to on the NUC. This is separate from the Codex sign-in port.
- `-N` keeps the connection open without starting a remote shell. It's normal for the terminal to sit there quietly.
- `-L 1455:127.0.0.1:1455` forwards connections from port 1455 on my computer through SSH to port 1455 on the NUC. Here, `127.0.0.1` means the NUC itself.

I left that terminal open, went back to Codex in VS Code and chose **Sign in with ChatGPT** again. This time, when I finished in the browser, VS Code showed I was signed in. I could then press **Ctrl+C** in the separate terminal to close the tunnel without disconnecting VS Code.

[OpenAI's authentication guide](https://learn.chatgpt.com/docs/auth#fallback-forward-the-localhost-callback-over-ssh) shows the same trick for the command line. I only needed the tunnel for the browser callback.

If SSH reports that port 1455 is already in use, check whether VS Code is already forwarding it or whether an earlier SSH tunnel is still open. Don't start a second tunnel if the first one already points to the NUC.

[![The model picker in VS Code shows GPT-6.3-Astra selected with Extra High reasoning and warns that switching models mid-session resets the prompt cache.](../../images/codex/vs-code-models.png)](/images/codex/vs-code-models)

If you look behind the model picker, you can just make out “HTTP 409 vs 429”. That's Codex reviewing [my objections to ChatGPT's roast](/posts/2027/i-asked-chatgpt-to-roast-me#my-turn).

## How much Codex usage do I have left?

I go to [ChatGPT → Settings → Usage → Overview](https://chatgpt.com/settings/usage?tab=overview). On my Plus account, ChatGPT and Codex share an allowance. The two bars show **what's left**, not what I've used.

[![ChatGPT Plus usage overview showing 100% left on the five-hour limit, 91% left on the weekly limit and zero credits remaining.](../../images/codex/plus-usage.png)](/images/codex/plus-usage)

When I took the screenshot, I had **100%** of my five-hour allowance left and **91%** of my weekly allowance. The five-hour reset doesn't put back the 9% I'd used that week.

And the **0 credits remaining** at the bottom? That's the balance for extra usage. As the two bars above it show, I still had plenty left on Plus.

I need [some allowance left in both periods](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits) to keep using Codex on my plan. If either bar reaches zero, it's the countdown beside that bar I need to check.

Five hours doesn't mean five hours of typing in VS Code. Once a window ends, [the first request that counts towards my allowance](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex) starts the next five-hour window.

How many prompts does that buy me? There's no fixed number. The model and reasoning level I select in VS Code both matter, as does the job I give Codex. Explaining one line of code can use much less of my allowance than reviewing my changes and running the entire test suite.

So how much of my allowance did this post use? Generating the first draft used **18% of my five-hour allowance** and **3% of my weekly allowance**. I used **GPT-6.3 Astra** with reasoning set to **Extra High** and an **872K-token context window**.

## Do I need Astra for everyday work?

Someone suggested I try **GPT-6.2 Sol** instead of Astra. That's also [OpenAI's recommended starting point](https://learn.chatgpt.com/docs/model-selection) for most tasks in Codex. For a routine edit or a small fix with a clear test, Sol should be enough. It's cheaper per token at Standard speed on [OpenAI's credit rate card](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business), though that doesn't mean every task will use fewer tokens or save a fixed percentage of my Plus allowance. I'd save Astra for things like tracing a bug across several services.

I tried **GPT-6.2 Sol** for a small task: adding a few sentences to this post. That edit used **9% of my five-hour allowance** and **2% of my weekly allowance**. It was a smaller job than writing the first draft, so these figures aren't a like-for-like comparison with Astra.

### How does GitHub Copilot Fusion choose a model?

Back at Microsoft, I used to reach for the most powerful model in the GitHub Copilot picker. If GPT-6.3 Astra or Claude Opus 5.6 was on the list, I'd pick it, even for a one-line change.

I'd seen **Fusion** in the picker and assumed it was a kind of load balancer. It turns out [GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) chooses both which model to use and how to tackle the task.

At **Standard**, Fusion picks one available model suited to the job. At **High** or **Max**, it can ask other models to review a draft or hand the work to a stronger model if the first pass isn't good enough.

_On Steemit: [First time trying Codex in Visual Studio Code](https://steemit.com/blog/@justyy/first-time-trying-codex-in-visual-studio-code)._
