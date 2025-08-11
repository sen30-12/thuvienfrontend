export default function Comment({ comment }) {
    return (
        <div className="flex items-start space-x-4">
            <div className="bg-pastel-blue text-gray-700 font-bold rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                {comment.userName.charAt(0)}
            </div>
            <div>
                <p className="font-bold text-gray-800">{comment.userName}</p>
                <p className="text-gray-600">{comment.text}</p>
            </div>
        </div>
    );
}
