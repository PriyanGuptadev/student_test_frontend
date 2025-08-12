import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";

const initialTask = {
  title: "Connect your tools",
  status: "",
  priority: "",
  labels: [""],
  project: "",
  description: "",
};

 function App() {
  const [task, setTask] = useState(initialTask);

  return (
    <div className="h-screen w-screen bg-gray-50">
      <div className="flex h-full p-2">
        <div className="flex-1 flex flex-col bg-white shadow">
          <Navbar />
            <LeftPanel task={task} />
        </div>
        <div className="w-[320px] bg-[#fafafa]  shadow p-4 overflow-auto">
          <RightPanel task={task} onUpdate={setTask} />
        </div>
      </div>
    </div>
  );
}
export default App