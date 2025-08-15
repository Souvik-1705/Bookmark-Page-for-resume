import React from 'react';
import { useState } from 'react';
import "../styles/EditBookmarkForm.css";

function EditBookmarkForm({onUpdate,onClose,bookmark}) {
    const [title, setTitle] = useState(bookmark.title);
    const [url, setUrl] = useState(bookmark.url);

    const handleSubmit=(e)=>{
        e.preventDefault();
        const newBookmarks={
            id:bookmark.id,
            title,
            url
        };
        onUpdate(newBookmarks);
        onClose();
    }
  return (
    <div className="popup-backdrop">
        <div className="popup-form">
        <h3>Edit Bookmark</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button type="submit">Update</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  )
}

export default EditBookmarkForm;