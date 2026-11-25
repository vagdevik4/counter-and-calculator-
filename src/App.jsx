
import React, { useState } from 'react';

function App() {

  // Counter state
  const [count, setCount] = useState(0);

  // Calculator states
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  // Calculator functions
  const calculate = (operator) => {
    let a = Number(num1);
    let b = Number(num2);

    if (num1 === '' || num2 === '') {
      setResult('Enter both numbers');
      return;
    }

    switch (operator) {
      case '+':
        setResult(a + b);
        break;

      case '-':
        setResult(a - b);
        break;

      case '*':
        setResult(a * b);
        break;

      case '/':
        setResult(b === 0 ? 'Cannot divide by zero' : a / b);
        break;

      default:
        setResult('');
    }
  };

  return (
    <div>
      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <hr />

      <h1>Calculator Application</h1>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={() => calculate('+')}>+</button>
      <button onClick={() => calculate('-')}>-</button>
      <button onClick={() => calculate('*')}>*</button>
      <button onClick={() => calculate('/')}>/</button>

      <h2>Result: {result}</h2>

    </div>
  );
}

export default App;
