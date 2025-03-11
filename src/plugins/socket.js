import { io } from "socket.io-client";

const socketURL = "https://admin-node-rho.vercel.app/";

export default {
  install: (app, options) => {
    const socketInstance = io(socketURL, {
      cors: {
        origin: "*",
      },
      transports: ["polling"],
      withCredentials: true,
    });
    return (app.config.globalProperties.$socket = socketInstance);
  },
};
