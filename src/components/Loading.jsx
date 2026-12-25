import { RotatingLines } from "react-loader-spinner";

const Loading = ({ size, color, strokeWidth }) => {
  return (
    <div className="flex justify-center items-center mt-10">
      <RotatingLines
        visible={true}
        width={size}
        height={size}
        color={color}
        strokeWidth={strokeWidth}
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
      />
    </div>
  );
};

export default Loading;