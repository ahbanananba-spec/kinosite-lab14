import { memo } from "react";
import Button from "../common/Button";

function MovieFilters({ searchValue, onSearchChange, sortOrder, onSortChange, onReset }) {
  return (
    <div className="movie-filters">
      <label className="catalog-search">
        <span>Поиск фильма</span>
        <input
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Например, The Godfather..."
          aria-label="Поиск фильма"
        />
      </label>

      <label className="sort-control">
        Сортировка
        <select value={sortOrder} onChange={(event) => onSortChange(event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="rating">По рейтингу</option>
          <option value="price-asc">Билет: сначала дешевле</option>
          <option value="price-desc">Билет: сначала дороже</option>
          <option value="year-desc">Сначала новые</option>
        </select>
      </label>

      <Button variant="outline" onClick={onReset}>Сбросить фильтры</Button>
    </div>
  );
}

export default memo(MovieFilters);