---
layout: article
title: "Learning Strength from Relative Comparisons"
permalink: /relative-comparisons.html
lang: en
---

Suppose an online chess game stores all the chess match data. How does that it assign a ranking score to each player that makes sense?

Suppose Player A has played 100 games with Player B, and A has won 70 times and lost 30 times. We should expect Player A's score to be higher than B. 

Similarly, if B has won like 90 out of 100 games against Player C, we should expect B to have higher score than C. And logically A should also have a higher score over C.

But what if A has never played with C. Can we use existing score to "guess" the probability that A may win against C?

Bradley and Terry (1952) solved this problem in a very interesting way.

They added a assumption to the problem: they want to assign a strength score to each player such that the difference between the score of 2 players can be used to predict win rate:

P(player i win vs j) = sigmoid(s_i - s_j)

sigmoid has the interesting property that 
1. it turns any input into a number between 0-1,
2. f(x) + f(-x) = 1
this makes sigmoid perfect for describing probability / win rate

![Sigmoid curve mapping a score difference to a probability](assets/sigmoid.png)

So the problem becomes more concrete: Given a bunch of game play data, how do we assign strength score (s) to each player, to reduce some kind of loss function*.

Say the data is like:
1. A win over B for 700 times
2. A lose to B for 300 times
3. B win over C for 200 times
4. B lose to C for 10 times
5. ...

We want to optimize for the loss function:
Loss = SUM of -log(sigmoid(s[game.winner] - s[game.loser])) for each game

This is essentially the cross entropy, using sigmoid of score difference as the probability of winner winning the game.

We can then use gradient descent to optimize for the loss and find the optimal score for each player.

Whats really interesting is even though player A may have never played with C, we can generalize from the score and infer A's win probability: sigmoid(A.score - C.score)
