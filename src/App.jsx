import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import Loader from './components/Loader';
import Error from './components/Error';
import './index.css';

function App() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <main style={{ padding: '2rem', minHeight: '100vh' }}>
      <SearchBar
        setUserData={setUserData}
        setRepos={setRepos}
        setLoading={setLoading}
        setError={setError}
      />
      {loading && <Loader />}
      {error && <Error message={error} />}
      {userData && <ProfileCard user={userData} />}
      {repos.length > 0 && <RepoList repos={repos} />}
    </main>
  );
}

export default App;