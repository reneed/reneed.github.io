# Device Trust Studio

An independent, interactive product portfolio project by Ruining Sun.

[Open the live project](https://reneed.github.io/projects/device-trust/) · [Professional portfolio](https://reneed.github.io/)

## Product goal

Explore how fictional phone assurance, device context, and customer intent can support risk-aware verification journeys for digital payments, wallets, and sign-in. The focus is on explainable routes, accessible recovery, security and customer friction — not a production fraud score.

Choose one of six synthetic cases, edit the inputs, and compare two illustrative policy approaches. All outcomes are next-step **verification routes**, never identity or payment approval.

## Run locally

No package installation, build step, paid service, or API key is needed. From this directory, open `index.html` in a modern browser. Alternatively run:

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

## Code and tests

- `index.html`: accessible, responsive interactive product, inputs, evidence cards, policy comparison and product brief.
- `engine.js`: separate deterministic example-routing model, synthetic cases, reason explanations and workload summaries, usable from a browser or Node.
- `engine.test.js`: dependency-free Node.js tests, including all supported input combinations and invalid input.

Run:

```sh
node --test engine.test.js
```

## Product considerations

**Problem:** Verify customer requests with appropriate assurance while minimizing unnecessary checks. A single phone signal cannot establish customer identity or consent.

**Hypothesis:** Combining independently assessed evidence with context and customer intent can support better verification routing. Unknown or missing data requires a suitable alternative; it is not a fraud verdict.

**Measurement:** In a real pilot, evaluate confirmed fraud loss, transaction completion, false-positive reviews, additional verification rates, recovery success, and resolution time. The displayed comparisons count six fictional cases only. They are not evidence of fraud reduction or comparative policy effectiveness.

**Production boundary:** A real service needs consent and privacy review, validated signal providers, secure backend authentication and risk systems, accessibility and recovery plans, oversight, incident handling and controls independent of this concept.

All code, scenario categories, and example routes here are fictional educational artifacts. No employer data, network/SIM/device access, private risk rules, production credentials, integrations, or real transactions are included. This is not security advice or an authentication system.
