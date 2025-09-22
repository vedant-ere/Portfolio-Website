import React from "react";

const SkillDisplay = ({ title, firstSkill, secondSkill, thirdSkill, fourthSkill }) => {


  return (
    <div className="border border-clrgray w-40 h-fit">
      <div className="border-b border-clrgray px-4 py-2">
        <h2 className="font-bold">{title}</h2>
      </div>
      <div>
        <ul className="px-4 py-2 text-clrgray">
          <li>{firstSkill}</li>
          <li>{secondSkill}</li>
          <li>{thirdSkill}</li>
          <li>{}</li>
        </ul>
      </div>
    </div>
  );
};

export default SkillDisplay;
