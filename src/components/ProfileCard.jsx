import React from 'react';
import { motion } from 'framer-motion';

function ProfileCard({ user }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'var(--glass)',
        boxShadow: `0 0 20px var(--shadow)`,
        border: '1px solid var(--accent)',
        padding: '2rem',
        borderRadius: '16px',
        textAlign: 'center',
        marginBottom: '2rem',
        maxWidth: '600px',
        marginInline: 'auto',
        backdropFilter: 'blur(6px)',
      }}
    >
      <a href={user.html_url} target="_blank" rel="noopener noreferrer">
        <img
          src={user.avatar_url}
          alt="avatar"
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '3px solid var(--accent)',
            marginBottom: '1rem',
            transition: 'transform 0.3s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
      </a>

      <h2 style={{ marginTop: '0.5rem' }}>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: 'var(--accent)',
            textDecoration: 'none',
          }}
        >
          {user.name || user.login}
        </a>
      </h2>

      <p style={{ marginBottom: '0.5rem' }}>{user.bio}</p>
      <p>📍 {user.location || 'Unknown'}</p>
      <p>📅 Joined: {new Date(user.created_at).toLocaleDateString()}</p>
    </motion.div>
  );
}

export default ProfileCard;
