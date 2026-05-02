/**
 * Funções utilitárias para gerenciar o carrinho de compras
 */

export const addToCart = (product) => {
  if (!product || !product.id) {
    console.error('Produto inválido');
    return false;
  }

  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += product.quantity || 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      description: product.description || '',
      image: product.image || null,
      quantity: product.quantity || 1
    });
  }

  saveCart(cart);
  window.dispatchEvent(new Event('cartUpdated'));
  return true;
};

export const getCart = () => {
  const cart = localStorage.getItem('shoppingCart');
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart) => {
  localStorage.setItem('shoppingCart', JSON.stringify(cart));
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const getCartItemCount = () => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};

export const removeFromCart = (productId) => {
  const cart = getCart();
  const filtered = cart.filter(item => item.id !== productId);
  saveCart(filtered);
  window.dispatchEvent(new Event('cartUpdated'));
};

export const clearCart = () => {
  saveCart([]);
  window.dispatchEvent(new Event('cartUpdated'));
};
