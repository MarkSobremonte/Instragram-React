import React from "react";
import Comments from "./Comments.jsx";

function Post({
    post, deletePost, likePost, commentInputs, updateComment, addComment
}){
    return(
        <div className="post">
            <div className="post-header">
                <span className="post-user">User</span>
                <button onClick={() => deletePost(post.id)}>Delete</button>
            </div>
            <img src={post.image} alt="post" className="post-image"></img>

            <div className="post-content">
                <div className="post-actions">
                    <button onClick={() => likePost(post.id)} className="like-btn">Like ({post.likes})</button>
                </div>
                
                <div className="post-caption">
                    <strong>User</strong>{post.text}
                </div>

                <Comments comments={post.comments}></Comments>
                <div className="comment-input-section">
                    <input type="text" value={commentInputs[post.id] || ""} onChange={(e) => updateComment(post.id, e.target.value)} placeholder="write comment" className="comment-input"></input>
                    <button onClick={() => addComment(post.id)} className="comment-input">Comment</button>
                </div>
            </div>
        </div>
    );
}

export default Post