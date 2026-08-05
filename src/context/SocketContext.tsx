import { createContext, useContext, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext<Socket | null>(null);

const SOCKET_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace('/api', '');

export function SocketProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socketRef.current = socket;

    socket.on('connect', () => {
  console.log('✅ Socket conectado:', socket.id);
  if (user) {
    socket.emit('join', { userId: user.id, role: user.role });
    console.log('Emitiendo join:', { userId: user.id, role: user.role });
  }
});

socket.on('connect_error', (err) => {
  console.error('❌ Error de conexión socket:', err.message);
});

    return () => {
      socket.disconnect();
    };
  }, [user?.id]);

  return (
    <SocketContext.Provider value={socketRef.current}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}