

const VideoStream = () => {
  return (
    <div className="m-5">
      <iframe
        width="1200"
        height="700"
        src="https://www.youtube.com/embed/jfKfPfyJRdk?si=cqlJR0fjzUzk-k6X"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoStream;
