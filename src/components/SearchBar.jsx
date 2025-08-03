import React, { useState } from 'react';
import axios from 'axios';
import { FaSearch } from 'react-icons/fa';
import { motion } from 'framer-motion';

function SearchBar({ setUserData, setRepos, setLoading, setError }) {
  const [username, setUsername] = useState('');

  const handleSearch = async () => {
    if (!username) return;
    setLoading(true);
    setError('');
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await axios.get(`https://api.github.com/users/${username}`);
      const repoRes = await axios.get(`https://api.github.com/users/${username}/repos?sort=created`);
      setUserData(userRes.data);
      setRepos(repoRes.data);
    } catch (err) {
      setError('User not found!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '2rem',
        padding: '1rem'
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: '2rem',
          color: 'var(--accent)',
          marginBottom: '1.5rem',
          textAlign: 'center',
          letterSpacing: '1px',
        }}
      >
        GitViz — Visualize GitHub Profiles Effortlessly
      </motion.h1>

      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <input
          type="text"
          value={username}
          placeholder="e.g. vishal, v-rex"
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: '0.8rem 1.2rem',
            borderRadius: '8px',
            width: '260px',
            background: 'var(--card-color)',
            border: '2px solid var(--accent)',
            color: 'var(--text-color)',
            transition: '0.3s',
            boxShadow: '0 0 8px var(--shadow)',
          }}
        />
        <motion.button
          onClick={handleSearch}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: 'var(--accent)',
            color: '#fff',
            padding: '0.8rem 1.2rem',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: '0.3s ease',
            boxShadow: '0 0 10px var(--shadow)',
          }}
        >
          <FaSearch />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default SearchBar;