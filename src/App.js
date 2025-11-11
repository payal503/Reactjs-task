
import Task from './components/task1';
import Task2 from './components/task2';
import Task3 from './components/task3';
import NavBar from './components/nav';
import { Route, Router, Routes } from 'react-router-dom';
import Home from './components/Home';
import Task4 from './components/form4';
import Image from './components/Image';
import StopWatch from './components/stopWatch';
import Calculator from './components/calculator';
import Child from './components/child';
import Task8 from './components/props';
import A from './components/context/A';
import A1 from './components/propsDrilling/A1';
import ToDoList from './components/toDoList';

function App() {
  return <>
    <NavBar />
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/task" element={<Task />} />
      <Route path="/task1" element={<Task2 />} />
      <Route path="/task3" element={<Task3 />} />
      <Route path="/task4" element={<Task4 />} />
      <Route path="/task5" element={<Image />} />
      <Route path="/task6" element={<StopWatch />} />
      <Route path="/task7" element={<Calculator />} />
      <Route path="/task7" element={<Calculator />} />
      <Route path="/task8" element={<Task8 />} />
      <Route path="/task9" element={<A />} />
      <Route path="/task10" element={<A1 />} />
      <Route path="/task11" element={<ToDoList />} />
    </Routes>

  </>
}

export default App;
