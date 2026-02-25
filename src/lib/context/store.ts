import { configureStore } from "@reduxjs/toolkit";
import userReducer from "@/lib/context/slices/userSlice";

const _contextStoreFactory = () => {
  return configureStore({
    reducer: {
        user: userReducer
    },
  });
};

export type ContextStore = ReturnType<typeof _contextStoreFactory>;
export type ContextStoreState = ReturnType<ContextStore["getState"]>;
export type ContextStoreDispatch = ContextStore["dispatch"];

export const contextStoreFactory: (init?: (store: ContextStore) => void) => ContextStore 
= (init) => {
    const store = _contextStoreFactory();
    init?.(store);
    return store;
}