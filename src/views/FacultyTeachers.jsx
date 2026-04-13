import FacultyTeachersCard from "../components/faculty-teachers/FacultyTeachersCard";
import i1 from "../assets/i1.png";
import i2 from "../assets/i2.png";
import i3 from "../assets/i3.png";
import i4 from "../assets/i4.png";
import FacultyPieChart from "../components/faculty-teachers/FacultyPieChart";
import FacultyBarChart from "../components/faculty-teachers/FacultyBarChart";
import FacultyColumnChart from "../components/faculty-teachers/FacultyColumnChart";
import AverageAgeTeachers from "../components/faculty-teachers/AverageAgeTeachers";
import FacultyTeacherPosition from "../components/faculty-teachers/FacultyTeacherPosition";
// import {
//   FacultyTeacherAcademicDegree,
//   FacultyTeacherAcademicPercentage,
//   FacultyTeacherAverageAge,
//   FacultyTeacherCount,
//   FacultyTeacherDepartmentCertificates,
//   FacultyTeacherDepartmentContingent,
//   FacultyTeacherDepartmentGender,
//   FacultyTeacherGender,
//   FacultyTeacherPositions,
// } from "../api/api";
// import { useQuery } from "react-query";
// import { useParams } from "react-router-dom";

const FacultyTeachers = () => {
  // const { id } = useParams();

  /*
  const { data: academicDegree } = useQuery(
    ["FacultyTeacherAcademicDegree", id],
    () => FacultyTeacherAcademicDegree(id)
  );
  const { data: academicPercentage } = useQuery(
    ["FacultyTeacherAcademicPercentage", id],
    () => FacultyTeacherAcademicPercentage(id)
  );
  const { data: count } = useQuery(
    ["FacultyTeacherCount", id],
    () => FacultyTeacherCount(id)
  );
  const { data: averageAge } = useQuery(
    ["FacultyTeacherAverageAge", id],
    () => FacultyTeacherAverageAge(id)
  );
  const { data: gender } = useQuery(
    ["FacultyTeacherGender", id],
    () => FacultyTeacherGender(id)
  );
  const { data: departmentContingent } = useQuery(
    ["FacultyTeacherDepartmentContingent", id],
    () => FacultyTeacherDepartmentContingent(id)
  );
  const { data: departmentGender } = useQuery(
    ["FacultyTeacherDepartmentGender", id],
    () => FacultyTeacherDepartmentGender(id)
  );
  const { data: positions } = useQuery(
    ["FacultyTeacherPositions", id],
    () => FacultyTeacherPositions(id)
  );
  const { data: departmentCertificates } = useQuery(
    ["FacultyTeacherDepartmentCertificates", id],
    () => FacultyTeacherDepartmentCertificates(id)
  );
  */

  const academicDegree = {
    data: {
      candidate_of_science: 31,
      doctor_of_science: 13,
      all_teachers: 44,
      potensial: 51,
    },
  };

  const academicPercentage = {
    data: {
      internal: {
        percentage: 51,
      },
    },
  };

  const count = {
    data: {
      internal: 97,
    },
  };

  const averageAge = {
    data: 39,
  };

  const gender = {
    data: {
      male_count: 56,
      female_count: 43,
    },
  };

  const positions = {
    data: [
      { position: "Professor", count: 12, male: 8, female: 4 },
      { position: "Dotsent", count: 18, male: 10, female: 8 },
      { position: "Katta o‘qituvchi", count: 24, male: 14, female: 10 },
      { position: "O‘qituvchi", count: 28, male: 16, female: 12 },
      { position: "Stajyor", count: 15, male: 8, female: 7 },
    ],
  };

  const departmentContingent = {
    data: [
      { department: "Algebra va analiz", teachers_count: 29 },
      { department: "Amaliy matematika", teachers_count: 23 },
      { department: "Fizika", teachers_count: 27 },
      { department: "Axborot texnologiyalari", teachers_count: 18 },
    ],
  };

  const departmentGender = {
    data: [
      { department: "Algebra va analiz", male: 17, female: 12 },
      { department: "Amaliy matematika", male: 13, female: 10 },
      { department: "Fizika", male: 16, female: 11 },
      { department: "Axborot texnologiyalari", male: 10, female: 8 },
    ],
  };

  const cardData = [
    {
      id: 1,
      bgColor: "rgba(233, 246, 232, 1)",
      textColor: "rgba(0, 186, 52, 1)",
      // number: `${count?.data.internal} nafar`,
      number: 97,
      text: "Asosiy shtatdagi professor-o‘qituvchilar soni",
      img: i1,
    },
    {
      id: 2,
      bgColor: "rgba(1, 103, 187, 0.13)",
      textColor: "rgba(1, 103, 187, 1)",
      // number: `${academicPercentage?.data.internal.percentage}%`,
      number: `51%`,
      text: "Asosiy shtatdagi professor-o‘qituvchilar ilmiy salohiyati",
      img: i2,
    },
    {
      id: 3,
      bgColor: "rgba(233, 246, 232, 1)",
      textColor: "rgba(0, 186, 52, 1)",
      // number: `${averageAge?.data.toFixed(0)}`,
      number: 39,
      text: "O'rtacha yosh",
      img: i3,
    },
    {
      id: 4,
      bgColor: "rgba(1, 103, 187, 0.13)",
      textColor: "rgba(1, 103, 187, 1)",
      // number: `${gender?.data.male_count} / ${gender?.data.female_count}`,
      number: `56 / 43`,
      text: "Erkak/Ayol o'qituvchilar soni",
      img: i4,
    },
  ];

  return (
    <div className="py-16">
      <div className="grid grid-cols-4 gap-6 mb-12">
        {cardData.map((item) => {
          return <FacultyTeachersCard key={item.id} item={item} />;
        })}
      </div>

      <div className="grid grid-cols-7 gap-6 mb-12">
        <div className="col-span-3">
          {/* <FacultyBarChart positions={positions?.data} /> */}
          <FacultyBarChart positions={positions.data} />
        </div>
        <div className="col-span-4">
          {/* <FacultyTeacherPosition positions={positions?.data} /> */}
          <FacultyTeacherPosition positions={positions.data} />
        </div>
      </div>

      <div className="grid grid-cols-7 gap-6 mb-12">
        <div className="col-span-7">
          {/* <FacultyPieChart academicDegree={academicDegree?.data} /> */}
          <FacultyPieChart academicDegree={academicDegree.data} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* <FacultyColumnChart departmentContingent={departmentContingent?.data} /> */}
        <FacultyColumnChart departmentContingent={departmentContingent.data} />

        {/* <AverageAgeTeachers departmentGender={departmentGender?.data} /> */}
        <AverageAgeTeachers departmentGender={departmentGender.data} />
      </div>
    </div>
  );
};

export default FacultyTeachers;