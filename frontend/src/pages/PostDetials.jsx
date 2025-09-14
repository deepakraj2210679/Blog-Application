import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const PostDetials = () => {
  const [post, setPost] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const DEFAULT_IMAGE =
    "https://visarchitecten.nl/wp-content/uploads/2015/06/Placeholder-800x400.png";

  const fetchPost = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/posts/${id}`);
      setPost(res.data);
      setFormData(res.data); // keep editable copy
    } catch (error) {
      console.log("error in fetching post", error);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  if (!post) {
    return <p>Loading.....</p>;
  }

  const formattedDate = Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.createdAt));

  // Delete handler
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/posts/${id}`);
      toast.success("Post deleted successfully!", { position: "top-right", duration: 1000 });

      navigate("/"); // redirect after deletion
    } catch (error) {
      toast.error("Failed to delete post", { position: "top-right", duration: 1000 });
      console.log("delete error", error);
    }
  };

  // Save handler
  const handleSave = async () => {
    try {
      const finalData = {
        ...formData,
        image: formData.image || DEFAULT_IMAGE,
      };

      const res = await axios.put(
        `http://localhost:3000/api/posts/${id}`,
        finalData
      );

      setPost(res.data); // update UI with new data
      setIsEditing(false);
      toast.success("Post updated successfully!", { position: "top-right", duration: 1000 });
    } catch (error) {
      toast.error("Failed to update post", { position: "top-right", duration: 1000 });
      console.log("update error", error);
    }
  };

  // Handle text form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle image selection (same as CreateBlog)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // preview only
      setFormData({ ...formData, image: imageUrl });
    }
  };

  const handleSelectImage = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <div className="container mx-auto my-8 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <article className="lg:col-span-2 pl-16">
              {/* Title */}
              {isEditing ? (
                <input
                  type="text" 
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="text-3xl font-bold mb-2 border-2 border-dashed border-gray-400 rounded-sm px-2 py-1 w-full hover:border-gray-500"
                />
              ) : (
                <h2 className="text-3xl font-bold mb-2">{post.title}</h2>
              )}

              {/* Author */}
              <p className="text-gray-500 mb-4 rounded-sm">
                {formattedDate} by {" "}
                {isEditing ? (
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    className="border-2 border-dashed rounded-sm border-gray-400 px-2 py-1 hover:border-gray-500"
                  />
                ) : (
                  <span className="text-blue-600">{post.author}</span>
                )}
              </p>

              {/* Image */}
              {isEditing ? (
                <div
                  onClick={handleSelectImage}
                  className="flex flex-col justify-center items-center border-2 border-dashed border-gray-400 rounded-lg h-64 cursor-pointer overflow-hidden mb-4 hover:border-gray-500"
                >
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">SELECT IMAGE</span>
                  )}

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              ) : (
                <img
                  className="mb-4 w-1/2 rounded-md"
                  src={post.image}
                  alt="Blog Post"
                />
              )}

              {/* Content */}
              {isEditing ? (
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows="6"
                  className="w-full border-2 border-dashed rounded-sm border-gray-400 px-2 py-1 mb-4 hover:border-gray-500"
                />
              ) : (
                <div className="prose max-w-none">
                  <p>{post.content}</p>
                </div>
              )}

              {/* Buttons Section */}
              <div className="mt-6 flex space-x-4">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setFormData(post); // reset to original
                      }}
                      className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-md"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
};

export { PostDetials };
