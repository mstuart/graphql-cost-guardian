import type { DocumentNode } from "graphql";
import { parse } from "graphql";
import { expectError, expectType } from "tsd";
import type { CostAnalysis } from "./index.js";
import analyzeCost, {
  CostExceededError,
  createCostMiddleware,
  DepthExceededError,
} from "./index.js";

// AnalyzeCost returns CostAnalysis
const result = analyzeCost("query { users { name } }");
expectType<CostAnalysis>(result);
expectType<number>(result.cost);
expectType<number>(result.depth);
expectType<Map<string, number>>(result.fields);

// AnalyzeCost with options
const resultWithOptions = analyzeCost("query { users { name } }", {
  defaultCost: 2,
  depthCostFactor: 1.5,
  fieldCosts: { "Query.users": 10 },
  listCostFactor: 20,
  maxCost: 100,
  maxDepth: 5,
});
expectType<CostAnalysis>(resultWithOptions);

// CostExceededError
const costError = new CostExceededError(150, 100);
expectType<CostExceededError>(costError);
expectType<number>(costError.cost);
expectType<number>(costError.maxCost);
const costAsError: Error = costError;
expectType<Error>(costAsError);

// DepthExceededError
const depthError = new DepthExceededError(6, 5);
expectType<DepthExceededError>(depthError);
expectType<number>(depthError.depth);
expectType<number>(depthError.maxDepth);
const depthAsError: Error = depthError;
expectType<Error>(depthAsError);

// CreateCostMiddleware
const middleware = createCostMiddleware({ maxCost: 100 });
expectType<(query: string | DocumentNode) => CostAnalysis>(middleware);
const middlewareResult = middleware("query { users { name } }");
expectType<CostAnalysis>(middlewareResult);

const document = parse("query { users { name } }");
expectType<CostAnalysis>(analyzeCost(document));
expectType<CostAnalysis>(middleware(document));

// AnalyzeCost requires query argument
expectError(analyzeCost());
