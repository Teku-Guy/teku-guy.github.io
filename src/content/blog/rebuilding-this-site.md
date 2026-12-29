---
title: Rebuilding this site in Liquid Glass
description: Notes from moving my portfolio to Astro and Tailwind, and building a glass material that actually bends light.
pubDate: 2026-12-28
draft: true
---

> Draft. This post was started for me as a placeholder while the blog was being set up. It only shows in development. Rewrite it in your own words, then set `draft: false` to publish.

I rebuilt this site from the ground up. These are the parts worth writing down.

## The stack

The site is built with Astro and styled with Tailwind CSS v4. Pages are static HTML, and the motion is plain JavaScript running in one animation loop.

## Glass that bends

The design is based on Apple's Liquid Glass. Frosted glass is easy on the web: blur whatever is behind an element. Liquid Glass is different. It is nearly clear, and it bends what is behind it around the rim, like a lens.

In Chromium browsers each glass surface gets its own SVG filter. A displacement map is drawn for the element's exact size and corner radius, and the filter uses it to bend the backdrop at the edges, with a slightly different strength per colour channel so the rim picks up a faint colour fringe.

Safari and Firefox cannot use an SVG filter as a backdrop, so they get a frosted fallback with a hairline highlight on the edge.

## What I would do differently

Write this section.
