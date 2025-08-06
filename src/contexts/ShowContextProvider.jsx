import { useState } from "react";
import { ShowContext } from "./ShowContext";

const ShowContextProvider = ({ children }) => {
  const [show, setShow] = useState(false);

  return <ShowContext value={{ show, setShow }}>{children}</ShowContext>;
};
export default ShowContextProvider;
