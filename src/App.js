
import { useState,useEffect } from 'react';
import './App.css';
import AddBookmarksForm from './components/AddBookmarksForm';
import EditBookmarkForm from './components/EditBookmarkForm';



function App() {
  const[bookmarks,setBookmarks]=useState([]);
  const[showForm,setShowForm]=useState(false);
  const[showEditForm,setShowEditForm]=useState(false);
  const[bookmarkToEdit,setBookmarkToEdit]=useState(null);

  useEffect(()=>{
    const storedBookmarks=localStorage.getItem("myBookmarks");
    if(storedBookmarks){
      setBookmarks(JSON.parse(storedBookmarks));
    }
  },[]);

  const handleAddBookmark=(newBookmarks)=>{
    const updatedBookmarks=[...bookmarks,newBookmarks];
    setBookmarks(updatedBookmarks);
    localStorage.setItem("myBookmarks",JSON.stringify(updatedBookmarks));
  }
  const handleDeleteBookmark=(id)=>{
    const updated=bookmarks.filter(bookmark=>bookmark.id!==id);
    setBookmarks(updated);
    localStorage.setItem("myBookmarks",JSON.stringify(updated));
  }
  const handleEditBookmark=(bookmark)=>{
    setBookmarkToEdit(bookmark);
    setShowEditForm(true);
  }
  const handleUpdate=(updatedBookmark)=>{
    const updatedList=bookmarks.map((bookmark)=>(
      bookmark.id===updatedBookmark.id ? updatedBookmark:bookmark
    ));
    setBookmarks(updatedList);
    localStorage.setItem("myBookmarks",JSON.stringify(updatedList));
  }
  return (
    <div className="App">
       <h1>📌 My Bookmarks</h1>
       <button onClick={()=>setShowForm(true)}>Add Bookmark</button>
       {showForm && (
        <AddBookmarksForm onAdd={handleAddBookmark} onClose={()=>setShowForm(false)}/>
       )}
       {showEditForm&& bookmarkToEdit&& (
        <EditBookmarkForm onUpdate={handleUpdate} bookmark={bookmarkToEdit} onClose={()=>setShowEditForm(false)}/>
       )}
       <ul>
        {bookmarks.map((bookmark)=>(
          <li key={bookmark.id}>
            {bookmark.title} - <a href={bookmark.url} target="_blank" rel="noreferrer">{bookmark.url}</a>
            <button onClick={()=>handleEditBookmark(bookmark)}>✏️</button>
            <button onClick={()=>handleDeleteBookmark(bookmark.id)}>Delete</button>
          </li>
        ))}
       </ul>
    </div>
  );
}

export default App;
