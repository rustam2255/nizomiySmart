import BusyStudentsInCompany from "../components/gifted-students/BusyStudentsInCompany";
import BusyStudentsInfo from "../components/gifted-students/BusyStudentsInfo";
import BusyStudentsInfo2 from "../components/gifted-students/BusyStudentsInfo2";
import BusyStudentsNum from "../components/gifted-students/BusyStudentsNum";
import GiftedStudentsCard from "../components/gifted-students/GiftedStudentsCard";
import GiftedStudentsPie from "../components/gifted-students/GiftedStudentsPie";
// import { useParams } from "react-router-dom";
// import { useQuery } from "react-query";
// import {
//   FacultyAwardsAllAwardsGender,
//   FacultyAwardsCertificateCourseGender,
//   FacultyAwardsCourseGenderEmp,
//   FacultyAwardsEmployedStudents,
//   FacultyAwardsEmployements,
//   FacultyAwardsStudents,
// } from "../api/api";
import { useEffect, useState } from "react";

const allData = [
  {
    bgColor: "rgba(183, 209, 234, 0.2)",
    textColor: "rgba(32, 149, 212, 1)",
    type: false,
  },
  {
    bgColor: "rgba(0, 186, 52, 0.2)",
    textColor: "rgba(0, 186, 52, 1)",
    type: false,
  },
  {
    bgColor: "rgba(139, 92, 246, 0.2)",
    textColor: "#8B5CF6FF",
    type: false,
  },
  {
    bgColor: "rgba(243, 94, 84, 0.2)",
    textColor: "rgba(243, 94, 84, 1)",
    type: false,
  },
  {
    bgColor: "rgba(183, 209, 234, 0.2)",
    textColor: "rgba(32, 149, 212, 1)",
    type: false,
  },
  {
    bgColor: "rgba(183, 209, 234, 0.2)",
    textColor: "rgba(32, 149, 212, 1)",
    type: false,
  },
  {
    bgColor: "rgba(183, 209, 234, 0.2)",
    textColor: "rgba(32, 149, 212, 1)",
    type: true,
  },
  {
    bgColor: "rgba(183, 209, 234, 0.2)",
    textColor: "rgba(32, 149, 212, 1)",
    type: true,
  },
];

const GiftedStudents = () => {
  // const { id } = useParams();
  const [cardData, setCardData] = useState([]);

  const localAwardsStudents = [
    { id: 1, name: "Davlat stipendiyasi sohiblari", students: 12, type: false },
    { id: 2, name: "Xalqaro tanlov g‘oliblari", students: 9, type: false },
    { id: 3, name: "Respublika tanlov g‘oliblari", students: 18, type: false },
    { id: 4, name: "Fan olimpiadasi g‘oliblari", students: 14, type: false },
    { id: 5, name: "Sertifikat olgan talabalar", students: 27, type: false },
    { id: 6, name: "Band talabalar", students: 31, type: false },
    { id: 7, name: "Startapda qatnashganlar", students: 8, type: true },
    { id: 8, name: "IT kompaniyalarda ishlovchilar", students: 11, type: true },
  ];

  const courseGenderEmp = {
    data: [
      { course: 1, male: 5, female: 3 },
      { course: 2, male: 7, female: 4 },
      { course: 3, male: 9, female: 5 },
      { course: 4, male: 10, female: 6 },
    ],
  };

  const employedStudents = {
    data: [
      { company: "EPAM", students: 4 },
      { company: "Udevs", students: 3 },
      { company: "Exadel", students: 2 },
      { company: "TBC Tech", students: 5 },
      { company: "OneID", students: 2 },
    ],
  };

  const employments = {
    data: [
      { name: "IT kompaniya", count: 11 },
      { name: "Bank sektori", count: 6 },
      { name: "Ta'lim sohasi", count: 8 },
      { name: "Freelance", count: 6 },
    ],
  };

  const allAwardsGender = {
    data: {
      male: 44,
      female: 25,
      total: 69,
    },
  };

  const certificateCourseGender = {
    data: [
      { course: 1, male: 6, female: 4 },
      { course: 2, male: 8, female: 5 },
      { course: 3, male: 10, female: 7 },
      { course: 4, male: 11, female: 8 },
    ],
  };

  /*
  const { data: courseGenderEmp } = useQuery(
    ["FacultyAwardsCourseGenderEmp", id],
    () => FacultyAwardsCourseGenderEmp(id)
  );

  const { data: employedStudents } = useQuery(
    ["FacultyAwardsEmployedStudents", id],
    () => FacultyAwardsEmployedStudents(id)
  );
  const { data: employments } = useQuery(
    ["FacultyAwardsEmployements", id],
    () => FacultyAwardsEmployements(id)
  );
  const { data: allAwardsGender } = useQuery(
    ["FacultyAwardsAllAwardsGender", id],
    () => FacultyAwardsAllAwardsGender(id)
  );

  const { data: certificateCourseGender } = useQuery(
    ["FacultyAwardsCertificateCourseGender", id],
    () => FacultyAwardsCertificateCourseGender(id)
  );

  useQuery(["FacultyAwardsStudents", id], () => FacultyAwardsStudents(id), {
    onSuccess({ data }) {
      const newData = [];
      for (let i = 0; i < data.length; i++) {
        let newObj = {
          id: data[i].id,
          text: data[i].name,
          bgColor: allData[i].bgColor,
          textColor: allData[i].textColor,
          number: data[i].students,
          type: data[i].type
        };
        newData.push(newObj);
      }
      setCardData(newData);
    },
  });
  */

  useEffect(() => {
    const newData = [];

    for (let i = 0; i < localAwardsStudents.length; i++) {
      let newObj = {
        id: localAwardsStudents[i].id,
        text: localAwardsStudents[i].name,
        bgColor: allData[i]?.bgColor || "rgba(183, 209, 234, 0.2)",
        textColor: allData[i]?.textColor || "rgba(32, 149, 212, 1)",
        number: localAwardsStudents[i].students,
        type: localAwardsStudents[i].type,
      };

      newData.push(newObj);
    }

    setCardData(newData);
  }, []);

  return (
    <div className="py-16">
      <div className="grid grid-cols-4 gap-6 mb-10">
        {cardData.map((item) => {
          return (
            <GiftedStudentsCard
              type={item.type}
              key={item.id}
              item={item}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-12">
        <GiftedStudentsPie  />
        <BusyStudentsInfo
          certificateCourseGender={certificateCourseGender.data}
        />
      </div>

      <div className="grid grid-cols-2 gap-6 mb-12">
        <BusyStudentsInfo2 courseGenderEmp={courseGenderEmp.data} />
        <BusyStudentsNum employments={employments.data} />
      </div>

      <BusyStudentsInCompany employedStudents={employedStudents.data} />
    </div>
  );
};

export default GiftedStudents;