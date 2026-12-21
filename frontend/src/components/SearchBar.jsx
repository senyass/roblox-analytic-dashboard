export default function SearchBar({ username, busy, onSearch }) {
  return (
    <form
      className="user-search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch?.(event.currentTarget.elements.username.value)
      }}
    >
      <label className="block font-bold" htmlFor="username">Username</label>
      <div className="flex gap-2.5 sm:gap-3">
        <input
          className="min-w-0 flex-1 bg-white"
          id="username"
          name="username"
          defaultValue={username}
          placeholder="Enter a Roblox username"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <button className="font-bold" type="submit" disabled={busy}>
          {busy ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  )
}
