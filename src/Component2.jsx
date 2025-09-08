import { useAppStore } from "./store/useAppStore";
import { useShallow } from "zustand/shallow";

const Component2 = () => {
  const { age } = useAppStore(
    useShallow((state) => ({
      age: state.slice2.age,
    }))
  );

  // const { age } = useAppStore((state) => state.slice2);
  // const { age } = useAppStore((state) => {
  //   return {
  //     user: state.slice2.age,
  //     // setUserName: state.setUserName,
  //   };
  // });

  console.log("🚀 ~ Component2 ~ age:", age);
  return <div>Component2 My age is {age} </div>;
};

export default Component2;
