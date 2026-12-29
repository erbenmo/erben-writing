---
layout: article
title: "Understanding AUROC by Counting Pairs"
permalink: /auroc.html
lang: en
---

AUROC is useful for evaluating binary classifier, but I never fully understood its actual meaning. Like I know higher TPR / lower FPR is better, but why are we measuring the total area under the curve?

Today I finally understand the actual meaning of AUROC. It turns out to be quite interesting.

Quick recap of AUROC: assuming we are trying to build a classifier of rare pokemon based on its appearance. For a given pokemon, the classifier returns a rarity score. For example:

| Rank | Pokémon | Rarity score | Ground truth |
| ---: | ------- | -----------: | ------------ |
|    1 | Mew     |           98 | Rare         |
|    2 | Pikachu |           94 | Common       |
|    3 | Lapras  |           89 | Rare         |
|    4 | Vulpix  |           82 | Common       |

We can create a simple policy for this binary classifier:

```
THRESHOLD = 95
def is_rare(pokemon):
    return score(pokemon) >= THRESHOLD
```

AUROC basically says, try this classifier with different threshold value. For each threshold, gather the true positive rate (TPR) and false positive rate (FPR). TPR is the percentage of rare pokemons that are actually classified as rare. FPR is the percentage of common pokemons that got misclassified as rare.

Say we pick 95 as the threshold - Mew (score 98) is correctly classified as rare, Lapras is not. So TPR is 50%. Both Pikachu and Vulpix are correctly classified as common, so FPR is 0.

If we try other threshold, we can gradually plot the entire curve, and calculate the area under the curve:

![ROC curve with area 0.75](assets/roc.png)

But this feels really unintuitive to me, we need to adjust the threshold, we need to understand TPR / FPR, etc. 

I think a more intuitive way to understand AUROC is to treat the graph as a pair-wise "combat" matrix. From our dataset, we have X rare pokemons and Y common pokemons. We enumerate all X * Y pairs of rare vs common, and we basically ask our classifier: pick the rare pokemon out of each pair. AUROC is the success rate of the classifier across all pairs:

![Three correct rankings across four pairs of Pokémon](assets/pairs.png)

In the same example, Mew was able to beat both Pikachu and Vulpix, and Lapras is able to beat Vulpix - hence the classifier is predicting correctly 3 out of 4 times. The boundary between winning cells and losing cells (assuming both axis are sorted by score) is exactly the "ROC" curve!

It is pretty neat that the same underlying concept can be interpreted in 2 different ways! For now, Heisenberg's interpretation seems to make more sense to me than Schrödinger's!
