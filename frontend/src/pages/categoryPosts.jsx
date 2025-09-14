import { useEffect, useState } from "react";
import { Post } from "../components/Post";
import axios from "axios";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const CategoryPost = () => {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState([]);
  const { id } = useParams();

  const fetchPost = async () => {
    const res = await axios.get(`http://localhost:3000/api/categories/${id}`);
    setPosts(res.data);
  };

  const fetchCategory = async () => {
    const ress = await axios.get(`http://localhost:3000/api/posts/category/${id}`);
    setCategory(ress.data);
  };

  useEffect(() => {
    fetchPost();
    fetchCategory();
  }, []);

  if(!category)
  {
    return <h1>Loading...</h1>
  }
  return (
    <main>
      <div className="container mx-auto mt-6 px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="w-full lg:w-2/3">
            <h1 className="text-2xl font-bold mb-6">{category.name}</h1>

             {category.map(x=> <li><Link to={`/posts/category/${x._id}`} className="block text-gray-700 hover:text-blue-700"><u>{x.name}</u></Link></li>)}
            
          </div>
        </div>
      </div>
    </main>
  );
};

export { CategoryPost };
