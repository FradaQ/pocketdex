import { useCallback, useEffect, useRef, useState } from 'react';

type CameraState = 'off' | 'starting' | 'active' | 'unavailable' | 'blocked';

export function useCameraPreview() {
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const generation = useRef(0);
  const [camera, setCamera] = useState<CameraState>('off');

  const release = useCallback(() => {
    generation.current += 1;
    stream.current?.getTracks().forEach(track => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);

  const stop = useCallback(() => {
    release();
    setCamera('off');
  }, [release]);

  const start = useCallback(async () => {
    release();
    const current = generation.current;
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamera('unavailable');
      return;
    }

    setCamera('starting');
    try {
      const capture = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      if (current !== generation.current || !video.current || document.hidden) {
        capture.getTracks().forEach(track => track.stop());
        return;
      }
      stream.current = capture;
      video.current.srcObject = capture;
      await video.current.play();
      if (current === generation.current) setCamera('active');
    } catch {
      if (current !== generation.current) return;
      release();
      setCamera('blocked');
    }
  }, [release]);

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) stop(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', stop);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', stop);
      release();
    };
  }, [release, stop]);

  return { video, camera, start, stop };
}
