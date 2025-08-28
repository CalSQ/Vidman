import { Route, Routes, Navigate } from "react-router-dom"
import { Sidebar } from "./components/sidebar"
import { QueuePage } from "./pages/queuePage"
import { WatchPage } from "./pages/watchPage"
import { FilesPage } from "./pages/FilesPage"
import { OptionsPage } from "./pages/OptionsPage"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { VideoEntryContext } from "./contexts/videoEntryContext"
import { VideoEntry } from "./types/video.dto"
import { useState } from "react"

const sidebarPages = ["Queue", "Watch", "Files", "Options"]

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <Sidebar pages={sidebarPages} />
      {children}
    </div>
  )
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: true,
      retry: false,
      staleTime: 60_000
    }
  }
})

function App() {
  const [videoEntry, setVideoEntry] = useState<VideoEntry>()
  const updateVideoEntry = (videoEntry?: VideoEntry) =>
    setVideoEntry(videoEntry)

  return (
    <QueryClientProvider client={queryClient}>
      <VideoEntryContext.Provider value={{ videoEntry, updateVideoEntry }}>
        <Routes>
          <Route path="/" element={<Navigate to="/queue" replace />} />
          <Route
            path="/queue"
            element={
              <Layout>
                <QueuePage />
              </Layout>
            }
          />
          <Route
            path="/watch"
            element={
              <Layout>
                <WatchPage />
              </Layout>
            }
          />
          <Route
            path="/files"
            element={
              <Layout>
                <FilesPage />
              </Layout>
            }
          />
          <Route
            path="/options"
            element={
              <Layout>
                <OptionsPage />
              </Layout>
            }
          />
        </Routes>
      </VideoEntryContext.Provider>
    </QueryClientProvider>
  )
}

export default App
