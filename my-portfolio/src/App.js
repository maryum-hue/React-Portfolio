import logo from './logo.svg';
import './App.css';
import Router from './config/React-Router'
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';

function App() { 
   const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }
  return (
    <div className="App">
   <Router/>
    </div>
  );
}


export default App;
