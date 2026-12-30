const isAlive = (cell, neighbours) =>
  neighbours === 3 || (Boolean(cell) && neighbours === 2) ? 1 : 0;

const generate = (root) => new Array(root * root).fill(0);

const regenerate = (cells) => cells.map((cell) => isAlive(cell, 0));

module.exports = {
  isAlive,
  generate,
  regenerate,
};
