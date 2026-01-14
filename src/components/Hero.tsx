import Features from './Features'

const Hero = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {/* TODO: Add your main headline */}
            Welcome to Vedic Kidz
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {/* TODO: Add your value proposition or description */}
            Success Begins with Samskaar 
 t         </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors shadow-lg">
              {/* TODO: Add your primary CTA text */}
              Start Learning
            </button>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl text-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors shadow-lg">
              {/* TODO: Add your secondary CTA text */}
              Learn More
            </button>
          </div>
        </div>

        {/* Features Section */}
        <Features />
      </div>
    </section>
  )
}

export default Hero



