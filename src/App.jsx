import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Tutorial from './pages/Tutorial';
import PromptGenerator from './pages/PromptGenerator';
import Library from './pages/Library';
import UseCases from './pages/UseCases';
import Glossary from './pages/Glossary';
import References from './pages/References';
import Techniques from './pages/Techniques';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tutorial" element={<Tutorial />} />
          <Route path="/gerar" element={<PromptGenerator />} />
          <Route path="/biblioteca" element={<Library />} />
          <Route path="/casos-uso" element={<UseCases />} />
          <Route path="/glossario" element={<Glossary />} />
          <Route path="/referencias" element={<References />} />
          <Route path="/tecnicas" element={<Techniques />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
