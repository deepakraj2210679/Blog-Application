const About = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div>
          <h1 className="text-4xl font-bold mb-6 text-gray-800">About Us</h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Welcome to <span className="font-semibold text-indigo-600">My Blog</span>, 
            a platform where we share insights, tutorials, and knowledge 
            across technology, programming, and personal growth. 
          </p>

          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-indigo-600 text-2xl mr-3">🚀</span>
              <p><span className="font-semibold">Mission:</span> Empower learners with resources that make learning impactful.</p>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 text-2xl mr-3">🌍</span>
              <p><span className="font-semibold">Vision:</span> Build a community-driven platform for free knowledge sharing.</p>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 text-2xl mr-3">💡</span>
              <p><span className="font-semibold">Values:</span> Openness, collaboration, and global benefit.</p>
            </li>
          </ul>
        </div>

        {/* Creative Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4762/4762310.png"
            alt="About Illustration"
            className="w-80 md:w-96 drop-shadow-xl"
          />
        </div>
        <div class="pt-11">

        </div>
      </div>
    </section>
  )
}

export { About }
