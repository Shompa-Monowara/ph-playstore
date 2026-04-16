import { Legend, Pie, PieChart, Tooltip } from "recharts";
import { InstallAppsContext } from "../../context/AppInstallContext";
import { useContext } from "react";
import useApp from "../../Hooks/useApp";


const Dashboard = () => {
    const {installedApps} =  useContext(InstallAppsContext);
    const {apps, loading } = useApp ();
   console.log(apps, "apps");
   const uninstalledAppsLength = apps.length - installedApps.length;
   console.log(uninstalledAppsLength, installedApps.length, "uninstalledApps");
  

    const data = [
  { name: 'Installed', value: installedApps.length, fill: '#0088FE' },
  { name: 'Unintalled', value: uninstalledAppsLength, fill: '#00C49F' },
  
];
    return (
        <div className="  my-10 shadow rounded-md border border-slate-300 container mx-auto ">
            <h2 className="font-semibold text-3xl mb-16 text-center">Installed and Uninstalled apps</h2>
            <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1, margin: "auto" }} responsive>
      <Pie
        data={data}
        innerRadius="80%"
        outerRadius="100%"
        // Corner radius is the rounded edge of each pie slice
        cornerRadius="50%"
        fill="#8884d8"
        // padding angle is the gap between each pie slice
        paddingAngle={5}
        dataKey="value"
        isAnimationActive={true}
      />
      <Legend/>
      <Tooltip/>
    </PieChart>
        </div>
    );
};

export default Dashboard;