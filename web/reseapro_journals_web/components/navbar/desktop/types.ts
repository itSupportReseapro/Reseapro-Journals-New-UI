export type NavbarItem = {
  id?: string;
  label: string;
  href?: string;
  hasDropdown?: boolean;
  children?: NavbarItem[];
};

export type NavbarProps = {
  navigationItems?: NavbarItem[];
  loginLabel?: string;
  loginHref?: string;
  submitLabel?: string;
  submitHref?: string;
  advanceSearchLabel?: string;
  advanceSearchHref?: string;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  supportsJournalFilters?: boolean;
  isAuthenticated?: boolean;
  onLogout?: () => void | Promise<void>;
};
