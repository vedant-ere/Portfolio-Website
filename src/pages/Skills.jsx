import React from 'react'
import SkillDisplay from '../components/SkillDisplay';
import SkillsSphere from '../components/SkillsSphere'
import { useState } from 'react';

const Skills = () => {
  const [showAll, setShowAll] = useState(true);
  const skills = [
    {
      title: "Front-End",
      firstSkill: "React.js",
      secondSkill: "Next.js",
      thirdSkill: "TailWind CSS",
    },
    {
      title: "Languages",
      firstSkill: "JavaScript",
      secondSkill: "C++",
      thirdSkill: "Java",
    },
    {
      title: "Back-End",
      firstSkill: "Node.js",
      secondSkill: "Express.js",
    },
    {
      title: "Databases",
      firstSkill: "MongoDB",
      secondSkill: "MySql",
    },
    {
      title: "Others",
      firstSkill: "HTML",
      secondSkill: "CSS",
      thirdSkill: "Redux",
    },
    
  ];
  const visibleSkills = showAll ? skills : projects.slice(0, 3);

  return (

    <>
    {/* Header */}
    <div className="w-full flex items-center space-x-4 mb-8 mt-10">
        <span className="text-primary text-4xl">#</span>
        <span className="text-3xl">skills</span>
        <div className="flex-1 border-t border-primary"></div>
      </div>

    <div className='flex'>
      <div className='w-1/2'>
     <SkillsSphere></SkillsSphere>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-1/2 gap-x-36 gap-y-16 mt-8 '>
        {visibleSkills.map((skill, index) =>(
           <SkillDisplay 
           key={index}
           title = {skill.title}
           firstSkill={skill.firstSkill}
           secondSkill={skill.secondSkill}
           thirdSkill={skill.thirdSkill}
           fourthSkill={skill.fourthSkill}
           />
        ))}
      </div>

    </div>
    </>
  )
}

export default Skills
