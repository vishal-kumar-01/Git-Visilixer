import React from 'react';
import { motion } from 'framer-motion';

function RepoList({ repos }) {
  return (
    <div style={{ display: 'grid', gap: '1rem', maxWidth: '900px', margin: 'auto' }}>
      {repos.slice(0, 6).map((repo) => (
        <motion.div
          key={repo.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: 'var(--card-color)',
            padding: '1rem',
            borderRadius: '10px'
          }}
        >
          <h3>{repo.name}</h3>
          <p>{repo.description || 'No description'}</p>
          <small>⭐ {repo.stargazers_count} | 🍴 {repo.forks}</small>
        </motion.div>
      ))}
    </div>
  );
}

export default RepoList;
