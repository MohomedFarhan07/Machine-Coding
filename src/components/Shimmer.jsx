const Shimmer = () => {
  return Array(10)
    .fill(0)
    .map((n, i) => (
      <div key={i} className="w-64 h-64 p-4 m-4 border border-gray-200 rounded-lg">
        <div className="w-54 h-54 bg-gray-200"></div>
      </div>
    ));
};

export default Shimmer;
