---
title: "Apple's 'goto fail' Bug: The TLS Check That Never Ran"
description: How one extra jump in Apple's TLS library let a client trust the wrong server, and which checks can catch that mistake before a merge.
date: 2026-12-14
updated: 2026-12-26
tags: [Apple, TLS, Static Analysis, Software Engineering]
---

[![An open, cracked padlock with the Apple logo beside two consecutive “goto fail;” lines. The second line is highlighted in red.](../../images/apple-goto-fail.png)](/images/apple-goto-fail)

_Illustration: [HelloACM](https://helloacm.com/about/), [CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/)._

In 2014, Apple's Secure Transport library could accept a server's TLS key exchange without verifying its signature ([CVE-2014-1266](https://nvd.nist.gov/vuln/detail/CVE-2014-1266)). Two `goto fail;` statements looked like part of the same `if`, but without braces only the first was conditional. The second jumped past the signature check. Despite its name, `fail` just cleaned up and returned the previous operation's status, which could be success.

Here’s the same mistake in a C file writer, rather than Apple’s TLS code. If the header write succeeds, the function returns zero without ever writing the body:

```c
int err = fputs("Header\n", out) == EOF;
if (err)
    goto fail;
    goto fail;                        /* outside the if */
err = fputs("Body\n", out) == EOF;    /* never reached */
fail:
    return err;
```

The connection could still be encrypted, but with the wrong party. Someone able to intercept an affected connection could impersonate the server and read or change private traffic. Apple restored the missing check in updates including [iOS 7.0.6](https://support.apple.com/en-gb/103608) and [OS X Mavericks 10.9.2](https://support.apple.com/en-us/103380).

**What I’d require in CI before merging:**

- Treat Clang’s [unreachable-code warning](https://clang.llvm.org/docs/DiagnosticsReference.html#wunreachable-code) as an error (`-Werror=unreachable-code`).
- Run [clang-tidy’s braces check](https://clang.llvm.org/extra/clang-tidy/checks/readability/braces-around-statements.html) and check formatting with `clang-format` so reviewers can see which statements belong to each `if`.
- Test rejection, not just success: a valid signature should pass, and an invalid one must stop the handshake. A verifier that skips the check can still pass every valid-signature test.

The same checks are just as useful for [code written by an AI agent](/posts/2026/code-is-becoming-cheaper).

_This post was first published on [helloacm.com](https://helloacm.com/apples-famous-goto-fail-bug-how-one-extra-line-of-code-broke-ssl-security/) and [苹果著名的 goto fail 漏洞：多写了一行代码，竟然让 SSL 安全验证失效了！](https://justyy.com/archives/73173)._
