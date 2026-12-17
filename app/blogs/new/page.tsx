import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  return (
    <div>
      <h2>Create new blog entry</h2>
      <form action={createBlog}>
        <div>
          <label>
            Title:
            <input type="text" name="title" required />
          </label>
        </div>
        <div>
          <label>
            Author:
            <input type="text" name="author" required />
          </label>
        </div>
        <div>
          <label>
            URL:
            <input type="text" name="url" required />
          </label>
        </div>
        <div>
          <label>
            Likes:
            <input type="number" name="likes" required />
          </label>
        </div>
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

export default NewBlog