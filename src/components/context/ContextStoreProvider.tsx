'use client'

import { setUser } from "@/lib/context/slices/userSlice";
import { ContextStore, contextStoreFactory } from "@/lib/context/store"
import { PropsWithChildren, ReactNode, useState } from "react"
import { Provider } from "react-redux"

export default function ContextStoreProvider({ children }: PropsWithChildren): ReactNode {
    const [ store ] = useState<ContextStore>(contextStoreFactory(
        (store) => {
            store.dispatch(setUser({ id: 1 }))
        }
    ));
    return (
        <Provider store={store}>{children}</Provider>
    )
};