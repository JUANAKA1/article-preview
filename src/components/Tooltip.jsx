import facebookIcon from "../assets/images/icon-facebook.svg";
import twitterIcon from "../assets/images/icon-twitter.svg";
import pinterestIcon from "../assets/images/icon-pinterest.svg";
import ShareButton from "./ShareButton";

const Tooltip = () => {
  return (
    <div className="bg-Very-Dark-Grayish-Blue flex items-center justify-between px-8 absolute bottom-0 left-0 w-full h-[76px] shadow-2xl sm:h-[55px] sm:w-[250px] sm:rounded-[10px] sm:bottom-[80px] sm:left-auto sm:right-[-70px] sm:before:content-[''] sm:before:absolute sm:before:bottom-[-14px] sm:before:left-[125px] sm:before:border-8 sm:before:border-transparent sm:before:border-t-Very-Dark-Grayish-Blue ">
      <div className="flex items-center gap-6">
        <p className="text-Light-Grayish-Blue uppercase ">share</p>
        <div className="flex gap-4">
          <img src={facebookIcon} alt="facebook icon" />
          <img src={twitterIcon} alt="twitter icon" />
          <img src={pinterestIcon} alt="pinteres icon" />
        </div>
      </div>
      <ShareButton style="sm:hidden" />
    </div>
  );
};
export default Tooltip;
