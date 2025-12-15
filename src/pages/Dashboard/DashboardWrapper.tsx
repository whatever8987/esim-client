import { Outlet } from "react-router-dom";
import { DashboardLayout } from "./DashboardLayout";

export const DashboardWrapper = () => {
    return (
        <DashboardLayout>
            <Outlet />
        </DashboardLayout>
    );
};
