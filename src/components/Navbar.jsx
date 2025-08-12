import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [activeButton, setActiveButton] = useState(null);
  return (
    <div className="flex justify-between items-center px-6 py-2 border-b bg-[#fafafa] rounded-t-lg shadow-sm">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Student test</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/projects">STU-3</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>...</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex gap-2">
        <button
          onClick={() => setActiveButton("up")}
          className={`p-1 border rounded ${
            activeButton === "up" ? "bg-gray-200" : "bg-white"
          }`}
        >
          <ChevronUp />
        </button>
        <button
          onClick={() => setActiveButton("down")}
          className={`p-1 border rounded ${
            activeButton === "down" ? "bg-gray-200" : "bg-white"
          }`}
        >
          <ChevronDown />
        </button>
      </div>
    </div>
  );
};
export default Navbar;
