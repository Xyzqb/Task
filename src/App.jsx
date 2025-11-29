import React, { useContext, useEffect } from 'react';
import {Grid, Container, Typography, Backdrop} from "@mui/material";
import axios from 'axios'
import PostCard from './components/PostCard';
import PostPagination from './components/Pagination';
import postContext, {PostProvider} from './context/PostContext';

const POSTS_PER_PAGE = 6;
const PostList = () => {
  const {state, dispatch} = useContext(postContext);

  useEffect(() =>{
    const fetchPosts = async () => {
      dispatch({type: "SET_LOADING", payload:true});
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setTimeout(() => {
        dispatch({type: "SET_POSTS", payload:response.data});
        dispatch({type: "SET_LOADING", payload: false});
      }, 5000);
    };
    fetchPosts();
  }, [dispatch]);

  // calculate visible post
  const startIndex = (state.currentPage-1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const visiblePosts = state.posts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(state.posts.length / POSTS_PER_PAGE);

  if(state.loading) return <Typography variant='h4'>Loading...</Typography>

  return(
    <Container sx={{mt:5}}>
       {/* <Box 
      sx={{
        background: "blue",
        borderRadius:"20px",
        padding:"25px",
        boxShadow:"0px 15px 40px rgba(0,0,0,0, 0.20)",
        backdropFilter: "blur(6px)",

      }}
      /> */}
      <Grid container spacing={2}>
      {visiblePosts.map((post) => (
        <Grid item xs={12} sm={6} md={4} key={post.id}>
          <PostCard post={post}/>
          </Grid>
      ))}
      </Grid>
      <PostPagination totalPages={totalPages}/>
    </Container>
  );
};

function App() {
  return (
    <PostProvider>
      <PostList />
    </PostProvider>
  )
}

export default App;




