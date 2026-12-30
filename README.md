# TrueSocialist

**Live quiz:** [brokencygnus.github.io/truesocialist](https://brokencygnus.github.io/truesocialist/)

An adaptive political tendency quiz for leftists. A 24-question general round identifies your closest tendency group, then targeted group questions separate related traditions inside that group.

Before you ask: yes, it's AI slop. Hopefully if this garners enough interest people can actually help to make the questions list and tendency weights more representative.

## Features

- **Direct per-tendency scoring**: each answer applies positive or negative deltas to specific tendencies instead of plotting 1D axes.
- **Skip support**: every question can be skipped without altering compatibility scores.
- **Two-stage branching**: general round (24 questions, 75% weight) narrows to the closest group(s); group rounds (54 questions total, 25% weight) differentiate closely related currents.
- **Transparent results**: expand any tendency in the ranking to see which questions pushed its score up or down, copy a text summary, or share a URL hash encoding your answers.
- **Dark and light themes**: session state auto-saves to `localStorage`, with keyboard shortcuts (`1–4` answer, `S` skip, `←` back).

## Tendency groups (54 tendencies across 8 groups)

1. **Marxism-Leninism**: Marxism-Leninism, ARML (General), ML - Post-1956 / Pragmatic, Legacy ML (KKE / Reconstitution), ARML - Hoxhaism, ARML - Stalinism, ML - Khrushchevite, MLM - Dengism, Titoism, Guevarism / Castroism, Eurocommunism, Juche
2. **Trotskyism & Fourth International**: Trotskyism, Orthodox Trotskyism, Heterodox Trotskyism
3. **Maoism & Protracted People’s War**: MLM, ML - Mao Zedong Thought, MLMpM - Gonzalo Thought, MLMpM - National Democratic (CPP), Maoism-Third Worldism, Prachanda Path
4. **Left Communism**: Left Communism, Italian Left (Programma / ICP), Internationalist Left (Battaglia Comunista), Council Communism, Council Communism - Unitarian, Council Communism - Dualist, Invariance / Anti-Domestication
5. **Communization, Situationism & Autonomism**: Communization Theory, Situationism, Autonomism, Left-Accelerationism
6. **Classical & Revolutionary Marxism**: Classical Marxism, Orthodox Marxism, Leninism, Luxemburgism, De Leonism
7. **Democratic, Market & Eco-Socialism**: Democratic Socialism, Social Democracy, Market Socialism, Guild Socialism, Eco-Socialism, Social Ecology / Communalism, Neozapatismo
8. **Anarchism & Anti-Authoritarianism**: Libertarian Socialism, Anarcho-Communism, Anarcho-Collectivism, Anarcho-Syndicalism, Platformism / Especifismo, Insurrectionary Anarchism, Anarchism without Adjectives, Mutualism, Anarcho-Primitivism, Egoism

## Running locally

Requires Node.js 18+. Zero npm dependencies.

```bash
npm start
```

Open `http://127.0.0.1:4173`.

## Validation and stats

```bash
npm run stats:update
npm test
```

`npm test` checks tendency IDs, group mappings, question schemas, adaptive group routing, skip neutrality, URL hash round-tripping, general/group weighting, and confirms that all 54 tendencies can finish `#1`.
