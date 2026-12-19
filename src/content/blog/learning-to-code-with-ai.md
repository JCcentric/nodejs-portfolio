## Introduction — Am I Building or Just Copying?

Man, what a time to be learning software development!

We have access to tools that can explain unfamiliar programming languages, help us understand error messages, and even generate entire applications from a simple description. Something that once took me hours to figure out on my own can now be explained to me in minutes.

But with that convenience comes a question that I think every aspiring software developer needs to ask themselves: **Am I actually learning how to build software, or am I just learning how to ask AI to build it for me?**

There's a difference, and I believe it's an important one.

I'm a huge advocate for utilizing artificial intelligence as part of the learning process. I use it throughout my own software development journey. However, I also strongly believe that AI should help me become a better developer, not become the developer in my place. After all, what good is having a portfolio full of projects if I can't explain how I built any of them?

## The Convenience of Having an Answer

Let's be honest. When you've been staring at your screen trying to figure out why something isn't working, the temptation to throw your entire file into ChatGPT and say, "Fix this," is pretty strong.

And sometimes? It works!

You copy the response, paste it into your project, and suddenly everything is functioning as expected. Problem solved, right? Well... the application's problem might be solved, but what about yours?

Do you know what caused the error? Do you understand why the new implementation works? Could you solve a similar problem tomorrow without asking AI the exact same question? If the answer is no, then you may have missed a valuable opportunity to learn.

My issue isn't with AI providing an explanation, reviewing your code, or suggesting a better approach. Those are things I actively encourage. My concern is when we become so focused on receiving the solution that we forget to understand the problem.

## The False Sense of Security

In the beginning, relying on AI to write your code can feel amazing. You're making progress quickly, implementing new features, and getting that satisfaction of seeing something come together.

Then your project grows.

Suddenly, you're dealing with multiple components, different dependencies, data flowing throughout your application, and errors that aren't quite as simple as a missing semicolon.

This is where I believe two things start to happen:

- We become comfortable with the idea that AI is some magical, all-knowing tool that can solve every problem we encounter.
- Eventually, we realize that it isn't.

AI can make mistakes. It can suggest approaches that don't fit the architecture of your project, misunderstand your requirements, or provide code that appears to work while introducing other problems. And if we've spent the entire development process copying and pasting without understanding, what happens when AI can't figure it out either? Now we're stuck, staring at a project we barely understand, hoping that the next prompt will somehow be the magic bullet that fixes everything.

That's not where I want to find myself as a developer.

## My Approach — Using AI as a Teacher

So how do I actually utilize AI?

Well, rather than asking ChatGPT to build an entire feature for me, I ask it to walk me through the process of building that feature myself.

A great example is the very website you're viewing right now.

When I decided to add blogging functionality to my portfolio, I could have simply asked AI to generate a complete blogging system. It probably would have given me something I could copy into my project and, with a little luck, get working. Instead, I wanted to understand how that system was built. I broke the project down into smaller steps, starting with understanding React Router and creating dynamic routes. From there, I learned how to centralize article metadata, connect Markdown files to their corresponding articles, and automatically calculate reading times.

Eventually, I started diving into search engine optimization, generating sitemap files, implementing canonical URLs, and creating structured data through a custom Vite plugin.

Man, who knew adding a blog to a portfolio would lead to learning all of that?

With each step, I worked through the implementation, submitted my code for review, discussed any corrections, and moved on to the next step when I felt comfortable with what I had learned. I didn't always write every line without assistance. Sometimes I needed an example. Sometimes I needed a more detailed explanation. The important part was making sure I understood what I was adding to my project and why. That experience was more valuable to me than simply having a finished blog. 

I now have concepts I can take with me into future projects.

## How I Prompt AI to Help Me Learn

One of the biggest differences in my experience has been changing the way I ask for assistance. Instead of asking AI to implement a feature, I tell it that my goal is to learn how to implement that feature.

Here's an example of a prompt you can use or modify to fit your own learning style:

```text
Act as my software engineering mentor, not as someone
who completes my projects for me.

I want to learn how to implement [feature] using [tech stack].

First, explain the relevant concepts and help me break
the feature into small, manageable steps.

Guide me through only one step at a time. Explain what
we are doing, why we are doing it, and how it connects
to the rest of the application.

Allow me to attempt the implementation myself before
providing a complete solution. If I get stuck, give me
a hint or a smaller example first.

When I submit my code, review it, explain any mistakes,
and suggest improvements. Help me understand the cause
of errors rather than simply fixing them for me.

Wait until I have completed the current step before
moving on to the next one.

Encourage me to consult documentation and test my code
as I progress. Question my assumptions when necessary.

My goal is not just to complete this project. My goal
is to become capable of building, explaining, debugging,
and improving software independently.
```

The beauty of this approach is that you can adjust it as you grow. If you're learning a new framework, you might need detailed examples. If you're practicing a familiar concept, you might only need a hint.

Either way, you're actively participating in the learning process.

## Don't Confuse Productivity with Progress

I want to make something clear: I don't believe using AI-generated code is inherently wrong.

There is a difference between an experienced developer utilizing AI to automate repetitive work and a beginner utilizing AI to avoid learning the fundamentals. Even experienced developers need to review and understand the code they choose to use.

For me, especially at this stage of my career, I'd rather spend an extra hour understanding a concept than save that hour only to find myself struggling with the same concept again later.

Before moving on from a feature, I try to ask myself a few questions:

- Can I explain what I implemented and why?
- Do I understand how this code interacts with the rest of my application?
- Have I tested it and considered what could go wrong?
- Could I apply what I learned to a different project?

If I can't answer those questions, then there's probably still something for me to learn. Getting something to work is an accomplishment. Understanding how it works is what allows me to keep growing.

## Becoming the Developer I Want to Be

As someone transitioning from military IT into software development, I know there's still so much for me to learn. New frameworks, different programming languages, unfamiliar design patterns, and problems I haven't even encountered yet.

And honestly? That's part of what excites me.

I don't want to lose the satisfaction of sitting down with my coffee, working through a problem, and finally having that moment where everything clicks. That's one of the reasons I fell in love with software development in the first place. AI can be an incredible resource when utilized wisely. It's a tool that can help us explore unfamiliar concepts, improve our code, and build confidence as we develop our skills. But the responsibility to think, understand, and learn ultimately belongs to us.

**Use AI to help you become the developer you aspire to be, not to replace the developer you're trying to become.**

So, for anyone reading this who's also on their journey into software engineering, keep building, keep asking questions, and most importantly, keep learning!

I'd love to hear how other developers are utilizing AI in their learning process. If you have any tips, a different perspective, or simply want to talk about software development, feel free to [contact me](https://jgilbertportfolio.vercel.app/#contact).

---

> *For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for ust do.*
>
> *— ePHESIANS 2:10 (NIV)*
