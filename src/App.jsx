import { BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import './App.css';
import BMI from './BMI';
import Hello from './Hello.jsx';
import About from './About.jsx';
import Helloname from './Helloname';
import List from './List';
function App() {
  return (
   <>
   <BrowserRouter>
   <div>
    <h1>Welcome to my website</h1>
    <ul>
    <li><Link to="/">Home</Link></li>
    <li><Link to="/Hello">Hello</Link></li>
    <li><Link to="/bmi">BMI Calculator</Link></li>
    <li><Link to="/Helloname?name=chollada&surname=punseenam">Helloname</Link></li>
    <li><Link to="/about">About</Link></li>
    </ul>
   </div>
   <Routes>
    <Route path="/" element={<List/>}/>
    <Route path="/Hello" element={<Hello/>}/>
    <Route path="/BMI" element={<BMI/>}/>
    <Route path="/Helloname" element={<Helloname/>}/>
    <Route path="/about" element={<About/>}/>
   </Routes>
   </BrowserRouter>
   </>
  );
}
 
export default App;
 