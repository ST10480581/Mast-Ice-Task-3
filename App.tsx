// App.tsx
import React, { useState } from 'react';

const App = () => {
  const [screen, setScreen] = useState('age');
  const [age, setAge] = useState('');
  const [movieChoice, setMovieChoice] = useState('');
  const [alert, setAlert] = useState({ title: '', message: '', show: false });

  const movies = [
    'The Matrix',
    'Inception',
    'Avengers: Endgame',
    'Titanic',
    'Jurassic Park',
  ];

  const handleAgeSubmit = () => {
    const numericAge = parseInt(age);
    if (isNaN(numericAge)) {
      setAlert({ title: 'Error', message: 'Please enter a valid number for age.', show: true });
      return;
    }
    if (numericAge < 18) {
      setAlert({ title: 'Access Denied', message: 'You must be at least 18 years old.', show: true });
      return;
    }
    if (numericAge > 21) {
      setScreen('movies');
    } else {
      setAlert({ title: 'Notice', message: 'You are allowed but not old enough to select movies.', show: true });
    }
  };

  const handleMovieSubmit = () => {
    const choice = parseInt(movieChoice);
    if (isNaN(choice) || choice < 1 || choice > movies.length) {
      setAlert({ title: 'Error', message: 'Please choose a number between 1 and 5.', show: true });
      return;
    }
    setAlert({ title: 'You Selected', message: `You chose: ${movies[choice - 1]}`, show: true });
    setMovieChoice('');
  };

  return (
    <div style={styles.bg as React.CSSProperties}>
      <div style={styles.card as React.CSSProperties}>
        {alert.show && (
          <div style={styles.alert as React.CSSProperties}>
            <strong>{alert.title}</strong>
            <div>{alert.message}</div>
            <button style={styles.button as React.CSSProperties} onClick={() => setAlert({ ...alert, show: false })}>OK</button>
          </div>
        )}
        {screen === 'age' && (
          <>
            <h2 style={styles.title as React.CSSProperties}>Enter your age</h2>
            <input
              style={styles.input as React.CSSProperties}
              type="number"
              value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="Age"
            />
            <button style={styles.button as React.CSSProperties} onClick={handleAgeSubmit}>Submit</button>
          </>
        )}
        {screen === 'movies' && (
          <>
            <h2 style={styles.title as React.CSSProperties}>Choose a movie (1-5)</h2>
            <div style={styles.movieList as React.CSSProperties}>
              {movies.map((movie, index) => (
                <div key={index} style={styles.movieItem as React.CSSProperties}>
                  <span style={styles.movieIndex as React.CSSProperties}>{index + 1}.</span> {movie}
                </div>
              ))}
            </div>
            <input
              style={styles.input as React.CSSProperties}
              type="number"
              value={movieChoice}
              onChange={e => setMovieChoice(e.target.value)}
              placeholder="Enter number 1-5"
            />
            <button style={styles.button as React.CSSProperties} onClick={handleMovieSubmit}>Select Movie</button>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  bg: {
    minHeight: '100vh',
    width: '100vw',
    background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'fixed',
    top: 0,
    left: 0,
  },
  card: {
    maxWidth: 400,
    width: '100%',
    margin: '40px auto',
    padding: 32,
    borderRadius: 16,
    boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
    background: '#fff',
    fontFamily: 'Segoe UI, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    marginBottom: 24,
    textAlign: 'center',
    color: '#2d3a4b',
    fontWeight: 700,
    letterSpacing: '0.5px',
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    marginBottom: 20,
    borderRadius: 8,
    border: '1px solid #b0c4de',
    fontSize: 17,
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border 0.2s',
    marginTop: 4,
  },
  button: {
    padding: '12px 24px',
    borderRadius: 8,
    border: 'none',
    background: 'linear-gradient(90deg, #007bff 0%, #00c6ff 100%)',
    color: '#fff',
    fontSize: 17,
    fontWeight: 600,
    cursor: 'pointer',
    marginBottom: 10,
    boxShadow: '0 2px 8px rgba(0,123,255,0.10)',
    letterSpacing: '0.5px',
    transition: 'background 0.2s',
  },
  alert: {
    background: 'linear-gradient(90deg, #ffe0e0 0%, #fff0f0 100%)',
    border: '1px solid #ffcccc',
    borderRadius: 8,
    padding: 18,
    marginBottom: 24,
    textAlign: 'center',
    color: '#a94442',
    fontWeight: 500,
    boxShadow: '0 2px 8px rgba(255,0,0,0.05)',
  },
  movieList: {
    width: '100%',
    marginBottom: 18,
  },
  movieItem: {
    padding: '8px 0',
    fontSize: 16,
    color: '#2d3a4b',
    borderBottom: '1px solid #f0f0f0',
    display: 'flex',
    alignItems: 'center',
  },
  movieIndex: {
    fontWeight: 700,
    color: '#007bff',
    marginRight: 8,
  },
};

export default App;
