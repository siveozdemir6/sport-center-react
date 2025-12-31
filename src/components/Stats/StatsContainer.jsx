import StatCard from './StatCard';

const statsData = [
  { number: 325, label: 'Courses' },
  { number: 405, label: 'Work Outs' },
  { number: 305, label: 'Working Hours' },
  { number: 705, label: 'Happy Clients' }
];

const StatsContainer = ({ isVisible }) => {
  return (
    <div className="stats-container">
      {statsData.map((stat, index) => (
        <StatCard
          key={index}
          number={stat.number}
          label={stat.label}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

export default StatsContainer;
