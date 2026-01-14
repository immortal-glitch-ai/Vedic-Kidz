import image1 from '../public/20260109_2005_Image Generation_simple_compose_01kehjxjk1e0q8adhc52zzdfzr.png'
import image2 from '../public/20260109_2010_Serene Classroom Meditation_simple_compose_01kehk6a6cf60r5y3vxpm7dvv0.png'
import image3 from '../public/20260109_2012_Personalized Learning Moment_simple_compose_01kehka48feypsny69qqm34phd.png'
import image4 from '../public/20260109_2014_Unified Learning Hub_simple_compose_01kehke30yedtr3mjhmhsf189g.png'
import image5 from '../public/20260109_2016_Confident Student Writing_simple_compose_01kehkhf4kf5q9d8nysch7sszp.png'
import image6 from '../public/20260109_2020_Image Generation_simple_compose_01kehkqx2eezt99sphdmbxdafc.png'

const Features = () => {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6
  ]

  const cardColors = [
    'border-blue-400 hover:border-blue-500 hover:ring-4 hover:ring-blue-200',
    'border-purple-400 hover:border-purple-500 hover:ring-4 hover:ring-purple-200',
    'border-emerald-400 hover:border-emerald-500 hover:ring-4 hover:ring-emerald-200',
    'border-orange-400 hover:border-orange-500 hover:ring-4 hover:ring-orange-200',
    'border-teal-400 hover:border-teal-500 hover:ring-4 hover:ring-teal-200',
    'border-indigo-400 hover:border-indigo-500 hover:ring-4 hover:ring-indigo-200'
  ]

  return (
    <div className="mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {images.map((imagePath, index) => (
            <div 
              key={index} 
              className={`rounded-xl overflow-hidden shadow-lg bg-white p-3 md:p-4 border-2 ${cardColors[index]} transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] cursor-pointer`}
            >
              <img 
                src={imagePath} 
                alt={`Feature ${index + 1}`}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features




