import StudentsResidenceCard from "../components/student-residence/StudentResidenceCard";
import StudentsColumn from "../components/student-residence/StudentsColumn";
import TTJStudents from "../components/student-residence/TTJStudents";
import { Breadcrumb } from "antd";
import { Link } from "react-router-dom";
// import { useQuery } from "react-query";
// import {
//   DashboardAccommodationStudentAccommodation,
//   DashboardAccommodationStudentGender,
// } from "../api/api";
import { useEffect, useState } from "react";

const allData = {
  stats: [
    {
      id: 1,
      colorBold: "#6461e1",
      colorLight: "#ececff",
    },
    {
      id: 2,
      colorBold: "#E462CD",
      colorLight: "#F8E9FB",
    },
    {
      id: 3,
      colorBold: "#D4BC20",
      colorLight: "#FBF8E9",
    },
    {
      id: 4,
      colorBold: "#66C62B",
      colorLight: "#66C62B1F",
    },
    {
      id: 5,
      colorBold: "#E462CD",
      colorLight: "#F8E9FB",
    },
  ],
  ttj: [
    {
      id: 1,
      info: "TTJ 1",
      numbers: 364,
      colorBold: "rgba(100, 97, 225, 1)",
      colorLight: "rgba(236, 236, 255, 1)",
    },
    {
      id: 2,
      info: "TTJ 2",
      numbers: 87,
      colorBold: "#E462CD",
      colorLight: "#F8E9FB",
    },
    {
      id: 3,
      info: "TTJ 3",
      numbers: 17,
      colorBold: "#D4BC20",
      colorLight: "#FBF8E9",
    },
    {
      id: 4,
      info: "TTJ 4",
      numbers: 54,
      colorBold: "#66C62B",
      colorLight: "#66C62B1F",
    },
  ],
};

const StudentsResidence = () => {
  const [accommodationData, setAccommodationData] = useState([
    {
      id: 1,
      info: "TTJga joylashgan talabalar",
      numbers: 550,
      colorBold: "#6461e1",
      colorLight: "#ececff",
    },
    {
      id: 2,
      info: "Ijarada turuvchi talabalar",
      numbers: 551,
      colorBold: "#E462CD",
      colorLight: "#F8E9FB",
    },
    {
      id: 3,
      info: "Qarindoshinikida turuvchi talabalar",
      numbers: 553,
      colorBold: "#D4BC20",
      colorLight: "#FBF8E9",
    },
    {
      id: 4,
      info: "O‘z uyida turuvchi talabalar",
      numbers: 559,
      colorBold: "#66C62B",
      colorLight: "#66C62B1F",
    },
  ]);

  const studentGender = {
    data: {
      male: 1612,
      female: 601,
      total: 2213,
    },
  };

  /*
  const { data: studentGender } = useQuery(
    ["DashboardAccommodationStudentGender"],
    DashboardAccommodationStudentGender
  );

  useQuery(
    ["DashboardAccommodationStudentAccommodation"],
    DashboardAccommodationStudentAccommodation,
    {
      onSuccess({ data }) {
        const newData = [];
        const localNumbers = [550, 551, 553, 559];

        for (let i = 0; i < data.length; i++) {
          let newObj = {
            id: allData.stats[i].id,
            info: data[i].name,
            numbers: localNumbers[i],
            colorBold: allData.stats[i].colorBold,
            colorLight: allData.stats[i].colorLight,
          };

          newData.push(newObj);
        }

        setAccommodationData(newData);
      },
    }
  );
  */

  useEffect(() => {
    setAccommodationData([
      {
        id: 1,
        info: "TTJga joylashgan talabalar",
        numbers: 550,
        colorBold: allData.stats[0].colorBold,
        colorLight: allData.stats[0].colorLight,
      },
      {
        id: 2,
        info: "Ijarada turuvchi talabalar",
        numbers: 551,
        colorBold: allData.stats[1].colorBold,
        colorLight: allData.stats[1].colorLight,
      },
      {
        id: 3,
        info: "Qarindoshinikida turuvchi talabalar",
        numbers: 553,
        colorBold: allData.stats[2].colorBold,
        colorLight: allData.stats[2].colorLight,
      },
      {
        id: 4,
        info: "O‘z uyida turuvchi talabalar",
        numbers: 559,
        colorBold: allData.stats[3].colorBold,
        colorLight: allData.stats[3].colorLight,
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
              title: "Talabalar turar joylari",
            },
          ]}
        />
      </div>

      <div className="flex items-center gap-6 mb-12">
        {accommodationData.map((stat) => (
          <StudentsResidenceCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* <StudentsColumn studentGender={studentGender?.data} /> */}
      <StudentsColumn studentGender={studentGender.data} />

      <div className="flex items-center gap-6 my-12">
        {allData.ttj.map((stat) => (
          <StudentsResidenceCard key={stat.id} {...stat} />
        ))}
      </div>

      <TTJStudents />
    </div>
  );
};

export default StudentsResidence;