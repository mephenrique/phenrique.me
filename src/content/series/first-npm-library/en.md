---
title: "Building and publishing my first npm library"
description: "What it took to build, validate, and safely publish my first TypeScript library to npm, from local tooling with Vite+ to tokenless releases."
slug: "building-and-publishing-my-first-npm-library"
translationKey: "first-npm-library"
locale: "en"
parts:
  - post: "building-a-typescript-library-with-vite-plus"
    question: "What actually goes into the tarball, and how do I know it works?"
  - post: "publishing-my-first-library-and-npm-package"
    question: "How does npm know this upload really came from me, without storing a token?"
  - title: "Releasing a second package and an unscoped alias"
    question: "How does the pipeline behave once the one-time setup is done?"
---

The library is `@br-toolkit/core`. Its [source and release workflow](https://github.com/mephenrique/br-toolkit) are public, and so is the [release runbook](https://github.com/mephenrique/br-toolkit/blob/main/RELEASING.md). Each part answers one question, so you can start with the one you need.
