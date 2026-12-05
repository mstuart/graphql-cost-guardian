<div align="center">
  <img
    src="docs/assets/logo.svg"
    alt="graphql-cost-guardian — Analyze and limit the cost of GraphQL queries using configurable field costs"
    width="720"
  >
</div>

<p align="center">
  <strong
    >Analyze and limit the cost of GraphQL queries using configurable field
    costs</strong
  >
</p>

<p align="center">
  <a
    href="https://github.com/mstuart/graphql-cost-guardian/actions/workflows/main.yml"
    ><img
      src="https://github.com/mstuart/graphql-cost-guardian/actions/workflows/main.yml/badge.svg"
      alt="CI"
    ></a
  >
  <a href="LICENSE"
    ><img
      src="https://img.shields.io/badge/license-MIT-blue.svg"
      alt="License: MIT"
    ></a
  >
  <a href="https://www.npmjs.com/package/graphql-cost-guardian"
    ><img
      src="https://img.shields.io/npm/v/graphql-cost-guardian?label=npm"
      alt="npm"
    ></a
  >
  <a href="https://deepwiki.com/mstuart/graphql-cost-guardian"
    ><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a
  >
  <a href="https://socket.dev/npm/package/graphql-cost-guardian"
    ><img
      src="https://socket.dev/api/badge/npm/package/graphql-cost-guardian"
      alt="Socket"
    ></a
  >
  <img
    src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg"
    alt="Node 20+"
  >
</p>

---

## Install

```sh
npm install graphql-cost-guardian graphql
```

## Usage

```js
import analyzeCost from "graphql-cost-guardian";

const result = analyzeCost(
  `
	query {
		users {
			name
			posts {
				title
				comments {
					body
				}
			}
		}
	}
`,
  {
    fieldCosts: { "Query.users": 10 },
    maxCost: 100,
    maxDepth: 5,
  }
);

console.log(result.cost);
// => 14

console.log(result.depth);
// => 4
```

### Middleware

```js
import { createCostMiddleware } from "graphql-cost-guardian";

const analyze = createCostMiddleware({
  maxCost: 500,
  maxDepth: 10,
  defaultCost: 1,
  listCostFactor: 10,
});

// Use in your GraphQL server middleware
const result = analyze(incomingQuery);
```

## API

### `analyzeCost(query, options?)`

Analyze the cost of a GraphQL query.

#### query

Type: `string | DocumentNode`

A GraphQL query string or a parsed `DocumentNode` from `graphql`. Both `analyzeCost` and the function returned by `createCostMiddleware` accept either form.

#### options

Type: `object`

Cost values and multipliers must be finite, non-negative numbers. Limits must be non-negative numbers; `Infinity` means unbounded. Invalid numeric options throw `TypeError`.

Named fragments are counted at every reachable spread. Fragment wrappers do not add field nesting depth, and unused fragments are ignored.

##### fieldCosts

Type: `Record<string, number>`\
Default: `{}`

Mapping of `TypeName.fieldName` to custom cost values.

##### defaultCost

Type: `number`\
Default: `1`

Default cost per field when not specified in `fieldCosts`.

##### depthCostFactor

Type: `number`\
Default: `1`

Multiplier applied per nesting depth level.

##### listCostFactor

Type: `number`\
Default: `10`

Assumed list size multiplier for fields with list-related arguments (`first`, `last`, `limit`).

##### maxCost

Type: `number`

Maximum allowed cost. Throws `CostExceededError` when exceeded.

##### maxDepth

Type: `number`

Maximum allowed query depth. Throws `DepthExceededError` when exceeded.

#### Return value

Type: `{cost: number, depth: number, fields: Map<string, number>}`

### `createCostMiddleware(options)`

Returns a function `(query) => CostAnalysis` with the given options baked in.

### `CostExceededError`

Thrown when query cost exceeds `maxCost`. Has `cost` and `maxCost` properties.

### `DepthExceededError`

Thrown when query depth exceeds `maxDepth`. Has `depth` and `maxDepth` properties.

## Related

- [graphql](https://github.com/graphql/graphql-js) — The JavaScript reference implementation for GraphQL

## License

MIT
