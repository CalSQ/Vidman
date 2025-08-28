import { useNavigate } from "react-router-dom"
import { useState } from "react"

interface SidebarItemProps {
  page: string
  isActive: boolean
  onClick: () => void
}

const SidebarItem = ({ page, isActive, onClick }: SidebarItemProps) => {
  return (
    <li
      className={`font-semibold p-4 hover:bg-background-primary transition-colors duration-300 cursor-pointer select-none ${
        isActive
          ? "text-text-selected bg-background-primary"
          : "text-text-primary"
      }`}
      onClick={onClick}
    >
      {page}
    </li>
  )
}

interface SidebarProps {
  pages: string[]
}

export const Sidebar = ({ pages }: SidebarProps) => {
  const navigate = useNavigate()

  const [activePage, setActivePage] = useState<string>(pages[0] || "")

  const handlePageClick = (page: string) => {
    setActivePage(page)
    navigate(`/${page.toLowerCase().replace(" ", "-")}`)
  }

  return (
    <nav className="w-64 h-full bg-background-secondary flex flex-col">
      <h1 className="text-3xl font-bold text-text-selected p-4 select-none">
        <span className="text-primary">Ti</span>tle
      </h1>
      <ul className="flex flex-col">
        {pages.map((page, index) => (
          <SidebarItem
            key={index}
            page={page}
            isActive={activePage === page}
            onClick={() => handlePageClick(page)}
          />
        ))}
      </ul>
    </nav>
  )
}
