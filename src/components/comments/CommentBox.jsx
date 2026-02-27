const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="flex m-2 rounded-lg">
      <img
        className="h-13 w-13 rounded-full m-2"
        alt="user-icon"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOApFCSVByzhZorHUAP-J851JAYyOPtI1jdg&s"
      />
      <div className="pl-1">
        <h4 className="font-bold pt-4">{name}</h4>
        <p>{text}</p>
        <div className="">
          {replies &&
            replies.map((reply, i) => (
              <div className="">
                <Comment key={i} data={reply} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const CommentBox = ({ data }) => {
  return (
    <div className="">
      {data.map((item, i) => (
        <Comment key={i} data={item} />
      ))}
    </div>
  );
};

export default CommentBox;
