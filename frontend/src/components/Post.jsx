import {Link} from "react-router-dom"

const Post=({post})=>{

return(
<div className="bg-white shadow rounded-lg border-gray-400 mb-6 flex flex-col md:flex-row">
    <div className="md:w-1.5/3">
        <img
        className="object-cover w-45 h-45 rounded-lg"
        src={post.image}
        alt="Post 1"
        />

    </div>
        <div className="p-4 md:w-2.5/3 ml-5">
        <h5 className="text-xl font-semibold mb-2">{post.title}</h5>
        <p className="text-gray-600 mb-3">{post.content.substring(0,50)}...</p>
        <Link to={`/posts/${post._id}`} className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Read More</Link>
    </div>
</div>
)
}

export {Post}


