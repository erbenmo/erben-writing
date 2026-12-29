---
layout: article
title: "When Being Right a Lot Makes You a Worse Predictor"
permalink: /prediction.html
lang: en
---

Imagine there is a coin and you want to predict whether a flip is up or down.

Assume this magic coin is up 70% of the time and down 30% of the time. Pure random.

And lets simplify the predictor: Imagine it is returning a constant probability of "up".

Under these assumption, the predictor should return 70% as the correct answer.

But how do you measure and prove 70% is the correct answer?

Suppose we flip 100 times and measure how many times the predictor is correct. Say the coin is up 70 times, out of which 49 times the predictor also predicts up. Similarly, coin is down 30 times and out of which 9 times the predictor predicts down. Total correct prediction is 49 + 9 = 58 out of 100.

But what if we predict Up all the time? The predictor is correct 70 times, better than 58!

But we know the correct answer is 70% not 100%. Why is the experiment not showing that?

Turns out how we measure "the total times the predictor is correct" is not the right way to measure the accuracy of the predictor.

The correct way to measure the accuracy is 0.7 * log(P) + 0.3 * log (1-P). This peaks at P == 0.7. Previously we are using 0.7 * P + 0.3 * (1-P) which can be simplified to 0.3 + 0.4 * P which peaks at P == 1.

![Accuracy peaks at 100% while expected log-likelihood peaks at 70%](assets/prediction.png)

The practical question is then, why would we want to know the actual probability 0.7 if always predicting Up gives higher chance of correct prediction in reality?

I think being able to predict the true probability is still useful. One example is there are multiple coins with different probability of Up (70%, 90%, etc). Predicting every coin is up 100% of the time doesn't help. You want to know the true probability so you can rank them.

Another more common example is LLM - think of LLM as a predictor of tokens instead of coin. For example: given "The capital of France is ", an LLM can predict Paris 100% of the time. It will be right a lot, but it is also kind of dumb. You want LLM to predict "located", "known for", "one of the most", etc. Now the LLM really needs to know the true probability of all next tokens.
