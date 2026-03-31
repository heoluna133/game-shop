import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Categories from "../components/Categories";
import GameCard from "../components/GameCard";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

function Home({
  addToCart,
  addToWishlist,
  removeFromWishlist,
  wishlist,
  cart,
  user,
  logout,
}) {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const gamesPerPage = 8;

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/games")
      .then((res) => setGames(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, priceRange, minPrice, maxPrice, sort]);

  const categories = useMemo(() => {
    const unique = [
      ...new Set(games.map((game) => game.category).filter(Boolean)),
    ];
    return ["All", ...unique];
  }, [games]);

  const matchPriceRange = (price) => {
    switch (priceRange) {
      case "under-200k":
        return price < 200000;
      case "200k-500k":
        return price >= 200000 && price <= 500000;
      case "500k-1m":
        return price > 500000 && price <= 1000000;
      case "over-1m":
        return price > 1000000;
      default:
        return true;
    }
  };

  const filteredGames = useMemo(() => {
    return [...games]
      .filter((game) =>
        game.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((game) => category === "All" || game.category === category)
      .filter((game) => matchPriceRange(Number(game.price)))
      .filter((game) =>
        minPrice === "" ? true : Number(game.price) >= Number(minPrice)
      )
      .filter((game) =>
        maxPrice === "" ? true : Number(game.price) <= Number(maxPrice)
      )
      .sort((a, b) => {
        if (sort === "name-asc") return a.title.localeCompare(b.title);
        if (sort === "name-desc") return b.title.localeCompare(a.title);
        if (sort === "price-asc") return Number(a.price) - Number(b.price);
        if (sort === "price-desc") return Number(b.price) - Number(a.price);
        return 0;
      });
  }, [games, search, category, priceRange, minPrice, maxPrice, sort]);

  const indexOfLastGame = currentPage * gamesPerPage;
  const indexOfFirstGame = indexOfLastGame - gamesPerPage;
  const currentGames = filteredGames.slice(indexOfFirstGame, indexOfLastGame);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const clearFilters = () => {
    setCategory("All");
    setPriceRange("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("default");
    setSearch("");
    setCurrentPage(1);
  };

  return (
    <div className="home-page">
      <Navbar
        setSearch={setSearch}
        cart={cart}
        wishlist={wishlist}
        user={user}
        logout={logout}
      />

      <Banner />

      <Categories
        categories={categories}
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        sort={sort}
        setSort={setSort}
        clearFilters={clearFilters}
      />

      <section className="games-section">
        <div className="browse-header">
          <h2 className="section-title">Games Collection</h2>
          <p className="result-count">
            Found <strong>{filteredGames.length}</strong> game(s)
          </p>
        </div>

        {currentGames.length > 0 ? (
          <div className="game-grid">
            {currentGames.map((game) => (
              <GameCard
                key={game._id}
                game={game}
                addToCart={addToCart}
                addToWishlist={addToWishlist}
                removeFromWishlist={removeFromWishlist}
                isWishlisted={
                  wishlist?.some((item) => item._id === game._id) || false
                }
                user={user}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">No games matched your filters.</div>
        )}

        {filteredGames.length > 0 && (
          <Pagination
            gamesPerPage={gamesPerPage}
            totalGames={filteredGames.length}
            paginate={paginate}
            currentPage={currentPage}
          />
        )}
      </section>

      <Footer />
    </div>
  );
}

export default Home;