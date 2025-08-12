import React, { useState } from "react";
import {
  FileWarning,
  Paperclip,
  SmilePlus,
  Zap,
  UserRoundPen,
  Tag,
  Ellipsis,
  EllipsisVertical
} from "lucide-react";
import Bottom from "./Bottom";

const LeftPanel = ({ task }) => {
  const [showSubIssueForm, setShowSubIssueForm] = useState(false);
  const [showActivitySection, setShowActivitySection] = useState(false);

  const [subIssues, setSubIssues] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const handleCreateSubIssue = () => {
    if (!newTitle.trim()) return;
    const newIssue = {
      id: Date.now(),
      title: newTitle,
      description: newDesc
    };
    setSubIssues([...subIssues, newIssue]);
    setNewTitle("");
    setNewDesc("");
  };

  return (
    <div className="flex-1 bg-[#fafafa] rounded-lg shadow p-6 px-14">
      <div>
        <h2 className="text-xl font-semibold mb-4 pl-5">
          {task.title} ({task.labels.length-1})
        </h2>

        <div className="flex items-center justify-start">
          <EllipsisVertical />
          <div className="h-120 border-2 border-black bg-white rounded flex items-center justify-center text-gray-400 w-full"></div>
        </div>
      </div>
      <div className="text-gray-500 flex justify-between p-5">
        <SmilePlus className="size-4" />
        <Paperclip className="size-4" />
      </div>
      <div
        className="mt-2 pl-5 flex justify-between items-center cursor-pointer"
        onClick={() => setShowSubIssueForm(!showSubIssueForm)}
      >
        <span className="text-sm text-gray-500 mb-2 bg-[#fafafa]">
          + Add sub-issues
        </span>
      </div>

      {!showSubIssueForm && (
        <div className="border-b border-gray-300 mb-2"></div>
      )}
      {showSubIssueForm && (
        <>
          <div className="mt-2 p-5 border rounded bg-white">
            <input
              type="text"
              placeholder="Issue title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full p-2 mb-2  rounded"
            />
            <textarea
              placeholder="Add description..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-2 pt-2 h-10 resize-none  rounded"
              rows={3}
            />
            <div className="flex p-1 px-4 gap-4 items-center text-[#969696]">
              <Zap className="size-4" />
              <span className="">Suggestions</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex p-1 px-4 gap-4 items-center text-[#969696]">
                <button className="border rounded">
                  <span className="text-sm mx-2">STU</span>
                </button>
                <button className="border rounded">
                  <FileWarning className="size-4 text-amber-400 m-1 mx-2" />
                </button>
                <button className="border rounded p-1 px-2">
                  <div className="border rounded-full border-dashed border-gray-400">
                    <UserRoundPen className="size-4" />
                  </div>
                </button>
                <button className="border rounded p-1 px-2">
                  <Tag className="size-4" />
                </button>
                <button className="border rounded p-1 px-2">
                  <Ellipsis className="size-4" />
                </button>
              </div>
              <div className="flex gap-4 text-gray-500 text-sm items-center ">
                <div>
                  <Paperclip className="size-4" />
                </div>
                <button
                  className="hover:border p-1 px-2 rounded"
                  onClick={() => setShowSubIssueForm(false)}
                >
                  Cancel
                </button>
                <button
                  className="hover:border p-1 px-2 rounded"
                  onClick={handleCreateSubIssue}
                >
                  Create
                </button>
              </div>
            </div>
          </div>

          {subIssues.length > 0 && (
            <div className="mt-4 space-y-2">
              {subIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-3 bg-white border rounded shadow-sm"
                >
                  <h4 className="font-medium">{issue.title}</h4>
                  {issue.description && (
                    <p className="text-sm text-gray-600">{issue.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="border-b border-gray-300 mb-2 mt-2"></div>
        </>
      )}

      <div className="mt-4 px-5 flex justify-between cursor-pointer">
        <span onClick={() => setShowActivitySection(!showActivitySection)}>
          Activity
        </span>
        <span>Unsubscribe</span>
      </div>

      {showActivitySection && (
        <div className="mt-2">
          <Bottom />
        </div>
      )}
    </div>
  );
};

export default LeftPanel;
