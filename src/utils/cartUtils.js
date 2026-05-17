/**
 * Funções utilitárias para gerenciar o carrinho de compras.
 * O estado persiste no localStorage para continuidade entre páginas.
 */

const CART_STORAGE_KEY = 'carrinho';
let cartState = [];
const cartListeners = new Set();

const loadCart = () => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
};

const saveCartStorage = (cart) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    console.warn('Não foi possível salvar o carrinho no localStorage');
  }
};

const cloneItem = (item) => ({ ...item });

const normalizeCart = (cart) => {
  if (!Array.isArray(cart)) {
    return [];
  }

  return cart
    .filter((item) => item && item.id != null)
    .map((item) => ({
      id: item.id,
      name: item.name || '',
      price: Number(item.price) || 0,
      description: item.description || '',
      image: item.image || null,
      quantity: Number(item.quantity) > 0 ? Number(item.quantity) : 1
    }));
};

const emitCartChange = () => {
  const snapshot = getCart();

  cartListeners.forEach((listener) => {
    listener(snapshot);
  });
};

cartState = loadCart();

export const subscribeCart = (listener) => {
  if (typeof listener !== 'function') {
    return () => {};
  }

  cartListeners.add(listener);
  listener(getCart());

  return () => {
    cartListeners.delete(listener);
  };
};

export const addToCart = (product) => {
  const productId = product?.id || product?._id;
  if (!product || !productId) {
    console.error('Produto inválido');
    return false;
  }

  const cart = getCart();
  const existingItem = cart.find((item) => String(item.id) === String(productId));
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
  return true;
};

export const getCart = () => cartState.map(cloneItem);

export const saveCart = (cart) => {
  cartState = normalizeCart(cart);
  saveCartStorage(cartState);
  emitCartChange();
  return getCart();
};

export const getCartTotal = () => {
  return cartState.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const getCartItemCount = () => {
  return cartState.reduce((count, item) => count + item.quantity, 0);
};

export const removeFromCart = (productId) => {
  const filtered = cartState.filter((item) => String(item.id) !== String(productId));
  saveCart(filtered);
};

export const clearCart = () => {
  saveCart([]);
};
