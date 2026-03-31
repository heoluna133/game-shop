function Categories({
  categories = [],
  category,
  setCategory,
  priceRange,
  setPriceRange,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sort,
  setSort,
  clearFilters,
}) {
  return (
    <div className="filter-panel">
      <div className="filter-top">
        <div>
          <h2 className="filter-title">Browse Games</h2>
          <p className="filter-subtitle">
            Filter by category, price, and sort the list the way you want.
          </p>
        </div>

        <button className="clear-filter-btn" onClick={clearFilters}>
          Clear All Filters
        </button>
      </div>

      {/* Category Chips */}
      <div className="category-chip-list">
        {categories.map((c, i) => (
          <button
            key={i}
            className={`category-chip ${category === c ? "active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Advanced Filters */}
      <div className="advanced-filters">
        <div className="filter-group">
          <label>Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="all">All prices</option>
            <option value="under-200k">Under 200,000đ</option>
            <option value="200k-500k">200,000đ – 500,000đ</option>
            <option value="500k-1m">500,000đ – 1,000,000đ</option>
            <option value="over-1m">Over 1,000,000đ</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Min Price</label>
          <input
            type="number"
            placeholder="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Max Price</label>
          <input
            type="number"
            placeholder="No limit"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
            <option value="price-asc">Price Low → High</option>
            <option value="price-desc">Price High → Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Categories;