// components/StoryCard.jsx
import Link from "next/link";
import Image from "next/image";

const StoryCard = ({  story }) => {
    console.log(story)
  return (
    <div className="bg-white my-5 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300">
      <img
        src={story.image}
        alt={story.name}
        
        className="w-[80px] h-[80px] rounded-full "
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800">
          {story.name}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          {story.designation} at {story.company}
        </p>

        <p className="text-gray-600 mt-3 text-sm">
          {story.story}...
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {story.skills.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        <Link
          href={`/stories/${story.id}`}
          className="inline-block my-5 bg-blue-600 font-semibold text-white px-5 py-2 rounded-xl "
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default StoryCard;