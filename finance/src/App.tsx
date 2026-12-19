import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
// creating a react component
function App() {
  // tells react what this should display
  return (
    <div>
      <Register />
      <Login />
      <Home />
      <Navbar />
      <h1>This is react</h1>
    </div>
  );

}

export default App

