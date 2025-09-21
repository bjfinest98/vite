import React from 'react';
import lockicon from '../assets/images/lock_open_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24 (1).svg'; // Make sure the filename has no spaces or rename it

const CourseCard = ({ title, image, progress = 0 }) => {
  return (
    <div className="w-[360px] h-[63vh] bg-white rounded-lg shadow-lg p-6 m-6 flex flex-col justify-between">
      <div>
        <img src={image} alt={title} className="w-[300px]" />
        <h2 className="text-green-600 text-xl mt-4">{title}</h2>
        <p className="py-1">A 3 month training program</p>
        <div className="w-[50vh] h-[10px] bg-gray-300 rounded-full mt-2"></div>
        <h5 className="text-green-600 pl-52 mt-1">{progress}% Completed</h5>
      </div>
      <div className="bg-green-600 rounded-full w-[15%] pt-3 ml-auto mb-2">
        <img
          src={lockicon}
          alt="unlock"
          className="w-[30px] mx-auto"
        />
      </div>
    </div>
  );
};

export default CourseCard;
