import searchIcon from "../public/header/search.svg";

export default function SearchField({ className = "", ...inputProps }) {
  const mask = `url("${searchIcon.src}") center / contain no-repeat`;
  const fieldClassName = ["search-field", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fieldClassName}>
      <input
        className="search-field__control"
        type="search"
        {...inputProps}
      />
      <button
        className="search-field__button"
        type="submit"
        aria-label="Search"
      >
        <span
          className="search-icon search-field__icon"
          style={{ WebkitMask: mask, mask }}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
