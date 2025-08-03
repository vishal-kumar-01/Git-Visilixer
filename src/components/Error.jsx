import React from 'react';

function Error({ message }) {
  return (
    <div style={{ color: 'var(--error)', textAlign: 'center', marginBottom: '2rem' }}>
      <p>{message}</p>
    </div>
  );
}

export default Error;
