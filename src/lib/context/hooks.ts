import { useDispatch, useSelector, useStore } from 'react-redux'
import type { ContextStore, ContextStoreDispatch, ContextStoreState } from '@/lib/context/store'

export const useContextStoreDispatch = useDispatch.withTypes<ContextStoreDispatch>();
export const useContextStoreSelector = useSelector.withTypes<ContextStoreState>();
export const useContextStore = useStore.withTypes<ContextStore>();