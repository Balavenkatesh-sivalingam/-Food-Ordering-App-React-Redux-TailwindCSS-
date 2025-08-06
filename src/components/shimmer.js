const Shimmer = () => {
  return (
    <div className="flex flex-wrap justify-center sm:justify-start gap-6 px-4 py-6">
      {Array(10)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className="w-full sm:w-[47%] md:w-[300px] bg-gray-200 p-4 rounded-xl"
          >
            <div className="animate-pulse flex flex-col space-y-3">
              <div className="bg-gray-300 rounded-xl w-full h-44 sm:h-48"></div>
              <div className="bg-gray-300 h-5 rounded w-3/4"></div>
              <div className="bg-gray-300 h-4 rounded w-5/6"></div>
              <div className="bg-gray-300 h-4 rounded w-1/4"></div>
              <div className="bg-gray-300 h-4 rounded w-2/3"></div>
              <div className="bg-gray-300 h-4 rounded w-1/2"></div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
