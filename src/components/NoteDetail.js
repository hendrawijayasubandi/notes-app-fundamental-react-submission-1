import React from 'react';
import { useParams } from 'react-router-dom';
import { getNote } from '../utils/local-data';
import NoteDetail from '../components/NoteDetail';

function NoteDetailPage() {
    const { id } = useParams();
    const note = getNote(id);

    return (
        <div className="note-detail-page">
            <NoteDetail note={note} />
        </div>
    );
}

export default NoteDetailPage;
