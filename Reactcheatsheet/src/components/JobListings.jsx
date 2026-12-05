import JobListing from "./JobListing"
import jobs from '../jobs.json';
const JobListings = () => {
  // console.log(jobs);
  // if we only want a slice of json(which comes from the server to be displayed in our website we can use slice)
  const recentJobs=jobs.slice(0,3);
  return (
    <>
        {/* <!-- Browse Jobs --> */}
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          Browse Jobs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* for a list we always require key to uniquely identify them */}
          {
            recentJobs.map((job)=>(
              <JobListing key={job.id} job={job}/>
            ))
          }
        </div>
      </div>
    </section>
    </>
  )
}

export default JobListings