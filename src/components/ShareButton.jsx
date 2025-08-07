import { useContext } from "react";
import shareIcon from "../assets/images/icon-share.svg";
import { ShowContext } from "../contexts/ShowContext";

const ShareButton = ({style}) => {
  const { show, setShow } = useContext(ShowContext);

  const handleClick = () => {
    setShow(!show);
  };

  return (
    <button
      onClick={handleClick}
      className={`${style} bg-Grayish-Blue/30 grid place-content-center size-8 rounded-full cursor-pointer`}
    >
      <img src={shareIcon} alt="share icon" />
    </button>
  );
};
export default ShareButton;
