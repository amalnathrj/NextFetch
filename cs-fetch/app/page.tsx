'use client'
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
}

export default function Home() {

  const [post, setPost] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await res.json()
        setPost(data)


      } catch (err) {
        setError('Error ocured')


      }
      finally {
        setLoading(false)
      }

    }
    fetchData()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return { error }
  return (
    <div>

      {post.slice(0, 20).map((posts: Post) => (
        <p key={posts.id}> {posts.title}</p>
      ))}

    </div>
  )
}