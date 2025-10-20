export const runSort = () => {
  const numbers = [5, 3, 9, 1];

  const sortedAsc = [...numbers].sort((a, b) => a - b);
  const sortedDesc = [...numbers].sort((a, b) => b - a);

  console.log("Original:", numbers);
  console.log("Ascending:", sortedAsc);
  console.log("Descending:", sortedDesc);
};

runSort();
