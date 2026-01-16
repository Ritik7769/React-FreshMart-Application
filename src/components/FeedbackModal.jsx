import { useState } from "react";
import { Star } from "lucide-react";

const FeedbackModal = ({ onClose }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const submitFeedback = () => {
    alert(`Thank you! Rating: ${rating} stars`);
    setRating(0);
    setComment("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg p-6 max-w-md w-full"
      >
        <h2 className="text-2xl font-bold mb-4">Share Your Feedback</h2>

        {/* RATING */}
        <div className="mb-4">
          <p className="font-medium mb-2">Rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star} onClick={() => setRating(star)}>
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* COMMENT */}
        <textarea
          rows="4"
          placeholder="Write your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-green-500"
        />

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border rounded-lg py-2 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={submitFeedback}
            disabled={rating === 0}
            className="flex-1 bg-green-600 text-white rounded-lg py-2 hover:bg-green-700 disabled:bg-gray-300"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
