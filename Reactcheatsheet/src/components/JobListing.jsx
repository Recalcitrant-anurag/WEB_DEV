// Calling useState gives you a special variable that tells React: "Whenever this value changes, re-run this component function and update the screen."
import { useState } from "react";
import {FaMapMarker} from 'react-icons/fa'
// use npm i react-icons(run it in a different terminal than the terminal that you are using for your local hosr) to get all icons. we don't need to use cdn this way. to get font awesome icons use the method above(/fa) and the name of different icons is given like Fa..... and use them as components in jsx
const JobListing = ({ job }) => {
  // useState(false) sets the starting value to false (meaning the description starts collapsed) and returns an array with two items, which we unpack using array destructuring:
// showFullDescription: The current value (true or false). You only read from this variable; you never do showFullDescription = true.
// setShowFullDescription: The setter function used to update the value and trigger a screen refresh.
  const [showFullDescription, setShowFullDescription] = useState(false);
  let description = job.description;
  // description is a regular let variable. Because the entire JobListing function re-runs from top to bottom every time state changes, this if check automatically recalculates on every render—chopping the text to 90 characters when showFullDescription is false, and leaving the full string untouched when it is true.
  if (!showFullDescription) {
    description = description.substring(0, 90) + "...";
  }
  return (
    <>
      {/* <!-- Job Listing 1 --> */}
      <div className="bg-white rounded-xl shadow-md relative">
        <div className="p-4">
          <div className="mb-6">
            <div className="text-gray-600 my-2">{job.type}</div>
            <h3 className="text-xl font-bold">{job.title}</h3>
          </div>

          <div className="mb-5">{description}</div>

          <button onClick={()=>setShowFullDescription((prevState)=>!prevState)}className="text-indigo-500 mb-5 hover:text-indigo-600">{showFullDescription?'Less':'More'}</button>

          <h3 className="text-indigo-500 mb-2">{job.salary} / Year</h3>

          <div className="border border-gray-100 mb-5"></div>

          <div className="flex flex-col lg:flex-row justify-between mb-4">
            <div className="text-orange-700 mb-3">
              <FaMapMarker className="inline mb-1 mr-1"/>
              {job.location}
            </div>
            <a
              href={`/job/${job.id}`}
              className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobListing;
