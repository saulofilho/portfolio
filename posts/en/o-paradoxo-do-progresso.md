---
title: "The Paradox of Progress: why technological evolution made us easier to hack"
date: 2026-12-10
description: Your smartphone is too sophisticated to be secure, and that is exactly why old phones are back on the radar.
tags: [security, hacking, attack-surface]
lang: en
---

![Caveman looking at a smartphone by a campfire, in a cave with rock paintings](https://miro.medium.com/v2/resize:fit:1400/1*gQdamW0L1wYrrMa4fHuuOg.jpeg)

Technological evolution is inevitable. Gadgets with far more features, each more surprising than the last, fed by AI, are sprouting like weeds.

Pearl Jam’s music video was already mocking this blind faith in progress back in 1998, in the good old days of MTV.

<a class="video" href="https://www.youtube.com/watch?v=aDaOgu2CQtI"><img src="https://i.ytimg.com/vi/aDaOgu2CQtI/hqdefault.jpg" alt="YouTube video: Pearl Jam’s Do the Evolution music video"><span class="play">▶ Watch on YouTube</span></a>

> “I’m ahead, I’m a man…”

But for every bonus, there is a burden.

As thinking beings, and *ahead*, we should take apart the blind belief that every technological step automatically makes us smarter or safer. Quite the opposite, unfortunately.

A large share of modern cyberattacks depends directly on today’s infrastructure: payloads that need always-on broadband to pull data out to the cloud, complex scripts running in the browser, or code injected into the messaging apps everyone uses every day.

The arithmetic is clear, and cruel: more innovation always means more flaws. It’s the paradox of complexity.

Yet security isn’t about having the most modern defenses. Security is about shrinking the attack surface and breaking the attacker’s economics.

Old technology isn’t stronger. It’s just less interesting to attack.

These days there’s a craze for putting Wi-Fi and AI into everything: Bluetooth toothbrushes, fridges with cameras that tell you when the milk runs out, smart rings, glasses with an always-on microphone, and the crop of wearable AI gadgets that promise to retire the phone, each of them demanding sensors, apps, a cloud account, endless updates, wanting to know the color of your eyes, your tax ID... A topic for another article.

Back to the core: this also reminded me of the casino fish tank case (2017), in which attackers stole the high-roller database of a North American casino not by cracking the main digital vault, but by breaking into the internet-connected thermometer of an aquarium in the lobby. Nothing illustrates the price of making everything smart better than that.

It’s the forerunner of “Hyppönen’s Law”, from Mikko Hyppönen:

> “Whenever an appliance is described as being ‘smart’, it’s vulnerable.”

![Scene from Silicon Valley in which a character explains that less code means fewer bugs](https://miro.medium.com/v2/resize:fit:1400/1*VC9A773HJE8PvdgX7pGV9A.png)

*Silicon Valley.*

## The Attack Surface and the KISS Principle

Software engineers know that every new dependency, third-party library or feature added to a system expands its attack surface exponentially.

By that yardstick, a modern smartphone is a security nightmare: browsers with gigantic rendering engines (like WebKit), dozens of always-on radios and media parsers running in the background: exactly the kind of gap the zero-click Pegasus spyware exploited through text messages.

That’s where the basic phone comes in. It is the literal application of the KISS principle (*Keep It Simple, Stupid*) to hardware. Less code running means, mathematically, fewer exploitable bugs. *Voilà*!

It sounds crazy to build a security strategy on making your own device limited and unattractive. Still, it works, not as a silver bullet against advanced espionage, but as part of a routine that combines few apps, zero risky browsing and separation of duties.

![Feathered dinosaur sitting on a log in the middle of a forest, using a smartphone](https://miro.medium.com/v2/resize:fit:1400/1*eZ4YX-jkiSDmfGeUrIGZdg.jpeg)

## A hostile environment for modern malware

To understand why this happens, it helps to separate two categories that usually get lumped together: feature phones and old smartphones.

A feature phone, the basic phone with a physical keypad, built for calls and text messages, with no operating system from a big company, works as a truly hostile environment for today’s malware. The lack of memory, the absence of modern APIs and the rudimentary connection make it technically unfeasible to run sophisticated spyware designed for the 5G era. With no modern browser, social networks or banking apps, there are almost no doors left for phishing or automated exploits.

An old smartphone (that coveted, expensive (!) one, from generation 6 or 7) follows a different logic. It still has a complex browser and a modern network stack, but its user base keeps shrinking, which lowers the interest of mass campaigns. In practice, many executives and public figures use these devices as a dedicated “voice phone”, keeping banking, email and the internet on another device to segment the risk.

But this strategy has serious limits, and ignoring them is costly:

- **No more security updates:** old smartphones that lost official support stop getting fixes. Vulnerabilities found after that stay open to targeted attacks.
- **Traditional espionage still works:** a simple device may be immune to modern spyware, but it is still vulnerable to wiretaps, interception of calls and text messages, and IMSI catchers, especially if the target is in the sights of states or very well-funded groups.
- **A false sense of security:** the protection only holds with strictly restricted use. If the user starts installing a messaging app, social networks, email and financial apps on the old device, the advantage is gone.

## Security by Antiquity: breaking the attacker’s business model

The logic behind all this has a name: *security by antiquity*, also called *security by obsolescence*. The concept describes the idea that old or out-of-fashion technologies can be safer against modern attacks not because they are technically superior, but because almost nobody bothers to attack them.

The phrase was popularized by the Finnish researcher Mikko Hyppönen. For years he kept using the Eudora email client, even after it was discontinued, and noticed that it kept him out of the sights of most scams and malware.

The reason isn’t mystical; it’s purely economic. Most cybercriminals operate like a company chasing return on investment: maximum profit for minimum effort. Building and maintaining exploits for systems with billions of users (Windows, Android, iOS, current browsers and the big clouds) scales very well. Spending time building tools for a niche or obsolete system doesn’t.

At first sight this seems counterintuitive. We were trained to associate “newer” with safer (patches, current cryptography) and “older” with more vulnerable. Security by antiquity doesn’t deny that rule: it only points to a side effect of the cybercrime market.

That’s why knowing when this logic makes sense is decisive:

- **It makes sense** in isolated environments (offline or with very restricted access), on devices dedicated to a single task, or in critical legacy systems where the risk of migrating outweighs the risk of being attacked.
- **It backfires** when the old system is exposed to the internet, has to integrate with modern services (often forcing insecure protocols) or holds assets valuable enough to justify a targeted attack on known old flaws.

It’s important to note that security by antiquity is not *security by design* (security built into the architecture) or *defense in depth* (multiple layers of protection). Here, the protection isn’t an intrinsic virtue of the system: it reflects the attacker’s lack of interest.

![Dinosaur wearing a badge, working at a computer full of charts, in an office lined with books and fossils](https://miro.medium.com/v2/resize:fit:1400/1*omoZ9MfUB3MKr4UwiJsr4Q.jpeg)

## Antiquity is not Obscurity. And what does Kerckhoffs have to do with it?

A common mistake is to confuse security by antiquity with *security by obscurity*.

With obscurity, the bet is to protect a system by hiding how it works or where it is: a “secret” admin URL like `/dashboard-admin-123`, a service on an unusual port, closed source code in the belief that it prevents flaws, or a homemade encryption algorithm.

The problem is obvious: the defense evaporates the second the secret leaks, through reverse engineering, automated scanning, traffic analysis or human error. Obscurity can serve as an extra layer to cut bot noise and slow down an attacker’s reconnaissance, but never as the main defense.

Picture two doors to see the difference:

- **Antiquity:** an old door on a remote shed that almost nobody knows about or cares to visit.
- **Obscurity:** a modern door whose address is kept secret, but fitted with a weak lock.

| Aspect | Security by Antiquity | Security by Obscurity |
| --- | --- | --- |
| Basis of the protection | Age, isolation or low popularity | Secrecy about the design, location or workings |
| Typical example | An offline basic phone used only for calls | An admin panel hidden at an unpublished URL |
| Main risk | Old unpatched flaws and lack of support | The secret being discovered or leaked |
| Real value as a defense | Cuts mass exposure, but doesn’t replace real controls | Weak as the main barrier; useful only as an extra layer |

The two ideas can overlap when a legacy system is little known. But using an old device doesn’t mean hiding how it works, since its code and its flaws are public. In information security, sophistication is often the enemy of resilience: a legacy system’s protection doesn’t come from the strength of its cryptography, but from its chronic incompatibility with modern attack tools.

This rejection of “secrecy as a shield” has a classic basis in cryptography: Kerckhoffs’s Principle. In plain words, it says: the algorithm can be public; the key must be secret.

If a system is only secure as long as nobody knows how it was built, it’s fragile. That’s why modern standards like AES, and the guidelines published by NIST, are completely open.

Making the algorithm public lets independent researchers around the world test it, audit it and fix flaws before criminals exploit them.

And there’s an important nuance: Kerckhoffs doesn’t mean exposing everything. Passwords, private keys, tokens and credentials must be kept under lock and key (and revoked or rotated when compromised). The secret just moves: out of the system’s design and into the right credentials. In short, Kerckhoffs is incompatible with relying on obscurity, but it doesn’t stop you from using it as an extra filter.

## What we take from this paradox

In *Secrets and Lies* (2000), the cryptographer Bruce Schneier wrote a line that has aged better than any gadget:

> “Complexity is the worst enemy of security.”

That doesn’t mean you have to throw your latest smartphone in the trash and go back to living in 2003. The big lesson of the paradox of progress is more down to earth: in a world where every object gets a chip, an app and an AI, the best security update is often to subtract. Uninstall what you don’t use, separate what is critical from what is disposable, limit permissions, and distrust the promise that “more connected” means “more protected”.

Because, in the end, what doesn’t exist on your device can’t be hacked.

---

**Bibliography**

1. ANDERSON, Ross. **Security Engineering**: A Guide to Building Dependable Distributed Systems. 3rd ed. Indianapolis: John Wiley & Sons, 2020.
2. ANDERSON, Ross; MOORE, Tyler. The Economics of Information Security. **Science**, Washington, DC, v. 314, n. 5799, p. 610–613, Oct. 2006.
3. BEER, Ian; GROSS, Samuel. A deep dive into an NSO zero-click iMessage exploit: Remote Code Execution. **Google Project Zero**, Dec 15, 2021. Available at: <https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html>. Accessed: Dec 12, 2026.
4. HYPPÖNEN, Mikko. **If It’s Smart, It’s Vulnerable**. Hoboken: John Wiley & Sons, 2022.
5. KERCKHOFFS, Auguste. La cryptographie militaire. **Journal des sciences militaires**, Paris, v. 9, p. 5–38, Jan. 1883; p. 161–191, Feb. 1883.
6. MANADHATA, Pratyusa K.; WING, Jeannette M. An Attack Surface Metric. **IEEE Transactions on Software Engineering**, v. 37, n. 3, p. 371–386, May/Jun. 2011.
7. MARCZAK, Bill et al. **FORCEDENTRY**: NSO Group iMessage Zero-Click Exploit Captured in the Wild. Toronto: The Citizen Lab, University of Toronto, Sep 13, 2021. Available at: <https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/>. Accessed: Dec 12, 2026.
8. NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY (NIST). **FIPS PUB 197**: Advanced Encryption Standard (AES). Gaithersburg: U.S. Department of Commerce, 2001.
9. NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY (NIST). **Special Publication 800-123**: Guide to General Server Security. Gaithersburg: U.S. Department of Commerce, 2008.
10. SALTZER, Jerome H.; SCHROEDER, Michael D. The Protection of Information in Computer Systems. **Proceedings of the IEEE**, v. 63, n. 9, p. 1278–1308, Sep. 1975.
11. SCHNEIER, Bruce. **Secrets and Lies**: Digital Security in a Networked World. New York: John Wiley & Sons, 2000.
12. STALLINGS, William. **Cryptography and Network Security**: Principles and Practice. Brazilian ed., 6th ed. São Paulo: Pearson Education do Brasil, 2015.

*Originally published in Portuguese on [Medium, in TOTVS Developers](https://medium.com/totvsdevelopers/o-paradoxo-do-progresso-por-que-a-evolu%C3%A7%C3%A3o-tecnol%C3%B3gica-nos-deixou-mais-f%C3%A1ceis-de-hackear-faf02ad4109c).*
