const List = ({ title, description, link, img_src }) => {
  return (
    <div className='w-full min-h-48 flex flex-col-reverse md:flex-row md:items-center justify-between pb-6 mb-6 group'>
      
      {/* LEFT SIDE: Text & Button */}
      {/* 1. Added 'flex flex-col items-start' to control layout */}
      <div id="left" className="w-full md:w-1/2 flex flex-col items-start pr-0 md:pr-10 pt-4 md:pt-0">
        
        {/* Typo Fix: 'group-hove' -> 'group-hover:text-orange-600' */}
        <h2 className="text-3xl md:text-5xl font-semibold group-hover:text-orange-600 transition-colors duration-300 ease-in-out"> 
          {title} 
        </h2>
        
        <p className="py-4 text-gray-400 text-sm md:text-base"> 
          {description} 
        </p>

        {/* 2. GAP FIX: 'mt-auto' pushes button to the bottom line uniformly */}
        <button 
          id="view-prj" 
          className="mt-auto relative bg-white/80 text-black font-semibold px-6 py-2 rounded-full transition-all duration-300 z-10 overflow-hidden" 
          onClick={() => window.open(link, '_blank')}
        >
          View Project
        </button>
      </div>

      {/* RIGHT SIDE: Image */}
      <div id="right" className="w-full md:w-1/2 overflow-hidden h-60 md:h-60">
        <a href={link} target="_blank" rel="noreferrer" id="img-wrapper" className="w-full h-full flex justify-start md:justify-end">
            <img 
              src={img_src} 
              alt="project-preview" 
              // Responsive Image: Full width on mobile, specific width on desktop
              className="h-full w-full md:w-6/12 object-cover lg:grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out rounded-lg md:rounded-none"
            />
        </a>
      </div>

    </div>
  )
}

export default List