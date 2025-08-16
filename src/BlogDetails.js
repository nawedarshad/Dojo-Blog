import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const BlogDetails = () => {
    const {id} = useParams();
    const {blog, isPending} = useFetch('http://localhost:8000/blogs');
    const [isdelete, setIsDelete] = useState(false);

    const navigate = useNavigate();

    const handleDelete = () => {
        setIsDelete(true);
        fetch('http://localhost:8000/blogs/' + id,{
            method: "DELETE"
        }).then(() => {
            navigate('/');
        })
    }
    return ( 
        <div className="blog-details">
            {isPending && <div>Loading...</div>}
            {blog && blog.map((blogs) => {
                if(blogs.id === id){
                    return(<>
                    <h2>Blog id - {id}</h2>
                    <h5>{blogs.title}</h5>
                    <p>{blogs.body}</p>
                    <span>{blogs.author}</span>
                    <br />
                    {!isdelete && <button onClick={handleDelete}>Delete</button>}
                    {isdelete && <button disabled >Deleting...</button>}
                    </>);
                } else return null;
            })}
        </div>
     );
}
 
export default BlogDetails;