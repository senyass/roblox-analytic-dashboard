import logo from './assets/logo.webp'
import Avatar from './components/Avatar.jsx'
import InventoryWindow from './components/InventoryWindow.jsx'
import SearchBar from './components/SearchBar.jsx'
import './dashboard.css'

export default function Dashboard({
  username, message, busy = false, error, region, inventoryCount, rows,
  page, pageCount, onSearch, onSelectRegion, onClose, onPreviousPage, onNextPage,
}) {
  return (
    <div className="dashboard">
      <div className="game-shell mx-auto flex flex-col">
        <header className="game-header flex items-center justify-between">
          <h1 className="brand">
            <img src={logo} alt="Super Fun Roblox Dashboard" />
          </h1>
          <SearchBar username={username} busy={busy} onSearch={onSearch} />
        </header>

        <main className="play-area" data-open={Boolean(region)}>
          <Avatar
            selected={region?.body_region}
            onSelectRegion={onSelectRegion}
            message={error || (busy ? 'Looking through your backpack...' : message)}
            error={error}
          />
          {region && (
            <InventoryWindow
              region={region}
              inventoryCount={inventoryCount}
              rows={rows}
              page={page}
              pageCount={pageCount}
              onClose={onClose}
              onPreviousPage={onPreviousPage}
              onNextPage={onNextPage}
            />
          )}
        </main>
      </div>
    </div>
  )
}
