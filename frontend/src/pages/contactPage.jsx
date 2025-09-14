const Contact = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Creative Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3094/3094855.png"
            alt="Contact Illustration"
            className="w-80 md:w-96 drop-shadow-xl"
          />
        </div>

        {/* Contact Form */}
        <div>
          <h1 className="text-4xl font-bold mb-6 text-gray-800">Contact Us</h1>
          <p className="text-lg text-gray-600 mb-8">
            Have questions, feedback, or collaboration ideas? 
            Fill out the form below — we’d love to hear from you!
          </p>

          <form className="bg-white p-8 rounded-xl shadow-lg space-y-6">
            <div>
              <label className="block text-left text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-left text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-left text-gray-700 font-medium mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export { Contact }
