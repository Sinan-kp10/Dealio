import { LiveKitRoom, RoomAudioRenderer } from "@livekit/components-react";
import { toast } from "react-toastify";
import type { VideoCallState } from "../../../types/videoCall.types";
import { VideoStage } from "./VideoStage";

interface VideoCallModalProps {
  callState: VideoCallState;
  onEndCall: () => void;
}

export function VideoCallModal({ callState, onEndCall }: VideoCallModalProps) {
  if (callState.status !== "active") {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950 flex flex-col animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={`Video call with ${callState.participantName}`}
    >
      <LiveKitRoom
        serverUrl={callState.serverUrl}
        token={callState.token}
        connect={true}
        video={true}
        audio={true}
        onError={(error) => {
          toast.error(error.message || "Video call connection failed.");
        }}
        className="flex-1 min-h-0 flex flex-col"
      >
        <VideoStage
          participantName={callState.participantName}
          participantAvatarUrl={callState.participantAvatarUrl}
          onEndCall={onEndCall}
        />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}

export default VideoCallModal;
