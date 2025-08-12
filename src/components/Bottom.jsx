import { CircleArrowUp, Paperclip } from "lucide-react";
import React, { useState } from "react";
import taskData from "../data/taskData";
import { formatFullTime } from "../utils/formatDate";

const Bottom=()=> {
  const [comments, setComments] = useState(taskData.COMMENTS || []);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    const now = new Date();
    setComments([
      ...comments,
      {
        id: Date.now(),
        user: "You",
        text: newComment,
        time: "just now",
        fullTime: formatFullTime(now),
      },
    ]);
    setNewComment("");
  };

  return (
    <div className="bg-[#fafafa] p-4 pt-2">
      <div className="space-y-3 max-h-48 overflow-y-auto">
        {comments.map((comment) => (
          <div key={comment.id}>
            <div className="flex justify-start gap-2 text-xs text-gray-600 ml-6 mb-1">
              <p>{comment.text}</p>
              <span
                className="cursor-default"
                title={comment.fullTime}
              >
                {comment.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative">
        <textarea
          className="mt-4 w-full bg-white p-2 border rounded resize-none"
          rows={3}
          placeholder="Leave a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div
          className="absolute flex bottom-4 right-0 pr-2 gap-3 text-[14px] text-gray-500"
          onClick={handleAddComment}
        >
          <Paperclip className="size-4 cursor-pointer" />
          <CircleArrowUp className="size-4 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}

export default Bottom;
