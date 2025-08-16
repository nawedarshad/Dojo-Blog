import { Link } from "react-router-dom";

const BlogList = ({blog, title}) => {

    return ( 
        <div className="blog-list">
            <h2>{title}</h2>
            <div>
            {blog.map((blog) => (
                <div className="blog-preview" key={blog.id}>
                    <Link to={`/blog/${blog.id}`}>
                    <h2>{blog.title}</h2>
                    <p>Blog by: {blog.author}</p>
                    </Link>
                </div>  
            ))}
        </div>
        </div>
     );
}
 
export default BlogList;