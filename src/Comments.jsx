import Reac from 'react';

function Comments(){
    return(
        <div className="comments-section">
            <div className="comment-title">Comments</div>
            {Comments.length === 0 ?(
                <p className="no-comments">No comments yet</p>
            ) : (
                Comments.map((comment, index) => (
                    <div key={index} className="comment">
                        <strong>Someone</strong> {commnet}
                    </div>
                ))
            )}
        </div>
    );
}

export default Comments

