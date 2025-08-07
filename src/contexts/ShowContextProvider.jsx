import { useState } from "react";
import { ShowContext } from "./ShowContext";

const ShowContextProvider = ({ children }) => {
  const [show, setShow] = useState(false);

  return (
    <ShowContext.Provider value={{ show, setShow }}>
      {children}
    </ShowContext.Provider>
  );
};
export default ShowContextProvider;
