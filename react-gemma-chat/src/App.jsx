import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Connect from './pages/Connect';
import ChatPage from './pages/ChatPage';
import TerminalPage from './pages/TerminalPage';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/terminal" element={ <ProtectedRoute> <TerminalPage /> </ProtectedRoute>} />
        <Route path="/chat" element={ <ProtectedRoute> <ChatPage />  </ProtectedRoute> }/>
      </Routes> 
    </BrowserRouter>
  );
}

export default App;