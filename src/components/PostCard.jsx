import React, {useContext} from "react";
import {Card, CardContent, Typography, IconButton} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import postContext from "../context/PostContext";

const PostCard = ({post}) => {
  const {dispatch} = useContext(postContext);

  const handleRemove = () => {
    dispatch({type:"REMOVE_POST", payload: post.id});
  };

  return(
    <Card sx={{margin:2, maxWidth:300,
      height:240,
    position:"relative",
    borderRadius:"18px",
    background:"linear-gradient(135deg, #ffffff 0% , #f5f7fa 100%)",
    boxShadow:"0px 4px 4px"
    }}>
    <IconButton 
    aria-label="delete"
    onClick={handleRemove}
    sx={{position:"absolute", top:0, right:0, color:"red"}}>
    <CloseIcon/>
    </IconButton>
    <CardContent>
      <Typography variant="h6">{post.title}</Typography>
      <Typography variant="body2">{post.body}</Typography>
    </CardContent>
    </Card>
  );
};

export default PostCard;