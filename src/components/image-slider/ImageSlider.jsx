import { useEffect, useState } from "react";

const images = [
  "https://img.freepik.com/free-photo/painting-mountain-lake-with-mountain-background_188544-9126.jpg",
  "https://piktochart.com/wp-content/uploads/2023/04/large-29.jpg",
  "https://i.pinimg.com/originals/2b/66/01/2b66016d5a1e2d230ecce59f8e673382.png",
  "https://i.pinimg.com/736x/5f/09/47/5f0947219a7f446e804e7e0055089fad.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoKMpEfmuwzKmwyl4reX0NW7-Ixgn1DCz6IvxSYpq_CQ&s",
];

const ImageSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => loadNextImage(), 2000);
    return () => clearInterval(interval);
  }, []);

  const loadPrevImage = () =>
    setActive((active) => (active - 1 < 0 ? images.length - 1 : active - 1));

  const loadNextImage = () =>
    setActive((active) => (active + 1) % images.length);

  return (
    <div>
      <div className="m-2 p-2 flex justify-center items-center">
        <img
          className="w-20 h-25 cursor-pointer"
          src="https://www.vhv.rs/dpng/d/435-4352364_left-arrow-icon-transparent-png-download-left-arrow.png"
          alt="left-arrow"
          onClick={loadPrevImage}
        />
        <img className="w-150" src={images[active]} alt="wallpaper" />
        <img
          className="w-20 h-25 cursor-pointer"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIgfPL2S1yDTRqOUIvedUQYs47p7WR6sm04w&s"
          alt="right-arrow"
          onClick={loadNextImage}
        />
      </div>
    </div>
  );
};

export default ImageSlider;
