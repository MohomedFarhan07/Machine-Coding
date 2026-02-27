import { useEffect, useState } from "react";

const Clock = () => {
  const [hours, setHours] = useState();
  const [minutes, setMinutes] = useState();
  const [seconds, setSeconds] = useState();

  useEffect(() => {
    const i = setInterval(() => {
      const date = new Date();
      setHours(date.getHours());
      setMinutes(date.getMinutes());
      setSeconds(date.getSeconds());
    }, 1000);

    return () => {
      clearInterval(i);
    };
  }, []);

  return (
    <div className="flex justify-center">
      <div className="bg-black text-white m-10 p-10 rounded-lg w-200">
        <h1 className="text-3xl text-center">
          {hours}: {minutes}: {seconds}
        </h1>
      </div>
    </div>
  );
};

export default Clock;
