const About = () => {
  const points = [
    {
      title: 'Tuition Classes with Meditation & Shlokas',
      description: 'Tuition classes conducted along with meditation & shlokas.',
      color: 'border-blue-400 hover:border-blue-500 hover:ring-blue-200'
    },
    {
      title: 'Meditation for Focus & Well-being',
      description: 'Meditation helps children focus more and improves physical & mental well-being.',
      color: 'border-purple-400 hover:border-purple-500 hover:ring-purple-200'
    },
    {
      title: 'Shlokas build Culture & Positivity',
      description: 'Shlokas embrace culture and bring positivity while studying.',
      color: 'border-emerald-400 hover:border-emerald-500 hover:ring-emerald-200'
    },
    {
      title: 'Individual Attention',
      description: 'Individual attention is given to every child to build confidence and clarity.',
      color: 'border-orange-400 hover:border-orange-500 hover:ring-orange-200'
    },
    {
      title: 'Student-friendly Teachers',
      description: 'Student friendly teachers so that children enjoy learning.',
      color: 'border-teal-400 hover:border-teal-500 hover:ring-teal-200'
    },
    {
      title: 'Strong Fundamentals',
      description: 'Stress on fundamental concepts with step-by-step guidance.',
      color: 'border-indigo-400 hover:border-indigo-500 hover:ring-indigo-200'
    }
  ]

  const values = [
    {
      title: 'Ancient Wisdom',
      description: 'We weave shlokas and stories into learning to build values and confidence.',
      color: 'border-blue-400 hover:border-blue-500 hover:ring-blue-200'
    },
    {
      title: 'Modern Learning',
      description: 'Clear explanations, structured practice, and a supportive learning rhythm.',
      color: 'border-purple-400 hover:border-purple-500 hover:ring-purple-200'
    },
    {
      title: 'Holistic Development',
      description: 'Mindfulness, focus, and emotional balance alongside academics.',
      color: 'border-emerald-400 hover:border-emerald-500 hover:ring-emerald-200'
    },
    {
      title: 'Personalized Approach',
      description: 'Individual attention with a plan that fits each child’s pace.',
      color: 'border-orange-400 hover:border-orange-500 hover:ring-orange-200'
    },
    {
      title: 'Cultural Heritage',
      description: 'Helping children feel connected to tradition in a joyful, age-friendly way.',
      color: 'border-teal-400 hover:border-teal-500 hover:ring-teal-200'
    },
    {
      title: 'Consistency',
      description: 'Small, consistent steps that improve fundamentals and reduce stress.',
      color: 'border-indigo-400 hover:border-indigo-500 hover:ring-indigo-200'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About Vedic Kidz
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A learning space where children grow with focus, confidence, and culture — through
            fundamentals, mindfulness, and shlokas.
          </p>
        </div>

        {/* Mission + Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-400 hover:border-blue-500 hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              To build strong academic foundations while nurturing focus and positivity through
              meditation and shlokas — so every child learns with joy and clarity.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-400 hover:border-purple-500 hover:shadow-xl transition-all duration-300">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              To create confident learners who are rooted in culture and equipped with modern
              learning skills — calm, curious, and capable.
            </p>
          </div>
        </div>

        {/* Teaching Approach (from your image) */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Teaching Approach</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A balanced approach that supports academics and well-being — designed to help children
              learn better, feel calmer, and stay motivated.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {points.map((item) => (
              <div
                key={item.title}
                className={`bg-white rounded-2xl shadow-lg p-6 border-2 ${item.color} hover:ring-4 transition-all duration-300 hover:shadow-2xl`}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Core Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              What guides every class and every interaction at Vedic Kidz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className={`bg-white rounded-2xl shadow-lg p-6 border-2 ${item.color} hover:ring-4 transition-all duration-300 hover:shadow-2xl`}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-2xl shadow-xl p-10 border-2 border-indigo-400 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Want to know more?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Reach out to us for enrollment, timings, and class details. We’re happy to guide you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors shadow-lg"
            >
              Contact Us
            </a>
            <a
              href="/"
              className="bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors shadow-lg"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

