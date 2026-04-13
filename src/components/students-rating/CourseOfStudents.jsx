import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const CourseOfStudents = ({
  // courseGenderStudentsData
}) => {
  const localCourseGenderStudentsData = {
    students: 2213,
    courses: [
      { course: 1, male: 460, female: 425 },
      { course: 2, male: 390, female: 375 },
      { course: 3, male: 245, female: 248 },
      { course: 4, male: 76, female: 61 },
    ],
  };

  let male = [];
  let female = [];

  /*
  for (let i = 0; i < courseGenderStudentsData?.courses.length; i++) {
    male.push(courseGenderStudentsData?.courses[i].male);
    female.push(courseGenderStudentsData?.courses[i].female);
  }
  */

  for (let i = 0; i < localCourseGenderStudentsData.courses.length; i++) {
    male.push(localCourseGenderStudentsData.courses[i].male);
    female.push(localCourseGenderStudentsData.courses[i].female);
  }

  const options = {
    chart: {
      type: "column",
      height: 500,
    },
    title: {
      /*
      text: `KURSLAR BO‘YICHA TALABALAR SONI: ${courseGenderStudentsData?.students} nafar`,
      */
      text: `KURSLAR BO‘YICHA TALABALAR SONI: ${localCourseGenderStudentsData.students} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: ["1-kurs", "2-kurs", "3-kurs", "4-kurs"],
      crosshair: true,
    },
    yAxis: {
      min: 0,
      title: {
        text: "",
      },
    },
    tooltip: {
      headerFormat:
        '<span style="font-size:14px;margin-bottom:5px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>&nbsp; {point.y} ta</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      column: {
        cursor: "pointer",
        borderRadius: "15%",
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          format: "{point.y}",
          style: {
            fontSize: "16px",
          },
          distance: 60,
        },
        showInLegend: true,
      },
    },
    series: [
      {
        name: "O‘g‘il talabalar soni",
        data: male,
        color: "rgba(0, 133, 255, 1)",
      },
      {
        name: "Qiz talabalar soni",
        data: female,
        color: "rgba(251, 191, 36, 1)",
      },
    ],
    legend: {
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom",
      itemStyle: {
        fontWeight: "bold",
        fontSize: "16px",
      },
      symbolHeight: 12,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default CourseOfStudents;