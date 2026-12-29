---
layout: article
title: "Learning Strength from Relative Comparisons"
permalink: /relative-comparisons.html
lang: en
math: true
---

Suppose an online chess game stores all the chess match data. How does it assign a ranking score to each player that makes sense?

Suppose Player A has played 100 games with Player B, and A has won 70 times and lost 30 times. We should expect Player A's score to be higher than B’s.

Similarly, if B has won 90 out of 100 games against Player C, we should expect B to have a higher score than C. We’d also expect A to rank above C.

But what if A has never played against C? Can we use their scores to estimate the probability that A would win?

Bradley and Terry (1952) solved this problem in a very interesting way.

Their idea was to give each player a strength score and use the difference between two players’ scores to predict who wins. The probability that player *i* beats player *j* is

```math
P(i \text{ beats } j) = \sigma(s_i - s_j)
```

Here σ is the sigmoid function. It takes any score difference and returns a probability between 0 and 1.

```math
\sigma(x) = \frac{1}{1 + e^{-x}}
```

Swapping the players reverses the sign of the score difference. If we leave out draws, the two win probabilities add up to 1.

```math
\sigma(x) + \sigma(-x) = 1
```

![Sigmoid curve mapping a score difference to a probability](assets/sigmoid.png)

So how do we learn each player’s strength score from the games they’ve played?

Suppose we have a larger set of results.

1. A beat B 700 times.
2. B beat A 300 times.
3. B beat C 200 times.
4. C beat B 10 times.

For each game, take the score of the winner minus the score of the loser. Applying the sigmoid gives us the probability the model assigned to the outcome we saw.

```math
p_g = \sigma(s_{\text{winner of }g} - s_{\text{loser of }g})
```

Our loss is the sum of the negative log probabilities over all games.

```math
L = -\sum_{g\,\in\,\text{games}} \log p_g
```

This is the binary cross-entropy loss summed over the games. We can use gradient descent to adjust the scores to minimize it.

Here’s what I find interesting. Even if A and C have never played each other, we can use the scores we learned from their games against B to estimate A’s chance of winning.

```math
P(A \text{ beats } C) = \sigma(s_A - s_C)
```
