import CommentBox from "./CommentBox";

const data = [
  {
    name: "User1",
    text: "This is a great video!",
    replies: [
      {
        name: "User3",
        text: "I agree with this video!",
        replies: [
          {
            name: "User4",
            text: "Me too!",
          },
          {
            name: "User5",
            text: "Same here!",
          },
          {
            name: "User9",
            text: "I don't agree",
            replies: [
              {
                name: "User10",
                text: "You are correct.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "User2",
    text: "Thanks for sharing this information.",
    replies: [
      {
        name: "User6",
        text: "Very helpful, thanks!",
        replies: [
          {
            name: "User9",
            text: "Glad you found it useful!",
            replies: [
              {
                name: "User11",
                text: "Absolutely!",
              },
              {
                name: "User12",
                text: "Couldn't agree more!",
              },
            ],
          },
          {
            name: "User10",
            text: "Me too!",
          },
          {
            name: "User13",
            text: "Same here!",
          },
        ],
      },
      {
        name: "User7",
        text: "I learned a lot from this video.",
      },
      {
        name: "User8",
        text: "Can you make more videos like this?",
      },
    ],
  },
  {
    name: "User1",
    text: "This is a great video!",
    replies: [
      {
        name: "User3",
        text: "I agree with this video!",
        replies: [
          {
            name: "User4",
            text: "Me too!",
          },
          {
            name: "User5",
            text: "Same here!",
          },
        ],
      },
    ],
  },
  {
    name: "User2",
    text: "Thanks for sharing this information.",
    replies: [
      {
        name: "User6",
        text: "Very helpful, thanks!",
        replies: [
          {
            name: "User9",
            text: "Glad you found it useful!",
            replies: [
              {
                name: "User11",
                text: "Absolutely!",
              },
              {
                name: "User12",
                text: "Couldn't agree more!",
              },
            ],
          },
          {
            name: "User10",
            text: "Me too!",
          },
          {
            name: "User13",
            text: "Same here!",
          },
        ],
      },
      {
        name: "User7",
        text: "I learned a lot from this video.",
      },
      {
        name: "User8",
        text: "Can you make more videos like this?",
      },
    ],
  },
];

const Comments = () => {
  return (
    <div className="">
      <CommentBox data={data} />
    </div>
  );
};

export default Comments;
