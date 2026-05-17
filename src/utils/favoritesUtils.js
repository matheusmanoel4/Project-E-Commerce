const FAVORITES_KEY = 'favoritos';

const parseFavorites = () => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => item && item.id != null);
  } catch {
    return [];
  }
};

const saveFavorites = (favorites) => {
  const normalized = Array.isArray(favorites)
    ? favorites.map((item) => ({
        id: item.id,
        name: item.name || '',
        price: Number(item.price) || 0,
        description: item.description || '',
        image: item.image || null,
      }))
    : [];

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(normalized));
  return normalized;
};

export const getFavorites = () => parseFavorites();

export const addFavorite = (product) => {
  if (!product || product.id == null) {
    return false;
  }

  const favorites = parseFavorites();
  const exists = favorites.some((item) => String(item.id) === String(product.id));
  if (exists) {
    return true;
  }

  favorites.push({
    id: product.id,
    name: product.name || '',
    price: Number(product.price) || 0,
    description: product.description || '',
    image: product.image || null,
  });

  saveFavorites(favorites);
  return true;
};

export const removeFavorite = (productId) => {
  const favorites = parseFavorites().filter(
    (item) => String(item.id) !== String(productId)
  );

  return saveFavorites(favorites);
};

export const isFavorite = (productId) => {
  return parseFavorites().some((item) => String(item.id) === String(productId));
};

export const clearFavorites = () => {
  localStorage.removeItem(FAVORITES_KEY);
  return [];
};
