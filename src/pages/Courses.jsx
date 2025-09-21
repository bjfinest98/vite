import React from 'react';
import CourseCard from './CourseCard';

import image1 from '../assets/images/cyber security.png';
import image2 from '../assets/images/data analysis.png';
import image3 from '../assets/images/uiux design.png';
import image4 from '../assets/images/web development.png';
import image5 from '../assets/images/mobile app.jpeg';

const Courses = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="flex flex-wrap justify-center">
        <CourseCard title="Cyber Security" image={image1} />
        <CourseCard title="UI/UX Design" image={image3} />
        <CourseCard title="Web Development" image={image4} />
        <CourseCard title="Data Analysis" image={image2} />
        <CourseCard title="Mobile Development" image={image5} />
        <div className="w-[360px] h-[63vh] bg-white rounded-lg shadow-lg p-6 m-6 flex items-center justify-center">
          <h1 className="text-green-600 text-center text-xl">
            More courses to be added...
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Courses;
