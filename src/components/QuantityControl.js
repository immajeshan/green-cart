export const quantityButtons = (product, quantity) => `
  <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Remove one ${product.name}">−</button>
  <span>${quantity}</span>
  <button type="button" data-action="increase" data-id="${product.id}" aria-label="Add one ${product.name}">+</button>
`;
