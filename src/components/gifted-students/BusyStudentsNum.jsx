import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const BusyStudentsNum = () => {
  // ✅ LOCAL DATA
  const company = {
    with: 31,      // ish bilan band talabalar
    without: 12,   // ish bilan band bo‘lmagan
  };

  const total = company.with + company.without;

  const options = {
    chart: {
      type: "pie",
    },
    title: {
      text: `ISH BILAN BAND TALABALAR: ${total} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },

    tooltip: {
      pointFormat:
        "{series.name}: <b>{point.percentage:.1f}%</b></br>Soni: <b>{point.y} ta</b>",
    },

    plotOptions: {
      pie: {
        innerSize: "60%", // donut chart
        dataLabels: {
          enabled: true,
          format: "{point.percentage:.0f}%",
          style: {
            fontSize: "20px",
            fontWeight: "bold",
          },
          distance: -30,
        },
        showInLegend: true,
      },
    },

    series: [
      {
        name: "Talabalar",
        colorByPoint: true,
        data: [
          {
            name: "Ish bilan band talabalar",
            y: company.with,
            color: "#007bff",
          },
          {
            name: "Ish bilan band bo'lmagan talabalar",
            y: company.without,
            color: "#e9ecef",
          },
        ],
      },
    ],

    legend: {
      align: "left",
      layout: "vertical",
      verticalAlign: "bottom",
      labelFormatter: function () {
        return this.name + " - " + this.y;
      },
      itemStyle: {
        fontWeight: "bold",
        fontSize: "16px",
      },
      symbolHeight: 12,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232,232,232,1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default BusyStudentsNum;