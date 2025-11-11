import React, { useEffect, useState } from 'react'

const DynamicData = () => {
    const [posts,setPosts]=useState([]);
    const [isLoading,setIsLoading]=useState(true);
    const [category,setCategory]=useState("sports");

    const categoryUrls={
        tech: "https://jsonplaceholder.typicode.com/posts?_limit=5",
        news: "https://jsonplaceholder.typicode.com/posts?_limit=5&_start=5",
        sports: "https://jsonplaceholder.typicode.com/posts?_limit=5&_start=10"
    }

    useEffect(()=>{
        const fetchPosts=async()=>{
            setIsLoading(true);
            try {
                const response=await fetch (categoryUrls[category]);
                const data=await response.json();
                setPosts(data);
            } catch(error){
                console.log("Error fetching posts:",error)
            } finally {
                setIsLoading(false);
            }
        }
        fetchPosts();
    },[category])
  return (
    <div style={{padding:"50px"}}>
        <h1>Dynamic API Data Fetcher</h1>
        <div>
            <button onClick={()=>setCategory("tech")}>Tech</button>
            <button onClick={()=>setCategory("news")}>News</button>
            <button onClick={()=>setCategory("sports")}>Sports</button>
        </div>
        {isLoading ? <h2>Loading...</h2> : (
            <ul>
                {posts.map((post)=>(
                   <li key={post.id}>{post.title}</li> 
                ))}
            </ul>
        )}
    </div>
  )
}

export default DynamicData