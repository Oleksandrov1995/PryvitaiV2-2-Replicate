import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import {GenereteImageAndText} from './pages/GenereteImageAndText/GenereteImageAndText';
import Editor from './pages/Editor/Editor';
import { Main } from './pages/Main/Main';
import { GenereteText } from './pages/GenereteText/GenereteText';
import { GenereteImage } from './pages/GenereteImage/GenereteImage';
// import EditorWrapper from './components/Editor/EditorWrapper';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/GenereteText" element={<GenereteText/>} />
          <Route path="/GenereteImage" element={<GenereteImage/>} />
          <Route path="/GenereteImageAndText" element={<GenereteImageAndText />} />
          <Route path="/editor" element={<Editor />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
