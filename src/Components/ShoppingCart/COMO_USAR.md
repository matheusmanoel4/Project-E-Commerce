# Sistema de Carrinho de Compras

## Como Usar

### 1. Acessar o Carrinho
O botão "Carrinho" no header agora leva para a página do carrinho em `/carrinho`.

### 2. Adicionar Produtos ao Carrinho

#### Opção A: Usando a função `addToCart`
```javascript
import { addToCart } from '../../utils/cartUtils';

// Em qualquer componente
const handleAddProduct = () => {
  addToCart({
    id: 1,
    name: 'Produto Exemplo',
    price: 99.99,
    description: 'Descrição do produto',
    image: 'url-da-imagem.jpg',
    quantity: 1
  });
};
```

#### Opção B: Usando o componente ProductCard
```javascript
import ProductCard from '../ShoppingCart/ProductCard';

// Em uma página de produtos
<ProductCard 
  product={{
    id: 1,
    name: 'Produto',
    price: 99.99,
    description: 'Descrição',
    image: 'url'
  }}
/>
```

### 3. Funções Utilitárias Disponíveis

```javascript
import { 
  addToCart, 
  getCart, 
  getCartTotal, 
  getCartItemCount,
  removeFromCart,
  clearCart
} from '../../utils/cartUtils';

// Adicionar ao carrinho
addToCart(product);

// Obter carrinho completo
const cart = getCart();

// Obter total
const total = getCartTotal();

// Obter contagem de itens
const count = getCartItemCount();

// Remover produto
removeFromCart(productId);

// Limpar carrinho
clearCart();
```

## Estrutura

- **ShoppingCart.jsx** - Página completa do carrinho
- **CartIcon.jsx** - Ícone com badge no header
- **ProductCard.jsx** - Card de produto reutilizável
- **cartUtils.js** - Funções utilitárias

## Armazenamento

O carrinho é armazenado no `localStorage` com a chave `shoppingCart`.

Estrutura dos dados:
```javascript
[
  {
    id: 1,
    name: "Produto",
    price: 99.99,
    description: "...",
    image: "url",
    quantity: 2
  }
]
```
