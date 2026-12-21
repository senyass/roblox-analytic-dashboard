function label(value) {
  return value.toLowerCase().replaceAll('_', ' ')
}

function Arrow({ back = false }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" className={back ? 'rotate-180' : ''}>
      <path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function InventoryWindow({
  region, inventoryCount, rows = [], page = 1, pageCount = 1,
  onClose, onPreviousPage, onNextPage,
}) {
  return (
    <section className="inventory bg-white" aria-labelledby="window-title">
      <div className="title-bar flex items-center justify-between">
        <h2 id="window-title">Inventory</h2>
        <button type="button" onClick={onClose} aria-label="Close inventory">
          <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5 5 19" stroke="white" strokeWidth="2.2" />
          </svg>
        </button>
      </div>
      <div className="inventory-body">
        <div className="summary flex items-baseline justify-between font-bold">
          <h3 className="capitalize">{label(region.body_region)}</h3>
          <span>{region.region_count} {region.region_count === 1 ? 'item' : 'items'}</span>
        </div>
        <div className="share flex items-center gap-3">
          <progress max="100" value={region.percentage} aria-label="Share of inventory" />
          <span>{region.percentage}% of {inventoryCount} items</span>
        </div>
        <div className="categories">
          <table className="w-full text-left capitalize">
            <thead>
              <tr><th scope="col">Category</th><th scope="col">Count</th></tr>
            </thead>
            <tbody>
              {rows.map(({ asset_type, item_count }) => (
                <tr key={asset_type}>
                  <th scope="row">{label(asset_type)}</th>
                  <td>{item_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <p className="p-6 text-center">No items here yet!</p>}
        </div>
        <nav className="pager flex items-center justify-center gap-2" aria-label="Category pages">
          <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={onPreviousPage}>
            <Arrow back />
          </button>
          <span aria-live="polite">{page} / {pageCount}</span>
          <button type="button" aria-label="Next page" disabled={page >= pageCount} onClick={onNextPage}>
            <Arrow />
          </button>
        </nav>
      </div>
    </section>
  )
}
