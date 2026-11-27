export default function SearchBar() {
  return (
    <div className="sticky top-0 z-10 bg-base-bg/80 backdrop-blur-md pb-3 pt-2 px-1">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="w-5 h-5 fill-base-text-500 group-focus-within:fill-base-primary transition-all duration-300"
          >
            <g>
              <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"></path>
            </g>
          </svg>
        </div>

        <input
          type="text"
          placeholder="Ara"
          className="w-full bg-base-surface-100 border border-transparent text-base-text-50 text-[15px] font-medium rounded-full pl-12 pr-4 py-3.5 
                     placeholder:text-base-text-500 placeholder:font-normal
                     focus:outline-none focus:border-base-primary focus:bg-base-bg
                     focus:shadow-[0_0_20px_rgba(0,161,228,0.1)]
                     transition-all duration-300"
        />
      </div>
    </div>
  );
}
