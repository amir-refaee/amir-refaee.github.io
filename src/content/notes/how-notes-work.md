---
title: How notes work (template)
description: A sample note showing frontmatter, math, quotes, and code. It is a draft, so it only appears on your local dev server.
date: 2026-10-23
source:
  title: 'Reinforcement Learning: An Introduction'
  authors: Sutton & Barto
  year: 2018
  url: http://incompleteideas.net/book/the-book-2nd.html
tags: [template]
draft: true
---

Copy this file, rename it (the file name becomes the URL), and set `draft: false` when it's ready. Delete this one whenever you like.

## Frontmatter

`title`, `description`, and `date` are required. `source` is optional and renders as the card above; use it for the paper, book, or talk the note is about. `tags` are free-form.

## Math

Inline math works with single dollar signs, like the discount factor $\gamma \in [0, 1)$. Display math uses double dollar signs:

$$
V^\pi(s) = \mathbb{E}_\pi\left[\sum_{t=0}^{\infty} \gamma^t r_{t+1} \,\middle|\, s_0 = s\right]
$$

$$
\nabla_\theta J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}\left[\sum_t \nabla_\theta \log \pi_\theta(a_t \mid s_t)\, A^{\pi}(s_t, a_t)\right]
$$

## Everything else

> Block quotes are good for the one sentence from the paper you keep coming back to.

Code blocks are highlighted and follow the light/dark theme:

```python
def td_update(v, s, r, s_next, alpha=0.1, gamma=0.99):
    v[s] += alpha * (r + gamma * v[s_next] - v[s])
```

Lists, **bold**, _italics_, [links](https://example.com), and footnotes[^1] all work too.

[^1]: Like this one.
