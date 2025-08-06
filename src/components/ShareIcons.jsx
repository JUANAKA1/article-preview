import facebookIcon from "../assets/images/icon-facebook.svg";
import twitterIcon from "../assets/images/icon-twitter.svg";
import pinterestIcon from "../assets/images/icon-pinterest.svg";
import ShareButton from "./ShareButton";

const ShareIcons = () => {
  return (
    <div className="bg-Very-Dark-Grayish-Blue flex items-center justify-between px-8 absolute bottom-0 left-0 w-full h-[76px] ">
      <div className="flex items-center gap-6">
        <p className="text-Light-Grayish-Blue uppercase ">share</p>
        <div className="flex gap-4">
          <img src={facebookIcon} alt="facebook icon" />
          <img src={twitterIcon} alt="twitter icon" />
          <img src={pinterestIcon} alt="pinteres icon" />
        </div>
      </div>
      <ShareButton />
    </div>
  );
};
export default ShareIcons;
