import React, { useState } from 'react';
import "../styles/AddBookmarksForm.css";

function AddBookmarksForm({onAdd,onClose}) {
    const[title,setTitle]=useState("");
    const[url,setUrl]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!title || !url) return;

        const newBookmarks={
            id:Date.now(),
            title,
            url,
        };
        onAdd(newBookmarks);
        setTitle("");
        setUrl("");
        onClose();
    }
  return (
    <div className="popup-backdrop">
        <div className="popup-form">
        <h3>Add Bookmark</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Close</button>
        </form>
      </div>
    </div>
  )
}

export default AddBookmarksForm;