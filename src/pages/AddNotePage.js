import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data';

function AddNotePage() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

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

        addNote({ title, body });
        navigate('/');
    };

    return (
        <div className="add-note-page">
            <h2>Add New Note</h2>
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
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-save">
                        Save Note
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
        </div>
    );
}

export default AddNotePage;
