import ServiceSelection from "../../components/ServiceSelection/ServiceSelection";
import ClothSelection from "../../components/ClothSelection/ClothSelection";
import PickupSchedule from "../../components/PickupSchedule/PickupSchedule";
import PriceSummary from "../../components/PriceSummary/PriceSummary";

function BookLaundry() {

  return (

    <div className="book-page">

      <ServiceSelection />

      <ClothSelection />

      <PickupSchedule />

      <PriceSummary />

    </div>

  );

}

export default BookLaundry;