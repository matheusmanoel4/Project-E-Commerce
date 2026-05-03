/**
 * Funções utilitárias para gerenciar o carrinho de compras
 */

export const addToCart = (product) => {
  const productId = product?.id || product?._id;
  if (!product || !productId) {
    console.error('Produto inválido');
    return false;
  }

  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);
  const quantity = Number(product.quantity) > 0 ? Number(product.quantity) : 1;
  const price = Number(product.price) || 0;
  const image = product.image || product.photo_url || null;

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price,
      description: product.description || '',
      image,
      quantity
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
