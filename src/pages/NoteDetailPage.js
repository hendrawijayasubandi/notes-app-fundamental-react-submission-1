import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import parser from 'html-react-parser';

function NoteDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const note = getNote(id);

    if (!note) {
        return (
            <div className="note-detail-page">
                <h2>Note Not Found</h2>
                <p>The note you're looking for doesn't exist.</p>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    const onDeleteHandler = () => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            deleteNote(id);
            navigate('/');
        }
    };

    const onArchiveHandler = () => {
        if (note.archived) {
            unarchiveNote(id);
        } else {
            archiveNote(id);
        }
        navigate(note.archived ? '/' : '/archives');
    };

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
        <div className="note-detail-page">
            <div className="note-detail-header">
                <h2>{note.title}</h2>
                <div className="note-meta">
                    <span className="note-date">{formatDate(note.createdAt)}</span>
                    <span className={`note-status ${note.archived ? 'archived' : 'active'}`}>
                        {note.archived ? 'Archived' : 'Active'}
                    </span>
                </div>
            </div>

            <div className="note-detail-body">
                {parser(note.body)}
            </div>

            <div className="note-detail-actions">
                <button
                    className="btn-archive"
                    onClick={onArchiveHandler}
                >
                    {note.archived ? 'Unarchive' : 'Archive'}
                </button>
                <button
                    className="btn-delete"
                    onClick={onDeleteHandler}
                >
                    Delete
                </button>
                <Link to="/" className="btn-back">
                    Back to List
                </Link>
            </div>
        </div>
    );
}

export default NoteDetailPage;
