function PostForm({
    showForm,
    setShowForm,
    newImage,
    setNewImage,
    newText,
    setNewText,
    setNewPost,
    addPost,
}) {
    if (!showForm) return null;
    return(
        <div className="post-form"> 
            <h3>Add new po</h3>
            <div className="form-group">
                <label className="form-label">Image URL</label>
                <input 
                    type="text"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="form-input"
                    placeholder="Paste image link dito"/>
            </div> 
            <div className="form-group">
                <label className="form-label">Caption</label>
                <textarea
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    className="form-textarea"
                    placeholder="Write something"/>
            </div>
            <div className="form-buttons">
                <button onClick={addPost} className="btn btn-success">Add Post</button>
                <button onClick={() => setShowForm(false)} className="btn btn-secondary">cancle</button>
            </div>
        </div>
    );
}

export default PostForm;