export const slice1 = (set, get) => ({
  account: "paras",
  setUserAccount: (name) =>
    set((state) => {
      state.identityData.account = name;
    }),
});
