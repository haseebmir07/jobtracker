const Skeleton = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-elevated rounded ${className}`}
    ></div>
  );
};

export default Skeleton;
