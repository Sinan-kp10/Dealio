export interface CallTokenResponse {
  roomName: string;
  token: string;
  serverUrl: string;
}

export interface SocketResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface IncomingCallPayload {
  chatId: string;
  callerId: string;
  callerName: string;
  callerAvatarUrl: string | null;
}

export interface CallEventPayload {
  chatId: string;
}

export type VideoCallState =
  | { status: "idle" }
  | {
      status: "calling";
      chatId: string;
      participantName: string;
      participantAvatarUrl: string | null;
      token: string;
      serverUrl: string;
    }
  | {
      status: "incoming";
      chatId: string;
      callerId: string;
      participantName: string;
      participantAvatarUrl: string | null;
    }
  | {
      status: "active";
      chatId: string;
      participantName: string;
      participantAvatarUrl: string | null;
      token: string;
      serverUrl: string;
    };

export interface StartCallParams {
  chatId: string;
  participantName: string;
  participantAvatarUrl: string | null;
  callerName: string;
  callerAvatarUrl?: string | null;
}
