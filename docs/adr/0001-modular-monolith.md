# 1. Modular monolith instead of microservices

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

DARK BITES is a single bakery expecting at most a few hundred orders a day. One developer builds and maintains the system. Placing an order touches products, daily stock limits, delivery slots, payments and notifications, and these must succeed or fail together.

## Decision

Build one NestJS application with one PostgreSQL database, split into feature modules (catalogue, orders, payments and so on) with strict boundaries:

- A module uses another only through what that module exports.
- Outside services (Razorpay, WhatsApp, Google Maps) are reached only through an `integrations/` layer.
- No Redis, message queue or separate services unless a measured problem requires them.

## Consequences

- **Good:** one deploy, one log stream, one database transaction across orders, stock and payments; low hosting cost; simple local setup.
- **Bad:** everything scales together; a crash affects the whole API. Acceptable at this size.
- **Later:** if the business grows to several shops or thousands of orders a day, the first change would be a job queue for notifications, not microservices. The module boundaries make that split possible.
