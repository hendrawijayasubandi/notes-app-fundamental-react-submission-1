import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote, editNote } from '../utils/local-data';

function NoteForm({ note, isEdit = false }) {
    const navigate = useNavigate();
    const [title, setTitle] = useState(note ? note.title : '');
    const [body, setBody] = useState(note ? note.body : '');

    const onTitleChange = (event) => {
        setTitle(event.target.value);
    };

    const onBodyInputHandler = (event) => {
        setBody(event.target.innerHTML);
    };

    const onSubmitHandler = (event) => {
        event.preventDefault();

        if (title.trim() === '' && body.trim() === '') {
            alert('Please add at least a title or body for your note.');
            return;
        }

        if (isEdit) {
            editNote({ id: note.id, title, body });
        } else {
            addNote({ title, body });
        }
        navigate('/');
    };

    return (
        <form onSubmit={onSubmitHandler} className="note-form">
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Note title..."
                    value={title}
                    onChange={onTitleChange}
                    className="note-input-title"
                />
            </div>

            <div className="form-group">
                <div
                    className="note-input-body"
                    data-placeholder="Start writing your note here..."
                    contentEditable
                    onInput={onBodyInputHandler}
                    suppressContentEditableWarning={true}
                    dangerouslySetInnerHTML={isEdit ? { __html: body } : undefined}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-save">
                    {isEdit ? 'Update Note' : 'Save Note'}
                </button>
                <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => navigate('/')}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default NoteForm;
