import HeroSectionHome from "./herosectionHome/HomeHeroSection";
import WorkoutClassesHome from "./workoutclassesHome/HomeWorkoutClasses";
import AboutUsHome from "./aboutusHome/HomeAboutUs";
import MemberShipHome from "./membershipHome/HomeMemberShip";
import ExpertCoachesHome from "./expertcoachHome/HomeExpertCoaches";


function HomePage() {
    return(
        <div>
            <HeroSectionHome/>
            <WorkoutClassesHome/>
            <AboutUsHome/>
            <ExpertCoachesHome/>
            <MemberShipHome/>
        </div>
    );
}
export default HomePage;
