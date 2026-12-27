# News Comparison Prototype

An early Next.js prototype for reading several accounts of one event. Open a story to compare headlines, then explore how the mix of publishers changes across the feed.

The examples come from [a local dataset](src/data/mockData.ts). The labels and scores illustrate the interface. They are not measured ratings of real publishers. This is an independent prototype.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and choose a story. Try the search field, switch the bias display, then compare the publisher breakdown with the headlines in the cluster.

## Explore the implementation

- [Pages](src/app) for the feed, stories, and publisher views
- [Components](src/components) for search, article cards, and coverage indicators
- [Hooks](src/hooks) for switching how the labels appear

[The Melt Korea](https://github.com/JKang78/themelt) explores a similar question with a Korean-language dashboard and links to original reporting.
