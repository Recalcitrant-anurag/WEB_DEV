import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import Homecards from "./components/Homecards";
import JobListings from "./components/JobListings";
import ViewAllJobs from "./components/ViewAllJobs";
const App= ()=>{
  return (
  <>
    <Navbar/>   
    {/* using props */}
    <Hero title='Test Title' subtitle='This is the subtitle'/>
    <Homecards/>    
    <JobListings/>
    <ViewAllJobs/>
  </>
  );
};
export default App;