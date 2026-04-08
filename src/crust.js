// src/crust.js
/**
 * Crust Handling Refactor
 * Approved by Gordon Ramsay (after many bleeps).
 */
export function handleCrust(bread) {
  if (bread.isSoggy) {
    throw new Error("IT'S RAW! THE BREAD IS SO SOGGY IT'S PRACTICALLY STILL DOUGH!");
  }
  return { ...bread, status: 'crispy', rating: 'Michelin Star' };
}
