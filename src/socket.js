// socket.js
import { io } from "socket.io-client";
import { BASE_URL } from ".";

let socket = null;

export const initSocket = (userId) => {
  socket = io(BASE_URL, {
    query: { userId },
  });
  return socket;
};

export const getSocket = () => socket;

export const closeSocket = () => {
  if (socket) {
    socket.close();
    socket = null;
  }
};
