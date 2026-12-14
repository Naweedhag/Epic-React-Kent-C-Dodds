import { createRoot } from "react-dom/client";
import * as React from "react";



type OperatorFn = (left:number, right:number) => number 

type Operator  = '+'|'-'|'*'|'/'|'%'

const operations: Record<Operator, OperatorFn> = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
  "%": (left, right) => left % right,
};

type CalculatorProps = {
  left?: number;
  operator?: keyof typeof operations;
  right?: number;
};

// type Operations = typeof operations
// type Operation = keyof Operations

function Calculator(props: CalculatorProps) {
  const { left, right, operator } = props;

  const result = operations[operator](left, right);

  return (
    <div>
      <code>
        {left}
        {operator}
        {right} = <output>{result}</output>
      </code>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Calculator</h1>
      <Calculator left={1} operator="+" right={5} />
      <Calculator left={2} operator="-" right={6} />
      <Calculator left={3} operator="*" right={7} />
      <Calculator left={4} operator="/" right={8} />
    </div>
  );
}

const rootEl = document.createElement("div");
document.body.append(rootEl);
createRoot(rootEl).render(<App />);
