const blogs = [
{ id: 1, title: "Johnrit knows best", author: "J Boulder", url: "www.putillos.com/johnrit-knows", likes: 1},
{ id: 2, title: "La vida, la vida, la vida, ¿que es la vida?", author: "Great Silence", url: "www.putillos.com/la-vida" , likes: 5},
{ id: 3, title: "Gustar el pito si que si", author: "La Pucacha", url: "www.putillos.com/si-que-si", likes: 2},
{ id: 4, title: "Se se se", author: "Getulio Bocardo", url: "www.putillos.com/se-se-se" , likes: 1}
]

let nextId = 5

export const getBlogs = () => {
  return blogs
}

export const addBlog = ( title: string, author: string, url: string, likes: number) => {
  blogs.push({ id: nextId++, title, author, url, likes})
}