import { getBlogs } from "../services/blogs";

const Blogs = () => {
  const blogs = getBlogs()
  return (
    <div>
      <h2>Blogs</h2>
        {
          blogs.map(blog => (
            <ul key={blog.id}>
              <li>Blog: {blog.title}</li>
              <li>By: {blog.author}</li>
              <li>{blog.url}</li>
              <li>Likes: {blog.likes}</li>
            </ul>
          ))
        }
    </div>
  )
}

export default Blogs