import React, { createContext, useReducer } from "react";
const postContext = createContext();

const initialState = {
  posts: [],
  currentPage: 1,
  loading: true,
};

const reducer = (state, action) => {
  switch(action.type){
    case "SET_POSTS":
    return {...state, posts: action.payload};
      case "REMOVE_POST":
    return {...state, posts: state.posts.filter(post => post.id !== action.payload)};
      case "SET_PAGE":
    return {...state, currentPage: action.payload};
      case "SET_LOADING":
    return {...state, loading: action.payload};
    default:
    return state;
  }
};

export const PostProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <postContext.Provider value={{ state, dispatch }}>
      {children}
    </postContext.Provider>
  );
};

export default postContext;