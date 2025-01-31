import { io } from "socket.io-client";

const socketURL = `${import.meta.env.VITE_SOCKET_URL}`;

export default {
  install: (app, options) => {
    const socketInstance = io(socketURL, {
      cors: {
        origin: "*",
      },
      transports: ["websocket"],
    });
    return (app.config.globalProperties.$socket = socketInstance);
  },
};
