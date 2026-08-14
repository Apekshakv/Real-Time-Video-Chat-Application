import React, { useContext, useEffect } from 'react';
import { SocketContext } from '../Context';

const VideoPlayer = () => {
  const { callAccepted, myVideo, userVideo, callEnded, stream, call } =
    useContext(SocketContext);

  // The <video> element only mounts once `stream` is truthy, so myVideo.current
  // is still null at the moment getUserMedia resolves in Context.js. This effect
  // re-runs once the ref is actually attached and reliably wires up the stream.
  useEffect(() => {
    if (myVideo.current && stream) {
      myVideo.current.srcObject = stream;
    }
    alert("please wait till ID is loading")
  }, [stream, myVideo]);

  return (
    <div className="video-container">
      <div className="video-box">
        {stream && (
          <div className="video-tile">
            <video playsInline muted ref={myVideo} autoPlay className="video" />
            <p className="video-label">You</p>
          </div>
        )}
        {callAccepted && !callEnded && (
          <div className="video-tile">
            <video playsInline ref={userVideo} autoPlay className="video" />
            <p className="video-label">{call.name || 'Caller'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;