import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import Header from "../Shared/Header";
import "./PesquisaProdutos.css";

const PesquisaProdutos = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFromUrl = searchParams.get("q") || "";
  const categoryIdFromUrl = searchParams.get("category") || null;
  const categoryNameFromUrl = searchParams.get("catName") || "";
  const [searchInput, setSearchInput] = useState(queryFromUrl);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [searchError, setSearchError] = useState("");
  const abortControllerRef = useRef(null);

  const navigate = useNavigate();

  const brlFormatter = useMemo(
    () =>
      new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
    []
  );

  useEffect(() => {
    setSearchInput(queryFromUrl);
  }, [queryFromUrl]);

  useEffect(() => {
    // If category param is present, search by categoryId; otherwise fallback to name search
    const categoryId = categoryIdFromUrl ? Number(categoryIdFromUrl) : null;
    const normalizedQuery = queryFromUrl.trim();

    if (!categoryId && !normalizedQuery) {
      setProducts([]);
      setSearchError("");
      setLoadingProducts(false);
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const fetchProducts = async () => {
      setLoadingProducts(true);
      setSearchError("");

      try {
        let response;
        if (categoryId) {
          response = await axios.get(`/api/products?categoryId=${categoryId}`, { signal: controller.signal });
        } else {
          response = await axios.get(`/api/products/name/${encodeURIComponent(normalizedQuery)}`, { signal: controller.signal });
        }

        setProducts(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        if (error.name === "CanceledError" || error.code === "ERR_CANCELED") {
          return;
        }

        console.error("Erro ao buscar produtos:", error);
        setProducts([]);
        setSearchError("Nao foi possivel carregar os produtos agora.");
      } finally {
        if (abortControllerRef.current === controller) {
          setLoadingProducts(false);
          abortControllerRef.current = null;
        }
      }
    };

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [queryFromUrl, categoryIdFromUrl]);

  const handleSearchSubmit = (value) => {
    const normalizedSearch = (value || "").trim();

    if (!normalizedSearch) {
      setSearchParams({});
      setProducts([]);
      setSearchError("");
      return;
    }

    setSearchParams({ q: normalizedSearch });
  };

  return (
    <div className="pesquisa-page">
      <Header
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="pesquisa-container">
        <section className="pesquisa-header">
          <h1>Resultados da pesquisa</h1>
          {categoryIdFromUrl ? (
              <p>Exibindo produtos para a categoria "{categoryNameFromUrl || categoryIdFromUrl}".</p>
            ) : queryFromUrl.trim() ? (
              <p>Exibindo produtos para "{queryFromUrl.trim()}".</p>
            ) : (
              <p>Digite um nome de produto para pesquisar.</p>
            )}
        </section>

        <div className="pesquisa-layout">
          <aside className="filtros-slot" aria-label="Espaco reservado para filtros">
            <h2>Filtros</h2>
            <p>Espaco fixo reservado para filtros.</p>
          </aside>

          <section className="pesquisa-content">
            {loadingProducts && <p className="pesquisa-info">Buscando produtos...</p>}

            {searchError && <p className="pesquisa-error">{searchError}</p>}

            {!loadingProducts && !searchError && queryFromUrl.trim() && products.length === 0 && (
              <p className="pesquisa-info">Nenhum produto encontrado para "{queryFromUrl.trim()}".</p>
            )}

            {!loadingProducts && products.length > 0 && (
              <section className="produtos-grid">
                {products.map((product) => (
                  <article
                    className="produto-card"
                    key={product.id}
                    onClick={() => navigate(`/produto/${product.id}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        navigate(`/produto/${product.id}`);
                      }
                    }}
                  >
                    {product.photo_url ? (
                      <img
                        className="produto-imagem"
                        src={`/api${product.photo_url}`}
                        alt={product.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="produto-imagem-placeholder" aria-hidden="true"></div>
                    )}
                    <div className="produto-info">
                      <h2>{product.name}</h2>
                      <p className="produto-preco">{brlFormatter.format(Number(product.price) || 0)}</p>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default PesquisaProdutos;