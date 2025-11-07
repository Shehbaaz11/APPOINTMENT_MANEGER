import { StrictMode, createContext, useState } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

export const Context = createContext({
  isAuthenticated: false, //phele me false hi rehga jab tak koi overwrite nhi krta tab tak
});

const Appwrapper = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});

  return(
    <Context.Provider value={{
      isAuthenticated, setIsAuthenticated,user, setUser  //One bracket for JSX expression ➡️ One bracket for object literal
    }}> 
      <App/>
    </Context.Provider>
  )
};

createRoot(document.getElementById("root")).render( //In simple words:
//This code finds the <div id="root"></div> in your HTML and mounts your entire React app (<App />) into it. StrictMode just adds extra safety checks during developme
  <StrictMode>
    <Appwrapper/>
  </StrictMode>
);
