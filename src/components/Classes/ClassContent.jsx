import ClassInfo from './ClassInfo';
import ClassImage from './ClassImage';

const ClassContent = ({ classData }) => {
  return (
    <div className="class-content">
      <ClassInfo
        title={classData.title}
        description={classData.description}
        schedule={classData.schedule}
      />
      <ClassImage src={classData.image} alt={classData.title} />
    </div>
  );
};

export default ClassContent;
