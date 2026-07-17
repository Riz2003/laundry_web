import DashboardCards from "../../components/DashboardCards/DashboardCards";
import RecentOrders from "../../components/RecentOrders/RecentOrders";
import QuickActions from "../../components/QuickActions/QuickActions";
import UpcomingPickup from "../../components/UpcomingPickup/UpcomingPickup";
import NotificationPanel from "../../components/NotificationPanel/NotificationPanel";
import ProfileSummary from "../../components/ProfileSummary/ProfileSummary";
import Analytics from "../../components/Analytics/Analytics";

function DashboardHome() {

  return (

    <>

      <h1>Welcome Back 👋</h1>

      <p>Manage your laundry orders from one place.</p>

      <DashboardCards />

      <RecentOrders />

      <QuickActions />

      <UpcomingPickup />

      <NotificationPanel />

      <ProfileSummary />

      <Analytics />

    </>

  );

}

export default DashboardHome;