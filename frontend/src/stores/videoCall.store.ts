import { create } from "zustand";
import { toast } from "react-toastify";
import socket from "../services/socket.service";
import type {
  CallTokenResponse,
  SocketResponse,
  StartCallParams,
  VideoCallState,
} from "../types/videoCall.types";

export interface VideoCallStore {
  callState: VideoCallState;
  setCallState: (
    updater: VideoCallState | ((prev: VideoCallState) => VideoCallState)
  ) => void;
  startCall: (params: StartCallParams) => void;
  acceptCall: (calleeName: string) => void;
  declineCall: () => void;
  cancelCall: () => void;
  endCall: () => void;
}

const useVideoCallStore = create<VideoCallStore>((set, get) => ({
  callState: { status: "idle" },

  setCallState: (updater) =>
    set((state) => ({
      callState: typeof updater === "function" ? updater(state.callState) : updater,
    })),

  startCall: ({chatId,participantName,participantAvatarUrl,callerName,callerAvatarUrl}) => {
    if (!socket.connected) {
      toast.error("Socket disconnected. Please try again.");
      return;
    }

    socket.emit(
      "call:initiate",
      { chatId, callerName, callerAvatarUrl: callerAvatarUrl ?? null },
      (response: SocketResponse<CallTokenResponse>) => {
        if (response.success && response.data) {
          set({
            callState: {
              status: "calling",
              chatId,
              participantName,
              participantAvatarUrl,
              token: response.data.token,
              serverUrl: response.data.serverUrl,
            },
          });
        } else {
          toast.error(response.error || "Unable to start video call.");
        }
      }
    );
  },

  acceptCall: (calleeName) => {
    const { callState } = get();
    if (callState.status !== "incoming") return;

    const { chatId, participantName, participantAvatarUrl } = callState;
    socket.emit(
      "call:accept",
      { chatId, calleeName },
      (response: SocketResponse<CallTokenResponse>) => {
        if (response.success && response.data) {
          set({
            callState: {
              status: "active",
              chatId,
              participantName,
              participantAvatarUrl,
              token: response.data.token,
              serverUrl: response.data.serverUrl,
            },
          });
        } else {
          toast.error(response.error || "Call is no longer active.");
          set({ callState: { status: "idle" } });
        }
      }
    );
  },

  declineCall: () => {
    const { callState } = get();
    if (callState.status !== "incoming") return;
    socket.emit("call:decline", callState.chatId);
    set({ callState: { status: "idle" } });
  },

  cancelCall: () => {
    const { callState } = get();
    if (callState.status !== "calling") return;
    socket.emit("call:cancel", callState.chatId);
    set({ callState: { status: "idle" } });
  },

  endCall: () => {
    const { callState } = get();
    if (callState.status !== "active") return;
    socket.emit("call:end", callState.chatId);
    set({ callState: { status: "idle" } });
  },
}));

export default useVideoCallStore;
