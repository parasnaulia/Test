import React from "react";
import { useAppStore } from "./store/useAppStore";
import { useShallow } from "zustand/shallow";
import { mySlice } from "./mySlcie";

const Component1 = () => {
  // const { user, setUserName } = useAppStore(
  //   useShallow((state) => ({
  //     user: state.slice2.user,
  //     setUserName: state.slice2.setUserName,
  //   }))
  // );

  const { user, setUserName } = mySlice("slice2", ["user", "setUserName"]);

  // const { setUserName, user } = useAppStore((state) => {
  //   return {
  //     user: state.user,
  //     setUserName: state.setUserName,
  //   };
  // });

  console.log("🚀 ~ Component1 ~ user:", user);

  return (
    <div
      onClick={() => {
        setUserName("Rohan");
      }}
    >
      Component1 MY name is {user}
    </div>
  );
};

export default Component1;



rXhM9KxHmb7QFt