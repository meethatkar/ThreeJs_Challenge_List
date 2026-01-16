import List from './List'
import Projects from '../Data/Projects.json'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProjectLists = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");

      cards.forEach((card) => {
        gsap.fromTo(card, 
          { 
            opacity: 0, 
            y: 50, 
            scale: 0.95 
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%", // Triggers slightly earlier on mobile for better UX
              end: "bottom center",
              toggleActions: "play none none reverse" 
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const projectList = Projects;  

  return (
    <div ref={containerRef} className='w-full min-h-[60vh] bg-black'>
      <div className="w-full px-5 md:px-10 lg:px-20 xl:px-32 py-12">
        <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-white pb-10 md:pb-16 tracking-wider text-left'> 
          Visual Experiments
        </h2>
        <div className='flex flex-col gap-12 md:gap-16 lg:gap-20'>
          {projectList.map((project, index) => (
            <div key={index} className="project-card w-full bg-white/10 px-5 pt-5 rounded-xl border-b border-gray-400">
              <List 
                title={project.title} 
                description={project.description} 
                link={project.link} 
                img_src={project.img_src}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectLists