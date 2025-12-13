import { TaskProvider } from "@/context/Taskcontext";
import "./globals.css";
import AuthProvider from "@/components/authprovider";

export const metadata = {
  title: "todo list",
  keyword: "todo list",
  description: "todo list",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <main>
          <TaskProvider>
            {" "}
            <AuthProvider>{children}</AuthProvider>
          </TaskProvider>
        </main>
      </body>
    </html>
  );
}
