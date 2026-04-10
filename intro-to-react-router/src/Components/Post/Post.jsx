import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Post = ({ post }) => {
    const { id, title, body } = post;
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate(`/post/${id}`); 
    }

    return (
        <div style={{ border: '2px solid red', margin: '10px', padding: '10px', borderRadius: '10px' }}>
            <h3>Title: {title}</h3>
            <p>Body: {body}</p>
            
            <Link to={`/post/${id}`}>
                <button>Show Details</button>
            </Link>

            <button onClick={handleNavigate} style={{ marginLeft: '10px' }}>
                Details of: {id}
            </button>
        </div>
    );
};

export default Post;