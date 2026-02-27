const MemeCard = ({ props }) => {
  const { url, title, author } = props;

  return (
    <div className="p-4 m-4 border border-black rounded-lg">
      <img className="w-64 h-64" alt="meme" src={url} />
      <p>{author}</p>
    </div>
  );
};

export default MemeCard;
