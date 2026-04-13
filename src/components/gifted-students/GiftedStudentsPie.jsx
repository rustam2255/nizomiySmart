import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import VariablePie from "highcharts/modules/variable-pie";

VariablePie(Highcharts);

const GiftedStudentsPie = ({ allAwardsGender }) => {
  const first = Array.isArray(allAwardsGender) ? allAwardsGender[0] : null;

  const total = Number(first?.students ?? 0);
  const male = Number(first?.male_students ?? 0);
  const female = Number(first?.female_students ?? 0);

  // xohlasangiz, total 0 bo‘lsa chart o‘rniga placeholder chiqaring
  // if (!first) return null;

  const data = [
    { name: "O‘g‘il talabalar", y: male, z: 150, color: "#ff6b6b" },
    { name: "Qiz talabalar", y: female, z: 150, color: "#ffe66d" },
  ];

  const options = {
    chart: { type: "variablepie" },
    title: {
      text: `IQTIDORLI TALABALARNING JINSI BO‘YICHA TAQSIMOTI: ${total} nafar`,
      align: "left",
      style: { fontSize: "16px", fontWeight: "bold" },
    },
    tooltip: {
      headerFormat: "",
      pointFormat:
        '<span style="color:{point.color}">\u25CF</span> <b> {point.name}</b><br/>' +
        "Soni: <b>{point.y}</b><br/>" +
        "Foizda: <b>{point.percentage:.1f}%</b><br/>",
    },
    series: [
      {
        minPointSize: 10,
        innerSize: "45%",
        zMin: 0,
        name: "students",
        data,
      },
    ],
    plotOptions: {
      variablepie: {
        borderRadius: "30%",
        dataLabels: {
          enabled: true,
          format: "{y}",
          distance: 40,
          style: { fontWeight: "bold", color: "#333", fontSize: "18px" },
        },
        borderWidth: 7,
        cursor: "pointer",
        innerSize: "60%",
        showInLegend: true,
      },
    },
    legend: {
      align: "left",
      layout: "vertical",
      verticalAlign: "bottom",
      labelFormatter: function () {
        return this.name + " - " + this.y;
      },
      itemStyle: { fontWeight: "bold", fontSize: "16px" },
      symbolHeight: 12,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default GiftedStudentsPie;
