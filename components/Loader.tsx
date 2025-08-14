'use client';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <video
        className="mix-blend-screen"
        width="200"
        height="200"
        autoPlay
        muted
        playsInline
        onEnded={(e) => e.currentTarget.play()} // Optional: loop the video
      >
        <source src="/loading-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
