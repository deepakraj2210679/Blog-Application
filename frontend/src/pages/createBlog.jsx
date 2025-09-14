import { useState, useRef } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const CreateBlog = () => {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const DEFAULT_IMAGE =
    "https://visarchitecten.nl/wp-content/uploads/2015/06/Placeholder-800x400.png"

  // State for form inputs
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Select",
    author: "",
    image:"",
  })

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // Handle image selection
    const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
        const imageUrl = URL.createObjectURL(file) // preview image
        setFormData({ ...formData, image: imageUrl })
    }
    }


  // Trigger file input on div click
  const handleSelectImage = () => {
    fileInputRef.current.click()
  }

  // Handle form submit
  // Handle form submit
    const handleSubmit = async (e) => {
    e.preventDefault()

    // if no image is selected, set default before posting
    const finalData = {
        ...formData,
        image: formData.image || DEFAULT_IMAGE,
    }

    try {
        const res = await axios.post("http://localhost:3000/api/posts", finalData)
        toast.success(res.data.message, { position: "top-right", duration: 1000 })
        navigate("/")
    } catch (error) {
        toast.error(
        error.response?.data?.message || "something went wrong",
        { position: "top-right", duration: 5000 }
        )
    }
    }


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-5xl">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Image Upload */}
           {/* Image Upload */}
               {/* Image Upload */}
                <div
                onClick={handleSelectImage}
                className="flex flex-col justify-center items-center border-2 border-dashed border-gray-300 rounded-lg h-64 cursor-pointer overflow-hidden"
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

            {/* Form Fields */}
            <div className="md:col-span-2 space-y-4">
              {/* Blog Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Blog Title
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter Blog Title"
                  value={formData.title}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                >
                  <option value="Select">Select</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="API">API</option>
                  <option value="Framework">Framework</option>
                  <option value="Database">Database</option>
                  <option value="Programming">Programming</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Author */}
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Author
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Content
                </label>
                <textarea
                  name="content"
                  rows="6"
                  placeholder="Type something..."
                  value={formData.content}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-6 flex justify-center space-x-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-md cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export { CreateBlog }
