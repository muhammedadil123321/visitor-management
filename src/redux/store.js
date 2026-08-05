import { configureStore, combineReducers } from "@reduxjs/toolkit";
import visitorReducer from "./visitorSlice";

import storageModule from "redux-persist/lib/storage";

import {
  persistReducer,
  persistStore,
} from "redux-persist";

// Get the actual storage object
const storage = storageModule.default;

const persistConfig = {
  key: "root",
  storage,
};

const rootReducer = combineReducers({
  visitor: visitorReducer,
});

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

export const store = configureStore({
  reducer: persistedReducer,

 
});

export const persistor = persistStore(store);