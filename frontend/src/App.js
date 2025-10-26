import Home from './components/home';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch, Link, BrowserRouter, Routes } from 'react-router-dom';
import AllGames from './components/allGames'
import FilmDetails from './components/filmDeta'
import CategoryPage from './components/category';
import Favorite from './components/favorite';
import Login from './components/login';
import SignUp from './components/signup';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/Games" element={<AllGames/>}/>
        <Route path="/games/:game" element={<FilmDetails/>}/>
        <Route path="/category/:categoryName" element={<CategoryPage/>}/>
        <Route path="/favorite" element={<Favorite/>}/>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
