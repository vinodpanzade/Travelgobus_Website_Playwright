import{Given,When} from "@cucumber/cucumber";
import { Bus_booking_Page } from "../../pages/Bus_booking_Page";

let bus_booking_page:Bus_booking_Page;

Given("test booking of bus tickets",async function(){
     bus_booking_page=new Bus_booking_Page(this.page);
     await bus_booking_page.booking();

})