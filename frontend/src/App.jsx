import { useState } from 'react';
import Dashboard from './Dashboard.jsx';

const serverError = 'Oof! Something went wrong.';

export default function App() {
  const [currentBodyRegion, setCurrentBodyRegion] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [requestInProgress, setRequestInProgress] = useState(false);
  const [error, setError] = useState(null);
  const [inventoryAnalytics, setInventoryAnalytics] = useState(null);
  const [inventoryCategories, setInventoryCategories] = useState([]);

  async function handleSearch(username) {
    if (requestInProgress) return;
    try {
      setRequestInProgress(true);
      setError(null);
      const response = await fetch('/api/users/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username }),
      });

      if (!response.ok) {
        const messages = {
          400: 'Enter a Roblox username! :D',
          403: "I can't open this backpack!",
          404: "Who's that? :o",
          429: "Woah, slow down! Try again in a minute :P"
        };
        setError(messages[response.status] ?? serverError);
        return;
      }

      const result = await response.json();
      setInventoryAnalytics(await fetchInventoryAnalytics(result.user.user_id));
      setCurrentUser(result.user);
      setCurrentBodyRegion(null);
      setInventoryCategories([]);
      setCurrentPage(1);
    } catch {
      setError(serverError);
    } finally {
      setRequestInProgress(false);
    }
  }

  async function fetchInventoryAnalytics(userId) {
    const response = await fetch(`/api/users/${userId}/analytics`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    return response.json();
  }

  async function handleRegionSelect(region) {
    if (!currentUser || requestInProgress) return;
    try {
      setRequestInProgress(true);
      setError(null);
      const response = await fetch(`/api/users/${currentUser.user_id}/inventory/${region}`);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      setInventoryCategories(result.inventoryCategoriesByRegion);
      setCurrentBodyRegion(region);
      setCurrentPage(1);
    } catch {
      setError(serverError);
    } finally {
      setRequestInProgress(false);
    }
  }

  const message = currentUser ? 'Pick a part! :D' : 'Enter your username! :D';
  const selectedRegion = inventoryAnalytics?.inventoryByBodyRegion.find(
    region => region.body_region === currentBodyRegion
  ) ?? null;

  const itemsPerPage = 6;
  const pageCount = Math.max(1, Math.ceil(inventoryCategories.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCategories = inventoryCategories.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Dashboard
      username=""
      message={message}
      busy={requestInProgress}
      error={error}
      region={selectedRegion}
      page={currentPage}
      pageCount={pageCount}
      inventoryCount={inventoryAnalytics?.inventoryCount}
      rows={paginatedCategories}
      onSearch={handleSearch}
      onSelectRegion={handleRegionSelect}
      onClose={() => setCurrentBodyRegion(null)}
      onPreviousPage={() => setCurrentPage(prev => Math.max(1, prev - 1))}
      onNextPage={() => setCurrentPage(prev => Math.min(pageCount, prev + 1))}
    />
  );
}
