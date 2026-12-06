---
title: Using artificial intelligence to attack your own API
date: 2026-08-03
description: And then human intelligence to turn it into an internal product.
tags: [security, pentest, ai, rails]
lang: en
---

![Pixel art excavator tearing down a building](https://miro.medium.com/v2/resize:fit:1400/1*T5iDA3Cs6Jev90487vtMFQ.png)

Let’s start with nostalgia! Right off the bat.

Because there’s no way to write this and not remember a video (which I couldn’t find, by the way) from the days when YouTube was a wild field of low-resolution clips. It was called something like *THE MACHINE THAT BUILDS EVERYTHING*.

But I found a twin brother, a little more contemporary, sharper, more pixels, so it counts:

<a class="video short" href="https://www.youtube.com/shorts/eZLSwdKRY6g"><img src="https://i.ytimg.com/vi/eZLSwdKRY6g/hqdefault.jpg" alt="YouTube video: a machine that shreds bicycle helmets, running in reverse"><span class="play">▶ Watch on YouTube</span></a>

Silly video, right?! But that’s exactly what makes it so valuable. A naive inversion of values, one simple change of perspective, creating something completely different, completely extraordinary, completely destructive.

That’s the whole idea: destroying is the same as building.\
Only backwards.

Destroying what you built has value, because that’s where you really learn what you built.

Or unlearn it.\
I don’t know.

Depends on the point of view.\
Depends on the chaos.

> Chaos Engineering is the discipline of experimenting on a system in order to build confidence in the system’s capability to withstand turbulent conditions in production.

Chaos Engineering destroys availability, under control, to build resilience.

It destroys.\
Then it builds.

And I’ve been doing this since the days when computers (the beloved *Itautec Pentium MMX 233*, the “high-performance” *Pentium II 266* running Windows 95) sounded like they were about to take off: mine reminded me a lot of the late, great [Fokker 100](https://en.wikipedia.org/wiki/Fokker_100) leaving the runway.

Simple times.\
*Beep. Boop.*\
And full of bugs.\
*Boop. Beep.*

But, just between us: was there a better way to learn programming in the 90s?!

Always destroying.

Look: Nature itself applies this knowledge. Where I come from, the Cerrado of Mato Grosso, Nature [regenerates by burning](https://esajournals.onlinelibrary.wiley.com/doi/abs/10.1002/ecy.2648) itself. Careful, intelligent fire management is essential to preserve the Cerrado: in the dry season it destroys dead vegetation and old trees, while the heat cracks open hard seeds and the leftover leaves, turned to ash, fertilize the soil, making room for new plants to grow.

Who’s going to argue with Nature?!

But leaving the past aside and looking at the present: are you building or destroying? Or just making it work? That’s valid! Who am I to judge?!

Well, for a long time my job as an engineer was to make things work, one way or another.

The feature ships, the test passes, the metric shows up, the client sees the dashboard and the game goes on. We’re on the happy path: the system behaves the way we promised.

> This kind of thinking is not natural for most people. It’s not natural for engineers. Good engineering involves thinking about how things can be made to work; the security mindset involves thinking about how things can be made to fail. It involves thinking like an attacker, an adversary or a criminal. You don’t have to exploit the vulnerabilities you find, but if you don’t see the world that way, you’ll never notice most security problems.

*Bruce Schneier* put it in a way that’s hard to improve on: good engineering thinks about how to make something work; the security mindset thinks about how to make it fail.

> The lack of a security mindset explains a lot of bad security out there: voting machines, electronic payment cards, medical devices, ID cards, internet protocols. The designers are so busy making these systems work that they don’t stop to notice how they might fail or be made to fail, and then how those failures might be exploited.

Well, young Padawan, who would have thought?

It isn’t natural for most people. It isn’t natural for most engineers either: we’re busy shipping. And while setting my development plan, focused on *Cyber Security*, my manager and I landed on a simple idea: run a pentest on the team’s own API, fresh out of the oven.

The API I helped build, I had to destroy.\
Part of the job.

In the Multichannel API system, now **MULTI**, we consolidate Email, SMS and WhatsApp metrics. Nothing more, nothing less: a Ruby on Rails API, the `/api/v1/channels` endpoint, a *Data Lake* on *BigQuery*. Multi-tenant architecture. Isolation between clients isn’t a detail, it’s a requirement.

A neat API, a pretty API.\
Now let’s try to break it.

![Yellow pixel art excavator on the rubble of a building](https://miro.medium.com/v2/resize:fit:1400/1*BVwMn7oM7EpYEfgW399OBA.png)

And before writing a single script, I built, ironically, a document of destruction: the Pentest Action Plan.

- Each vector with a clear hypothesis.
- *Tenant* traversal.
- Header injection.
- *SQL* in a date filter.
- Abusive ranges.
- *Data Lake* bypass.
- *Service Account* *over-privilege*.
- Cost *DoS*.

And every attack was a question dressed up as a payload: what does this system trust that maybe it shouldn’t?

- Swap `X-Tenant-ID` for someone else’s *ID*.
- Leave out the *tenant*.
- Send classic payloads in `start_date`/`end_date`.
- Ask for absurd ranges (1900–2100).
- Point a `UNION` at `INFORMATION_SCHEMA`.
- Test whether the “read-only” SA could still read too much.

And wouldn’t you know it, the API held at the edge.

- The session won.
- An omitted *tenant* became a 400.
- Coercion and `SAFE_CAST` swallowed the injection.
- The `' OR '1'='1` payload didn’t get through.

Most of the matrix passed. And that’s where the RFCs came from: a mandatory *tenant* in the *OpenAPI*, a timezone whitelist, rate limiting, banning *SQL* interpolation in *heredocs*, least-privilege *IAM*. Rebuilding starts exactly where destruction pointed.

But this goes beyond *security*. When I tried to replicate the action plan, the real problem showed up: every service has a different granularity. *Endpoint*, *controller*, *BigQuery query*, design doc. Reproducing that level of detail by hand for every new scope doesn’t scale.

A simple *REST endpoint* doesn’t have the same vectors as a *multi-tenant* analytics API. A *BigQuery query* with a *SQL heredoc* has risks a Rails *controller* doesn’t. A system with file upload needs *path* traversal vectors a read-only API doesn’t.

So, you know what I did?\
I decided to destroy the process!\
And that mattered as much as destroying the API.

The need wasn’t “make AI attack on its own”. It was to standardize and speed up the planning, before the tests even run, which is what decides whether a pentest is shallow or thorough.

- **Jira**: didn’t work. Besides the technical friction, there’s a governance point: exposing a contract and sensitive code in the wrong place is a risk too.
- **Corporate Gemini**: safe from a model-training standpoint, but too complex day to day: envs, orchestration, high friction.
- **Cursor**: worked. Local repository context, a versioned *skill*, fast iteration with mentoring.

Destroying three tool hypotheses was a prerequisite for building the right one. What survived became the [security-pentest-planner](https://saulofilho.github.io/security-pentest-planner/) *skill* in the *Product Factory* and *ai-registry*:

```bash
engex ai skill install security-pentest-planner -y
```

The tool doesn’t run the attack on its own. It standardizes the plan of destruction: OWASP vectors adapted to the contract, procedures, criteria, remediations and RFCs when the item is structural. AI speeds up the mapping. Humans validate the blow.

![Pixel art building under construction with cranes, under an orange sunset](https://miro.medium.com/v2/resize:fit:1400/1*lfvjsD7a971lhQ89IC9opg.png)

And that was worth a lot to the team.

For AppSec/QA:

- A consistent plan before manual execution.
- OWASP coverage adapted to the contract, not generic.
- Less time building a document from scratch for every new *endpoint*.
- Vector IDs traceable across plan, remediation and RFC.

For Development:

- A clear *handoff*: you know what to test and what to fix.
- `remediacoes.md` with priorities (P0/S first).
- Reference *snippets* in the project’s *stack* (*Rails*, *BigQuery*).
- No need to be an OWASP specialist to get started.

For the Tech Lead:

- Structured RFCs for architectural decisions.
- Standardization across teams via *ai-registry*.
- Offensive security in the pipeline, not as an isolated *post-release* step.
- Documented compliance evidence (repository + matrix).

For the company:

- A reusable skill: born in *Multichannel*, it fits any multi-tenant API or *Data Lake* integration.
- Installable in any project through the *EngEx CLI*.
- Curated, versioned and reviewed for governance.
- A case of Sec + Engineering + Platform collaboration.

![Two plant-covered towers in pixel art, under a blue sky](https://miro.medium.com/v2/resize:fit:1400/1*LM9xIXksmEvJse43pV75Lw.png)

First I destroyed the API on purpose.\
Then I destroyed three ways to automate it.\
And what was left became a tool for the team to build better.

> If more people had a security mindset, services that compromise privacy wouldn’t have such a sizable market share — and Facebook would be totally different. Laptops wouldn’t be lost with millions of unencrypted Social Security numbers on them, and we’d all learn a lot fewer security lessons the hard way. The power grid would be more secure. Identity theft would go way down. Medical records would be more private. If people had the security mindset, they wouldn’t have tried to look at Britney Spears’ medical records, since they would have realized that they would be caught.

Destroy.\
Learn.\
Build.

And do it all again.\
That’s the fun of it.

> Yet each man kills the thing he loves\
> By each let this be heard,\
> Some do it with a bitter look,\
> Some with a flattering word,\
> The coward does it with a kiss,\
> The brave man with a sword!

---

**Bibliography**

1. SCHNEIER, Bruce. **The Security Mindset**. Schneier on Security, 2008. Available at: <https://www.schneier.com/blog/archives/2008/03/the_security_mi_1.html>. Accessed: Jul 20, 2026.
2. **Principles of Chaos Engineering**. Chaos Engineering, [n.d.]. Available at: <https://principlesofchaos.org/>. Accessed: Jul 20, 2026.
3. WILDE, Oscar. **The Ballad of Reading Gaol**. London: Leonard Smithers, 1898. Excerpt.

*Originally published in Portuguese on [Medium, in TOTVS Developers](https://medium.com/totvsdevelopers/usando-a-intelig%C3%AAncia-artificial-para-atacar-a-pr%C3%B3pria-api-acc7c343eb69).*
