import { Breadcrumb } from "antd";
import AcademicTeacher from "../components/teachers/AcademicTeacher";
import CivilTeachers from "../components/teachers/CivilTeachers";
import FacultyCountTeachers from "../components/teachers/FacultyCountTeachers";
import FacultyPositionTeachers from "../components/teachers/FacultyPositionTeachers";
import MaleAndFemale from "../components/teachers/MaleAndFemale";
import ManagementStaff from "../components/teachers/ManagementStaff";
import TeacherPosition from "../components/teachers/TeacherPosition";
import { Link } from "react-router-dom";
// import { useQuery } from "react-query";
// import {
//   DashboardTeacherAcademicDegree,
//   DashboardTeacherFaculty,
//   DashboardTeacherFacultyAcademicPercentage,
//   DashboardTeacherGender,
//   DashboardTeacherPolitics,
//   DashboardTeacherPositions,
// } from "../api/api";
import { useEffect, useState } from "react";

const Teachers = () => {
  const [facultyData, setFacultyData] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [percentage, setPercentage] = useState([]);

  const localTeacherPosition = [
    { position: "Professor", count: 12, male: 8, female: 4 },
    { position: "Dotsent", count: 18, male: 10, female: 8 },
    { position: "Katta o‘qituvchi", count: 24, male: 13, female: 11 },
    { position: "O‘qituvchi", count: 28, male: 15, female: 13 },
    { position: "Stajyor", count: 15, male: 8, female: 7 },
  ];

  const localTeacherGender = {
    count: 97,
    male: 50,
    female: 47,
  };

  const localTeacherAcademicDegree = {
    candidate_of_science: 31,
    doctor_of_science: 13,
    all_teachers: 44,
    potensial: 51,
  };

  const localTeacherPolitics = {
    full: 60,
    internal_main: 14,
    internal_adjunct: 9,
    external_adjunct: 8,
    hourly: 6,
  };

  /*
  const { data: teacherPosition } = useQuery(
    ["DashboardTeacherPositions"],
    DashboardTeacherPositions
  );
  const { data: teacherGender } = useQuery(
    ["DashboardTeacherGender"],
    DashboardTeacherGender
  );
  const { data: teacherAcademicDegree } = useQuery(
    ["DashboardTeacherAcademicDegree"],
    DashboardTeacherAcademicDegree
  );
  const { data: teacherPolitics } = useQuery(
    ["DashboardTeacherPolitics"],
    DashboardTeacherPolitics
  );

  useQuery(
    ["DashboardTeacherFacultyAcademicPercentage"],
    DashboardTeacherFacultyAcademicPercentage,
    {
      onSuccess({ data: data }) {
        const newPercentage = [];
        const newFaculty = [];

        for (let i = 0; i < data.length; i++) {
          newFaculty.push(data[i].faculty);
          newPercentage.push(51);
        }
        setPercentage(newPercentage);
        setFaculty(newFaculty);
      },
    }
  );

  useQuery(["DashboardTeacherFaculty"], DashboardTeacherFaculty, {
    onSuccess({ data: data }) {
      setFacultyData(
        data.result.map((item) => {
          return {
            name: item.faculty,
            y: 97
          };
        })
      );
    },
  });
  */

  useEffect(() => {
    setFaculty(["Aniq fanlar oliy maktabi"]);
    setPercentage([51]);
    setFacultyData([
      {
        name: "Aniq fanlar oliy maktabi",
        y: 97,
      },
    ]);
  }, []);

  return (
    <div className="py-16">
      <div className="mb-5 ml-2 flex items-center gap-4">
        <Breadcrumb
          style={{
            fontSize: "20px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
          separator={<i className="fa-solid fa-arrow-right-long"></i>}
          items={[
            {
              title: (
                <Link to="/">
                  <i className="fa-solid fa-house text-xl inline-block mr-2"></i>
                  Asosiy
                </Link>
              ),
            },
            {
              title: "O'qituvchilar",
            },
          ]}
        />
      </div>

      <div className="grid grid-cols-7 gap-6 mb-12">
        <div className="col-span-3">
          {/* <TeacherPosition teacherPosition={teacherPosition?.data} /> */}
          <TeacherPosition teacherPosition={localTeacherPosition} />
        </div>
        <div className="col-span-4">
          {/* <AcademicTeacher teacherPosition={teacherPosition?.data} /> */}
          <AcademicTeacher teacherPosition={localTeacherPosition} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-12">
        {/* <MaleAndFemale teacherAcademicDegree={teacherAcademicDegree?.data} /> */}
        <MaleAndFemale teacherAcademicDegree={localTeacherAcademicDegree} />

        {/* <CivilTeachers teacherGender={teacherGender?.data} /> */}
        <CivilTeachers teacherGender={localTeacherGender} />

        {/* <ManagementStaff teacherPolitics={teacherPolitics?.data} /> */}
        <ManagementStaff teacherPolitics={localTeacherPolitics} />
      </div>

      <div className="grid grid-cols-7 gap-6">
        {/* <div className="col-span-3">
          <FacultyCountTeachers facultyData={facultyData} />
        </div> */}
        <div className="col-span-7">
          <FacultyPositionTeachers data={{ faculty, percentage }} />
        </div>
      </div>
    </div>
  );
};

export default Teachers;