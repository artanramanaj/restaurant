import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Header, TopBar, Footer } from "@/components/index";
import type { RootState } from "@/store/store";
import { useClaimGuestOrdersMutation } from "@/store/ordersApiSlice";
import { getGuestOrders, clearGuestOrders } from "@/utils/guestOrders";

function App() {
  const { userInfo } = useSelector((state: RootState) => state.auth);
  const [claimGuestOrders] = useClaimGuestOrdersMutation();
  const claimedFor = useRef<string | null>(null);

  // When a user logs in, attach any orders they placed as a guest on this device
  useEffect(() => {
    if (!userInfo || claimedFor.current === userInfo._id) return;
    const guestOrders = getGuestOrders();
    if (guestOrders.length === 0) return;

    claimedFor.current = userInfo._id;
    claimGuestOrders(guestOrders)
      .unwrap()
      .then(() => clearGuestOrders())
      .catch(() => {
        // keep them locally and retry on the next login
        claimedFor.current = null;
      });
  }, [userInfo, claimGuestOrders]);

  return (
    <>
      <main>
        <TopBar />
        <Header />
        <Outlet />
        <Footer />
      </main>
    </>
  );
}

export default App;
