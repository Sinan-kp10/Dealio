import useAuthStore from "../../../stores/auth.store";
import useVideoCallStore from "../../../stores/videoCall.store";
import IncomingCallModal from "./IncomingCallModal";
import VideoCallModal from "./VideoCallModal";

export function GlobalVideoCall() {
  const currentUser = useAuthStore((state) => state.user);
  const callState = useVideoCallStore((state) => state.callState);
  const acceptCall = useVideoCallStore((state) => state.acceptCall);
  const declineCall = useVideoCallStore((state) => state.declineCall);
  const cancelCall = useVideoCallStore((state) => state.cancelCall);
  const endCall = useVideoCallStore((state) => state.endCall);

  return (
    <>
      <IncomingCallModal
        callState={callState}
        onAccept={() => acceptCall(currentUser?.name || "User")}
        onDecline={declineCall}
        onCancel={cancelCall}
      />
      <VideoCallModal callState={callState} onEndCall={endCall} />
    </>
  );
}

export default GlobalVideoCall;
