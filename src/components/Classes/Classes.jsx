import { useState } from 'react';
import ClassTabs from './ClassTabs';
import ClassContent from './ClassContent';
import './Classes.css';

import yogaImg from '../../assets/images/yoga.jpg';
import soloImg from '../../assets/images/solo.jpg';

const classesData = {
  yoga: {
    id: 'yoga',
    title: 'Yoga Classes',
    description: 'Find your inner peace and flexibility with our expert yoga instructors. Perfect for all skill levels, from beginners to advanced practitioners.',
    schedule: [
      'Sat-Sun: 8:00 AM - 10:00 AM',
      'Mon-Tue: 10:00 AM - 12:00 PM',
      'Wed-Fri: 3:00 PM - 6:00 PM'
    ],
    image: yogaImg
  },
  group: {
    id: 'group',
    title: 'Group Training',
    description: 'Experience the energy of group workouts! Our high-intensity classes are designed to push your limits while having fun with fellow fitness enthusiasts.',
    schedule: [
      'Weekdays: 6:00 PM - 8:00 PM',
      'Saturday: 4:00 PM - 6:00 PM'
    ],
    image: yogaImg
  },
  solo: {
    id: 'solo',
    title: 'Solo Training',
    description: 'Personalized one-on-one training sessions tailored to your specific goals. Get undivided attention from our certified trainers.',
    schedule: [
      'By Appointment: 9:00 AM - 8:00 PM',
      'Saturday: 4:00 PM - 6:00 PM'
    ],
    image: soloImg
  },
  stretching: {
    id: 'stretching',
    title: 'Stretching Sessions',
    description: 'Improve your flexibility and prevent injuries with our dedicated stretching classes. Essential for recovery and overall wellness.',
    schedule: [
      'Mon-Tue: 8:00 AM - 10:00 AM'
    ],
    image: yogaImg
  }
};

const tabs = [
  { id: 'yoga', label: 'Yoga' },
  { id: 'group', label: 'Group' },
  { id: 'solo', label: 'Solo' },
  { id: 'stretching', label: 'Stretching' }
];

const Classes = () => {
  const [activeTab, setActiveTab] = useState('yoga');

  return (
    <section id="classes" className="classes">
      <div className="classes-decoration"></div>
      <div className="container">
        <h2 className="section-title">Our Classes</h2>
        <p className="section-description">
          Choose from a variety of classes designed to help you achieve your fitness goals
        </p>
        <ClassTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={tabs}
        />
        <ClassContent classData={classesData[activeTab]} />
      </div>
    </section>
  );
};

export default Classes;
