import React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Paperclip,
  Copy,
  GitBranch,
  Tag,
  Box,
  Check,
  CircleCheck,
  CircleDashed,
  Clock1,
  CircleX,
  Ellipsis,
} from "lucide-react";
import taskData from "@/data/taskData.json";

const ICONS = {
  CircleDashed,
  CircleCheck,
  Clock1,
  CircleX,
};

const RightPanel=({ task, onUpdate })=> {
  const { STATUSES, PRIORITY_OPTIONS, LABELS, PROJECTS } = taskData;

  const handleLabelToggle = (label, checked) => {
    if (checked) {
      onUpdate({ ...task, labels: [...task.labels, label] });
    } else {
      onUpdate({ ...task, labels: task.labels.filter((l) => l !== label) });
    }
  };
  const ICON_MAP = {
    dots: <Ellipsis className="w-4 h-4 text-gray-400" />,
  };
  
  const getIcon = (icon) => {
    if (ICON_MAP[icon]) return ICON_MAP[icon]; // Lucide icon
    return <span>{icon}</span>; // emoji or text
  };
  

  return (
    <div className="space-y-4 text-sm">
      <div className="flex justify-between items-center border-b pb-2">
        <span className="font-medium">Properties</span>
        <div className="flex gap-2 text-gray-500">
          <Paperclip className="w-4 h-4 cursor-pointer" />
          <Copy className="w-4 h-4 cursor-pointer" />
          <GitBranch className="w-4 h-4 cursor-pointer" />
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="h-8 px-3 text-sm border-none rounded w-full hover:bg-[#ebebeb] flex justify-between items-center">
          {task.status ? (
            <div className="flex items-center gap-2">
              {React.createElement(
                ICONS[task.status.icon],
                task.status.iconProps
              )}
              <span className="text-[#686868]">{task.status.value}</span>
            </div>
          ) : (
            <span className="text-[#686868]">Change status...</span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48">
          <DropdownMenuLabel>
            <div className="flex justify-between items-center w-full">
              <span>Change status...</span>
              <span className="border border-gray-400 px-1 rounded text-xs text-gray-500">
                S
              </span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {STATUSES.map((s) => (
            <DropdownMenuItem
              key={s.value}
              onSelect={() => onUpdate({ ...task, status: s })}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                {React.createElement(ICONS[s.icon], s.iconProps)}
                {s.value}
              </div>
              <div className="flex items-center gap-2">
                {task.status?.value === s.value && (
                  <Check className="w-4 h-4 text-gray-600" />
                )}
                <span className="text-xs text-black">{s.shortcut}</span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger className="h-8 px-3 text-sm border-none rounded w-full hover:bg-[#ebebeb] flex justify-between items-center">
          <div className="flex items-center gap-2 justify-center">
            {PRIORITY_OPTIONS.find((p) => p.value === task.priority)?.icon && (
              <span>
                {getIcon(PRIORITY_OPTIONS.find((p) => p.value === task.priority)?.icon)}
              </span>
            )}
            <span className="text-[#686868]">
              {task.priority || "Set priority..."}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-48">
          <DropdownMenuLabel>
            <div className="flex justify-between items-center w-full">
              <span>Set priority to...</span>
              <span className="border border-gray-400 px-1 rounded text-xs text-gray-500">
                P
              </span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {PRIORITY_OPTIONS.map((p) => (
            <DropdownMenuItem
              key={p.value}
              onSelect={() => onUpdate({ ...task, priority: p.value })}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                {getIcon(p.icon) && <span>{getIcon(p.icon)}</span>}
                {p.value}
              </div>
              <span className="text-xs text-gray-400">{p.shortcut}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-[#646464]">Labels</span>
        </div>

        {task.labels.filter(Boolean).length === 0 ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-gray-700 text-sm hover:bg-gray-200 w-auto">
                <Tag className="w-4 h-4 text-gray-500" />
                Add label
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48">
              <DropdownMenuLabel>
                <div className="flex justify-between items-center w-full">
                  <span>Lables</span>
                  <span className="border border-gray-400 px-1 rounded text-xs text-gray-500">
                    L
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {LABELS.map((lbl) => (
                <DropdownMenuCheckboxItem
                  key={lbl.name}
                  checked={task.labels.includes(lbl.name)}
                  onCheckedChange={(checked) =>
                    handleLabelToggle(lbl.name, checked)
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block mr-2"
                    style={{ backgroundColor: lbl.color }}
                  />
                  {lbl.name}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2 flex-wrap mt-2">
            {task.labels.filter(Boolean).map((lblName) => {
              const labelObj = LABELS.find((l) => l.name === lblName);
              return (
                <Badge
                  key={lblName}
                  variant="default"
                  className="bg-white border border-gray-300 rounded-3xl text-[#696969] flex items-center gap-1"
                >
                  <span
                    className="w-3 h-3 rounded-full inline-block"
                    style={{ backgroundColor: labelObj?.color || "#ccc" }}
                  />
                  {lblName}
                </Badge>
              );
            })}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-gray-200">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuLabel>
                  <div className="flex justify-between items-center w-full">
                    <span>Add more labels</span>
                    <span className="border border-gray-400 px-1 rounded text-xs text-gray-500">
                      L
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {LABELS.map((lbl) => (
                  <DropdownMenuCheckboxItem
                    key={lbl.name}
                    checked={task.labels.includes(lbl.name)}
                    onCheckedChange={(checked) =>
                      handleLabelToggle(lbl.name, checked)
                    }
                  >
                    <span
                      className="w-3 h-3 rounded-full inline-block mr-2"
                      style={{ backgroundColor: lbl.color }}
                    />
                    {lbl.name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm text-gray-500">Project</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-md  text-gray-700 text-sm hover:bg-gray-200 w-auto">
              <Box className="w-4 h-4 text-gray-500" />
              {task.project || "Select project"}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-48">
            <DropdownMenuLabel>Project</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {PROJECTS.map((p) => (
              <DropdownMenuItem
                key={p}
                onSelect={() => onUpdate({ ...task, project: p })}
              >
                {p}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default RightPanel;
