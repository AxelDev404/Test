import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userCheck } from "./features/Authentication/authSlice";

//Ingloba tutte le rotte in index.js in modo da servire sempre il cookie evitando la perdita del login al refresh , infatti
//fa un check tramite l api ottenendo sempre il token fino a quando non scade

const AppWrapper = ({ children }) => {

  const dispatch = useDispatch();
  const { checked } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(userCheck());
  }, [dispatch]);

  if (!checked) {
    return  <div className="flex justify-center items-center min-h-screen bg-slate-900"> <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div></div>;
  }

  return children;
};

export default AppWrapper;
