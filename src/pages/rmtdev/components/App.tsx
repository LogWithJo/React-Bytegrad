import { Toaster } from "react-hot-toast"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import "../index.css"
import { useActiveId, useJobItems } from "../lib/hooks"
import Background from "./Background"
import BookmarksButton from "./BookmarksButton"
import Container from "./Container"
import Footer from "./Footer"
import Header, { HeaderTop } from "./Header"
import JobItemContent from "./JobItemContent"
import JobList from "./JobList"
import Logo from "./Logo"
import PaginationControls from "./PaginationControls"
import ResultsCount from "./ResultsCount"
import SearchForm from "./SearchForm"
import Sidebar, { SideBarTop } from "./Sidebar"
import SortingControls from "./SortingControls"

const queryClient = new QueryClient()

function RmtdevApp() {
  useActiveId()
  const { jobItems, isLoading } = useJobItems()
  return (
    <div className="rmtdev-app">
      <Background />

      <Header>
        <HeaderTop>
          <Logo />
          <BookmarksButton />
        </HeaderTop>
        <SearchForm />
      </Header>

      <Container>
        <Sidebar>
          <SideBarTop>
            <ResultsCount />
            <SortingControls />
          </SideBarTop>
          <JobList isLoading={isLoading} jobItems={jobItems} />
          <PaginationControls />
        </Sidebar>
        <JobItemContent />
      </Container>

      <Footer />
      <Toaster position="top-right" />
    </div>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RmtdevApp />
    </QueryClientProvider>
  )
}
