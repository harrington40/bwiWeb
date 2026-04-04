import { Server as HttpServer } from "http";
import { Server as SocketServer, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { logger } from "../services/logger";

let io: SocketServer;

interface JWTPayload {
  sub: string;
  email: string;
}

export function initSocket(httpServer: HttpServer): SocketServer {
  io = new SocketServer(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST"],
    },
  });

  // Authenticate every socket connection using our own JWT
  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;

    if (!token) {
      return next(new Error("Authentication required"));
    }

    try {
      const payload = jwt.verify(token, env.JWT_SECRET) as JWTPayload;
      (socket as Socket & { userId: string }).userId = payload.sub;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket: Socket) => {
    const userId = (socket as Socket & { userId: string }).userId;
    logger.debug({ event: "socket_connected", userId, socketId: socket.id });

    socket.on("join:conversation", (conversationId: string) => {
      socket.join(conversationId);
      logger.debug({ event: "joined_room", userId, conversationId });
    });

    socket.on("leave:conversation", (conversationId: string) => {
      socket.leave(conversationId);
    });

    socket.on("disconnect", () => {
      logger.debug({ event: "socket_disconnected", userId });
    });
  });

  return io;
}

export function getIO(): SocketServer {
  if (!io) {
    throw new Error("Socket.IO not initialised. Call initSocket() first.");
  }
  return io;
}
