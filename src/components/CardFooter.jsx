import profileImg from "../assets/images/avatar-michelle.jpg";
import ShareButton from "./ShareButton";
const CardFooter = () => {
  return (
    <div className="flex justify-between items-center mt-12 ">
      <div className="flex gap-4">
        <img
          src={profileImg}
          alt="profile image"
          className="size-10 rounded-full"
        />
        <div>
          <p className="font-bold">Michelle Appleton</p>
          <p>28 Jun 2020</p>
        </div>
      </div>
      <ShareButton />
    </div>
  );
};
export default CardFooter;
