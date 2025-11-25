import React from 'react';
import { Search, Settings, Filter } from 'lucide-react';

const SearchBar = ({
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    cityFilter,
    onCityFilterChange,
    cities = [],
    onOpenSettings
}) => {
    return (
        <div className="card" style={{ marginBottom: '2rem', padding: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ flex: 2, position: 'relative', minWidth: '250px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search Name, ID, Address..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        style={{ paddingLeft: '2.5rem' }}
                    />
                </div>

                <div style={{ position: 'relative', minWidth: '150px', flex: 1 }}>
                    <Filter size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <select
                        value={statusFilter}
                        onChange={(e) => onStatusFilterChange(e.target.value)}
                        style={{ paddingLeft: '2.5rem' }}
                    >
                        <option value="All">All Status</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>

                <div style={{ position: 'relative', minWidth: '150px', flex: 1 }}>
                    <Filter size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <select
                        value={cityFilter}
                        onChange={(e) => onCityFilterChange(e.target.value)}
                        style={{ paddingLeft: '2.5rem' }}
                    >
                        <option value="All">All Cities</option>
                        {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={onOpenSettings}
                    className="btn-secondary"
                    style={{ width: 'auto', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    title="Settings"
                >
                    <Settings size={18} />
                    <span className="hide-mobile">Settings</span>
                </button>
            </div>
        </div>
    );
};

export default SearchBar;
