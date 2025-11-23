import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/local-data';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';

function ArchivePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [notes, setNotes] = useState([]);
    const [keyword, setKeyword] = useState(searchParams.get('search') || '');

    useEffect(() => {
        const archivedNotes = getArchivedNotes();
        setNotes(archivedNotes);
    }, []);

    const onDeleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            deleteNote(id);
            setNotes(getArchivedNotes());
        }
    };

    const onUnarchiveHandler = (id) => {
        unarchiveNote(id);
        setNotes(getArchivedNotes());
    };

    const onSearchHandler = (keyword) => {
        setKeyword(keyword);
        setSearchParams({ search: keyword });
    };

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <div className="archive-page">
            <h2>Archived Notes</h2>
            <SearchBar search={keyword} onSearch={onSearchHandler} />
            {filteredNotes.length > 0 ? (
                <NoteList
                    notes={filteredNotes}
                    onDelete={onDeleteHandler}
                    onArchive={onUnarchiveHandler}
                    archiveActionText="Unarchive"
                />
            ) : (
                <div className="empty-state">
                    {keyword ? 'No archived notes found matching your search.' : 'No archived notes.'}
                    <br />
                    <Link to="/">View active notes</Link>
                </div>
            )}
        </div>
    );
}

export default ArchivePage;
