import { useEffect } from "react";
import { toast } from "react-toastify";
import useAuthStore from "../stores/auth.store";
import socket from "../services/socket.service";
import useNotificationStore from "../stores/notification.store";
import useVideoCallStore from "../stores/videoCall.store";
import type { CallEventPayload, IncomingCallPayload } from "../types/videoCall.types";
import { playChatMessageSound, playNotificationSound } from "../utils/soundUtils";

function useSocketConnection(): void {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isLoading = useAuthStore((state) => state.isLoading);
    const incrementUnreadCount = useNotificationStore((state) => state.incrementUnreadCount);
    const setCallState = useVideoCallStore((state) => state.setCallState);

    useEffect(() => {
        if (isLoading || !isAuthenticated) {
            if (socket.connected) {
                socket.disconnect();
            }
            setCallState({ status: "idle" });
            return;
        }

        const handleNewNotification = () => {
            incrementUnreadCount();
            void playNotificationSound();
        };

        const handleIncomingChatSound = () => {
            void playChatMessageSound();
        };

        const handleIncomingCall = (payload: IncomingCallPayload) => {
            setCallState((prev) => {
                if (prev.status !== "idle") return prev;
                return {
                    status: "incoming",
                    chatId: payload.chatId,
                    callerId: payload.callerId,
                    participantName: payload.callerName,
                    participantAvatarUrl: payload.callerAvatarUrl,
                };
            });
        };

        const handleCallAccepted = ({ chatId }: CallEventPayload) => {
            setCallState((prev) => {
                if (prev.status !== "calling" || prev.chatId !== chatId) return prev;
                return {
                    status: "active",
                    chatId: prev.chatId,
                    participantName: prev.participantName,
                    participantAvatarUrl: prev.participantAvatarUrl,
                    token: prev.token,
                    serverUrl: prev.serverUrl,
                };
            });
        };

        const handleCallDeclined = ({ chatId }: CallEventPayload) => {
            setCallState((prev) => {
                if (prev.status === "idle" || prev.chatId !== chatId) return prev;
                toast.info("Call was declined.");
                return { status: "idle" };
            });
        };

        const handleCallReset = ({ chatId }: CallEventPayload) => {
            setCallState((prev) => {
                if (prev.status === "idle" || prev.chatId !== chatId) return prev;
                return { status: "idle" };
            });
        };

        socket.on("notification:new", handleNewNotification);
        socket.on("chat:list_update", handleIncomingChatSound);
        socket.on("call:incoming", handleIncomingCall);
        socket.on("call:accepted", handleCallAccepted);
        socket.on("call:declined", handleCallDeclined);
        socket.on("call:missed", handleCallReset);
        socket.on("call:cancelled", handleCallReset);
        socket.on("call:ended", handleCallReset);

        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            socket.off("notification:new", handleNewNotification);
            socket.off("chat:list_update", handleIncomingChatSound);
            socket.off("call:incoming", handleIncomingCall);
            socket.off("call:accepted", handleCallAccepted);
            socket.off("call:declined", handleCallDeclined);
            socket.off("call:missed", handleCallReset);
            socket.off("call:cancelled", handleCallReset);
            socket.off("call:ended", handleCallReset);
        };
    }, [isAuthenticated, isLoading, incrementUnreadCount, setCallState]);
}

export default useSocketConnection;
