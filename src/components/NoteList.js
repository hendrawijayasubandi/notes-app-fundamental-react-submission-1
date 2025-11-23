import React from 'react';
import { Link } from 'react-router-dom';
import parser from 'html-react-parser';

function NoteList({ notes, onDelete, onArchive, archiveActionText = 'Archive' }) {
    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="note-list">
            {notes.map((note) => (
                <div key={note.id} className="note-item">
                    <div className="note-content">
                        <h3 className="note-title">
                            <Link to={`/notes/${note.id}`}>{note.title}</Link>
                        </h3>
                        <p className="note-date">{formatDate(note.createdAt)}</p>
                        <div className="note-body-preview">
                            {parser(note.body.substring(0, 150) + (note.body.length > 150 ? '...' : ''))}
                        </div>
                    </div>
                    <div className="note-actions">
                        <button
                            className="btn-archive"
                            onClick={() => onArchive(note.id)}
                            title={`${archiveActionText} Note`}
                        >
                            {archiveActionText}
                        </button>
                        <button
                            className="btn-delete"
                            onClick={() => onDelete(note.id)}
                            title="Delete Note"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default NoteList;
