import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {

  const isConnected =
    localStorage.getItem('connected');

  if (!isConnected) {
    return <Navigate to="/connect" replace />;
  }

  return children;
};

export default ProtectedRoute;