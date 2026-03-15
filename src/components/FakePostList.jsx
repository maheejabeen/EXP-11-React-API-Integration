import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userIdFilter, setUserIdFilter] = useState('');

  const fetchPosts = () => {
    setLoading(true);
    setError('');
    axios.get('https://dummyjson.com/posts')
      .then(res => { setPosts(res.data.posts); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  };

  useEffect(() => { fetchPosts(); }, []);

  const uniqueUserIds = [...new Set(posts.map(p => p.userId))].sort((a, b) => a - b);
  const filteredPosts = userIdFilter
    ? posts.filter(p => p.userId === Number(userIdFilter))
    : posts;

  if (loading) return (
    <div className="loading-wrap">
      <div className="spinner" />
      Loading posts…
    </div>
  );

  if (error) return (
    <div className="error-banner">
      <span className="error-icon">⚠️</span> {error}
    </div>
  );

  return (
    <div className="page-section">
      <div className="section-header">
        <h2 className="section-title">
          Fake API Posts
          <span className="section-badge">{filteredPosts.length} posts</span>
        </h2>
      </div>

      <div className="toolbar">
        <button className="btn btn-success" onClick={fetchPosts}>
          🔄 Refresh
        </button>
        <label htmlFor="uid-filter">Filter by User ID:</label>
        <select
          id="uid-filter"
          value={userIdFilter}
          onChange={e => setUserIdFilter(e.target.value)}
        >
          <option value="">All Users</option>
          {uniqueUserIds.map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
        <span className="filter-count">
          {filteredPosts.length} of {posts.length} posts
        </span>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="empty-state">No posts found for this user.</div>
      ) : (
        <div className="post-grid">
          {filteredPosts.map(post => (
            <div className="post-card" key={post.id}>
              <div className="post-card-header">
                <span className="post-title">{post.title}</span>
                <span className="post-uid-badge">User {post.userId}</span>
              </div>
              <p className="post-body">{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FakePostList;
