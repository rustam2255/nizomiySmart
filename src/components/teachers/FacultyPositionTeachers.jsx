import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const FacultyPositionTeachers = ({ data }) => {
  const localFaculty =
    Array.isArray(data?.faculty) && data.faculty.length > 0
      ? data.faculty
      : ["Aniq fanlar oliy maktabi"];

  const localPercentage =
    Array.isArray(data?.percentage) && data.percentage.length > 0
      ? data.percentage
      : [51];

  const options = {
    chart: {
      type: "column",
      height: 500,
    },
    title: {
      text: `FAKULTET BO‘YICHA PROFESSOR-O‘QITUVCHILARNING ILMIY SALOHIYATI`,
      align: "left",
      style: {
        fontSize: "15px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: localFaculty,
      crosshair: true,
      labels: {
        style: {
          fontWeight: "bold",
        },
      },
    },
    yAxis: {
      min: 0,
      max: 100,
      title: {
        text: "Ilmiy salohiyat (%)",
        style: {
          fontWeight: "bold",
        },
      },
      labels: {
        format: "{value}%",
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:3px"><b>{point.y:.1f}%</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      column: {
        borderRadius: 8,
        pointPadding: 0.1,
        borderWidth: 0,
        dataLabels: {
          format: "{point.y:.1f}%",
          enabled: true,
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
        },
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "Salohiyati",
        data: localPercentage,
        colorByPoint: true,
        colors: [
          "#FF6F61",
          "#F7DC6F",
          "#88B04B",
          "#F7CAC9",
          "#92A8D1",
          "#955251",
          "#B565A7",
          "#009B77",
        ],
        showInLegend: false,
      },
    ],
  };

  return (
    <div className="border-[1px] border-[rgba(232,232,232,1)] p-6 rounded-lg bg-white">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default FacultyPositionTeachers;