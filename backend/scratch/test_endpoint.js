import axios from "axios";

async function test() {
  try {
    console.log("Hitting GET /api/announcement/get/announcements...");
    const res = await axios.get("http://localhost:5002/api/announcement/get/announcements");
    console.log("Status:", res.status);
    console.log("Headers:", res.headers);
    console.log("Data:", res.data);
  } catch (err) {
    console.error("Request failed!");
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Headers:", err.response.headers);
      console.error("Data:", err.response.data);
    } else {
      console.error("Error message:", err.message);
    }
  }
}

test();
