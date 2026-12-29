---
layout: article
title: "A Model Is a Learning Machine"
permalink: /learning-machine.html
lang: en
---

## What is model? 
Model is a learning machine:
1. A learning machine is essentially a pack of algorithms working together: neural network, gradient descent, attention, transformer, PPO/GRPO, etc.
2. Model can learn from data (pre-training)
3. Model can also learn from environment (reinforcement learning)
4. GPT/Claude are just models that have "pre-learned" its weight (from internet data, coding RL, etc)
## Prediction of Future:
1. Model will be commoditized:
	1. GPT/Claude is initially popular, but will gradually phase out like Oracle Database.
	2. Open-weight model will become the foundation for the future like Postgres.
2. Proprietary data becomes the moat
	1. Data gathered from operating the business: Domain data, domain experience, customer feedback.
## What every business will need:
1. Open-weight model
2. Proprietary data:
	1. Data collection from production.
	2. Data deduplication, quality assessment, classification and packaging.
	3. Benchmark of custom model.
3. Reinforcement learning:
	1. Rollout: simulate agent running in a prod-like environment w/ proprietary data.
	2. Reward: evaluate rollout and generate a reward
	3. Training: adjust model weights based on trajectory & reward
4. Fly wheel: 
	1. Run open-weight model in RL environment with proprietary data
	2. -> better model
	3. -> more customer
	4. -> more proprietary data
	5. back to 1
## Reasons I could be wrong
1. Model provider like GPT/Claude can train so much data that their model product is useful for > 99% of the use cases. Model is truly the king. Chance: Medium.
2. Bottleneck is in data center, power, chips, memory, etc instead of Agent/Model/Data. Chance: Low.
3. Open weight model just dies. All open-weight company turn into closed-weight. Chance: Low.
4. Custom RL training is so expensive that only a handful of company can afford it. Chance: Very low.
# Reference
- ["A frontier without an ecosystem is not stable"](https://snscratchpad.com/posts/frontier-ecosystem/)
