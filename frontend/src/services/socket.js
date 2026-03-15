import { io } from 'socket.io-client';
import { addNewOrderLocal } from '../store/slices/orderSlice';
import { updateTableStatusLocal } from '../store/slices/tableSlice';

let socket;

export const initSocket = (hotelId, dispatch) => {
  socket = io('http://localhost:5000');

  socket.on('connect', () => {
    console.log('Connected to socket server');
    socket.emit('join_hotel', hotelId);
  });

  socket.on('new_order', (order) => {
    dispatch(addNewOrderLocal(order));
    // Optional: play sound or show notification
  });

  socket.on('table_status_updated', (data) => {
    dispatch(updateTableStatusLocal(data));
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) socket.disconnect();
};
