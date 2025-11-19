import Signup from './components/Signup';
import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from './components/HomePage';
import Login from './components/Login';
import { useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { initSocket, closeSocket, getSocket } from "./socket";
import { setOnlineUsers } from './redux/userSlice';

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/signup", element: <Signup /> },
  { path: "/login", element: <Login /> },
]);

function App() {
  const { authUser } = useSelector(store => store.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (authUser) {
      const socket = initSocket(authUser._id);

      socket.on("getOnlineUsers", (list) => {
        dispatch(setOnlineUsers(list));
      });

      return () => closeSocket();
    } else {
      closeSocket();
    }
  }, [authUser]);

  return (
    <div className="p-4 h-screen flex items-center justify-center">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
