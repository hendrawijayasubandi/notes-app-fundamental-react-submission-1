import React from 'react';

function SearchBar({ search, onSearch }) {
    const onSearchChange = (event) => {
        onSearch(event.target.value);
    };

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search notes by title..."
                value={search}
                onChange={onSearchChange}
                className="search-input"
            />
        </div>
    );
}

export default SearchBar;
