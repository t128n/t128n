---
title: Hyperpersonal Apps
description: Code got cheap, so the default answer to a small personal problem is now to build the tool yourself.
publishedAt: 2026-12-10
---

Code got cheap. Cheap enough that for a small, specific, personal problem, asking for the tool is now faster than searching for one.

I noticed it while preparing a workshop. I had an agent fact-check my sources, which left me with 61 tiny pull requests to read one by one. GitHub is not built for that. It was slow, and it showed me the unicorn. So I asked DeepSeek for a single page that put all 61 questions on one screen. I had it the same afternoon.

None of that is GitHub’s fault. It is built for a different problem: people reviewing each other’s changes, with permissions, history, threads, and a merge button that has to be safe for a team. All of that is a tax when the author, the reviewer and the only person who cares are the same person.

A general-purpose tool is built for everyone’s problem. Using it on yours is a negotiation. You bend your question into its fields, and it charges you clicks for every question it did not expect you to ask.

I call these hyperpersonal apps. Hyper, because the problem is live. It is not a product to be planned, it is something annoying me right now. Personal, because the audience is one. App, because there is a UI, and the UI is the point. The work was never impossible. Nobody wants to spend an afternoon on it the hard way.

They are throwaway by default. Mine lived for a few hours. Durability is the exception, and not the part worth having. What I keep is the ability to make it again.

The ratio used to be obvious. Searching was cheap and building was expensive, so you searched, even when the fit was bad. That inverted. Building a page for my 61 questions cost one prompt and an afternoon. Searching for a tool that reads 61 one-question pull requests would have cost the same afternoon and returned nothing. Nobody else has my 61 questions.

That is why you will not find these apps. A hyperpersonal app solves a problem with your properties: your queue, your sources, your idea of a good question. The next person with the same problem has different properties, so a shared tool would fit both of them badly. They will build their own, and it will take them an afternoon too.

Software for one-person problems was never rare because the problems were rare. It was rare because building was expensive, and nobody spends a week on a Tuesday.

What I actually like about this is not the speed.

When you build for other people, most of the work is not the problem. It is the onboarding, the settings, the empty state, the error messages, the backwards compatibility, the answer to why it broke. All of it exists because someone else has to trust a thing they did not build.

A hyperpersonal app has none of that, because there is nobody to explain it to. I know what the button does because I asked for the button. I know why the list is sorted that way because I needed it sorted that way. When it breaks, I know where to look. When it stops being useful, I delete it and feel nothing but relief.

That is the joy: not the building, but the absence of everything that comes with having users.

Once you have the name, you find the shape elsewhere. Take [ibelick’s `extract-taste` skill](https://github.com/ibelick/skills/tree/main/skills/extract-taste). It takes a visual reference and builds a canvas instead of writing a summary. Palette, fonts, type scale, the elements rebuilt in real code, all on one page you open and move around. A summary of a taste is a document. A canvas is an app.

Both answer the same way. The answer was never a sentence. It is easier to see than to read, so you build the screen that shows it. Mine answered _which of these 61 questions am I still avoiding_. The canvas answers _what does this thing actually look like_.

Not everything is a hyperpersonal app. A problem that repeats for other people is a pattern, and patterns deserve general tools. Hyperpersonal is narrower: a problem you made for yourself, or one that landed on you, and you would rather build a screen than do it the hard way.

I’m not arguing this is good. I’m saying it’s possible now, and that it feels like relief. The tool fits because nothing about it had to fit anyone else.
