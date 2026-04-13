import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const BusyStudentsInCompany = () => {
  // ✅ LOCAL DATA
  const employedStudents = [
    { Company_name: "EPAM", students: 4 },
    { Company_name: "Udevs", students: 3 },
    { Company_name: "Exadel", students: 2 },
    { Company_name: "TBC Tech", students: 5 },
    { Company_name: "OneID", students: 2 },
  ];

  const names = [];
  const data = [];

  for (let i = 0; i < employedStudents.length; i++) {
    names.push(employedStudents[i].Company_name);
    data.push(employedStudents[i].students);
  }

  const totalStudents = employedStudents.reduce(
    (sum, item) => sum + item.students,
    0
  );

  const options = {
    chart: {
      type: "column",
    },
    title: {
      text: `ISH BILAN BAND BO'LGAN TALABALAR: ${totalStudents} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: names,
      crosshair: true,
    },
    yAxis: {
      min: 0,
      title: {
        text: "Talabalar soni",
      },
      labels: {
        overflow: "justify",
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>{point.y} ta</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      column: {
        cursor: "pointer",
        borderRadius: "15%",
        pointPadding: 0.2,
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          format: "{point.y}",
          style: {
            fontSize: "16px",
          },
        },
        showInLegend: false,
      },
    },
    series: [
      {
        name: "Ish joylari",
        data: data,
        colorByPoint: true,
        colors: ["#85C1E9", "#F7DC6F", "#82E0AA", "#D7BDE2", "#F5B7B1"],
        showInLegend: false,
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

export default BusyStudentsInCompany;