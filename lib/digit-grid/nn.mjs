function layer(input, weights, biases) {
  return weights.map((row, i) =>
    row.reduce((sum, weight, j) => sum + weight * input[j], biases[i]));
}

export function forward(model, pixels) {
  const hidden = layer(pixels, model.W1, model.b1).map(x => Math.max(0, x));
  const scores = layer(hidden, model.W2, model.b2);
  const max = Math.max(...scores);
  const exps = scores.map(x => Math.exp(x - max));
  const total = exps.reduce((a, b) => a + b, 0);
  return { hidden, probabilities: exps.map(x => x / total) };
}

export function predict(model, pixels) {
  const { probabilities } = forward(model, pixels);
  const digit = probabilities.indexOf(Math.max(...probabilities));
  return { digit, probabilities };
}

export function createModel(random = Math.random) {
  function matrix(rows, cols) {
    return Array.from({ length: rows }, () => Array.from({ length: cols }, () =>
      Math.sqrt(-2 * Math.log(1 - random()) / cols) * Math.cos(2 * Math.PI * random())));
  }
  return { W1: matrix(16, 64), b1: Array(16).fill(0), W2: matrix(10, 16), b2: Array(10).fill(0) };
}

export function step(model, pixels, label, lr) {
  const { hidden, probabilities } = forward(model, pixels);
  const loss = -Math.log(probabilities[label] + 1e-12);
  const outputError = probabilities.slice();
  outputError[label] -= 1;
  const hiddenError = hidden.map((activation, j) => activation > 0
    ? outputError.reduce((sum, e, i) => sum + model.W2[i][j] * e, 0)
    : 0);

  function update(weights, biases, input, errors) {
    weights.forEach((row, i) => {
      const delta = lr * errors[i];
      for (let j = 0; j < row.length; j++) row[j] -= delta * input[j];
      biases[i] -= delta;
    });
  }
  update(model.W2, model.b2, hidden, outputError);
  update(model.W1, model.b1, pixels, hiddenError);
  return loss;
}
