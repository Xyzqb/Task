import React, {useContext} from "react";
import {Pagination} from "@mui/material";
import PostCard from "./PostCard";
import postContext from "../context/PostContext";

const PostPagination = ({totalPages}) => {
  const {state, dispatch} = useContext(postContext);

  const handleChange = (event, value) => {
    dispatch({type:"SET_PAGE", payload:value});
  };

  return(
    <Pagination
    count={totalPages}
    page={state.currentPage}
    onChange={handleChange}
    color="primary"
    sx={{marginTop:2}}
    />
  )
}

export default PostPagination;
