// Type stub for orientjs — no community @types package exists
declare module "orientjs" {
  export const OrientDBClient: {
    connect(config: {
      host: string;
      port: number;
      username?: string;
      password?: string;
    }): Promise<OrientDBClientInstance>;
  };

  interface OrientDBClientInstance {
    sessions(config: {
      name: string;
      username: string;
      password: string;
      pool?: { max?: number };
    }): Promise<OrientDBSessionPool>;
    close(): Promise<void>;
  }

  interface OrientDBSessionPool {
    acquire(): Promise<OrientDBSession>;
    close(): Promise<void>;
  }

  interface OrientDBSession {
    query(sql: string, options?: { params?: Record<string, unknown> }): OrientDBResultSet;
    command(sql: string, options?: { params?: Record<string, unknown> }): OrientDBResultSet;
    close(): Promise<void>;
  }

  interface OrientDBResultSet {
    all(): Promise<Record<string, unknown>[]>;
    one(): Promise<Record<string, unknown> | null>;
  }
}
