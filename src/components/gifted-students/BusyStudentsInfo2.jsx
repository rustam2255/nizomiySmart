import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const BusyStudentsInfo2 = ({
  // courseGenderEmp
}) => {
  const localCourseGenderEmp = [
    { course: 1, male_students: 5, female_students: 3, students: 8 },
    { course: 2, male_students: 7, female_students: 4, students: 11 },
    { course: 3, male_students: 9, female_students: 5, students: 14 },
    { course: 4, male_students: 10, female_students: 6, students: 16 },
  ];

  const male_students = [];
  const female_students = [];

  /*
  for (let i = 0; i < courseGenderEmp?.length; i++) {
    male_students.push(courseGenderEmp[i].male_students);
    female_students.push(courseGenderEmp[i].female_students);
  }
  */

  for (let i = 0; i < localCourseGenderEmp.length; i++) {
    male_students.push(localCourseGenderEmp[i].male_students);
    female_students.push(localCourseGenderEmp[i].female_students);
  }

  const total = localCourseGenderEmp.reduce(
    (sum, item) => sum + item.students,
    0
  );

  const options = {
    chart: {
      type: "column",
      height: 500,
    },
    title: {
      /*
      text: `TALABALARNING BANDLIGI HAQIDA  MA’LUMOT : ${courseGenderEmp?.reduce((sum, item) => sum + item.students, 0)} nafar`,
      */
      text: `TALABALARNING BANDLIGI HAQIDA MA’LUMOT : ${total} nafar`,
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
        borderRadius: "20%",
        pointPadding: 0.1,
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
          distance: 60,
        },
      },
    },
    series: [
      {
        name: "Qiz talabalar",
        data: male_students,
        color: "#00E272FF",
      },
      {
        name: "O'g'il talabalar",
        data: female_students,
        color: "#BCE215FF",
      },
    ],
    legend: {
      align: "left",
      verticalAlign: "bottom",
      itemStyle: {
        fontWeight: "bold",
        fontSize: "16px",
      },
      symbolHeight: 12,
    },
    credits: {
      enabled: false,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default BusyStudentsInfo2;