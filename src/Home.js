// import { useState, useEffect } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
    const {blog, isPending} = useFetch('http://localhost:8000/blogs');

    return ( 
        <>
        {isPending && <div>Loading...</div>}
        {blog && <BlogList blog={blog} title="All Blogs"/>}
        </>
     );
}
 
export default Home;