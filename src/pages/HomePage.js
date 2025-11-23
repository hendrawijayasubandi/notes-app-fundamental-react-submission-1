import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/local-data';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';

function HomePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [notes, setNotes] = useState([]);
    const [keyword, setKeyword] = useState(searchParams.get('search') || '');

    useEffect(() => {
        const activeNotes = getActiveNotes();
        setNotes(activeNotes);
    }, []);

    const onDeleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            deleteNote(id);
            setNotes(getActiveNotes());
        }
    };

    const onArchiveHandler = (id) => {
        archiveNote(id);
        setNotes(getActiveNotes());
    };

    const onSearchHandler = (keyword) => {
        setKeyword(keyword);
        setSearchParams({ search: keyword });
    };

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <div className="home-page">
            <h2>Active Notes</h2>
            <SearchBar search={keyword} onSearch={onSearchHandler} />
            {filteredNotes.length > 0 ? (
                <NoteList
                    notes={filteredNotes}
                    onDelete={onDeleteHandler}
                    onArchive={onArchiveHandler}
                />
            ) : (
                <div className="empty-state">
                    {keyword ? 'No notes found matching your search.' : 'No active notes.'}
                    <br />
                    <Link to="/notes/new">Create one now</Link>
                </div>
            )}
        </div>
    );
}

export default HomePage;
