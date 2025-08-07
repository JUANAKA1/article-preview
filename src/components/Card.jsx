import { useContext } from "react";
import { ShowContext } from "../contexts/ShowContext";

import cardImg from "../assets/images/drawers.jpg";
import CardFooter from "./CardFooter";
import Tooltip from "./Tooltip";

const Card = () => {
  const { show } = useContext(ShowContext);

  return (
    <div className="w-[327px] bg-Light-Grayish-Blue rounded-[10px] overflow-hidden relative shadow-2xl sm:w-[708px] sm:flex sm:overflow-visible md:w-[830px] ">
      <img
        src={cardImg}
        alt="card image"
        className="object-cover w-full h-[170px] sm:h-full sm:object-fill sm:w-[272px] sm:rounded-tl-[10px] sm:rounded-bl-[10px] md:w-[372px]"
      />
      <div className="px-[30px] pt-8 pb-[18px] text-Very-Dark-Grayish-Blue-">
        <p className="text-xl font-bold mb-6">
          Shift the overall look and feel by adding these wonderful touches to
          furniture in your home
        </p>
        <p className="font-medium">
          Ever been in a room and felt like something was missing? Perhaps it
          felt slightly bare and uninviting. I’ve got some simple tips to help
          you make any room feel complete.
        </p>
        <CardFooter />
        {show && <Tooltip />}
      </div>
    </div>
  );
};
export default Card;
