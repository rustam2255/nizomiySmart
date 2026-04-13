import TotalStudentsCard from "../components/numberOfStudents/TotalStudentsCard";
import StudentCard from "../components/numberOfStudents/StudentCard";
import StudentsMapUzb from "../components/numberOfStudents/StudentsMapUzb";
import AllStudentsOfFaculties from "../components/numberOfStudents/AllStudentsOfFaculties";
import StudentsCountryChart from "../components/numberOfStudents/StudentsCountryChart";
import { Breadcrumb } from "antd";
import { Link, useNavigate } from "react-router-dom";
import MainStudentsAll from "../components/numberOfStudents/MainStudentsAll";
import MainStudentsGrand from "../components/numberOfStudents/MainStudentsGrand";
import RegionStudentsCount from "../components/numberOfStudents/RegionStudentsCount";
// import { useQuery } from "react-query";
// import {
//   DashboardStudent,
//   DashboardStudentAbroad,
//   DashboardStudentBranches,
//   DashboardStudentFaculty,
//   DashboardStudentLevelOfStudy,
//   DashboardStudentLocationOfStudy,
//   DashboardStudentPayment,
//   DashboardStudentRegionsOfStudy,
// } from "../api/api";
import { useEffect, useMemo, useState } from "react";
import FilialStudentData from "../components/numberOfStudents/FilialStudentData";

const NumberOfStudents = () => {
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const activeTab = params.get("activeFilial") || "1";

  const [studentCardData, setStudentCardData] = useState([]);
  const [filialCardData, setFilialCardData] = useState([]);

  // =========================
  // LOCAL DATA
  // =========================

  const dashboardStudentFaculty = {
    data: [
      { faculty_name: "Aniq fanlar oliy maktabi", total_count: 2213 },
    ],
  };

  const dashboardStudentLevelOfStudy = {
    data: [
      {
        course: 1,
        internal_count: 620,
        external_count: 110,
        master_count: 85,
        remote_count: 70,
        second_specialty_count: 0,
        total_count: 885,
      },
      {
        course: 2,
        internal_count: 540,
        external_count: 95,
        master_count: 70,
        remote_count: 60,
        second_specialty_count: 0,
        total_count: 765,
      },
      {
        course: 3,
        internal_count: 310,
        external_count: 80,
        master_count: 58,
        remote_count: 45,
        second_specialty_count: 0,
        total_count: 493,
      },
      {
        course: 4,
        internal_count: 35,
        external_count: 20,
        master_count: 10,
        remote_count: 5,
        second_specialty_count: 0,
        total_count: 70,
      },
    ],
  };

  const dashboardStudentLocationOfStudy = {
    data: [
      { name: "Toshkent shahri", count: 820 },
      { name: "Toshkent viloyati", count: 305 },
      { name: "Samarqand", count: 210 },
      { name: "Farg‘ona", count: 185 },
      { name: "Andijon", count: 170 },
      { name: "Namangan", count: 160 },
      { name: "Buxoro", count: 105 },
      { name: "Qashqadaryo", count: 96 },
      { name: "Surxondaryo", count: 82 },
      { name: "Navoiy", count: 80 },
    ],
  };

  const dashboardStudentRegionsOfStudy = {
    data: [
      { region: "Toshkent shahri", count: 820 },
      { region: "Toshkent viloyati", count: 305 },
      { region: "Samarqand", count: 210 },
      { region: "Farg‘ona", count: 185 },
      { region: "Andijon", count: 170 },
      { region: "Namangan", count: 160 },
      { region: "Buxoro", count: 105 },
      { region: "Qashqadaryo", count: 96 },
      { region: "Surxondaryo", count: 82 },
      { region: "Navoiy", count: 80 },
      { region: "Xorazm", count: 0 },
      { region: "Jizzax", count: 0 },
      { region: "Sirdaryo", count: 0 },
      { region: "Qoraqalpog‘iston", count: 0 },
    ],
  };

  const dashboardStudentPayment = {
    data: [
      { name: "Grant", count: 642 },
      { name: "Kontrakt", count: 1571 },
    ],
  };

  const dashboardStudentAbroad = {
    data: [
      { country: "Qozog‘iston", count: 8 },
      { country: "Qirg‘iziston", count: 5 },
      { country: "Tojikiston", count: 4 },
      { country: "Rossiya", count: 3 },
      { country: "Turkmaniston", count: 2 },
    ],
  };

  const dashboardStudents = {
    data: [
      { students: 1171 },
      { students: 273 },
      { students: 342 },
      { students: 427 },
      { students: 2213 },
    ],
  };

  const dashboardBranches = {
    data: [
      {
        name: "Toshkent filiali",
        branch_students: [
          {
            internal_students: 280,
            master_students: 95,
            external_students: 70,
            remote_students: 60,
            total_students: 505,
          },
        ],
      },
      {
        name: "Samarqand filiali",
        branch_students: [
          {
            internal_students: 190,
            master_students: 60,
            external_students: 45,
            remote_students: 30,
            total_students: 325,
          },
        ],
      },
      {
        name: "Qarshi filiali",
        branch_students: [
          {
            internal_students: 175,
            master_students: 55,
            external_students: 38,
            remote_students: 27,
            total_students: 295,
          },
        ],
      },
      {
        name: "Nukus filiali",
        branch_students: [
          {
            internal_students: 160,
            master_students: 48,
            external_students: 36,
            remote_students: 22,
            total_students: 266,
          },
        ],
      },
      {
        name: "Urganch filiali",
        branch_students: [
          {
            internal_students: 210,
            master_students: 52,
            external_students: 44,
            remote_students: 31,
            total_students: 337,
          },
        ],
      },
      {
        name: "Farg‘ona filiali",
        branch_students: [
          {
            internal_students: 156,
            master_students: 32,
            external_students: 40,
            remote_students: 24,
            total_students: 252,
          },
        ],
      },
    ],
  };

  // =========================
  // API HOOKLAR COMMENTDA
  // =========================

  /*
  const { data: dashboardStudentFaculty } = useQuery(
    ["DashboardStudentFaculty"],
    DashboardStudentFaculty
  );

  const { data: dashboardStudentLevelOfStudy } = useQuery(
    ["DashboardStudentLevelOfStudy"],
    DashboardStudentLevelOfStudy
  );

  const { data: dashboardStudentLocationOfStudy } = useQuery(
    ["DashboardStudentLocationOfStudy"],
    DashboardStudentLocationOfStudy
  );

  const { data: dashboardStudentRegionsOfStudy } = useQuery(
    ["DashboardStudentRegionsOfStudy"],
    DashboardStudentRegionsOfStudy
  );

  const { data: dashboardStudentPayment } = useQuery(
    ["DashboardStudentPayment"],
    DashboardStudentPayment
  );

  const { data: dashboardStudentAbroad } = useQuery(
    ["DashboardStudentAbroad"],
    DashboardStudentAbroad
  );

  const { data: dashboardStudents } = useQuery(
    ["DashboardStudent"],
    DashboardStudent,
    {
      onSuccess({ data }) {
        setStudentCardData([
          {
            id: "1",
            title: "KUNDUZGI TA'LIM TALABALAR SONI",
            studentsNumber: data[0].students,
            allStudents: data[4].students,
            backgroundColor: "#FFF6EB",
            textColor: "#F98600",
            borderColor: "#F9860033",
          },
          {
            id: "2",
            title: "KECHKI TA'LIM TALABALAR SONI",
            studentsNumber: data[2].students,
            allStudents: data[4].students,
            backgroundColor: "#F6F2FF",
            textColor: "#8B5CF6",
            borderColor: "#8B5CF633",
          },
          {
            id: "3",
            title: "SIRTQI TALABALAR SONI",
            studentsNumber: data[1].students,
            allStudents: data[4].students,
            backgroundColor: "#EBFAEF",
            textColor: "#00BA34",
            borderColor: "#00BA3433",
          },
          {
            id: "4",
            title: "SIRTQI 2-OT TA'LIM TALABALAR SONI",
            studentsNumber: data[3].students,
            allStudents: data[4].students,
            backgroundColor: "#FEF0F0",
            textColor: "#F35E54",
            borderColor: "#F35E5433",
          },
        ]);
      },
    }
  );

  const { data: dashboardBranches } = useQuery(
    ["DashboardStudentBranches"],
    DashboardStudentBranches
  );
  */

  useEffect(() => {
    setStudentCardData([
      {
        id: "1",
        title: "KUNDUZGI TA'LIM TALABALAR SONI",
        studentsNumber: 1171,
        allStudents: 2213,
        backgroundColor: "#FFF6EB",
        textColor: "#F98600",
        borderColor: "#F9860033",
      },
      {
        id: "2",
        title: "KECHKI TA'LIM TALABALAR SONI",
        studentsNumber: 342,
        allStudents: 2213,
        backgroundColor: "#F6F2FF",
        textColor: "#8B5CF6",
        borderColor: "#8B5CF633",
      },
      {
        id: "3",
        title: "SIRTQI TALABALAR SONI",
        studentsNumber: 273,
        allStudents: 2213,
        backgroundColor: "#EBFAEF",
        textColor: "#00BA34",
        borderColor: "#00BA3433",
      },
      {
        id: "4",
        title: "SIRTQI 2-OT TA'LIM TALABALAR SONI",
        studentsNumber: 427,
        allStudents: 2213,
        backgroundColor: "#FEF0F0",
        textColor: "#F35E54",
        borderColor: "#F35E5433",
      },
    ]);
  }, []);

  useEffect(() => {
    const selectedBranch = dashboardBranches?.data[Number(activeTab) - 1];

    setFilialCardData([
      {
        id: "1",
        title: "KUNDUZGI TA'LIM TALABALAR SONI",
        studentsNumber:
          selectedBranch?.branch_students?.[0]?.internal_students || 0,
        allStudents: selectedBranch?.branch_students?.[0]?.total_students || 0,
        backgroundColor: "#FFF6EB",
        textColor: "#F98600",
        borderColor: "#F9860033",
      },
      {
        id: "2",
        title: "KECHKI TA'LIM TALABALAR SONI",
        studentsNumber: selectedBranch?.branch_students?.[0]?.master_students || 0,
        allStudents: selectedBranch?.branch_students?.[0]?.total_students || 0,
        backgroundColor: "#F6F2FF",
        textColor: "#8B5CF6",
        borderColor: "#8B5CF633",
      },
      {
        id: "3",
        title: "SIRTQI TALABALAR SONI",
        studentsNumber:
          selectedBranch?.branch_students?.[0]?.external_students || 0,
        allStudents: selectedBranch?.branch_students?.[0]?.total_students || 0,
        backgroundColor: "#EBFAEF",
        textColor: "#00BA34",
        borderColor: "#00BA3433",
      },
      {
        id: "4",
        title: "SIRTQI 2-OT TA'LIM TALABALAR SONI",
        studentsNumber: selectedBranch?.branch_students?.[0]?.remote_students || 0,
        allStudents: selectedBranch?.branch_students?.[0]?.total_students || 0,
        backgroundColor: "#FEF0F0",
        textColor: "#F35E54",
        borderColor: "#F35E5433",
      },
    ]);
  }, [activeTab]);

  const onTabChange = (key) => {
    params.set("activeFilial", key);
    navigate({ search: params.toString() });
  };

  const tabData = useMemo(
    () =>
      dashboardBranches.data.map((branch, index) => ({
        key: String(index + 1),
        title: branch.name,
        content: (
          <div className="pt-10 flex gap-6 justify-between items-center w-full mx-auto">
            <div className="w-[62%] student-cards grid grid-cols-2 gap-6">
              {filialCardData.map((studentCardItem) => (
                <StudentCard key={studentCardItem.id} {...studentCardItem} />
              ))}
            </div>
            <FilialStudentData dashboardBranches={branch.branch_students} />
          </div>
        ),
      })),
    [dashboardBranches.data, filialCardData]
  );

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
              title: "Talabalar",
            },
          ]}
        />
      </div>

      <div className="flex gap-6 justify-between items-center w-full mx-auto">
        <div className="w-full student-cards grid grid-cols-2 gap-6">
          {studentCardData?.map((studentCardItem) => (
            <StudentCard key={studentCardItem.id} {...studentCardItem} />
          ))}
        </div>

        {/* <TotalStudentsCard dashboardStudents={dashboardStudents?.data} /> */}
        <div className="hidden">
          <TotalStudentsCard dashboardStudents={dashboardStudents?.data} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 my-12">
        <MainStudentsAll
          dashboardStudentLevelOfStudy={dashboardStudentLevelOfStudy?.data}
        />
        {/* <MainStudentsGrand
          dashboardStudentPayment={dashboardStudentPayment?.data}
        /> */}
        <MainStudentsGrand />
      </div>

      <div className="my-12">
        <StudentsMapUzb
          dashboardStudentRegionsOfStudy={dashboardStudentRegionsOfStudy?.data}
        />
      </div>

      {/* <RegionStudentsCount
        dashboardStudentLocationOfStudy={dashboardStudentLocationOfStudy?.data}
      /> */}
      <RegionStudentsCount />

      <div className="grid grid-cols-2 gap-6 my-12">
        <AllStudentsOfFaculties
          dashboardStudentFaculty={dashboardStudentFaculty?.data}
        />
        <StudentsCountryChart
          dashboardStudentAbroad={dashboardStudentAbroad?.data}
        />
      </div>

      {/* Agar tablar kerak bo‘lsa shu joyga qo‘yasan */}
      {/* 
      <SomeTabsComponent
        activeKey={activeTab}
        onChange={onTabChange}
        items={tabData}
      />
      */}
    </div>
  );
};

export default NumberOfStudents;