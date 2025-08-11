import React, { useState } from 'react';
import Header from './Header';
import PostForm from './PostForm';
import Post from './Post';

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      image: "https://i.imgflip.com/7i39dh.gif",
      text: "my nigg",
      likes: 1,
      comments: ["MaceBook", "cool"]
    },
    {
      id: 2,
      imge: "https://i.imgflip.com/7i39dh.gif", 
      text: "horray",
      likes: 1,
      comments: ["nigg"]
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newImage, setNewImage] = useState("");
  const [newText, setNewText] = useState("");
  const [commentInputs, setCommentInputs] = useState({});

  const addPost = () => {
    if (newImage && newText) {
      const post = {
        id: Date.now(),
        image: newImage,
        text: newText,
        likes: 0,
        comments: []
      };
      setPosts([post, ...posts]);
      setNewImage("");
      setNewText("");
      setShowForm(false);
    }
  };

  const likePost = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? {...post, likes: post.likes + 1} : post
    ));
  }

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  }

  const addComment = (id) => {
    const commentText = commentInputs[id];
    if (commentText && commentText.trim()) {
      setPosts(posts.map(post => 
        post.id === id ? {...post, comments: [...post.comments, commentText]} : post
      ));
      setCommentInputs({...commentInputs, [id]: ""});
    }
  }

  const updateComment = (postId, value) => {
    setCommentInputs({...commentInputs, [postId]: value});
  }
  return (
    <div className="app-container">
      <Header />
      
      <div className="main-content">
        <div className="control-panel">
          <h2>My Posts</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'New Post'}
          </button>
        </div>

        <PostForm 
          showForm={showForm} setShowForm={setShowForm} newImage={newImage} setNewImage={setNewImage} newText={newText} setNewText={setNewText} addPost={addPost}/>

        {posts.length === 0 ? (
          <div className="empty-state">
            <p>No posts yet</p>
          </div>
        ) : (
          posts.map(post => (
            <Post key={post.id} post={post} deletePost={deletePost} likePost={likePost} commentInputs={commentInputs} updateComment={updateComment} addComment={addComment}/>
          ))
        )}
      </div>
    </div>
  );
}

export default App
