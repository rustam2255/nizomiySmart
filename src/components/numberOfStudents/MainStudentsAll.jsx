import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const MainStudentsAll = () => {
  const localStudentLevelOfStudy = [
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
  ];

  const courses = [];
  const internal_count = [];
  const external_count = [];
  const master_count = [];
  const remote_count = [];
  const second_specialty_count = [];

  for (let i = 0; i < localStudentLevelOfStudy.length; i++) {
    courses.push(`${localStudentLevelOfStudy[i].course}-kurs`);
    internal_count.push(localStudentLevelOfStudy[i].internal_count);
    external_count.push(localStudentLevelOfStudy[i].external_count);
    master_count.push(localStudentLevelOfStudy[i].master_count);
    remote_count.push(localStudentLevelOfStudy[i].remote_count);
    second_specialty_count.push(
      localStudentLevelOfStudy[i].second_specialty_count
    );
  }

  const newData = [
    {
      name: "Kunduzgi ta'lim",
      data: internal_count,
      color: "#2CAFFEFF",
    },
    {
      name: "Sirtqi",
      data: external_count,
      color: "#50E3C2",
    },
    {
      name: "Kechki",
      data: remote_count,
      color: "#F5A623",
    },
    {
      name: "Magistratura",
      data: master_count,
      color: "#544FC5FF",
    },
  ];

  const totalStudents = localStudentLevelOfStudy.reduce(
    (sum, item) => sum + item.total_count,
    0
  );

  const options = {
    chart: {
      type: "column",
      height: 520,
    },
    title: {
      text: `TALABALARNING UMUMIY KONTINGENTI: ${totalStudents} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: courses,
      crosshair: true,
    },
    yAxis: {
      min: 0,
      title: {
        text: "Talabalar soni",
      },
      stackLabels: {
        enabled: true,
        style: {
          fontWeight: "bold",
          color: "#666",
        },
      },
    },
    legend: {
      align: "left",
      verticalAlign: "bottom",
      floating: false,
      backgroundColor: "white",
      shadow: false,
      itemStyle: {
        fontWeight: "bold",
        fontSize: "16px",
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>{point.y}</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: true,
        },
        pointPadding: 0,
        borderWidth: 0,
        borderRadius: 10,
      },
    },
    series: newData,
  };

  return (
    <div className="border-[1px] border-[rgba(232,232,232,1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default MainStudentsAll;