import { RouterProvider } from "react-router";
import { router } from "./routes";
import { ToastProvider } from "@radix-ui/react-toast";
import { Toaster } from "sonner";

export default function App() {
  return (
    <>
      <Toaster theme="dark" position="bottom-right" />
      <RouterProvider router={router} />
    </>
  );
}
