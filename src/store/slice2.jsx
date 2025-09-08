export const slice2 = (set, get) => ({
  user: "Paras Naulia",
  units: 10,
  age: 25,

  setUserName: (name) =>
    set((state) => {
      state.slice2.user = name;
    }),

  setUserAge: (age) =>
    set((state) => {
      state.slice2.age = age;
    }),
});
