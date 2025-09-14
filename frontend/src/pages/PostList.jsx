import { useEffect, useState } from "react";
import { Post } from "../components/Post";
import axios from "axios"
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Link } from "react-router-dom";
const PostList = () => {

    const [posts,setPosts]=useState([]);
    const [categories,setCategories]=useState([]);

    const fetchPost=async()=>{
        const res=await axios.get("http://localhost:3000/api/posts");
        setPosts(res.data);
    }
    useEffect(()=>{
        fetchPost();
        fetchCategory();
    },[])


    const fetchCategory=async()=>{
      const ress=await axios.get("http://localhost:3000/api/categories");
      setCategories(ress.data);
    }
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
  

      {/* Main */}
      <main className="container mx-auto mt-8 px-4 flex-grow pl-15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-bold mb-6">Latest Posts</h1>
            {
                posts.length>0 ? posts.map((post)=><Post post={post}/>) :<h4>No Post Avaiable</h4>
            }

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6 pr-12">
            <div className="bg-white shadow rounded-lg p-4">
              <h5 className="text-lg font-semibold mb-2">About Me</h5>
              <p className="text-gray-600">
                Sharing knowledge and ideas through code and creativity.
              </p>
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h5 className="text-lg font-semibold mb-2">Categories</h5>
              <ul className="space-y-2">
                {categories.map(x=> <li><Link to={`/posts/category/${x._id}`} className="block text-gray-700 hover:text-blue-700"><u>{x.name}</u></Link></li>)}
            
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
     
    </div>
  );
};


export { PostList };
